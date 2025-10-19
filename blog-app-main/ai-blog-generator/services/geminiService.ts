import { GoogleGenAI, Type, Modality } from "@google/genai";
import type { BlogPost } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const blogPostSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "A creative and engaging title for the blog post."
        },
        introduction: {
            type: Type.STRING,
            description: "A short, compelling introduction paragraph for the blog post."
        },
        content: {
            type: Type.STRING,
            description: "The main content of the blog post, formatted in Markdown. It should be well-structured with headings, lists, and paragraphs."
        },
        tags: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING,
                description: "A relevant tag for the blog post topic."
            },
            description: "An array of 3 to 5 relevant tags for the blog post."
        }
    },
    required: ["title", "introduction", "content", "tags"],
};

export const generateBlogPost = async (topic: string): Promise<Omit<BlogPost, 'id' | 'createdAt' | 'imageUrl'>> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-pro",
            contents: `Generate a complete blog post about the topic: "${topic}".`,
            config: {
                responseMimeType: "application/json",
                responseSchema: blogPostSchema,
            },
        });

        const jsonText = response.text.trim();
        const parsedData = JSON.parse(jsonText);
        
        // Basic validation
        if (
            !parsedData.title ||
            !parsedData.introduction ||
            !parsedData.content ||
            !Array.isArray(parsedData.tags)
        ) {
            throw new Error("Generated content is missing required fields.");
        }

        return {
            title: parsedData.title,
            introduction: parsedData.introduction,
            content: parsedData.content,
            tags: parsedData.tags,
        };
    } catch (error) {
        console.error("Error generating blog post:", error);
        throw new Error("Failed to generate blog post. Please check the topic and try again.");
    }
};

export const generateSummary = async (content: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Summarize the following blog post in one or two concise sentences:\n\n---\n\n${content}`,
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error generating summary:", error);
        throw new Error("Failed to generate summary.");
    }
};

export const generateImage = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                const mimeType = part.inlineData.mimeType;
                return `data:${mimeType};base64,${base64ImageBytes}`;
            }
        }
        throw new Error("No image data found in the API response.");

    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate image.");
    }
};
