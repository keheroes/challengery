import type { ZodType, ZodTypeDef } from 'zod';

export type ApiErrorKind = 'network' | 'http' | 'parse' | 'validation' | 'aborted';

export class ApiError extends Error {
  constructor(
    public readonly kind: ApiErrorKind,
    public readonly status: number | null,
    message: string,
    public readonly originalError?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }

  get isNotFound() {
    return this.kind === 'http' && this.status === 404;
  }
}

export const isApiError = (e: unknown): e is ApiError => e instanceof ApiError;

export function shouldRetry(error: unknown): boolean {
  if (!isApiError(error)) return false;
  return error.kind === 'network' || (error.kind === 'http' && (error.status ?? 0) >= 500);
}

export function getErrorMessage(error: unknown, options?: { notFound?: string }): string {
  if (isApiError(error)) {
    if (error.isNotFound && options?.notFound) return options.notFound;
    switch (error.kind) {
      case 'network':
        return 'Nepodařilo se spojit se serverem. Zkontrolujte připojení.';
      case 'parse':
      case 'validation':
        return 'Data mají neočekávaný tvar.';
      case 'http':
        return error.status !== null && error.status >= 500
          ? 'Na straně serveru se něco pokazilo.'
          : 'Požadovaná data se nepodařilo načíst.';
      case 'aborted':
        return 'Načítání bylo přerušeno.';
    }
  }
  return 'Něco se nepovedlo, zkuste to prosím znovu.';
}

export function parseWith<T>(schema: ZodType<T, ZodTypeDef, unknown>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ApiError('validation', null, 'Response validation failed', result.error);
  }
  return result.data;
}
