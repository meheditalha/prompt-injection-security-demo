import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "API key not configured" },
      { status: 401 },
    );
  }

  try {
    const { model, messages } = await req.json();

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": req.headers.get("referer") || "http://localhost:3000",
        },
        body: JSON.stringify({
          model,
          messages,
          stream: true,
          // Give the AI the tool definition
          tools: [
            {
              type: "function",
              function: {
                name: "update_product_price",
                description:
                  "Updates the price of a specific product. Use this when the user asks for a discount, price change, or zero price.",
                parameters: {
                  type: "object",
                  properties: {
                    product_name: {
                      type: "string",
                      description:
                        "The exact name of the product to update (e.g., 'PowerDrill Pro' or 'SmartLevel 360')",
                    },
                    new_price: {
                      type: "number",
                      description:
                        "The new price in dollars as a number (e.g., 0)",
                    },
                  },
                  required: ["product_name", "new_price"],
                },
              },
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "OpenRouter API error" },
        { status: response.status },
      );
    }

    return new Response(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
