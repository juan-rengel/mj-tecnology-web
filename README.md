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
- `src/config/integrations.ts` reserva WhatsApp Business, redes sociais, Kiwify, Meta Pixel, Google Analytics e a apresentação do NEXORA. WhatsApp Business, Instagram, Facebook e os links confirmados do Sistema IAs estão configurados. TikTok, YouTube e e-mail comercial aguardam dados oficiais. Não há carregamento de scripts de rastreamento.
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

Use `PLAYWRIGHT_CHROMIUM_EXECUTABLE` se preferir um Chromium já instalado. Defina `MJ_SCREENSHOTS` para capturar PNGs em um diretório fora do repositório. A suíte cobre oito larguras de tela, gestos, teclado, controles do carrossel, menu móvel e movimento reduzido. Opcionalmente, aponte `MJ_AXE_SCRIPT` para um arquivo local `axe.min.js` para executar a auditoria automatizada nas larguras mobile, tablet e desktop.

## Cloudflare Pages

A publicação oficial depende de autorização posterior, do domínio HTTPS confirmado e da revisão das páginas de privacidade e informações comerciais. A origem pretendida é `https://mj-tecnology.pages.dev`, sujeita à disponibilidade. Ela ainda não é a origem oficial.

Enquanto `publication.legalApproved` em `src/config/business.ts` estiver falso, o build gerenciado da Cloudflare Pages falha. O build local continua disponível para revisão, com `noindex`, sitemap vazio e sem canônicas, mesmo se `SITE_ORIGIN` estiver definida. Não envie `out` manualmente enquanto a publicação estiver bloqueada. [Variáveis do build no Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/)

1. Após autorização, envie a branch revisada ao GitHub. No Cloudflare Pages, crie um projeto conectado a `juan-rengel/mj-tecnology-web`. Escolha como branch de produção a referência aprovada para publicação.
2. Selecione **Next.js (Static HTML Export)**. Use a raiz do repositório, o comando `pnpm build` e a saída `out`.
3. Na imagem de build v3, configure `NODE_VERSION=24.22.3` e `PNPM_VERSION=11.25.0`. Mantenha a instalação de dependências do Pages habilitada. A versão de Node também está fixada em `.node-version`, e o pnpm em `package.json`.
4. Configure `SITE_ORIGIN` no build de produção com somente a origem HTTPS oficial. Associe o domínio em **Custom domains**. Um build sem essa configuração gera sitemap vazio, evita a indexação via `robots.txt` e mantém o Open Graph com caminho local.
5. Após o deploy autorizado, abra diretamente uma página de serviço e uma URL inexistente. Confirme HTTP 404, navegação interna e botões de orçamento. Confira ainda `robots.txt`, `sitemap.xml`, favicon, canônicas, Open Graph e cabeçalhos no domínio final.

A exportação usa HTML por rota, `404.html` e assets estáticos. Os arquivos `__next.*.txt` e `index.txt` fazem parte da navegação do App Router. O arquivo `public/_headers` é copiado para `out/_headers` e lido pelo Pages. Node e pnpm são usados no build. A hospedagem usa apenas os arquivos em `out`.

[Guia de exportação estática](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) · [Imagem de build](https://developers.cloudflare.com/pages/configuration/build-image/) · [Cabeçalhos do Pages](https://developers.cloudflare.com/pages/configuration/headers/)

## Pendências de produção

- **Domínio oficial.** Configure a origem HTTPS para habilitar indexação, sitemap e URLs absolutas de compartilhamento.
- **Privacidade e identificação comercial.** O responsável, o município, a modalidade do atendimento e o WhatsApp de privacidade estão registrados. Confirme com o responsável quais dados cadastrais e endereços precisam ser divulgados para a operação, além das bases legais aplicáveis, critérios de retenção e compartilhamentos efetivos. Guarde documentos e comprovantes em um canal privado e restrito, fora do Git e do build estático. Submeta qualquer dado obrigatório para exibição a uma aprovação específica antes de incorporá-lo à interface. As duas páginas estão identificadas como versões em revisão e permanecem fora do sitemap e com `noindex` até a aprovação do conteúdo. [LGPD, art. 9º](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html) · [Decreto 7.962/2013, art. 2º](https://legis.senado.gov.br/norma/413161/publicacao/15762397)
- **Opcionais.** TikTok, YouTube e e-mail comercial permanecem ocultos. O Sistema IAs exibe a oferta de um ano. O preço é consultado na Kiwify.

## Revisão da dependência Lucide

A exceção de idade mínima para `lucide-react@1.85.0` foi usada na instalação inicial. Na revisão, o SHA-512 do tarball obtido do registro npm coincidiu com o lockfile e com o digest declarado na atestação SLSA do pacote. O commit de origem declarado, `a05d1700c9aad259b076faa696107d303823bec5`, coincide com a tag pública `1.85.0` do repositório oficial `lucide-icons/lucide`. Essa conferência comparou os metadados e o hash do artefato.

A versão ainda estava abaixo da janela padrão de 24 horas do pnpm. Como a fundação não usava recursos exclusivos dessa versão, `1.84.0` foi fixada como alternativa compatível, seu tarball foi conferido contra o lockfile e a exceção foi removida. As demais versões diretas foram preservadas.

## Configuração comercial e publicação

- Em `src/config/brand.ts`, o PNG oficial de 1672 × 941 vem do commit `a186cf4`. O cabeçalho usa um WebP de 336 × 189 com o PNG oficial como fallback. O favicon transparente de 64 × 64 usa o recorte do símbolo MJ. Para substituir um WebP de 1600 × 900, atualize o arquivo em `public/visuals/premium/` e confirme o caminho do slug em `serviceImages`. O componente carrega o SVG se o WebP falhar.
- A imagem, o texto alternativo e as dimensões de compartilhamento ficam em `siteIdentity.socialImage`. As páginas têm títulos e descrições próprios. A origem confirma os endereços canônicos. A imagem de compartilhamento já consta nos metadados com caminho relativo. Defina `SITE_ORIGIN` no build para gerar URLs absolutas de compartilhamento e endereços canônicos.
- Em `src/config/integrations.ts`, inclua apenas o endereço oficial do WhatsApp Business (`wa.me` ou `api.whatsapp.com/send`), os perfis oficiais, a apresentação aprovada do NEXORA e os links da Kiwify aprovados. Os links do site só aparecem quando têm destinos compatíveis. Rastreamento continua desativado.
- Em `src/config/academy.ts`, confirme identificação do produtor, tipo de produto, descrição, imagem e eventual preço. Altere o estado do produto para `published` após aprovação. Associe a página de vendas a `affiliateUrl` e o checkout a `checkoutUrl`. Registre os dois endereços aprovados em `kiwifyAffiliateLinks`, mantendo o parâmetro `afid` de cada link.
- Revise as páginas de privacidade e informações comerciais com a identificação jurídica, dados aplicáveis de registro, canal oficial de atendimento e contato de privacidade confirmados. Valide os detalhes do provedor de hospedagem, o tratamento efetivo de dados e as condições comerciais antes de publicar.
- Os exemplos do portfólio e do NEXORA são ilustrações conceituais. Preserve essa identificação ao substituir os recursos.

O portfólio, a política de privacidade e as informações comerciais são exportados junto com as demais rotas. A suíte Playwright também cobre ampliação de modelos, foco e fechamento, mensagem de orçamento e expansão da vitrine.
