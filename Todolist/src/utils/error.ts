export function errorMessage(err: unknown): string {
  if (err instanceof Error) return err.message
  try {
    return String(err ?? 'Unknown error')
  } catch {
    return 'Unknown error'
  }
}

export default errorMessage
