# Histórico de versões

Documentos públicos da operação exclusiva no Brasil (versão 1).

## 2.0 (agosto/2026)

Revisão completa da política original:

- Correção de declarações que não batiam com o que os apps realmente fazem
- Bases legais LGPD, direitos do titular, sub-processadores (Firebase, AdMob, RevenueCat)
- Transferência internacional e prazos de retenção
- Regras de menores
- Termos de Uso / EULA (não existiam antes)
- Assinatura auto-renovável, premium vitalício com definição jurídica
- Direito de arrependimento (CDC art. 49)
- Foro em Fortaleza/CE, com opção do consumidor pelo foro do domicílio

## 2.0.1 (setembro/2026)

- Removido endereço postal da política pública da v1
- Contato padronizado em `suportccapps@gmail.com`
- Publicação via GitHub Pages

## 2.1 (setembro/2026)

- Backup opcional no Google Drive (Orçamento Fácil e Recibo Pagamento Fácil; outros apps do Desenvolvedor podem adotar o mesmo recurso)
- Escopo `drive.file`, arquivos na conta do usuário, sem backend do Desenvolvedor
- Base legal: consentimento ao conectar a conta Google
- Termos de Uso atualizados para a mesma funcionalidade (versão 1.1)

## 3.0 (11 de dezembro de 2026)

Ativação do anexo de backend (`appendix-backend-master.md`) na pasta Brasil-somente, adaptado à realidade do EstoqueFácil em nuvem:

- Conta opcional (e-mail/senha e/ou Google Sign-In; Apple quando aplicável)
- Backend próprio (`estoquefacil-api` + PostgreSQL) e armazenamento de objetos (ex.: Cloudflare R2)
- Sincronização em nuvem e compartilhamento de lojas/membros
- Exclusão de conta **imediata e irreversível** para organizações/lojas/catálogo de titularidade do usuário (exigência Play / direito ao esquecimento operacional)
- Se o usuário for apenas membro: remove-se o vínculo de acesso; estoque dos proprietários permanece
- SQLite offline no dispositivo **não** é apagado pela exclusão da conta em nuvem
- Retenção residual: logs de segurança (até 12 meses), backups técnicos (até 90 dias), comprovantes de compra (até 5 anos)
- Política e Termos passam a versão **3.0**; textos in-app (C.1–C.4) atualizados

## Publicação (9 de setembro de 2026)

- Política 2.1 e Termos 1.1 publicados em https://cristianwesleyfront.github.io/legal/
- Data de vigência: 9 de setembro de 2026. Última atualização da política: setembro de 2026.

## Publicação prevista (11 de dezembro de 2026)

- Política 3.0 e Termos 3.0 (Brasil-somente) — aguardando revisão jurídica antes do merge / publicação definitiva no GitHub Pages.
