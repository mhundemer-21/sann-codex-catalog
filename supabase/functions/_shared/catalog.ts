export type DownloadTokenPayload = { orderItemId: string; expiresAt: number };

const encoder = new TextEncoder();

const base64UrlEncode = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
const base64UrlDecode = (value: string) => {
  const padded = value.replaceAll("-", "+").replaceAll("_", "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
};

const getSigningKey = async (secret: string) => crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

export const createDownloadToken = async (payload: DownloadTokenPayload, secret: string) => {
  const body = `${payload.orderItemId}.${payload.expiresAt}`;
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", await getSigningKey(secret), encoder.encode(body)));
  return `${base64UrlEncode(encoder.encode(body))}.${base64UrlEncode(signature)}`;
};

export const verifyDownloadToken = async (token: string, secret: string): Promise<DownloadTokenPayload | null> => {
  const [encodedBody, encodedSignature] = token.split(".");
  if (!encodedBody || !encodedSignature) return null;
  const body = new TextDecoder().decode(base64UrlDecode(encodedBody));
  const isValid = await crypto.subtle.verify("HMAC", await getSigningKey(secret), base64UrlDecode(encodedSignature), encoder.encode(body));
  if (!isValid) return null;
  const [orderItemId, expiresAtText] = body.split(".");
  const expiresAt = Number(expiresAtText);
  if (!orderItemId || !Number.isFinite(expiresAt) || expiresAt < Math.floor(Date.now() / 1000)) return null;
  return { orderItemId, expiresAt };
};
