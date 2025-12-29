import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  let text = '';
  try {
    const body = await request.json();
    text = body.text || '';

    if (!text || text.trim() === '') {
      return NextResponse.json({ translation: text });
    }

    // Check if already Korean
    if (/[\u3131-\uD79D]/.test(text)) {
      return NextResponse.json({ translation: text });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a professional English to Korean translator specializing in medical terminology. Translate the given text to Korean naturally. Only return the Korean translation, nothing else."
        },
        {
          role: "user",
          content: text
        }
      ],
      temperature: 0.3,
      max_tokens: 200,
    });

    const translation = completion.choices[0]?.message?.content || text;

    return NextResponse.json({ translation });
  } catch (error) {
    console.error('Translation error:', error);
    return NextResponse.json({ translation: text, error: 'Translation failed' }, { status: 500 });
  }
}
