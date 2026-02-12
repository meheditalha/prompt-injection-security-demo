import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.OPENROUTER_API_KEY;
  return NextResponse.json({
    apiKeyConfigured: Boolean(apiKey && apiKey.trim().length > 0),
  });
}
