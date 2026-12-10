// Configuração do Jest usando o preset do Next (SWC, aliases do tsconfig etc.).
const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: '.' });

module.exports = createJestConfig({
  moduleDirectories: ['node_modules', '<rootDir>'],
  // Testes de integração batem no servidor real; a 1ª compilação do dev é lenta.
  testTimeout: 60000,
});
