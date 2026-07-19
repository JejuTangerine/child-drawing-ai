export function wait<TData>(data: TData, delayMs = 250): Promise<TData> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(data), delayMs);
  });
}

export function getNowIso() {
  return new Date().toISOString();
}
