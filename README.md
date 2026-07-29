# Kadja Suerda — Site Institucional

Site em Next.js (App Router) + Tailwind CSS + Framer Motion + Lucide Icons.

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois abra http://localhost:3000

## Como publicar

O jeito mais simples é a [Vercel](https://vercel.com) (criadora do Next.js):
1. Suba este projeto para um repositório no GitHub.
2. Crie uma conta gratuita na Vercel e importe o repositório.
3. A Vercel detecta o Next.js automaticamente e publica sozinha.
4. Depois é só conectar seu domínio próprio (ex: kadjasuerda.com.br) nas configurações do projeto.

## O que editar antes de publicar

Praticamente tudo o que muda com frequência está centralizado em **`lib/constants.ts`**:
- Endereço, telefone, WhatsApp, nota do Google, horário de funcionamento
- Link do Instagram (`instagramUrl`) — está com um valor de exemplo, troque pelo real
- Lista de serviços, diferenciais, depoimentos e equipe

## Onde trocar as imagens

Toda imagem que ainda é um placeholder está marcada com um comentário `TODO:` no código,
por exemplo em `components/Hero.tsx`, `components/About.tsx`, `components/Gallery.tsx` e
`components/Team.tsx`. Recomendado:
1. Colocar os arquivos de imagem dentro da pasta `public/` (ex: `public/fotos/hero.jpg`).
2. Trocar o bloco de placeholder pelo componente `<Image>` do Next.js, como indicado nos comentários.

## Estrutura de pastas

```
app/
  layout.tsx      → fontes, metadata de SEO, dados estruturados (schema.org)
  page.tsx         → monta a página juntando todas as seções
  globals.css      → estilos globais e ajustes de acessibilidade
components/
  Navbar.tsx, Hero.tsx, TrustBar.tsx, About.tsx, Differentials.tsx,
  Services.tsx, Gallery.tsx, Testimonials.tsx, Team.tsx, Location.tsx,
  FinalCTA.tsx, Footer.tsx, WhatsAppFloat.tsx, ScrollToTop.tsx
  Button.tsx, SectionHeading.tsx, RevealOnScroll.tsx  → componentes reutilizáveis
lib/
  constants.ts     → todos os dados e textos do salão em um único lugar
```
