# CLAUDE.md — Workflow Preferences for Core Hood Cleaning Website

## Terminal & Git Commands

- **Always** use computer-use to open Terminal and write any shell commands to the clipboard before asking Chase to run them
- Chase just opens Terminal, pastes (Cmd+V), and hits Enter
- Never paste commands only in chat — always put them on the clipboard via computer-use
- Applies to: git commits, npm runs, or any other CLI work

### Standard deploy command
```
cd ~/Desktop/core-hood-cleaning-website && git add . && git commit -m "<message>" && git push
```

## Weekly SEO Workflow

This runs on an automated Thursday schedule (scheduled task "Weekly seo blog post"). It is fully autonomous end to end — no review step, no clipboard, no waiting on Chase. Confirmed by Chase on 2026-09-25.

1. Claude pulls real query level Search Console data with the `google-search-console` MCP for keyword gap analysis (see "Search Console data" below)
2. Claude analyzes for keyword gaps and opportunities against agent-memory.json active_targets
3. Claude writes 1 new blog post as a `.tsx` file targeting an opportunity keyword
4. Claude updates `src/app/blog/page.tsx` POSTS array
5. Claude updates `src/app/sitemap.ts` with the new post
6. Claude updates `agent-memory.json` in ~/Desktop/core-services-agents/seo/ (the master copy) to track the keyword as active
7. Claude verifies the new post against the hard rules and template below
8. Claude commits and pushes directly: `cd ~/Desktop/core-hood-cleaning-website && git add . && git commit -m "Add [slug] blog post" && git push` — run this itself via the device shell, do not hand it to Chase
9. Vercel auto-deploys from the push
10. Claude notifies Chase with what was published and a link, after the fact — this is a status update, not a request for approval

## File Structure Reference

- Blog posts: `src/app/blog/[slug]/page.tsx` — each post is its own file using **inline styles** (not CSS classes)
- Blog index: `src/app/blog/page.tsx` — update the `POSTS` array when adding a post
- Sitemap: `src/app/sitemap.ts` — add new posts to `BLOG_POSTS` array
- SEO config: `src/seo-config.json` — meta titles/descriptions for static pages
- Agent memory: `agent/agent-memory.json` — tracks keywords used, posts created, rankings
- Context doc: `CONTEXT.md` (uploaded to Claude sessions) — business info, brand voice, SEO backlog

## Blog Post Style Rules

- Use **inline styles** with CSS variables (`var(--rust)`, `var(--true-blue)`, `var(--font-display)`, etc.) — never CSS class names that don't exist in globals.css
- Use existing images from `/public/images/` — never reference images that don't exist
- Internal links must use correct paths: `/services/hood-cleaning`, `/services/filter-exchange`, `/services/nfpa-inspection`
- Always include: `export const metadata` with title, description, and canonical URL
- Always add to POSTS array in `blog/page.tsx` after creating
- **Blog card image rule (added 2026-11-04):** never use the same picture on two blog posts in a row. Before picking `img` for a new post, compare by FILE CONTENT (md5sum), not filename, because several files are byte identical copies: `before-after-5.jpg` = `before-after-5-real.jpg` = `before-after-5.png`, and `before-after-4.jpg` = `before-after-4-real.jpg` = `before-after-4.png`, and `before-after-3.jpg` = `before-after-6.png`. The new post's picture must differ from the previous post's picture in the POSTS array, and should also differ from the last 5 posts. The picture must match the topic (a filter post needs a photo that actually shows hood filters, for example `/images/filter-exchange.webp`).
- Always add to `BLOG_POSTS` in `sitemap.ts` after creating

## Canonical Blog Post Template

The reference template is `emergency-hood-cleaning-san-diego/page.tsx`. Every new post must match this structure exactly.

### JSON-LD
- Single `const jsonLd` variable with `'@graph': [ BlogPosting, FAQPage ]` — never two separate scripts
- Author: `{ '@type': 'Organization', name: 'Core Hood Cleaning' }` — never Person
- Publisher: `{ '@type': 'Organization', name: 'Core Hood Cleaning', url: 'https://www.corehoodcleaning.com' }`
- `datePublished` and `dateModified` in `'YYYY-MM-DD'` format

