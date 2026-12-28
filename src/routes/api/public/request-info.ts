import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
const field = (max: number) => z.string().trim().min(1).max(max);
const schema = z.object({name: field(201), email: z.union([z.email().max(255),z.literal('')]).optional().default(''), telephone: z.string().trim().max(50).optional().default(''), postalCode: z.string().trim().max(20).optional().default(''), country: field(100), topic: z.string().trim().max(100).optional().default('Furniture project'), message: z.string().trim().max(2000).optional().default(''), accepted: z.literal(true), company: z.string().max(200).optional()}).refine(data=>Boolean(data.email||data.telephone),{message:'Email or telephone is required.'});
const json = (body: object, status = 200) => Response.json(body, {status, headers: {'Cache-Control': 'no-store'}});
export const Route = createFileRoute('/api/public/request-info')({server: {handlers: {POST: async ({request}) => {
  try {
    const origin = request.headers.get('origin');
    if (!origin || new URL(origin).host !== new URL(request.url).host) return json({error: 'Forbidden'}, 403);
    if (!request.headers.get('content-type')?.includes('application/json')) return json({error: 'JSON required'}, 415);
    if (Number(request.headers.get('content-length') ?? 0) > 16000) return json({error: 'Request too large'}, 413);
    const text = await request.text();
    if (new TextEncoder().encode(text).length > 16000) return json({error: 'Request too large'}, 413);
    let input: unknown;
    try {input = JSON.parse(text);} catch {return json({error: 'Invalid JSON'}, 400);}
    const parsed = schema.safeParse(input);
    if (!parsed.success) return json({error: 'Please complete the required fields correctly.'}, 400);
    const data = parsed.data;
    if (data.company) return json({error: 'Submission rejected.'}, 400);
    const key = process.env.RESEND_API_KEY;
    const from = process.env.INQUIRY_FROM_EMAIL;
    if (!key || !from) return json({error: 'Email service is not configured. Please email fmnhome2015@gmail.com.'}, 503);
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(15000),
      headers: {Authorization: `Bearer ${key}`, 'Content-Type': 'application/json'},
      body: JSON.stringify({from, to: ['fmnhome2015@gmail.com'], ...(data.email?{reply_to:data.email}:{}),
        subject: `FMANAR Website Inquiry — ${data.topic.replace(/[\r\n]/g, ' ')}`,
        text: [`Name: ${data.name}`, `Email: ${data.email}`, `Telephone: ${data.telephone}`, `Postal Code: ${data.postalCode}`, `Country: ${data.country}`, `Topic: ${data.topic}`, '', 'Message:', data.message].join('\n')})
    });
    const receipt = await result.json().catch(() => null);
    if (!result.ok || typeof receipt?.id !== 'string') return json({error: 'Email service could not accept your inquiry. Please try again.'}, 502);
    return json({ok: true});
  } catch {return json({error: 'Unable to confirm delivery. Please email fmnhome2015@gmail.com.'}, 502);}
}}}});
