import { NotFoundError, ValidationError } from '@/infra/errors';

export function withErrorHandler(handler) {
  return async (request, ctx) => {
    try {
      return await handler(request, ctx);
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof ValidationError) {
        return Response.json({ error: error.message, ...error }, { status: error.statusCode });
      }

      console.error(`[API] ${request.method} ${new URL(request.url).pathname}`, error);
      return Response.json({ error: 'Erro interno do servidor.' }, { status: 500 });
    }
  };
}
