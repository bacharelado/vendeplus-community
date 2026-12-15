# VENDE+ Community

**Compre e venda na sua cidade.**

Marketplace comunitário de código aberto, pensado para cidades pequenas do interior do Brasil — começando por Itacoatiara, Amazonas. A ideia é simples: quem vende na cidade anuncia sem custo, quem compra encontra o anúncio e conversa direto com o vendedor pelo WhatsApp. Sem intermediário de pagamento, sem entrega pela plataforma, sem cadastro para comprar.

> **Estado atual: em formação.** Este repositório nasceu em dezembro de 2026 e está nos primeiros passos. Ainda não há comunidade de contribuidores, usuários reais nesta implementação nem versão pública no ar. O que existe hoje é a fundação: autenticação de vendedores, schema do banco, testes e documentação de produto/arquitetura/segurança. Contribuições são bem-vindas justamente porque o projeto está começando — mas ninguém deve esperar um produto pronto.

## Por que isso existe

Em cidades como Itacoatiara, grande parte do comércio local acontece em grupos de WhatsApp e redes sociais: anúncios se perdem, não há busca organizada e quem vende depende de algoritmo de plataforma grande. Um marketplace local, leve e aberto pode organizar essa vitrine sem tirar a negociação de onde ela já acontece — a conversa direta entre comprador e vendedor.

## Princípios

- **Simplicidade primeiro:** toda funcionalidade precisa reduzir o esforço de comprar ou vender, ou justificar claramente sua existência.
- **Mobile-first:** funciona bem em celulares simples e conexões limitadas.
- **Contato direto:** o interesse num anúncio leva o comprador ao WhatsApp do vendedor.
- **Comprador sem conta:** consultar anúncios não exige cadastro.
- **Custo operacional zero ou mínimo:** arquitetura pensada para rodar em planos gratuitos (Cloudflare Pages + D1) enquanto o projeto é pequeno.
- **Privacidade e segurança:** coletar o mínimo necessário; senhas com hash forte; sessões revogáveis; nada de dados de pagamento.

## O que já existe neste repositório

- Aplicação web React + TypeScript + Vite (tela inicial do marketplace).
- Funções de servidor na Cloudflare Pages: cadastro, login, logout e sessão atual de vendedores (`functions/api/auth/`), com utilitários compartilhados de autenticação (`functions/_shared/auth.ts`, PBKDF2 via Web Crypto).
- Schema inicial do banco D1 (`migrations/0001_initial.sql`) com testes automatizados de schema (`tests/schema_test.py`).
- CI no GitHub Actions: testes de schema, typecheck e build a cada push/PR na `main`.
- Documentação: [resumo do produto](docs/PRODUCT_BRIEF.md), [arquitetura](docs/ARCHITECTURE.md), [autenticação](docs/AUTHENTICATION.md), [modelo de segurança](docs/SECURITY_MODEL.md) e [roadmap](docs/ROADMAP.md).

## O que ainda não existe

- Publicação e listagem de anúncios de ponta a ponta nesta implementação.
- Deploy público desta versão comunitária.
- Comunidade de contribuidores (você pode ser a primeira pessoa).
- Licença de código aberto definida (ver abaixo).

## Como rodar localmente

Pré-requisitos: Node.js 22+ e Python 3 (para os testes de schema).

```bash
npm install
npm run dev        # desenvolvimento (Vite)
npm run build      # typecheck + build de produção
python3 tests/schema_test.py   # testes do schema D1
```

O binding do banco D1 para as Pages Functions está em preparação (ver PRs abertas); sem ele, os endpoints de autenticação não persistem dados localmente.

## Como contribuir

Leia [CONTRIBUTING.md](CONTRIBUTING.md) e [SECURITY.md](SECURITY.md) antes de abrir issue ou PR. Resumo:

1. Abra uma issue descrevendo o problema ou a proposta antes de mudanças grandes.
2. Mudanças em autenticação, permissões ou dados exigem testes de autorização.
3. Não declare testes como executados se não foram executados — diga o que rodou e o resultado.
4. Nunca commite segredos, `.env` ou dados reais de pessoas; use fixtures fictícias.

## Licença — decisão pendente

A licença ainda **não** foi definida. A direção considerada pelo mantenedor é a **AGPL-3.0** (a mesma estudada para o projeto irmão), por proteger o caráter comunitário de um marketplace que roda como serviço — mas isso é uma decisão em aberto, não um fato. Até o arquivo `LICENSE` existir neste repositório, **não assuma** que o código está licenciado para reutilização.

## Mantenedor

Projeto mantido por [@bacharelado](https://github.com/bacharelado) (Hélio Tavares Lima), estudante do Bacharelado em Inteligência Artificial da UEA em Itacoatiara-AM. É um projeto de aprendizado e construção pública, feito com apoio de ferramentas de IA e revisão humana — sem clientes, sem receita e sem promessas além do código que está aqui.
