type AuthClient = {
  auth: { getUser: (token: string) => Promise<{ data: { user: { id: string; email?: string; is_anonymous?: boolean } | null }; error: unknown }> };
};

/** Validate with the auth server, never decode or trust a caller's claims. */
export async function authenticatedCaller(req: Request, client: AuthClient): Promise<boolean> {
  return Boolean(await authenticatedUser(req, client));
}

export async function authenticatedUser(req: Request, client: AuthClient) {
  const match = req.headers.get("authorization")?.match(/^Bearer\s+(\S+)$/i);
  if (!match) return null;
  try {
    const { data, error } = await client.auth.getUser(match[1]);
    return !error && data.user?.id && data.user.is_anonymous !== true ? data.user : null;
  } catch {
    return null;
  }
}