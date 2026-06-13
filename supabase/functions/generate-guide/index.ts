import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const ANTHROPIC_API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-6';

const GUIDE_PROMPT = (hobbyName: string, category: string, brisContext: string) => `
You are writing a hobby guide for a Brisbane, Australia app called Hobbymaxxer.

Generate a comprehensive, friendly, and practical guide for the hobby: "${hobbyName}" (category: ${category}).

${brisContext ? `Additional Brisbane context: ${brisContext}` : ''}

Return ONLY valid JSON with NO markdown fences, matching this exact schema:
{
  "intro": "One engaging paragraph overview of the hobby and why it suits Brisbane",
  "sections": [
    { "title": "Getting Started", "body": "Practical first steps, 150-200 words" },
    { "title": "What You'll Need", "body": "Gear list with realistic AUD costs, 100-150 words" },
    { "title": "Brisbane-Specific Tips", "body": "Local knowledge, venues, seasons, community, 150-200 words" },
    { "title": "Your First Week", "body": "A day-by-day or step-by-step starter plan, 150-200 words" }
  ],
  "cost_breakdown": [
    { "item": "Item name", "cost_aud": 50, "note": "optional tip e.g. second-hand option" }
  ],
  "resources": [
    { "label": "Resource name", "url": "https://..." }
  ]
}

Use real Brisbane venues, clubs, and websites where possible. All costs in AUD.
`.trim();

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, content-type',
      },
    });
  }

  // Service role check — admin only
  const authHeader = req.headers.get('Authorization') ?? '';
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  if (authHeader !== `Bearer ${serviceRoleKey}`) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: { hobby_id: string; hobby_name: string; category: string; brisbane_context?: string };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { hobby_id, hobby_name, category, brisbane_context = '' } = body;
  if (!hobby_id || !hobby_name || !category) {
    return new Response(JSON.stringify({ error: 'Missing required fields: hobby_id, hobby_name, category' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Call Claude API
  const anthropicKey = Deno.env.get('ANTHROPIC_API_KEY') ?? '';
  const claudeRes = await fetch(ANTHROPIC_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': anthropicKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: GUIDE_PROMPT(hobby_name, category, brisbane_context),
        },
      ],
    }),
  });

  if (!claudeRes.ok) {
    const err = await claudeRes.text();
    return new Response(JSON.stringify({ error: 'Claude API error', detail: err }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const claudeData = await claudeRes.json();
  const rawText: string = claudeData.content?.[0]?.text ?? '';

  let guideContent: unknown;
  try {
    guideContent = JSON.parse(rawText);
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to parse Claude response as JSON', raw: rawText }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Save to Supabase
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    serviceRoleKey,
  );

  const { error: updateError } = await supabase
    .from('hobbies')
    .update({ guide_content: guideContent, updated_at: new Date().toISOString() })
    .eq('id', hobby_id);

  if (updateError) {
    return new Response(JSON.stringify({ error: 'Supabase update failed', detail: updateError.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ success: true, guide_content: guideContent }), {
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
  });
});
