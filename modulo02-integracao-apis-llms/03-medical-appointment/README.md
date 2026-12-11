# Agente de Agendamento Médico (LangGraph + OpenRouter)

> 🚧 **Em desenvolvimento.** A estrutura do grafo, os prompts e o serviço de agendamento estão prontos; a chamada estruturada ao LLM e a lógica dos nós de agendar/cancelar/responder ainda estão sendo implementadas.

Agente conversacional que entende pedidos em linguagem natural ("quero agendar com a Dra. Ana amanhã às 14h") e agenda ou cancela consultas médicas.

## O que faz

- Expõe `POST /chat` (Fastify) que recebe `{ "question": "..." }`.
- Um LLM classifica a intenção (`schedule`, `cancel`, `unknown`) e extrai os dados da consulta (profissional, data/hora, paciente, motivo) com **saída estruturada validada por Zod**.
- O grafo roteia para o nó de agendamento ou cancelamento, que usa o `AppointmentService` (dados em memória).
- Um nó final gera a mensagem para o paciente, em português.

```
START → identifyIntent ─┬→ schedule ─┐
                        ├→ cancel   ─┼→ message → END
                        └────────────┘  (unknown / erro)
```

### Estrutura

```
src/
  config.ts                    # modelos, temperatura e estratégia de roteamento
  server.ts                    # rota POST /chat
  graph/
    graph.ts                   # estado (Zod) + StateGraph com aresta condicional
    nodes/                     # identifyIntent, scheduler, canceller, messageGenerator
  prompts/v1/                  # prompts versionados (system/user + schema)
  services/
    appointmentService.ts      # profissionais e consultas em memória
    openRouterService.ts       # cliente LLM (ChatOpenAI apontando para OpenRouter)
tests/
  router.e2e.test.ts           # cenários de agendar e cancelar
```

## Como executar

Requer Node.js 24+.

```bash
npm install
cp .env.example .env        # preencha OPENROUTER_API_KEY (LangSmith opcional)
npm start                   # servidor em http://localhost:3000
npm test                    # testes e2e (chamadas reais ao LLM)
npm run langgraph:serve     # visualiza o grafo no LangGraph Studio
```

## Decisão de design

**O LLM só interpreta; quem decide e executa é código.** O modelo é usado apenas para extrair a intenção e os campos em um schema Zod (`IntentSchema`). O roteamento é uma aresta condicional determinística e as regras de negócio (disponibilidade, conflito de horário, cancelamento) ficam no `AppointmentService`. Assim, uma resposta errada do modelo pode no máximo gerar uma intenção inválida — que cai no caminho `unknown` — mas nunca agendar fora das regras.
