# Studio Vita Pilates - Site DEMO

Site completo para estúdio de Pilates construído com Next.js 15, TypeScript, TailwindCSS e shadcn/ui.

## 🚀 Características

- ✅ Next.js 15 com App Router
- ✅ TypeScript para type safety
- ✅ TailwindCSS para estilização
- ✅ shadcn/ui para componentes reutilizáveis
- ✅ Acessibilidade (WCAG 2.2)
- ✅ SEO otimizado (metadata, JSON-LD, sitemap)
- ✅ Performance otimizada (Core Web Vitals)
- ✅ Responsivo (mobile-first)
- ✅ WhatsApp integrado
- ✅ Google Maps integrado

## 📁 Estrutura do Projeto

```
studio_vita_pilates/
├── app/                    # Páginas (Next.js App Router)
│   ├── layout.tsx         # Layout raiz
│   ├── page.tsx           # Home
│   ├── metodo/            # Página sobre o método
│   ├── aulas/             # Página de tipos de aula
│   ├── horarios/          # Página de horários
│   ├── contato/           # Página de contato
│   ├── sitemap.ts         # Sitemap dinâmico
│   └── robots.ts          # Robots.txt
├── components/
│   ├── alle/              # Componentes específicos do site
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── whatsapp-button.tsx
│   │   └── ...
│   └── ui/                # Componentes UI base (shadcn/ui)
│       ├── button.tsx
│       ├── card.tsx
│       └── ...
├── lib/
│   ├── constants.ts       # ⚙️ PERSONALIZE: Configurações do site
│   ├── content.ts         # ⚙️ PERSONALIZE: Conteúdo do site
│   └── utils.ts           # Utilitários
└── public/
    └── studio-vita-pilates/      # 🖼️ ADICIONE: Imagens do site
```

## 🎨 Personalização

### 1. Informações Básicas (OBRIGATÓRIO)

Edite `lib/constants.ts`:

```typescript
export const SITE_CONFIG = {
  // Altere o número do WhatsApp (formato: 5521999999999)
  whatsapp: "5521999999999",  // ⚠️ IMPORTANTE: Trocar pelo número real

  // Altere o endereço e coordenadas
  address: {
    street: "Rua Exemplo",     // Trocar
    number: "123",             // Trocar
    lat: -22.9035,             // Trocar pelas coordenadas reais
    lng: -43.2096,             // Trocar pelas coordenadas reais
    // ...
  },

  // Altere email e telefone
  email: "contato@studiovitapilates.com.br",  // Trocar
  phone: "(21) 99999-9999",              // Trocar

  // Altere URL do site
  url: "https://studiovitapilates.com.br",     // Trocar
};
```

