// commitlint.config.js
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Desabilita a regra de limite de caracteres no cabeçalho
    'header-max-length': [0, 'always', Infinity],

    // Força que o tipo do commit seja sempre em minúsculas
    'type-case': [2, 'always', 'lower-case'],

    // Força que o escopo (se houver) seja sempre em minúsculas
    'scope-case': [2, 'always', 'lower-case'],

    // Força que o assunto seja sempre em minúsculas
    'subject-case': [
      2,
      'always',
      'lower-case',
    ],
  },
};