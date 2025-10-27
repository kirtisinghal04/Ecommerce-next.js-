export function checkAdminAuth(apiKey: string | null): boolean {
  const validApiKey = process.env.ADMIN_API_KEY || 'admin-secret-key';
  return apiKey === validApiKey;
}
