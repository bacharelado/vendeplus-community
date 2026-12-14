# Segurança

A segurança de compradores e vendedores é parte essencial do VENDE+.

## Reportar uma vulnerabilidade
Não publique credenciais, dados pessoais ou detalhes exploráveis de uma vulnerabilidade em uma issue pública.

Até existir um canal privado de segurança formalmente configurado para este projeto, use os recursos privados de reporte de vulnerabilidade do GitHub, se estiverem habilitados no repositório. Caso contrário, abra uma issue sem detalhes sensíveis solicitando um canal privado.

## Escopo prioritário
- autenticação e autorização de vendedores;
- acesso indevido e alteração de anúncios de terceiros;
- exposição de dados pessoais;
- validação de conteúdo e uploads;
- spam, abuso e automação;
- configuração de banco, funções e segredos;
- dependências vulneráveis e cadeia de fornecimento.

## Práticas obrigatórias
- Nunca enviar segredos para o Git.
- Nunca colocar chaves privadas no front-end.
- Validar entradas no servidor.
- Aplicar autorização em cada operação de escrita.
- Minimizar dados pessoais em logs.
- Corrigir vulnerabilidades antes de publicar funcionalidades afetadas.

A política será atualizada quando houver um canal de contato de segurança dedicado.