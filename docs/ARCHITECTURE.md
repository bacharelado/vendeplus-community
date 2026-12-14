# Arquitetura — direção inicial

## Status
**Proposta inicial, ainda não implementada.** As escolhas abaixo são pontos de partida e devem ser validadas com um protótipo mínimo e testes.

## Direção considerada
- Front-end: React + TypeScript + Vite.
- Hospedagem e funções de servidor: Cloudflare Pages / Pages Functions.
- Banco relacional: Cloudflare D1.
- Imagens: avaliar armazenamento externo com plano gratuito e limites claros; não assumir contratação de R2 ou Cloudflare Images.
- Contato: link externo para WhatsApp, sem chat interno.

## Princípios arquiteturais
1. **Servidor como autoridade:** validações, permissões, limites e regras críticas não dependem apenas do navegador.
2. **Menor superfície:** poucas dependências e poucos serviços externos.
3. **Sem segredos no cliente:** credenciais e chaves privadas nunca entram no bundle público.
4. **Privacidade por padrão:** coletar e reter somente os dados necessários.
5. **Evolução incremental:** começar pelo fluxo completo de anúncio e contato.
6. **Falha segura:** erros de validação, autorização ou persistência não devem resultar em publicação parcial.
7. **Observabilidade proporcional:** registrar falhas sem despejar dados pessoais nos logs.

## Domínios iniciais
- Catálogo: consulta e apresentação de anúncios.
- Anúncios: criação, edição, publicação, expiração e remoção.
- Vendedores: identidade pública e autorização para gerenciar anúncios.
- Mídia: validação, armazenamento e entrega de imagens.
- Moderação: denúncia, remoção e prevenção de abuso.

## Segurança e dados
Antes de implementar, especificar:
- modelo de identidade e autenticação de vendedores;
- autorização por proprietário em todas as operações de escrita;
- validação de entrada no servidor e limites de tamanho;
- proteção contra spam, abuso e enumeração;
- política de retenção e exclusão de dados;
- política de conteúdo e moderação;
- tratamento seguro de URLs e uploads;
- cabeçalhos de segurança e configuração de CORS;
- estratégia de backup e recuperação do banco.

## Decisões ainda abertas
- método de autenticação de vendedores;
- limites e regras de expiração de anúncios;
- política de imagens e fornecedor;
- estratégia de rate limiting;
- mecanismo de moderação e denúncias;
- ambientes local, preview e produção;
- licença de código e auditoria de dependências e ativos.

Nenhuma decisão deve ser apresentada como implementada até existir código e teste que a comprovem.