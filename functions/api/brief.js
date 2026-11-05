// Cloudflare Pages Functions adapter for the form endpoint. Secrets: Pages
// project, Settings, Variables and Secrets. A `send_email` binding named
// SEND_EMAIL can deliver to a verified address with no email provider.
import { handleBrief } from '../../server/brief.mjs';

export const onRequest = ({ request, env }) => handleBrief(request, env);
