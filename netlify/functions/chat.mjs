import { Netlify } from "@netlify/functions";

export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const apiKey = Netlify.env.get("OPENROUTER_API_KEY");

  if (!apiKey) {
    return Response.json(
      { error: "Clé API non configurée" },
      { status: 500 }
    );
  }

  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages)) {
      return Response.json({ error: "Messages invalides" }, { status: 400 });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openrouter/free",
        messages
      })
    });

    const data = await response.json();

    return Response.json(data, { status: response.status });
  } catch {
    return Response.json({ error: "Erreur serveur" }, { status: 500 });
  }
};
