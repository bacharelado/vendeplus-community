# Modelo de segurança — primeira versão

## Estado
Decisões de projeto para orientar a implementação. **Não significam que autenticação, moderação ou controles já estejam implementados.**

## Identidade e acesso
- Navegar, pesquisar, abrir anúncios e iniciar contato não exige conta.
- Somente vendedor autenticado pode criar anúncios e administrar os próprios anúncios/perfil.
- Toda autorização é verificada no servidor. O identificador do vendedor nunca é aceito do corpo da requisição como prova de propriedade.
- Papel administrativo é atribuído apenas por operação controlada no banco/ambiente confiável; cadastro público sempre cria papel `seller`.
- Vendedor suspenso não pode iniciar sessão nem executar operações de escrita.
- Não haverá senha padrão, endpoint de autopromoção ou conta administrativa pré-criada.

## Senhas e sessões
- Senhas: mínimo de 8 e máximo de 128 caracteres; armazenar somente hash forte com salt individual. A implementação deverá escolher algoritmo e parâmetros compatíveis com Cloudflare Workers e testá-los antes de fechar o contrato.
- Sessão: token criptograficamente aleatório, enviado apenas em cookie `HttpOnly; Secure; SameSite=Lax; Path=/` com prefixo `__Host-`; banco guarda somente hash do token.
- Expiração definida, logout revoga a sessão no banco e mudança de senha revoga as demais sessões.
- Não guardar senha ou token em localStorage/sessionStorage.
- Respostas de autenticação e dados privados usam `Cache-Control: no-store`.

## Escritas e validação
- Mutação exige método/Content-Type esperados, origem permitida e limite de tamanho do corpo.
- Validar tipo, tamanho, enumerações, preço inteiro em centavos e URL HTTPS no servidor.
- Usar consultas SQL parametrizadas.
- Verificar propriedade em toda leitura privada e toda mutação de anúncio.
- Operações de criação devem ser idempotentes para evitar duplicação em reenvios por conexão instável.
- Limitar tentativas de login, cadastro, publicação e denúncias. Guardar chaves de rate limit como hashes, nunca IP/e-mail em texto puro no campo de chave.
- Limitar quantidade de anúncios ativos por vendedor; o número final será confirmado antes da implementação e documentado em teste.

## Estados e moderação
- Estados de anúncio: `pending`, `published`, `paused`, `sold`, `rejected`, `removed`.
- Somente `published` aparece no catálogo público, e somente se o vendedor estiver ativo.
- Transições são validadas no servidor; vendedor só altera anúncios próprios e não pode aprovar a própria publicação.
- Denúncias não removem conteúdo automaticamente. A administração registra a decisão e seu autor.
- Não apresentar vendedor como verificado sem processo real de verificação.

## Privacidade e operação
- Coletar apenas os dados necessários para conta, anúncio e contato.
- Não expor e-mail, hash de senha, token, chaves ou dados internos em APIs públicas/logs.
- Definir política de retenção, exclusão de conta, denúncias e backups antes do lançamento real.
- Segredos ficam em variáveis/secret bindings do ambiente, nunca no repositório ou bundle do navegador.
- Preview e produção usam bancos separados. Migração de produção exige revisão, backup verificado e aprovação explícita.
- Nenhum serviço pago ou gasto novo será ativado sem autorização.

## Critérios mínimos de aceite
1. Visitante consegue consultar o catálogo sem sessão.
2. Visitante não consegue criar, editar, pausar ou remover anúncio.
3. Vendedor A não consegue ler dados privados nem alterar anúncio do vendedor B.
4. Alterar `seller_id`, `role` ou `status` no corpo não concede privilégios.
5. Sessão ausente, inválida, expirada ou revogada não autoriza escrita.
6. Vendedor suspenso perde acesso de escrita e sessão.
7. Conteúdo inválido, preço inválido e corpo excessivo são recusados no servidor.
8. Reenvio da mesma solicitação não cria anúncio duplicado.
9. Anúncio pendente/pausado/vendido/removido não aparece no catálogo público.
10. Usuário comum recebe 403 em qualquer rota administrativa.

## Referência de aprendizado
O repositório anterior documenta experiência com hash de senha, cookie de sessão protegido, rate limiting persistido e autorização por proprietário. Este documento registra uma especificação independente; não declara que esses controles já foram implementados neste repositório.
