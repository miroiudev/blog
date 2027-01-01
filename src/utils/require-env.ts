export function requireEnv(name: string, value: string | undefined) {
  if (!value) throw new Error(`Missing environment variable ${name}`);

  return value;
}
