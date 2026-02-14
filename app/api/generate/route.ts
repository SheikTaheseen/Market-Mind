export async function POST(req: Request) {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    return Response.json(
      { error: "GROQ_API_KEY is not configured. Please add it in the Vars section of the sidebar." },
      { status: 500 }
    )
  }

  const body = await req.json()
  const { type, ...params } = body

  let prompt = ""

  if (type === "campaign") {
    prompt = `You are an expert Indian marketing strategist. Generate a detailed marketing campaign for the following:

Business Category: ${params.category}
Product/Service: ${params.product}
Target Audience: ${params.audience}
City: ${params.city}
Campaign Type: ${params.campaignType}
Tone: ${params.tone}

Generate a comprehensive marketing campaign with:
1. Campaign Title (catchy and relevant)
2. Tagline / Slogan
3. Key Messages (3-4 bullet points)
4. Social Media Copy (for Instagram/Facebook/WhatsApp)
5. Call to Action
6. Recommended Channels
7. Festival/Cultural tie-in suggestion (if applicable)

Make it culturally relevant for Indian audiences. Use Hinglish phrases where appropriate.`
  } else if (type === "pitch") {
    prompt = `You are an expert Indian sales consultant. Generate a persuasive sales pitch for:

Product/Service: ${params.product}
Customer Persona: ${params.persona}
Tone: ${params.tone}
Pain Points: ${params.painPoints}
Industry: ${params.industry}

Generate a structured sales pitch with:
1. Opening Hook (attention-grabbing)
2. Problem Statement
3. Solution Positioning
4. Key Benefits (3-4 points)
5. Social Proof / Trust Builder
6. Objection Handler
7. Closing Statement with CTA

Adapt the language and references for the Indian market. Keep it conversational and persuasive.`
  } else if (type === "lead") {
    prompt = `You are an expert lead scoring AI analyst. Analyze the following lead data and provide intelligence:

Age: ${params.age}
Engagement Score: ${params.engagementScore}/100
Purchase History: ${params.purchaseHistory}
Location Tier: ${params.locationTier}
Industry: ${params.industry || "General"}
Last Interaction: ${params.lastInteraction || "Unknown"}

Provide a JSON response with the following structure (respond with ONLY valid JSON, no markdown):
{
  "classification": "High" or "Medium" or "Low",
  "conversionProbability": number between 0 and 100,
  "followUpStrategy": "detailed strategy text",
  "keyInsights": ["insight 1", "insight 2", "insight 3"],
  "recommendedChannels": ["channel 1", "channel 2"],
  "estimatedValue": "estimated deal value range in INR",
  "urgency": "High" or "Medium" or "Low",
  "nextBestAction": "specific next action to take"
}`
  }

  if (!prompt) {
    return Response.json({ error: "Unknown generation type: " + type }, { status: 400 })
  }

  try {
    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1500,
        temperature: 0.7,
      }),
    })

    if (!groqRes.ok) {
      const errData = await groqRes.json().catch(() => ({}))
      const errMsg = errData?.error?.message || groqRes.statusText
      return Response.json({ error: `Groq API error: ${errMsg}` }, { status: groqRes.status })
    }

    const data = await groqRes.json()
    const text = data.choices?.[0]?.message?.content || ""

    return Response.json({ result: text })
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error)
    return Response.json(
      { error: `Generation failed: ${errMsg}` },
      { status: 500 }
    )
  }
}
