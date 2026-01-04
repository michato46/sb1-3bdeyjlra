# Jatka Třesov - Webová stránka

Webová prezentace pro masnou prodejnu Jatka Třesov.

## Nasazení na Netlify

### Příprava projektu

Projekt je připraven k nasazení na Netlify. Obsahuje:
- `netlify.toml` - konfigurační soubor pro Netlify
- `public/_redirects` - přesměrování pro SPA routing

### Postup nasazení

#### Možnost 1: Nasazení přes Netlify CLI

1. Nainstalujte Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Přihlaste se k Netlify:
```bash
netlify login
```

3. Vytvořte nový site a nasaďte:
```bash
netlify init
```

4. Nastavte environment proměnné v Netlify dashboardu:
   - Přejděte na Site settings → Environment variables
   - Přidejte tyto proměnné:
     - `VITE_SUPABASE_URL` = `https://ghynayrdbdziohfyqnvp.supabase.co`
     - `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdoeW5heXJkYmR6aW9oZnlxbnZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU3MzczMjIsImV4cCI6MjA4MTMxMzMyMn0.9_xqbdZ9ceeJdkbPVpshZa9uAm8veqLkyGO-A6Gr54U`

5. Nasaďte:
```bash
netlify deploy --prod
```

#### Možnost 2: Nasazení přes Netlify Web UI

1. Přejděte na [netlify.com](https://netlify.com) a přihlaste se
2. Klikněte na "Add new site" → "Import an existing project"
3. Připojte váš Git repozitář (GitHub, GitLab, nebo Bitbucket)
4. Netlify automaticky detekuje nastavení z `netlify.toml`
5. Před nasazením přidejte environment proměnné:
   - Site settings → Environment variables
   - Přidejte `VITE_SUPABASE_URL` a `VITE_SUPABASE_ANON_KEY`
6. Klikněte na "Deploy site"

#### Možnost 3: Manuální nasazení

1. Vytvořte production build:
```bash
npm run build
```

2. Přejděte na [netlify.com](https://netlify.com)
3. Přetáhněte složku `dist` do Netlify drop zone
4. Nastavte environment proměnné v Site settings

### Důležité poznámky

- Ujistěte se, že jsou nastaveny všechny environment proměnné před první build
- `dist` složka je v `.gitignore` a nebude commitována do Git
- Po každé změně kódu je třeba spustit `npm run build` před novým nasazením

## Lokální vývoj

```bash
# Instalace závislostí
npm install

# Spuštění dev serveru
npm run dev

# Build pro produkci
npm run build

# Preview production buildu
npm run preview
```

## Funkce

- Responzivní design
- Kontaktní formulář s ukládáním do Supabase
- Galerie produktů
- Google Maps integrace
- Animace při scrollování
