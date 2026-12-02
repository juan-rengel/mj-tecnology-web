# Orientações do projeto

- Trabalhe apenas em `juan-rengel/mj-tecnology-web`. NEXORA é um produto próprio no catálogo e possui projeto independente.
- Use App Router, TypeScript estrito, Tailwind CSS e pnpm com o lockfile versionado.
- Garanta que novas rotas sejam exportáveis com `output: "export"`. Para parâmetros dinâmicos, gere as páginas com `generateStaticParams`.
- Centralize a identidade visual em `src/styles/tokens.css`, preços em `src/config/services.ts` e canais e IDs públicos em `src/config/integrations.ts`.
- Use somente dados comerciais fornecidos ou aprovados. Mantenha segredos fora do código e rastreamento desativado até autorização.
- Ao implementar a experiência visual, priorize telas móveis, navegação por teclado, foco visível, legibilidade e movimento reduzido.
- Execute `pnpm check` antes de concluir mudanças na fundação.
- Avance para a interface definitiva, push, merge ou deploy somente com autorização.
