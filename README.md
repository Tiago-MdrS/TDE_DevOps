# Projeto TDE - Pipeline CI com GitHub Actions

![CI](https://github.com/SEU_USUARIO/SEU_REPO/actions/workflows/main.yml/badge.svg)

## Objetivo

Implementar uma pipeline de Integração Contínua (CI) utilizando GitHub Actions, executando testes automatizados e bloqueando integrações quando houver falhas.

---

## Tecnologias Utilizadas

- Node.js v20
- Jest
- GitHub Actions

---

## Estrutura do Projeto

```txt
projeto-ci-tde/
│
├── src/
│   └── calculadora.js          # Funções: somar, subtrair, multiplicar, dividir
│
├── tests/
│   ├── calculadora.test.js     # Testes corretos (devem passar)
│   └── calculadora-falha.test.js  # Teste proposital de falha (bloqueia a pipeline)
│
├── .github/
│   └── workflows/
│       └── main.yml            # Configuração da pipeline CI
│
├── package.json
└── README.md
```

---

## Instalação e Configuração

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 20 ou superior)
- [Git](https://git-scm.com/) instalado
- Conta no [GitHub](https://github.com/)

### 1. Clone o repositório

```bash
git clone https://github.com/SEU_USUARIO/SEU_REPO.git
cd SEU_REPO
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Execute os testes localmente

```bash
npm test
```

---

## Subindo o projeto no GitHub (primeira vez)

Caso ainda não tenha enviado o projeto para o GitHub:

```bash
git init
git add .
git commit -m "primeiro commit"
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
git push -u origin main
```

> Substitua `SEU_USUARIO` e `SEU_REPO` pelo seu usuário e nome do repositório no GitHub.

---

## Pipeline CI

O workflow definido em `.github/workflows/main.yml` é ativado automaticamente a cada `push` ou `pull request` na branch `main`, executando:

1. Download do código do repositório
2. Configuração do Node.js 20
3. Instalação das dependências (`npm install`)
4. Execução dos testes (`npm test`)
5. Bloqueio automático da integração caso algum teste falhe

---

## Simulação de Falha

O arquivo `tests/calculadora-falha.test.js` contém um teste **intencionalmente incorreto**:

```js
expect(calc.somar(2, 3)).toBe(99); // somar(2,3) retorna 5, não 99
```

Esse teste **sempre vai falhar**, fazendo com que a pipeline bloqueie automaticamente qualquer integração. Isso demonstra o funcionamento do CI: código com falhas não passa.

### Resultado esperado ao rodar `npm test`:

```
PASS  tests/calculadora.test.js
FAIL  tests/calculadora-falha.test.js

Tests: 1 failed, 3 passed, 4 total
```

---
