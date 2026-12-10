// Utilitários compartilhados pelos testes de integração.

export const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';

/** Espera o servidor Next responder antes de os testes começarem. */
export async function waitForAllServices({ timeoutMs = 60000, intervalMs = 500 } = {}) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${BASE_URL}/api/v1/products`);
      if (response.ok) return;
    } catch {
      // servidor ainda não subiu
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  throw new Error(`Servidor não respondeu em ${BASE_URL} dentro de ${timeoutMs}ms.`);
}
