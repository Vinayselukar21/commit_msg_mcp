// Functions to generate commit messages using AI
import dotenv from "dotenv";
import OpenAI from "openai";
dotenv.config();

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
  });

async function openAiCall(fileContents: string){
    const response = client.chat.completions.create({
        model: "gemini-2.5-flash",
        messages: [
            { role: "system", content: "You are a pro git commit message assistant." },
            {
                role: "user",
                content: `Please generate a commit message based on the following changes:\n\n${fileContents}`,
            },
        ],
    });
    return (await response).choices[0].message.content;
}


export async function generateCommitMessage(fileContents: string): Promise<string> {
    const response = await openAiCall(fileContents);
    console.log(response);
    return response || "";
}