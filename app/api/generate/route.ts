import Anthropic from '@anthropic-ai/sdk'

export const runtime = 'edge'

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

export async function POST(req: Request) {
  const { prospect, offer, tone } = await req.json()

  if (!prospect?.trim() || !offer?.trim()) {
    return new Response('Missing prospect or offer', { status: 400 })
  }

  const prompt = `You are a world-class cold email copywriter. Write a highly personalized cold email based on:

PROSPECT CONTEXT:
${prospect}

OFFER:
${offer}

TONE: ${tone || 'Direct & confident'}

Write a cold email with:
- Subject line (format: Subject: ...)
- A blank line
- The email body (3-5 paragraphs max)
- Short, punchy CTA as the closing line
- Sign off: [Your name]

Rules:
- No generic openers like "I hope this finds you well"
- Reference SPECIFIC details from the prospect context
- Be genuinely helpful, not desperate
- Keep it under 180 words
- Make it feel human-written, not AI

Output ONLY the email (subject + body). No preamble, no commentary.`

  const stream = await client.messages.stream({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 800,
    messages: [{ role: 'user', content: prompt }],
  })

  const encoder = new TextEncoder()
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (
          chunk.type === 'content_block_delta' &&
          chunk.delta.type === 'text_delta'
        ) {
          controller.enqueue(encoder.encode(chunk.delta.text))
        }
      }
      controller.close()
    },
  })

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
    },
  })
}
