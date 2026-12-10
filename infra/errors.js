export class NotFoundError extends Error {
  constructor({ cause, message, action }) {
    super(message || 'Não encontrado', {
      cause,
    });
    this.name = 'NotFoundError';
    this.action = action || 'Ajuste os parâmetros de pesquisa e tente novamente.';
    this.statusCode = 404;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.statusCode,
    };
  }
}

export class ValidationError extends Error {
  constructor({ cause, message, action }) {
    super(message || 'Dados inválidos.', {
      cause,
    });
    this.name = 'ValidationError';
    this.action = action || 'Ajuste os dados enviados e tente novamente.';
    this.statusCode = 400;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      action: this.action,
      status_code: this.statusCode,
    };
  }
}
