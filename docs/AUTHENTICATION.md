# Cadastro e autenticação

## Endpoints
- POST /api/auth/register: cria conta de vendedor pendente e inicia sessão.
- POST /api/auth/login: autentica e cria sessão.
- GET /api/auth/me: retorna dados seguros da conta autenticada ou account: null.
- POST /api/auth/logout: revoga a sessão atual.

## Proteções
- PBKDF2-HMAC-SHA-256, salt aleatório de 16 bytes e 310.000 iterações, via Web Crypto nativa do Workers.
- Token de sessão aleatório de 256 bits; D1 armazena apenas SHA-256 do token.
- Cookie de sessão HttpOnly, Secure, SameSite=Lax, Path=/, validade de 7 dias.
- Verificação de Origin nos POSTs, JSON obrigatório e corpo limitado a 8 KiB.
- Rate limit persistido no D1: 5 tentativas por combinação de IP e identidade em 15 minutos; chave armazenada como HMAC-SHA-256.
- Login não revela se o e-mail existe. Vendedor suspenso não autentica.
- Cadastro público sempre cria papel seller e status pending. Não há endpoint público para ativação ou promoção administrativa.

## Configuração necessária no Cloudflare Pages
1. Criar binding D1 chamado DB, apontando para o banco do ambiente.
2. Cadastrar AUTH_RATE_LIMIT_SECRET como Secret com pelo menos 32 caracteres aleatórios em Preview e Production.
3. Aplicar migrations/0001_initial.sql no banco.

Para desenvolvimento local, usar .dev.vars (nunca versionar). Gere o segredo com openssl rand -base64 48. O cookie Secure requer HTTPS; não remover essa proteção para contornar problemas locais.

## Limitações conhecidas
- Cadastro ainda não confirma e-mail nem WhatsApp.
- Contas novas ficam pendentes; processo administrativo de ativação ainda não existe.
- Não há recuperação de senha, MFA ou gerenciamento de sessões.
- Rate limit em D1 é uma primeira camada e precisa de teste de concorrência/abuso distribuído.
- Endpoints adicionados ao código precisam ser validados com D1 local e no runtime Pages antes de uso real.
