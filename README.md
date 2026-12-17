# React Boilerplate

Startskabelon til React-projekter med TypeScript, styled-components, React Router, react-hook-form og zod.

## Kom i gang

1. Kopiér projektet på en af to måder:

   **Use this template** (opretter et nyt repo på GitHub):
   1. Klik **Use this template** → **Create a new repository** på repoets forside.
   2. Giv det nye repo et navn og klik **Create repository**.
   3. Klon det nye repo:
      ```
      git clone https://github.com/both-both/<nyt-repo>.git
      cd <nyt-repo>
      ```

   **degit** (henter kun filerne lokalt, uden git-historik):
   ```
   npx degit both-both/Boilerplate-React mit-projekt
   cd mit-projekt
   ```
2. Installér pakker:
   ```
   npm install
   ```
3. Opret `.env` ud fra `.env.example`:
   ```
   cp .env.example .env
   ```
4. Start udviklingsserveren:
   ```
   npm run dev
   ```

## Tjekliste til nyt projekt

- [ ] `src/styles/Theme.styled.ts`: farver, skrifttyper og størrelser fra designet
- [ ] `index.html`: `<title>`, `lang="da"` og link til Google Fonts
- [ ] `src/components/layout/ContentWrapper/ContentWrapper.tsx`: `SITE_NAME`
- [ ] `.env`: `VITE_API_URL` til projektets API
- [ ] `src/data/Endpoints.ts`: projektets endpoints
- [ ] `src/router/AppRouter.tsx`: projektets routes
- [ ] `src/components/layout/NavBar/NavBar.tsx`: links i navigationen
- [ ] `public/favicon.svg`: projektets favicon

## Mappestruktur

```
src/
  components/
    elements/     Små genbrugelige dele: Button, Input, Textarea, Label, ErrorText, Container
    layout/       Header, NavBar, Main, Footer, ContentWrapper
    modules/      Sammensatte dele: FormGroup, LoginForm
  data/           Endpoints.ts
  hooks/          useFetch.ts
  pages/          Én mappe pr. side
  router/         AppRouter.tsx
  styles/         Theme, Global, mixins, elements, styled.d.ts
```

## Komponenter

Hver komponent har sin egen mappe med tre filer:

```
Button/
  Button.tsx          Komponenten
  Button.styled.ts    Styling
  Button.types.ts     Props
```

- Styled-komponenter hedder `XStyled`, fx `ButtonStyled`.
- Props, der kun bruges til styling, starter med `$`, fx `$variant`.
- Theme bruges i styled-filer med `${({ theme }) => theme.color.primary}`.

### Button

```tsx
<Button>Gem</Button>
<Button variant="secondary">Annuller</Button>
<Button type="submit">Send</Button>
```

### Container

```tsx
<Container>...</Container>                   {/* max contentWidth fra theme */}
<Container maxWidth="400px">...</Container>
<Container as="section">...</Container>
```

### ContentWrapper

Bruges som yderste element på hver side. Sætter titel, description og overskrift.

```tsx
<ContentWrapper title="Om" description="Læs mere om os" heading="Om">
  ...
</ContentWrapper>
```

Sider, der ikke skal i søgeresultater, får `noIndex`:

```tsx
<ContentWrapper title="Siden findes ikke" description="..." noIndex>
```

## Formularer

Se `components/modules/LoginForm` for et komplet eksempel.

1. Lav et zod-schema i `X.types.ts` og brug `z.infer` til typen.
2. Brug `useForm` med `zodResolver` og `defaultValues`.
3. Sæt `noValidate` på `<form>`, så zod står for valideringen i stedet for browseren.
4. Byg hvert felt med `FormGroup`, `Label`, `Input` og `ErrorText`:

```tsx
<FormGroup>
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" {...register("email")} />
  {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
</FormGroup>
```

## Hente data

```tsx
const { data, isLoading, error } = useFetch<Poster[]>(endpoints.posters);
```

`useFetch(url, method, body, token, trigger)`:

- `method`: `"GET"` (standard), `"POST"`, `"PUT"` eller `"DELETE"`
- `body`: JSON-streng, fx `JSON.stringify(data)`
- `token`: sendes som `Authorization: Bearer <token>`
- `trigger`: tæl op for at hente data igen

## Scripts

| Kommando          | Gør                                      |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Starter udviklingsserveren               |
| `npm run build`   | Tjekker TypeScript og bygger til `dist/` |
| `npm run preview` | Viser den byggede version lokalt         |
| `npm run lint`    | Kører ESLint                             |
