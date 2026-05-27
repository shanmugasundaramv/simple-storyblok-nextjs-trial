# Next.js + Storyblok Basics (Beginner Demo)

This project is intentionally simple so you can learn:

- How Storyblok content is fetched in Next.js App Router.
- How a homepage (`/`) is fetched by slug (`home`).
- How dynamic slug routes (`/[slug]`) work.
- How Storyblok **Blocks** and **Stories** fit together.

## 1) Install and run

```bash
npm install
npm run dev
```

Open: http://localhost:3000

## 2) Environment variable setup

Create a file named `.env.local` in the project root:

```bash
STORYBLOK_PREVIEW_TOKEN=your_storyblok_preview_token_here
```

Use the **Preview Token** while learning so draft content is visible.

## 3) Storyblok dashboard setup (step-by-step)

### A) Create a space

1. Sign in at https://www.storyblok.com
2. Create a **new space** (any name is fine).

### B) Create one minimal Block (Component)

1. Go to **Block Library** (or Components).
2. Click **Create new**.
3. Name it: `page`.
4. Add fields:
   - `title` (Text)
   - `description` (Textarea)
5. Save the component.

### C) Create Stories

Create these stories, all using component `page`:

1. **Home Story**
   - Name: `Home`
   - Slug: `home`
   - Content:
     - title: `Welcome to Storyblok + Next.js`
     - description: `This is the home page from Storyblok.`

2. **About Story**
   - Name: `About`
   - Slug: `about`
   - Content:
     - title: `About Us`
     - description: `This page is loaded from /about using dynamic slug routing.`

3. **Contact Story**
   - Name: `Contact`
   - Slug: `contact`
   - Content:
     - title: `Contact`
     - description: `This page is loaded from /contact using the same dynamic page file.`

### D) Publish content

After editing each story, click **Publish**.

### E) Get API token

1. Go to **Settings → Access Tokens** in your Storyblok space.
2. Copy the **Preview token**.
3. Paste it into `.env.local` as `STORYBLOK_PREVIEW_TOKEN`.

## 4) What are Blocks and Stories?

- **Block** (component): a reusable content schema (fields and structure).  
  Example here: `page` block with `title` and `description`.
- **Story**: an actual content entry using one block schema.  
  Example here: `home`, `about`, and `contact` stories, each using `page`.

Think of it like:

- Block = template/shape
- Story = actual filled data

## 5) URL mapping in this project

- `/` fetches Storyblok story with slug `home`.
- `/about` fetches story with slug `about`.
- `/contact` fetches story with slug `contact`.
- Any unknown slug triggers Next.js not found page.

## 6) Minimal project structure

```text
app/
  [slug]/
    page.js           # Dynamic route: /about, /contact, etc.
  globals.css         # Minimal styling
  layout.js           # Shared layout + links
  not-found.js        # Friendly 404 page
  page.js             # Home route, fetches slug "home"
components/
  PageBlock.js        # Renders title and description
lib/
  storyblok.js        # Storyblok SDK client + fetch helper
```

## 7) How to test

1. Start app: `npm run dev`
2. Visit:
   - http://localhost:3000
   - http://localhost:3000/about
   - http://localhost:3000/contact
   - http://localhost:3000/does-not-exist (should show not found page)

If pages are empty, verify:

- `.env.local` token is correct.
- Stories are published.
- Story slugs are exactly `home`, `about`, `contact`.
