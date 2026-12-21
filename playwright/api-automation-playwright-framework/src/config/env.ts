const timeout = Number(process.env.API_TIMEOUT ?? 15_000);
if (!Number.isFinite(timeout) || timeout <= 0) {
  throw new Error(
    `API_TIMEOUT must be a positive number. Received: ${process.env.API_TIMEOUT}`,
  );
}

export const env = {
  baseUrl: (
    process.env.API_BASE_URL ?? "https://jsonplaceholder.typicode.com"
  ).replace(/\/+$/, ""),
  timeout,
};
