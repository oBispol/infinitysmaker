# Vitrine digital — manicure

Vitrine de apresentação de serviços, sem agendamento e sem formulário. O atendimento é por ordem de chegada.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite (normalmente `http://localhost:5173`).

## Build

```bash
npm run build      # gera a pasta dist/
npm run preview    # serve o build localmente
npm run typecheck
```

## Onde editar o conteúdo

Tudo o que aparece no site está em **`src/content/site.ts`**:

- `businessName` / `shortName` — nome exibido no cabeçalho e rodapé.
- `hero` — título, descrição e foto principal.
- `about` — texto sobre a profissional, formação e experiência.
- `services` — cada item tem nome, descrição e imagem.
- `visit` — endereço, referência, horários e `mapQuery` (usada no mapa e no link de rota).
- `whatsappNumber` — número com DDD. Deixe em branco para o botão ficar desativado.
- `instagramUrl` — link do Instagram (opcional).

## Antes de publicar — dados a preencher

1. Nome real do negócio e da profissional.
2. URL do WhatsApp com DDD em `whatsappNumber`.
3. Endereço completo e `mapQuery` (ex.: "Rua X, 123, Bairro, Cidade - UF").
4. Horários reais de funcionamento.
5. Link do Instagram, se houver.
6. Fotos reais: substitua as imagens de `public/images/` e as URLs de `hero.image` / `about.image` em `site.ts`.

As imagens atuais são ilustrativas e estão marcadas como tal na página.

## Publicar

- **Vercel**: importe o repositório; o `vercel.json` já define Vite, `npm run build` e `dist/`.
- **Netlify**: o `netlify.toml` já define o comando de build e a pasta `dist/`.

## Estrutura

```
src/
├─ App.tsx                 # composição das seções
├─ content/site.ts         # TODO o conteúdo textual e os dados
├─ lib/whatsapp.ts         # monta o link wa.me com mensagem de dúvida
└─ components/             # Header, Hero, OrderNotice, Services, About,
                           # HowItWorks, Visit, Footer, WhatsAppButton
```
