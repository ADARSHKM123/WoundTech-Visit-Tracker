export function apiGet<T>(path: string, signal?: AbortSignal) {
  return request<T>(path, { method: 'GET', signal })
}

export function apiPost<T>(path: string, body: unknown) {
  return request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

// Paths are relative to /api, for example /patients or /visits?patientId=1.
async function request<T>(path: string, options: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, options)

  if (!response.ok) {
    // Express sends JSON errors, but a proxy failure can have an empty body.
    const error = await response.json().catch(() => null)
    throw new Error(error?.message || `Request failed (HTTP ${response.status}).`)
  }

  return response.json()
}
