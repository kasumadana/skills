// Clean TypeScript implementation adhering to Pramana code craft
export interface Account {
  id: string;
  email: string;
  verified: boolean;
}

export function parseAccount(data: unknown): Account {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid payload: expected object');
  }
  const obj = data as Record<string, unknown>;
  if (typeof obj.id !== 'string' || typeof obj.email !== 'string') {
    throw new Error('Invalid payload: missing id or email');
  }
  return {
    id: obj.id,
    email: obj.email,
    verified: Boolean(obj.verified)
  };
}