**Como obter coordenadas do Google Maps:**
1. Acesse [Google Maps](https://maps.google.com)
2. Clique com botão direito no endereço
3. Primeiro número é latitude (lat), segundo é longitude (lng)

### 2. Conteúdo do Site

Edite `lib/content.ts` para personalizar:

- **HERO**: Título, subtítulo e features da página inicial
- **TARGET_AUDIENCE**: Cards de "Para quem é o Pilates"
- **TESTIMONIALS**: Depoimentos de clientes
- **CLASS_TYPES**: Tipos de aula oferecidos
- **SCHEDULE**: Grade de horários
- **FAQ**: Perguntas frequentes
- **METHOD**: Informações sobre o método

### 3. Imagens

Adicione suas imagens em `public/studio-vita-pilates/`:

```
public/studio-vita-pilates/
├── pilates-solo.jpg         # Imagem do Pilates Solo
├── pilates-aparelhos.jpg    # Imagem do Pilates com Aparelhos
├── pilates-funcional.jpg    # Imagem do Pilates Funcional
├── pilates-reabilitacao.jpg # Imagem do Pilates Reabilitação
└── og-image.jpg             # Imagem para compartilhamento social (1200x630px)
```

**Dica:** Use imagens otimizadas (WebP ou AVIF) para melhor performance.

### 4. Favicon (Opcional)

O site já inclui um favicon SVG com as iniciais "AP" em verde. Para personalizar:

**Edite** `app/icon.svg` e `app/apple-icon.svg` para:
- Alterar as iniciais (AP → suas iniciais)
- Mudar a cor de fundo (#22c55e)
- Ou substitua por seus próprios arquivos SVG/PNG

### 5. Cores

Edite `app/globals.css` para alterar a paleta de cores:

```css
:root {
  --primary: 142 76% 36%;  /* Verde/Azul principal */
  /* Ajuste os valores HSL conforme necessário */
}
```

## 🚀 Como Rodar

### Desenvolvimento

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000)

### Produção

```bash
# Build de produção
npm run build

# Rodar em produção
npm start
```

## 📱 WhatsApp

O botão de WhatsApp usa o formato `wa.me`. A mensagem padrão pode ser personalizada em `lib/constants.ts`:

```typescript
whatsappMessage: "Olá! Gostaria de agendar uma avaliação de Pilates.",
```

## 🗺️ Google Maps

Para personalizar o mapa:

1. Atualize as coordenadas em `lib/constants.ts`
2. O iframe será gerado automaticamente

## 🔍 SEO

O site já está otimizado para SEO:

- ✅ Metadata em todas as páginas
- ✅ JSON-LD (LocalBusiness)
- ✅ Sitemap dinâmico
- ✅ Robots.txt
- ✅ Open Graph tags
- ✅ URLs semânticas

**Lembre-se de atualizar:**
- `SITE_CONFIG.url` em `lib/constants.ts`
- Imagem social (`og-image.jpg`) em `public/studio-vita-pilates/`

## ♿ Acessibilidade

O site segue as diretrizes WCAG 2.2:

- ✅ Foco visível em todos os elementos interativos
- ✅ Navegação por teclado
- ✅ Labels descritivos
- ✅ Contraste adequado
- ✅ Estrutura semântica de HTML
- ✅ ARIA labels onde necessário

## 📊 Performance

Para manter boa performance:

- Use imagens otimizadas (Next.js Image otimiza automaticamente)
- Mantenha CSS/JS mínimos
- Evite bibliotecas pesadas
- Teste com Lighthouse

## 🚢 Deploy

### Vercel (Recomendado)

1. Crie conta em [vercel.com](https://vercel.com)
2. Conecte seu repositório Git
3. Deploy automático!

### Netlify

1. Crie conta em [netlify.com](https://netlify.com)
2. Configure build: `npm run build`
3. Pasta de saída: `.next`

## 📝 Checklist de Personalização

Antes de colocar no ar:

- [ ] Trocar número do WhatsApp em `lib/constants.ts`
- [ ] Trocar endereço e coordenadas em `lib/constants.ts`
- [ ] Trocar email e telefone em `lib/constants.ts`
- [ ] Trocar URL do site em `lib/constants.ts`
- [ ] Atualizar horários em `lib/content.ts`
- [ ] Atualizar depoimentos em `lib/content.ts`
- [ ] Atualizar tipos de aula em `lib/content.ts`
- [ ] Atualizar FAQ em `lib/content.ts`
- [ ] Adicionar imagens reais em `public/studio-vita-pilates/`
- [ ] Adicionar imagem social (og-image.jpg)
- [ ] Testar WhatsApp button
- [ ] Testar Google Maps
- [ ] Testar responsividade (mobile, tablet, desktop)
- [ ] Testar acessibilidade (navegação por teclado)
- [ ] Rodar Lighthouse e otimizar

## 🆘 Suporte

Em caso de dúvidas:

1. Leia a documentação do [Next.js](https://nextjs.org/docs)
2. Consulte a documentação do [TailwindCSS](https://tailwindcss.com/docs)
3. Veja componentes em [shadcn/ui](https://ui.shadcn.com)

## 📄 Licença

Este é um projeto DEMO. Personalize e use conforme necessário.

---

**Desenvolvido com ❤️ usando Next.js 15**
