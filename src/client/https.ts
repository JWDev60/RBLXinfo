const RETRIES = 3;
const BASE_DELAY_MS = 1000;

export async function fetchWithRetry(
  url: string,
  retries = RETRIES,
  delayMs = BASE_DELAY_MS
): Promise<any> {
  let lastError: unknown;

  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url);
      if (res.status === 429) {
        console.warn(`Rate limited, retrying after ${delayMs}ms...`);
        await new Promise((resolve) =>
          setTimeout(resolve, delayMs * Math.pow(2, i))
        );
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError;
}