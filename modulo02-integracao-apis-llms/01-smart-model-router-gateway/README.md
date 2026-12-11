# Smart Model Router Gateway

Gateway HTTP que recebe uma pergunta e a encaminha para um LLM via [OpenRouter](https://openrouter.ai), escolhendo o modelo/provedor conforme uma estratégia de roteamento (latência, preço ou throughput).

## O que faz

- Expõe `POST /chat` (Fastify) com validação de schema do corpo (`question`, mínimo 5 caracteres).
- Envia a pergunta para uma lista de modelos candidatos configurada em `src/config.ts`.
- O OpenRouter escolhe o provedor de acordo com `provider.sort.by` (`latency`, `price` ou `throughput`) e faz fallback automático entre os modelos da lista.
- Retorna `{ model, content }`, indicando qual modelo respondeu de fato.

## Como executar

Requer Node.js 24+ (executa TypeScript nativamente, sem etapa de build).

```bash
npm install
cp .env.example .env        # preencha OPENROUTER_API_KEY
npm run dev                 # servidor em http://localhost:3000
```

```bash
curl -X POST localhost:3000/chat \
  -H 'Content-Type: application/json' \
  -d '{"question": "O que é um LLM?"}'
```

Testes e2e (fazem chamadas reais ao OpenRouter):

```bash
npm test
```

## Decisão de design

**O roteamento é delegado ao OpenRouter, não implementado na aplicação.** Em vez de medir latência/preço e escolher o modelo manualmente, o serviço envia a lista `models` e o critério `provider.sort`. Isso mantém o código pequeno e torna a estratégia apenas configuração: os testes trocam o critério (`price`, `throughput`) injetando um `ModelConfig` diferente no `OpenRouterService`, sem alterar o servidor.
