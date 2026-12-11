# Engenharia de Inteligência Artificial — Projetos Práticos

Repositório dedicado aos projetos, experimentos e implementações desenvolvidos ao longo da **Pós-Graduação em Engenharia de Inteligência Artificial**, pela Anhanguera.

O objetivo é consolidar conhecimentos teóricos por meio de aplicações práticas, explorando técnicas, arquiteturas, ferramentas e tecnologias utilizadas no desenvolvimento de soluções baseadas em Inteligência Artificial.

## 🎯 Objetivos

- Aplicar conceitos estudados durante a pós-graduação em projetos funcionais.
- Explorar diferentes abordagens de Inteligência Artificial e Machine Learning.
- Desenvolver habilidades de integração de modelos de IA com aplicações e serviços.
- Experimentar ferramentas, frameworks e arquiteturas do ecossistema de IA.
- Documentar decisões técnicas, desafios e aprendizados.
- Construir um portfólio que demonstre a evolução dos conhecimentos adquiridos.

## 🧠 Áreas de estudo

Os projetos poderão abordar diferentes áreas da Engenharia de IA, incluindo:

- **Processamento de Linguagem Natural (NLP):** análise, compreensão e geração de linguagem.
- **Large Language Models (LLMs):** utilização, integração e avaliação de modelos de linguagem.
- **Retrieval-Augmented Generation (RAG):** recuperação de informações para geração de respostas contextualizadas.
- **AI Agents:** desenvolvimento de agentes capazes de utilizar ferramentas e executar fluxos de trabalho.
- **Model Context Protocol (MCP):** integração de modelos de IA com ferramentas, APIs e fontes externas.
- **MLOps e LLMOps:** práticas de desenvolvimento, avaliação, implantação e monitoramento de soluções de IA.

## 📂 Organização do repositório

Os projetos são agrupados por módulo da pós-graduação. Cada um tem seu próprio diretório com código-fonte, testes e README.

```text
.
├── README.md
└── modulo02-integracao-apis-llms/
    ├── 01-smart-model-router-gateway/
    ├── 02-langchain-intro/
    └── 03-medical-appointment/
```

Sempre que aplicável, a documentação individual apresentará:

1. Contexto e objetivo do projeto.
2. Conceitos e tecnologias utilizadas.
3. Arquitetura e decisões técnicas.
4. Instruções de instalação e execução.
5. Resultados, limitações e possíveis melhorias.
6. Principais aprendizados.

## 🚀 Projetos

| Projeto | O que faz | Principais conceitos | Status |
|---|---|---|---|
| [01 · Smart Model Router Gateway](modulo02-integracao-apis-llms/01-smart-model-router-gateway) | API que roteia perguntas para LLMs por latência, preço ou throughput | OpenRouter, fallback de modelos, Fastify | ✅ Concluído |
| [02 · Introdução ao LangGraph](modulo02-integracao-apis-llms/02-langchain-intro) | Grafo de estados que identifica um comando e roteia para o nó certo | LangGraph, StateGraph, arestas condicionais | ✅ Concluído |
| [03 · Agente de Agendamento Médico](modulo02-integracao-apis-llms/03-medical-appointment) | Agente que agenda e cancela consultas a partir de linguagem natural | LangGraph, saída estruturada (Zod), extração de intenção | 🚧 Em andamento |

Novos projetos são adicionados conforme o avanço da pós-graduação.

## 🛠️ Tecnologias e ferramentas

As tecnologias utilizadas poderão variar conforme os requisitos de cada projeto, incluindo:

- **Linguagens:** TypeScript (Node.js) nos projetos atuais; Python previsto para os módulos de ML.
- **IA e Machine Learning:** bibliotecas e frameworks de desenvolvimento e integração de modelos.
- **LLMs:** APIs de modelos de linguagem e ferramentas de orquestração.
- **Dados:** bancos de dados relacionais, NoSQL e vetoriais.
- **Infraestrutura:** Docker, APIs REST e serviços em nuvem.

A escolha das ferramentas será orientada pelos objetivos de aprendizagem e pelas necessidades técnicas de cada implementação.

## 📈 Evolução e aprendizado

Este repositório representa um processo contínuo de aprendizado e experimentação.

Os projetos podem apresentar diferentes níveis de complexidade, desde implementações introdutórias até aplicações que envolvam arquiteturas mais elaboradas.

O foco não está apenas na construção de soluções funcionais, mas também na compreensão dos conceitos, na avaliação de alternativas técnicas e na identificação de limitações e oportunidades de melhoria.

## 🎓 Formação

**Pós-Graduação em Engenharia de Inteligência Artificial**  
Anhanguera — Em andamento

## 📄 Licença

Distribuído sob a licença [MIT](LICENSE).

---

*Repositório acadêmico e experimental, destinado ao estudo e à aplicação prática de conceitos de Engenharia de Inteligência Artificial.*