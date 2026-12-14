# Resumo do produto — VENDE+

## Visão
O VENDE+ é um marketplace local para facilitar a descoberta de produtos e o contato entre compradores e vendedores da mesma cidade.

**Frase pública:** Compre e venda na sua cidade.
**Contexto inicial:** Itacoatiara, Amazonas, Brasil.

## Problema
A oferta e a procura locais ficam dispersas em conversas, grupos e publicações de redes sociais. Isso dificulta encontrar anúncios, comparar opções e chegar ao vendedor certo.

O VENDE+ organiza anúncios em um lugar simples, acessível pelo celular, sem tentar substituir a conversa direta entre as pessoas.

## Proposta de valor
- Compradores encontram anúncios locais sem criar conta e iniciam contato com o vendedor.
- Vendedores publicam anúncios com poucos passos e recebem interessados pelo WhatsApp.
- A comunidade encontra e compartilha a oferta local com mais facilidade.

## Fluxos essenciais

### Comprador
1. Acessar o marketplace.
2. Explorar anúncios e categorias.
3. Abrir um anúncio e entender produto, preço e informações disponíveis.
4. Iniciar contato com o vendedor pelo WhatsApp.

Consultar anúncios não deve exigir cadastro.

### Vendedor
1. Abrir o fluxo de publicação.
2. Informar os dados essenciais do produto.
3. Adicionar imagem quando disponível.
4. Informar um meio de contato válido.
5. Publicar e compartilhar o anúncio.

O fluxo deve ser curto, claro e utilizável em celular.

## Requisitos funcionais iniciais
- Listar anúncios publicados e disponíveis.
- Exibir detalhes essenciais de cada anúncio.
- Organizar anúncios por categorias.
- Oferecer busca e filtros úteis.
- Permitir publicação de anúncio por vendedor.
- Permitir contato externo com vendedor via WhatsApp.
- Disponibilizar página pública do vendedor com identificador legível.
- Permitir que o vendedor gerencie seus próprios anúncios, com autenticação adequada.
- Validar e limitar dados recebidos no servidor.

## Requisitos de experiência e qualidade
- Interface mobile-first e responsiva.
- Tema visual escuro como direção inicial; não implementar alternância de tema sem necessidade comprovada.
- Carregamento leve e tolerante a conexões instáveis.
- Mensagens de erro úteis e estados vazios honestos.
- Acessibilidade por teclado, contraste e rótulos compreensíveis.
- Não criar contas falsas ou dados de demonstração na produção.
- Não simular funcionalidades que ainda não existem.

## Limites do MVP
Fora do escopo inicial:
- Pagamento integrado.
- Entrega ou logística própria.
- Carteira, saldo ou split payment.
- Chat interno.
- Aplicativo nativo.
- Recursos sociais que não melhorem diretamente a compra ou a venda.

Esses itens só devem voltar à discussão quando houver evidência de necessidade real.

## Princípio de decisão
Se uma funcionalidade não torna comprar ou vender mais simples, ela precisa justificar claramente seu custo de desenvolvimento, manutenção, risco e atenção do usuário.

## Critérios de sucesso
- Pessoas conseguem encontrar um anúncio relevante.
- Compradores conseguem iniciar contato.
- Vendedores conseguem publicar sem ajuda.
- Páginas funcionam bem em celulares e conexões lentas.
- Erros, spam e anúncios abusivos podem ser tratados.
- O custo operacional permanece sustentável.

Métricas e metas numéricas serão definidas após uma primeira versão utilizável e dados reais.