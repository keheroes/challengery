import {ApiError} from "@/lib/api-error";

const BASE_URL: string = import.meta.env.VITE_API_URL ?? import.meta.env.BASE_URL;

function buildUrl(path: string): string {
  return BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
}

async function request(path: string, init: RequestInit = {}): Promise<unknown> {
  const label = `${init.method ?? 'GET'} ${path}`;

  let res: Response;
  try {
    res = await fetch(buildUrl(path), {
      ...init,
      headers: { Accept: 'application/json', ...init.headers },
    });
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') {
      throw new ApiError('aborted', null, `${label} aborted`, e);
    }
    throw new ApiError('network', null, `${label} network error`, e);
  }

  if (!res.ok) {
    throw new ApiError('http', res.status, `${label} failed (${res.status})`);
  }

  try {
    return await res.json();
  } catch (e) {
    throw new ApiError('parse', res.status, `${label} returned invalid JSON`, e);
  }
}

export const api = {
  get: (path: string, options?: { signal?: AbortSignal }) =>
    request(path, { method: 'GET', signal: options?.signal }),
};
