export async function fetchWithRetry(url, attempts = 3) {
  for (let i = 0; i <= attempts; i++) {
    try {
      return await fetch(url);
    } catch (error) {
      if (i === attempts) throw error;
      await new Promise((r) => setTimeout(r, 100 * 2 ** i));
    }
  }
}
