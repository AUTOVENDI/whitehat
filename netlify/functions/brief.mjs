// Netlify Functions adapter for the form endpoint. Secrets: Site settings,
// Environment variables (BRIEF_TO, BRIEF_FROM, RESEND_API_KEY or POSTMARK_TOKEN).
import { handleBrief } from '../../server/brief.mjs';

export default async (request) => handleBrief(request, process.env);
export const config = { path: '/api/brief' };
