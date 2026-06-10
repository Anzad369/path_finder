import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const TripSchema = z.object({
  tripName: z.string(),
  estimatedBudget: z.string(),
  imageSearchKeyword: z.string().describe("A single landscape search keyword representing this destination for finding imagery"),
  packingEssentials: z.array(z.string()),
  localPrecautions: z.array(
    z.object({
      title: z.string().describe("Category like Weather, Culture, Commute, or Scam Alert"),
      advice: z.string()
    })
  ),
  itinerary: z.array(
    z.object({
      day: z.number(),
      theme: z.string(),
      activities: z.array(
        z.object({
          timeOfDay: z.enum(['Morning', 'Afternoon', 'Evening']),
          activityName: z.string(),
          description: z.string(),
          estimatedCost: z.string()
        })
      )
    })
  )
});

export async function POST(req: Request) {
  try {
    if (!process.env.GOOGLE_GENERATOR_API_KEY) {
      return NextResponse.json({ error: "Missing API Key" }, { status: 500 });
    }

    const googleProvider = createGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_GENERATOR_API_KEY
    });

    // Accept both structured inputs and the custom addon text block
    const { destination, duration, budget, specialInstructions } = await req.json();

    const { object } = await generateObject({
      model: googleProvider('gemini-2.5-flash'),
      schema: TripSchema,
      prompt: `You are an expert global travel guide. Create an optimal travel layout for a trip to ${destination}. 
      Duration: ${duration} days. 
      Budget Tier: ${budget}.
      Critical Custom Constraints/Add-ons: "${specialInstructions || 'None specified'}".
      Make sure to weave the custom add-ons directly into the routing where geographically logical.`,
    });

    return NextResponse.json(object);
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: "Generation Failed" }, { status: 500 });
  }
}