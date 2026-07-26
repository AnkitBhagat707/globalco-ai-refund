import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { getRefundDecision } from "@/lib/refund";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

function extractOrderId(message: string) {
  const match = message.match(/ORD-\d{4}/i);

  if (!match) return null;

  return match[0].toUpperCase();
}

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const orderId = extractOrderId(message);

    if (!orderId) {
      const completion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content:
              "You are Globalco AI Refund Assistant. Answer politely in simple English.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      });

      return NextResponse.json({
        reply: completion.choices[0].message.content,
      });
    }

    const result = getRefundDecision(orderId);

    return NextResponse.json({
      reply: result.message,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        reply: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}