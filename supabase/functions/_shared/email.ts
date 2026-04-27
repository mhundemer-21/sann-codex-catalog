import { requireEnv } from "./cors.ts";

type ReceiptItem = { title: string; downloadUrl: string };

const escapeHtml = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");

const sendEmail = async ({ to, subject, html }: { to: string; subject: string; html: string }) => {
  const apiKey = requireEnv("RESEND_API_KEY");
  const from = requireEnv("RESEND_FROM_EMAIL");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, html }),
  });
  if (!response.ok) throw new Error(`Resend rejected email with ${response.status}`);
};

export const sendReceiptEmail = async ({ to, items, total, currency, siteUrl }: { to: string; items: ReceiptItem[]; total: number; currency: string; siteUrl: string }) => {
  const links = items.map((item) => `<li style="margin:12px 0"><a href="${escapeHtml(item.downloadUrl)}" style="color:#D4A843">${escapeHtml(item.title)}</a></li>`).join("");
  const formattedTotal = new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(total / 100);
  await sendEmail({
    to,
    subject: "Your Sann Codex download links",
    html: `<div style="font-family:Inter,Arial,sans-serif;color:#1A1A1A;line-height:1.6"><h1>Your Sann Codex files are ready.</h1><p>Total paid: ${formattedTotal}</p><ul>${links}</ul><p>Links resolve through Sann Codex and expire after 24 hours. Each issued storage URL is valid for 5 minutes.</p><p>30-day satisfaction guarantee. Reply to this email with your Stripe receipt number to request a refund. Refunds process within 5 business days. One refund per customer. Download access is revoked upon refund.</p><p><a href="${escapeHtml(siteUrl)}/download" style="color:#D4A843">Re-issue download links</a></p></div>`,
  });
};

export const sendNotifyConfirmationEmail = async ({ to, title, siteUrl }: { to: string; title: string; siteUrl: string }) => {
  await sendEmail({
    to,
    subject: `You are on the list for ${title}`,
    html: `<div style="font-family:Inter,Arial,sans-serif;color:#1A1A1A;line-height:1.6"><h1>You are on the launch list.</h1><p>Sann Codex will email you when ${escapeHtml(title)} ships.</p><p><a href="${escapeHtml(siteUrl)}" style="color:#D4A843">Browse Sann Codex</a></p></div>`,
  });
};
