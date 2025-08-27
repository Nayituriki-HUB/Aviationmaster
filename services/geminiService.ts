import { GoogleGenAI, Type } from "@google/genai";
import type { AircraftQuizData, Difficulty } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizDataSchema = {
    type: Type.OBJECT,
    properties: {
        name: {
            type: Type.STRING,
            description: "The full, specific model name of a famous aircraft (e.g., 'Boeing 747-400', 'Lockheed SR-71 Blackbird')."
        },
        distractors: {
            type: Type.ARRAY,
            description: "Three other plausible but incorrect aircraft names. They should be from a similar category (e.g., other wide-body jets if the answer is a 747).",
            items: { type: Type.STRING }
        },
        hint: {
            type: Type.STRING,
            description: "A short, interesting fact or a clue about the correct aircraft. For example, its nickname, manufacturer, or a key feature."
        }
    },
    required: ["name", "distractors", "hint"]
};

const getPromptForDifficulty = (difficulty: Difficulty): string => {
    switch (difficulty) {
        case 'Cadet':
            return "Generate a new aircraft trivia question with one correct answer, three distractors, and a hint. The aircraft should be a very common and famous one, suitable for a beginner.";
        case 'Pilot':
            return "Generate a new aircraft trivia question with one correct answer, three distractors, and a hint. The aircraft should be well-known but might require some specific knowledge, suitable for an enthusiast.";
        case 'Ace':
            return "Generate a new, extremely difficult aircraft trivia question with one correct answer, three distractors, and a hint. The question should focus on deep mechanical knowledge, a specific, obscure variant of an aircraft, or a lesser-known experimental plane. The question is for an aviation expert.";
        default:
            return "Generate a new aircraft trivia question with one correct answer, three distractors, and a hint.";
    }
}


export const generateQuizData = async (difficulty: Difficulty): Promise<AircraftQuizData> => {
    try {
        const prompt = getPromptForDifficulty(difficulty);
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: quizDataSchema,
            },
        });

        const jsonText = response.text.trim();
        const quizData = JSON.parse(jsonText);

        // Basic validation
        if (!quizData.name || !Array.isArray(quizData.distractors) || quizData.distractors.length !== 3 || !quizData.hint) {
            throw new Error("Invalid quiz data structure received from API.");
        }

        return quizData as AircraftQuizData;

    } catch (error) {
        console.error("Error generating quiz data:", error);
        throw new Error("Failed to generate new quiz data. Please try again.");
    }
};

export const generateCourseContent = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error generating course content:", error);
        throw new Error("Failed to generate course content. Please try again.");
    }
};

export const generateAircraftImage = async (aircraftName: string): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `A high-resolution, photorealistic image of a ${aircraftName} on an airport runway during a clear day. The aircraft should be the main focus.`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("No image was generated.");
        }
    } catch (error) {
        console.error("Error generating aircraft image:", error);
        throw new Error("Failed to generate the aircraft image.");
    }
};