### Return Structure Order
```
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
<Nav />
<article style={{ paddingTop: '100px' }}>
  [hero div]
  [content div]
</article>
<Footer />
```
- `<script>` is always first, before `<Nav />`
- Outer wrapper is `<article style={{ paddingTop: '100px' }}>` — never separate `<section>` elements

### Hero
```
<div style={{ background: 'var(--true-blue)', padding: '60px 0 48px' }}>
  <div className="container" style={{ maxWidth: '760px' }}>
    <Link href="/blog" style={{ color: 'rgba(238,239,226,0.5)', fontSize: '0.85rem', display: 'inline-block', marginBottom: '24px' }}>← Blog</Link>
    [category badge + date — inline styles only, no className="section-label"]
    <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, textTransform: 'uppercase', color: 'var(--off-white)', lineHeight: '1.1', marginBottom: '20px' }}>...</h1>
    <p style={{ color: 'rgba(238,239,226,0.75)', ... }}>...</p>
  </div>
</div>
```
- maxWidth: `760px` — never 800px
- Background: `var(--true-blue)` for standard posts (emergency uses rust as a special case)
- Always include `← Blog` link
- NO CTA buttons in the hero section — description only

### Content Section
```
<div style={{ background: 'var(--white)', padding: '64px 0' }}>
  <div className="container" style={{ maxWidth: '760px' }}>
    [TOC box]
    [intro paragraphs]
    [h2 sections]
    [CTA block]
    [FAQ section]
    [Related Reading]
  </div>
</div>
```
- Background: `var(--white)` — never `var(--off-white)`
- maxWidth: `760px`

### TOC
```
<div style={{ background: 'var(--off-white)', border: '1px solid var(--gray-light)', borderRadius: '8px', padding: '28px 32px', marginBottom: '48px' }}>
  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--rust)', marginBottom: '16px' }}>In This Guide</p>
  <ol style={{ margin: 0, paddingLeft: '20px' }}>
    {tocItems.map(item => (
      <li key={item.href} style={{ marginBottom: '8px' }}>
        <a href={item.href} style={{ color: 'var(--true-blue)', fontSize: '0.92rem', fontWeight: 600, textDecoration: 'none' }}>{item.label}</a>
      </li>
    ))}
  </ol>
</div>
```
- TOC is inside the content section, NOT a separate `<section>` element
- Use `<ol>` numbered list (not a flex column of anchor links, not a CSS grid)

### H2 Section Headings
```
<h2 id="anchor" style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 900, textTransform: 'uppercase', color: 'var(--black)', marginBottom: '16px' }}>
```
- fontSize: `1.6rem` — never 1.8rem

### FAQ Section
```
{faqs.map(faq => (
  <div key={faq.q} style={{ borderBottom: '1px solid var(--gray-light)', padding: '20px 0' }}>
    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--black)', marginBottom: '10px', lineHeight: '1.4' }}>{faq.q}</h3>
    <p style={{ fontSize: '0.92rem', color: 'var(--gray-text)', lineHeight: '1.8', margin: 0 }}>{faq.a}</p>
  </div>
))}
```
- FAQs are a flat bordered list — never card-style with background, border, borderRadius per item

### CTA Block (inside content, before FAQs)
```
<div style={{ background: 'var(--rust)', borderRadius: '8px', padding: '32px', marginBottom: '48px', textAlign: 'center' }}>
  <p style={{ fontFamily: 'var(--font-display)', ... color: 'var(--off-white)', ... }}>Headline</p>
  <p style={{ fontSize: '0.9rem', color: 'rgba(238,239,226,0.8)', ... }}>Description</p>
  <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
    <a href="tel:8583612570" style={{ background: 'var(--off-white)', color: 'var(--rust)', ... }}>📞 (858) 361-2570</a>
    <a href="https://api.leadconnectorhq.com/widget/bookings/corehoodcleaning" style={{ background: 'transparent', color: 'var(--off-white)', border: '2px solid rgba(238,239,226,0.5)', ... }}>Book Online</a>
  </div>
</div>
```

### Related Reading
```
<div style={{ borderTop: '1px solid var(--gray-light)', paddingTop: '32px', marginTop: '40px' }}>
  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gray-text)', marginBottom: '16px' }}>Related Reading</p>
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <Link href="/blog/..." style={{ fontSize: '0.9rem', color: 'var(--rust)', textDecoration: 'none' }}>→ Title</Link>
    ...
  </div>
</div>
```
- Simple flex column of `<Link>` elements — never cards with background/border/radius

