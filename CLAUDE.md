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

## Blog Posts and SEO Changes Run in Core OS (since 2026-12-05)

Blog posts and SEO fixes are no longer written by a Claude scheduled task. They run in Core OS (os.corehoodcleaning.com, repo `corehoodcleaning/core-hood-os`). The old Claude task "Weekly seo blog post" is retired and must stay off.

- **Blog writer** (Core OS, Marketing > SEO > Blog writer): Thursdays, every 14 days, alternating a new post and a refresh of an existing post. Topics are operator questions only, checked against the keywords our main pages own and against Search Console (any search where `/`, `/services`, `/industries` or `/locations` gets impressions is off limits). Each post is opened as a pull request on branch `seo-blog-<id>`, checked on the Vercel preview, and merged only after approval (Chase approves the first 2; after that ready posts merge on their own). Nothing new is published during a Google ranking update or for 14 days after one ends.
- **SEO fixer** (Core OS, Marketing > SEO > Fixes): title, description and other on-page fixes arrive as pull requests on branch `seo-fix-<id>`. At most 2 changes (fixes plus blog posts) go live per week, and the same field on the same page is not changed again within 28 days.
- **Do not** write or push blog posts from a Claude session, and do not hand-edit a page that has an open `seo-fix-` or `seo-blog-` pull request. If Chase asks for a manual SEO change, tell him to log it in Core OS as a manual change so the weekly limit and cool-down count it.
- The template and style rules below are still the source of truth: Core OS copies them into its writer and checks every post against them. Change a rule here and in Core OS (`src/lib/seo/blog-rules.ts`) together.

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

- Owned keywords now live in Core OS (Supabase table `os_seo_keywords`, kind `owned`), seeded from `keywords.owned_by_core_pages` in core-services-agents/seo/agent-memory.json. Never target any of them or a close variant (adding san diego, near me, service, company or a city name).
- Never write "[service] [city]" or "commercial kitchen cleaning [city]" posts. City intent belongs to /locations/ pages.
- Blog posts are only for informational operator questions no core page targets.
- The old Claude blog task was turned off 2026-12-01 and replaced by the Core OS blog writer on 2026-12-05 (see above).
- Never add aggregateRating or Review markup to layout.tsx or any page (removed 2026-12-01; self-serving review markup breaks Google policy).

## Do Not

- Reference images that don't exist in `/public/images/`
- Use CSS class names not defined in `globals.css`
- State specific pricing unless Chase provides current numbers
- Repeat a keyword already tracked as `active` in `agent-memory.json`
- Push to git from a Claude session. For ad hoc work in a live conversation, always use the clipboard flow so Chase reviews and runs it himself, or open a pull request for him to merge. Blog posts and SEO fixes come only from Core OS pull requests.

## Git Lock Rule

Learned 2026-10-01: a read only `git status` run from the sandbox left an empty `.git/index.lock` that it could not delete, which made the next `git add` fail. When git is needed on Chase's Mac copy, use `git --no-optional-locks status`. Never force anything and never delete anything in `.git`.

## Search Console data

Core OS pulls Search Console and GA4 every morning (Marketing > SEO), so check there first. For ad hoc questions in a Claude session, the `google-search-console` MCP (read only, connected 2026-10-02) also works. Site: `sc-domain:corehoodcleaning.com`.

- Call `gsc_search_analytics` with `dimensions: ["query"]`, `row_limit: 500` and a 28 day window that ends 3 days ago (Search Console data lags 2 to 3 days). Call it again with `dimensions: ["page"]` to see which pages get the impressions.
- After a deploy, `gsc_inspect_url` can confirm whether the new post is indexed.
- If the tool returns an error such as `accessNotConfigured` or "No properties visible", say so in the status update instead of guessing.

Fallbacks, in order: (1) GA4 `run_report` on property 493228273, which only gives a landing page proxy; (2) the Search Console UI, below.

If the `google-search-console` MCP is missing from the session or keeps erroring, pull the data from the Search Console UI with Claude in Chrome: https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Acorehoodcleaning.com&num_of_days=90&breakdown=query&metrics=CLICKS%2CIMPRESSIONS%2CPOSITION . Set rows per page to 500 through javascript_tool (click the listbox with aria-label "Number of rows per page", then the option "500"). All rows are then in the DOM and can be read with javascript_tool. This gives true query level data, which is better than the GA4 page level proxy.
