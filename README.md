# Nutricionista Izabel Campos — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Izabel Campos**, nutricionista materno-infantil, clínica e esportiva em Esteio/RS, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (mesma estrutura, classes e fontes Newsreader + DM Sans dos sites da [Lenara Limberger](https://github.com/studiotche/nutricionista-lenara-limberger), [Talia Guimarães](https://github.com/studiotche/nutricionista-talia-guimaraes), [Caroline Piacheski](https://github.com/studiotche/nutricionista-caroline-piacheski) e [Beatriz Oliveira](https://github.com/studiotche/nutricionista-beatriz-oliveira)), com a paleta do logo dela: verde-oliva do monograma "IC" (`#5F6C5A`; `#47523F` nos blocos escuros) e o rosé da balança e das letras (`#D4ABA4`; `#E3BDB6` sobre o verde e o rosé fechado `#8A5048` nas etiquetas, para ter contraste), sobre um fundo off-white rosado (`#FBF6F3`).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Consultório Nutricionista Izabel Campos"): endereço, telefone, horários, acessibilidade, formas de pagamento, nota 5,0 (27 avaliações), depoimentos, o logo e a foto dela no consultório.
- Instagram [@nutri.izabelcampos](https://www.instagram.com/nutri.izabelcampos/): bio (materno-infantil, clínica e esportiva, "emagrecimento sem neuras", mãe da Lívia), WhatsApp e Threads.

## Logo

Vetorizado a partir do logo em alta do perfil do Google: o monograma (C em verde, I com a balança e o bastão com a serpente em rosé) foi traçado; "IZABEL CAMPOS" e "NUTRICIONISTA" foram recompostos em Cinzel, a fonte mais próxima da original. Versão horizontal no cabeçalho, branca no rodapé e o logo circular completo na galeria e na prévia de link. Se ela tiver os arquivos originais do logo, vale substituir.

## Imagens que mudam por cliente

Em `public/assets/images/`:

| Imagem | Arquivo | Tamanho | Origem |
| --- | --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-izabel-campos.webp` · `hero-mobile-izabel-campos.webp` | 1920×1000 · 800×850 (recorte centrado nela) | Foto dela com o monograma ao fundo, enviada pelo estúdio |
| Prévia de link (Open Graph) | `og-izabel-campos.webp` | 1200×630 | Hero |
| Sobre a profissional | `sobre-izabel-campos.webp` | 920×1200 (ampliada de um original de 506×506) | Foto dela com o adipômetro, enviada pelo estúdio |
| Galeria (ela) | `consultorio-izabel-campos.webp` | 1160×760 | Mesma foto, do rosto aos ombros |
| Galeria (logo) | `logo-consultorio-izabel-campos.webp` | 1160×760 | Logo circular vetorizado |
| Favicon | `favicon-izabel-campos.webp` | 256×256 | Monograma do logo |

A foto é de **Fernanda Fernandes, Fotógrafa de Família** (a assinatura dela fica fora dos recortes). Vale confirmar o crédito e o uso com a profissional.

## Pendências antes da publicação definitiva

- Confirmar o número do **CRN** (campo `crn`, hoje vazio: fica de fora do rodapé e do Schema).
- Confirmar se atende **online** e um **e-mail** de contato.
- Fotos: o site usa uma única foto dela (a do Google), em recortes diferentes. Mais fotos do ensaio ou do consultório deixariam o site mais variado.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main`.
