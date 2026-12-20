import { NextRequest, NextResponse } from 'next/server';
import { getGeminiClient } from '@/lib/gemini';
import { PROPERTIES } from '@/data/properties';
import { SERVICES } from '@/data/services';
import { AMENITIES } from '@/data/amenities';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const question = typeof body?.question === 'string' ? body.question.trim() : '';
    const locale = body?.locale === 'en' ? 'en' : 'am';

    if (!question || question.length > 1000) {
      return NextResponse.json(
        {
          error:
            locale === 'am'
              ? 'እባክዎ ከ1 እስከ 1,000 ፊደላት ያለው ጥያቄ ያስገቡ።'
              : 'Please provide a question between 1 and 1,000 characters.',
        },
        { status: 400 }
      );
    }

    const systemInstruction = `You are the Private Residence Advisor for Addis Heights Residences (አዲስ ሃይትስ መኖሪያዎች), a fictional contemporary Ethiopian luxury real estate development presented in a Phase 1 showcase.

Language rule:
- Respond in ${locale === 'am' ? 'Amharic (አማርኛ)' : 'English'} unless the user specifically writes in the other language.
- Never fabricate real-world addresses, verified market prices, or claim a booking was stored.
- Clearly treat all listed figures and areas as Phase 1 demonstration examples.

Reference portfolio (${locale}):
Properties: ${PROPERTIES.map(
      (p) =>
        `${p.name[locale]} (${p.propertyType[locale]}, ${p.level[locale]}, ${p.bedrooms} bed, ${p.areaSqm} m², ${p.priceLabel[locale]}): ${p.shortDescription[locale]}`
    ).join(' | ')}
Amenities: ${AMENITIES.map((a) => `${a.title[locale]} (${a.floorLevel[locale]}): ${a.description[locale]}`).join(' | ')}
Services: ${SERVICES.map((s) => `${s.title[locale]}: ${s.shortDescription[locale]}`).join(' | ')}

Keep your answer refined, accurate, and concise (under 180 words).`;

    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: question,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: 'high',
      },
      store: false,
    });

    const answer = interaction.output_text?.trim();
    if (!answer) {
      return NextResponse.json(
        { error: 'No response was returned from the advisor model.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ answer });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach the Residence Advisor service.';
    const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
