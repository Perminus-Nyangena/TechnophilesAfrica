export const INVESTOR_TYPES = [
  "Institutional Investor",
  "Development Finance Institution",
  "Family Office",
  "Angel / HNW Individual",
  "Strategic / Corporate Partner",
  "Buyer / Seller on Platform",
  "Other",
] as const;

export interface MaterialsRequest {
  submissionId: string;
  name: string;
  email: string;
  organisation: string;
  phone: string;
  investorType: string;
  message: string;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateMaterialsRequest(body: unknown):
  | { ok: true; data: MaterialsRequest }
  | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>;
  if (str(b.website)) return { ok: false, error: "Invalid submission." };
  const data: MaterialsRequest = {
    submissionId: str(b.submissionId),
    name: str(b.name),
    email: str(b.email),
    organisation: str(b.organisation),
    phone: str(b.phone),
    investorType: str(b.investorType),
    message: str(b.message),
  };
  if (!/^[a-f0-9-]{36}$/.test(data.submissionId)) return { ok: false, error: "Invalid submission." };
  if (!data.name || data.name.length > 120) return { ok: false, error: "Enter your full name." };
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return { ok: false, error: "Enter a valid email address." };
  if (data.organisation.length > 200 || data.phone.length > 60 || data.message.length > 1500) return { ok: false, error: "One of the fields is too long." };
  if (!(INVESTOR_TYPES as readonly string[]).includes(data.investorType)) return { ok: false, error: "Select an investor type." };
  if (b.consent !== true) return { ok: false, error: "Please agree to send your details to the founder." };
  return { ok: true, data };
}

export function materialsInterests(r: Pick<MaterialsRequest, "investorType" | "message">) {
  return `Investor materials request (Contact section). Investor type: ${r.investorType}. Message: ${r.message || "None"}`;
}
