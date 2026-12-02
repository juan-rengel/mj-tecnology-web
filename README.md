# MJ Tecnology Web

Site comercial da MJ Tecnology, independente do projeto NEXORA. A interface combina um carrossel Coverflow com um catálogo de serviços e apresentações para NEXORA e MJ Academy.

## Desenvolvimento local

Use Node.js 24 (versão fixada em `.node-version`) e pnpm 11.25.0 (fixado em `package.json`).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra `http://localhost:3000`.

## Estrutura

- `src/app/` contém início, catálogo, nove detalhes pré-renderizados, contato e página 404.
- `src/components/` contém a navegação responsiva, o carrossel Swiper com indicadores Motion, os cards e as apresentações comerciais.
- `src/config/services.ts` mantém nomes, slugs, tipos de oferta e preços iniciais. Valores em reais são armazenados como centavos inteiros.
- `src/config/navigation.ts` reúne os links principais. `src/config/service-content.ts` mantém descrições, benefícios e modelos conceituais. `src/config/academy.ts` distingue produtos próprios, de parceiros e de afiliados e controla o estado de publicação.
- `src/config/integrations.ts` reserva WhatsApp Business, redes sociais, Kiwify, Meta Pixel, Google Analytics e a apresentação do NEXORA. WhatsApp Business, Facebook e os links confirmados do Sistema IAs estão configurados. Instagram, TikTok, YouTube e e-mail comercial aguardam dados oficiais. Não há carregamento de scripts de rastreamento.
- `src/styles/tokens.css` define a paleta da marca para CSS e Tailwind.
- `tests/` usa o executor nativo do Node para verificar as configurações e os artefatos estáticos.

Os WebP conceituais de 1600 × 900 ficam em `public/visuals/premium/`. Os SVGs pelo slug em `public/visuals/` são os fallbacks. Manrope e Space Grotesk são servidas localmente em WOFF2, com as respectivas licenças OFL em `public/fonts/`. As versões latinas vieram do Fontsource 5.3.0.

## Verificações

Execute `pnpm check` para rodar lint, typecheck estrito, testes de configuração, checagem Prettier, build e testes de exportação. Os scripts também podem ser executados individualmente. Após alterar a oferta comercial, ajuste o catálogo e a expectativa correspondente no teste.

Para testar o build estático no Chromium, rode:

```sh
pnpm exec playwright install chromium
pnpm build
pnpm test:browser
```

Use `PLAYWRIGHT_CHROMIUM_EXECUTABLE` se preferir um Chromium já instalado. Defina `MJ_SCREENSHOTS` para capturar PNGs em um diretório fora do repositório. A suíte cobre oito larguras de tela, gestos, teclado, controles do carrossel, menu móvel e movimento reduzido.

## Cloudflare Pages

Em uma etapa futura, configure o Pages com Node.js 24, pnpm 11.25.0, comando de build `pnpm build` e diretório de saída `out`. O perfil de exportação estática do Next.js gera HTML com `index.html` por rota, página 404 e assets em `out/_next/static/`. As imagens usam a opção `unoptimized` para dispensar o otimizador em tempo de execução. A aplicação pode ser servida por hospedagem estática sem um servidor Next.js.

## Aprovações pendentes

- Identidade tipográfica provisória da MJ Tecnology e nome MJ Academy.
- Nove imagens definitivas para os cards e detalhes, incluindo mockup comercial aprovado do NEXORA e imagem oficial do primeiro curso. Os arquivos SVG existentes são composições originais de referência.
- Revisão do escopo comercial dos serviços e modelos conceituais.
- Canal oficial de atendimento. O Sistema IAs exibe a oferta de acesso por um ano. A descrição, a imagem e o preço continuam fora da vitrine.

O COMANDO 003 aguarda autorização.

## Revisão da dependência Lucide

A exceção de idade mínima para `lucide-react@1.85.0` foi usada na instalação inicial. Na revisão, o SHA-512 do tarball obtido do registro npm coincidiu com o lockfile e com o digest declarado na atestação SLSA do pacote. O commit de origem declarado, `a05d1700c9aad259b076faa696107d303823bec5`, coincide com a tag pública `1.85.0` do repositório oficial `lucide-icons/lucide`. Essa conferência comparou os metadados e o hash do artefato.

A versão ainda estava abaixo da janela padrão de 24 horas do pnpm. Como a fundação não usava recursos exclusivos dessa versão, `1.84.0` foi fixada como alternativa compatível, seu tarball foi conferido contra o lockfile e a exceção foi removida. As demais versões diretas foram preservadas.

## Configuração comercial e publicação

- Em `src/config/brand.ts`, informe o logotipo oficial com dimensões e caminho local e associe o favicon ao símbolo MJ oficial. O PNG recebido no commit `b8e802c` tem 0 bytes e o site usa a marca tipográfica até receber a imagem válida. Para substituir um WebP de 1600 × 900, atualize o arquivo em `public/visuals/premium/` e confirme o caminho do slug em `serviceImages`. O componente carrega o SVG se o WebP falhar.
- Configure `siteIdentity.origin` com a origem HTTPS oficial e `siteIdentity.socialImage` com imagem, texto alternativo e dimensões. As páginas têm títulos e descrições próprios. A origem confirma os endereços canônicos. A imagem de compartilhamento já consta nos metadados com caminho relativo. Configure a origem oficial para o build gerar URLs absolutas para os leitores de compartilhamento, junto com os endereços canônicos.
- Em `src/config/integrations.ts`, inclua apenas o endereço oficial do WhatsApp Business (`wa.me` ou `api.whatsapp.com/send`), os perfis oficiais, a apresentação aprovada do NEXORA e os links da Kiwify aprovados. Os links do site só aparecem quando têm destinos compatíveis. Rastreamento continua desativado.
- Em `src/config/academy.ts`, confirme identificação do produtor, tipo de produto, descrição, imagem e eventual preço. Altere o estado do produto para `published` após aprovação. Associe a página de vendas a `affiliateUrl` e o checkout a `checkoutUrl`. Registre os dois endereços aprovados em `kiwifyAffiliateLinks`, mantendo o parâmetro `afid` de cada link.
- Revise as páginas de privacidade e informações comerciais com a identificação jurídica, dados aplicáveis de registro, canal oficial de atendimento e contato de privacidade confirmados. Valide os detalhes do provedor de hospedagem, o tratamento efetivo de dados e as condições comerciais antes de publicar.
- Os exemplos do portfólio e do NEXORA são ilustrações conceituais. Preserve essa identificação ao substituir os recursos.

O portfólio, a política de privacidade e as informações comerciais são exportados junto com as demais rotas. A suíte Playwright também cobre ampliação de modelos, foco e fechamento, mensagem de orçamento e expansão da vitrine.
