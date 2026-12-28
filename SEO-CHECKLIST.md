# Wovzo – Google #1 Brand SEO Checklist

On-page SEO code (`index.html`, `sitemap.xml`, `robots.txt`, JSON-LD `Organization` + `FAQPage` + `WebSite` schema, Open Graph tags) is already complete inside `/Users/apple/wovzo-com`.

To make **wovzo.com** appear at **#1 whenever someone searches "Wovzo"** on Google, complete these quick steps right after uploading the site to your live domain:

1. **Google Search Console (Most Important)**
   - Visit https://search.google.com/search-console
   - Add property: `https://wovzo.com`
   - Verify domain ownership (via DNS TXT record or HTML file).
   - Go to **Sitemaps** → submit `sitemap.xml`
   - Go to **URL Inspection** → enter `https://wovzo.com/` → click **Request Indexing**.

2. **Google Business Profile (Huge Boost for Bangalore & Brand Searches)**
   - Visit https://business.google.com
   - Create a profile named **Wovzo** (Location: Bangalore, Karnataka, India).
   - Add website `https://wovzo.com`, phone `+91 9150922025`, email `hello@wovzo.com`.

3. **Consistent Social Profiles (`sameAs` links)**
   - Create Instagram, LinkedIn, YouTube, or X profiles using the exact name **Wovzo** and put `https://wovzo.com` in the bio.
   - Once created, add their URLs inside the `"sameAs": [...]` array of the `Organization` JSON-LD in `index.html`.

4. **Check After Indexing (3–14 days)**
   - Search `site:wovzo.com` on Google to confirm indexing.
   - Search `Wovzo` to confirm ranking & rich FAQ/brand snippet.
   - Test structured data at https://search.google.com/test/rich-results
