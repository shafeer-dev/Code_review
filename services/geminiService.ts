
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const reviewCode = async (code: string, language: string): Promise<string> => {
  const prompt = `
    You are an expert code reviewer with years of experience.
    Your task is to provide a comprehensive and constructive review of the following ${language} code.

    Analyze the code for the following aspects:
    1.  **Bugs and Errors**: Identify any potential bugs, logic errors, or edge cases that are not handled correctly.
    2.  **Performance**: Suggest optimizations for performance, memory usage, or efficiency.
    3.  **Best Practices & Style**: Check for adherence to common best practices, language idioms, and style conventions. Suggest improvements for readability and maintainability.
    4.  **Security**: Point out any potential security vulnerabilities (e.g., injection attacks, data exposure).
    5.  **Clarity & Simplicity**: Recommend ways to make the code simpler, more elegant, and easier to understand.

    Provide your feedback in Markdown format. Use code blocks (\`\`\`) for code snippets and suggestions. Structure your review with clear headings for each point of feedback. Be professional, clear, and helpful.

    Here is the code to review:
    \`\`\`${language.toLowerCase()}
    ${code}
    \`\`\`
    `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.2,
            topP: 0.8,
            topK: 40,
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get review from Gemini API. Please check your API key and network connection.");
  }
};
