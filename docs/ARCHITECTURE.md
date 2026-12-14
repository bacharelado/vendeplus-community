# Arquitetura — direção inicial

## Estado
Proposta técnica em evolução. A estrutura visual e o endpoint de saúde existem; catálogo, autenticação, persistência de anúncios e mídia ainda não estão implementados.

## Stack
- Front-end: React + TypeScript + Vite.
- Backend: Cloudflare Pages Functions.
- Banco relacional: Cloudflare D1, com migrações SQL versionadas.
- Imagens: fornecedor ainda não definido; manter a primeira etapa compatível com URL HTTPS e não assumir R2/Cloudflare Images pagos.
- Contato: link externo para WhatsApp.

## Domínios
- Catálogo público: busca, categorias, detalhe e paginação.
- Vendedores: conta privada e perfil público.
- Anúncios: criação, edição, pausa, venda, remoção e moderação.
- Sessões: autenticação, revogação e expiração.
- Denúncias: registro e fila administrativa.
- Mídia: etapa posterior, após fechar fornecedor, validação e limites.

## Modelo de dados
A primeira migração em `migrations/0001_initial.sql` define vendedores, contas, perfis, sessões, anúncios, idempotência, eventos, denúncias e limites de tentativa. Bairro é texto livre limitado, pois a operação cobre todos os bairros de Itacoatiara. Preços são armazenados em centavos inteiros; serviço pode não informar preço.

## Autenticação e autorização
Ver `SECURITY_MODEL.md`. Visitantes não precisam de conta. Escritas exigem sessão válida e verificação de propriedade no servidor. Cadastro público nunca pode definir papel administrativo.

## Ambientes
- Desenvolvimento local: Vite + ambiente local compatível com Pages Functions/D1.
- Preview: banco D1 isolado.
- Produção: banco separado; nenhuma migração ou publicação sem aprovação explícita e plano de reversão.

## Decisões pendentes
- Algoritmo/parâmetros de hash de senha compatíveis com runtime Cloudflare.
- Política de confirmação de WhatsApp e ativação de vendedor.
- Limite de anúncios ativos e regras finais de expiração.
- Serviço de imagens gratuito e suas cotas.
- Política de privacidade, retenção e exclusão.
- Procedimento operacional para criar/recuperar acesso administrativo.
