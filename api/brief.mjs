// Vercel adapter for the form endpoint (Node runtime, web Request and
// Response). Note: Vercel's Hobby plan is for non-commercial use only.
import { handleBrief } from '../server/brief.mjs';

export async function POST(request) {
  return handleBrief(request, process.env);
}
export async function GET(request) {
  return handleBrief(request, process.env);
}
