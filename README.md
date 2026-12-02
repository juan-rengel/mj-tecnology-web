# MJ Tecnology Web

Fundação técnica do site comercial da MJ Tecnology, independente do projeto NEXORA.

## Desenvolvimento local

Use Node.js 24 (versão fixada em `.node-version`) e pnpm 11.25.0 (fixado em `package.json`).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra `http://localhost:3000`.

## Estrutura

- `src/app/` contém o App Router com início, catálogo, nove detalhes pré-renderizados e página 404.
- `src/components/` contém a navegação compartilhada. A estrutura usa HTML semântico, foco visível e atalho para o conteúdo.
- `src/config/services.ts` mantém nomes, slugs, tipos de oferta e preços iniciais. Valores em reais são armazenados como centavos inteiros.
- `src/config/navigation.ts` reúne os links principais e gera caminhos dos detalhes.
- `src/config/integrations.ts` reserva WhatsApp Business, redes sociais, Kiwify, Meta Pixel, Google Analytics e a apresentação do NEXORA. Os campos estão vazios e nenhum script de rastreamento é carregado.
- `src/styles/tokens.css` define a paleta da marca para CSS e Tailwind.
- `tests/` usa o executor nativo do Node para verificar as configurações e os artefatos estáticos.

Motion, Swiper e Lucide React estão disponíveis para a etapa visual. As rotas atuais servem para validar a fundação do catálogo.

## Verificações

Execute `pnpm check` para rodar lint, typecheck estrito, testes de configuração, checagem Prettier, build e testes de exportação. Os scripts também podem ser executados individualmente. Após alterar a oferta comercial, ajuste o catálogo e a expectativa correspondente no teste.

## Cloudflare Pages

Em uma etapa futura, configure o Pages com Node.js 24, pnpm 11.25.0, comando de build `pnpm build` e diretório de saída `out`. O perfil de exportação estática do Next.js gera HTML com `index.html` por rota, página 404 e assets em `out/_next/static/`. As imagens usam a opção `unoptimized` para dispensar o otimizador em tempo de execução. A aplicação pode ser servida por hospedagem estática sem um servidor Next.js.

## COMANDO 002

Após autorização, evoluir o catálogo para a experiência comercial mobile first. Implementar imagens aprovadas, carrossel Swiper com perspectiva e destaque central, navegação por gestos, setas e teclado, e transições Motion compatíveis com movimento reduzido. Preencher detalhes, benefícios, modelos e chamada para orçamento com conteúdo e canais comerciais aprovados.

## Revisão da dependência Lucide

A exceção de idade mínima para `lucide-react@1.85.0` foi usada na instalação inicial. Na revisão, o SHA-512 do tarball obtido do registro npm coincidiu com o lockfile e com o digest declarado na atestação SLSA do pacote. O commit de origem declarado, `a05d1700c9aad259b076faa696107d303823bec5`, coincide com a tag pública `1.85.0` do repositório oficial `lucide-icons/lucide`. Essa conferência comparou os metadados e o hash do artefato.

A versão ainda estava abaixo da janela padrão de 24 horas do pnpm. Como a fundação não usava recursos exclusivos dessa versão, `1.84.0` foi fixada como alternativa compatível, seu tarball foi conferido contra o lockfile e a exceção foi removida. As demais versões diretas foram preservadas.