### What to Never Do in a Blog Post
- Use `className="section-label"` or any CSS class other than `className="container"`
- Use 800px maxWidth (always 760px)
- Use `<section>` elements — use `<div>` inside the `<article>` wrapper
- Put CTA buttons in the hero
- Use `var(--off-white)` for the main content background
- Use `fontSize: '1.8rem'` for H2 headings
- Use card-style FAQ items (background + border + radius per item)
- Use cards for Related Reading links

## Keyword Ownership Rule (added 2026-12-01)

The Dec 1 2026 SEO diagnosis found blog posts competing with the homepage, service and location pages for the same keywords (example: the homepage ranked 1.4 for "commercial kitchen cleaning san diego" until a blog post on that phrase went up, then fell to 30). Six such posts were retired and 301 redirected (see vercel.json).

- Before picking a blog keyword, read `keywords.owned_by_core_pages` in ~/Desktop/core-services-agents/seo/agent-memory.json. Never target any keyword on that list or a close variant (adding san diego, near me, service, company or a city name).
- Never write "[service] [city]" or "commercial kitchen cleaning [city]" posts. City intent belongs to /locations/ pages.
- Blog posts are only for informational operator questions no core page targets.
- The weekly blog scheduled task is OFF as of 2026-12-01 until Chase turns it back on.
- Never add aggregateRating or Review markup to layout.tsx or any page (removed 2026-12-01; self-serving review markup breaks Google policy).

## Do Not

- Reference images that don't exist in `/public/images/`
- Use CSS class names not defined in `globals.css`
- State specific pricing unless Chase provides current numbers
- Repeat a keyword already tracked as `active` in `agent-memory.json`
- Push to git for anything OTHER than the automated Thursday weekly SEO blog post — for ad hoc work in a live conversation, always use the clipboard flow so Chase reviews and runs it himself. Exception: the weekly SEO blog post workflow commits and pushes automatically without waiting for review, per Chase's explicit request on 2026-09-25.

## Git Lock Rule (weekly SEO deploy)

Learned 2026-10-01: a read only `git status` run from the sandbox left an empty `.git/index.lock` that it could not delete, which made the real `git add` fail.

- Do NOT run `git status`, `git diff`, `git log`, `git fetch` or any other git command in this repo before the deploy. Verify changes by checking files directly, not with git.
- If git is needed before the deploy, use `git --no-optional-locks status` (it does not create a lock file).
- Deploy step order: (1) check `ls .git/index.lock`. If it exists AND is zero bytes AND no git process is running, call device_request_delete_permission for the website folder, then `rm .git/index.lock`. If it is not empty or a git process is running, stop and report. (2) Run `git add . && git commit -m "Add [slug] blog post" && git push`.
- Never force anything, never use `--force`, never delete anything in `.git` other than an empty stale `index.lock`.

## Search Console data

Primary source: the `google-search-console` MCP (read only, connected 2026-10-02). Site: `sc-domain:corehoodcleaning.com`.

- Call `gsc_search_analytics` with `dimensions: ["query"]`, `row_limit: 500` and a 28 day window that ends 3 days ago (Search Console data lags 2 to 3 days). Call it again with `dimensions: ["page"]` to see which pages get the impressions.
- Good blog targets are queries with real impressions but few clicks or a position beyond page one. Check them against `agent-memory.json` active_targets before picking one.
- After a deploy, `gsc_inspect_url` can confirm whether the new post is indexed.
- If the tool returns an error such as `accessNotConfigured` or "No properties visible", say so in the status update instead of guessing.

Fallbacks, in order: (1) GA4 `run_report` on property 493228273, which only gives a landing page proxy; (2) the Search Console UI, below.

If the `google-search-console` MCP is missing from the session or keeps erroring, pull the data from the Search Console UI with Claude in Chrome: https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Acorehoodcleaning.com&num_of_days=90&breakdown=query&metrics=CLICKS%2CIMPRESSIONS%2CPOSITION . Set rows per page to 500 through javascript_tool (click the listbox with aria-label "Number of rows per page", then the option "500"). All rows are then in the DOM and can be read with javascript_tool. This gives true query level data, which is better than the GA4 page level proxy.
