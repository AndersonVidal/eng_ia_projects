# Introdução ao LangGraph — Roteador de Comandos

Primeiro contato com **LangGraph**: um grafo de estados que identifica a intenção do usuário e encaminha a mensagem para o nó correspondente.

## O que faz

- Expõe `POST /chat` (Fastify) que recebe `{ "question": "..." }`.
- O grafo identifica o comando na mensagem e transforma o texto:
  - contém `upper` → devolve a mensagem em MAIÚSCULAS;
  - contém `lower` → devolve a mensagem em minúsculas;
  - caso contrário → resposta de fallback.

```
START → identifyIntent ─┬→ uppercase ─┐
                        ├→ lowercase ─┼→ chatResponse → END
                        └→ fallback  ─┘
```

## Como executar

Requer Node.js 24+ (executa TypeScript nativamente, sem etapa de build).

```bash
npm install
cp .env.example .env        # LANGSMITH_API_KEY é opcional (tracing)
npm run dev                 # servidor em http://localhost:3000
npm test                    # testes e2e dos três caminhos do grafo
npm run langgraph:serve     # visualiza o grafo no LangGraph Studio
```

```bash
curl -X POST localhost:3000/chat \
  -H 'Content-Type: application/json' \
  -d '{"question": "make this message upper please"}'
```

## Decisão de design

**Identificação de intenção determinística, sem LLM.** O nó `identifyIntent` usa uma checagem simples de palavras-chave. O objetivo aqui é isolar os conceitos do LangGraph (estado tipado com Zod, nós como funções puras, arestas condicionais) sem custo, latência ou variabilidade de um modelo — o que também torna os testes e2e totalmente determinísticos. A troca por um classificador com LLM é feita no projeto [03](../03-medical-appointment).
