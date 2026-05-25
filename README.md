# Projeto TDE - Pipeline CI com GitHub Actions

## Objetivo
Implementar uma pipeline de Integração Contínua (CI) utilizando GitHub Actions, executando testes automatizados e bloqueando integrações quando houver falhas.

---

## Tecnologias Utilizadas
- Node.js
- Jest
- GitHub Actions

---

## Estrutura do Projeto

```txt
projeto-ci-tde/
│
├── src/
│   └── calculadora.js
│
├── tests/
│   ├── calculadora.test.js
│   └── calculadora-falha.test.js
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── package.json
└── README.md
```

---

## Instalação

```bash
npm install
```

---

## Executar Testes

```bash
npm test
```

---

## Pipeline CI

O workflow do GitHub Actions executa automaticamente:

1. Instalação das dependências
2. Execução dos testes automatizados
3. Bloqueio da integração caso algum teste falhe

---

## Simulação de Falha

Para testar o bloqueio da pipeline:

- Renomeie o arquivo:
```txt
tests/calculadora-falha.test.js
```

- Para:
```txt
tests/calculadora.test.js
```

ou adicione o conteúdo dele ao teste principal.

A pipeline irá falhar automaticamente.

---
