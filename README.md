# GitHub Profile README Generator

**By Zilly Shah — TZ Associates** · pinspiremedia1234@gmail.com

Fill a short form, get a clean professional GitHub profile `README.md` in
Markdown — copy it or download it, paste it into a public repo named exactly
like your GitHub username, and it shows on your profile.

Free, no sign-up, no build step. Everything runs in your browser; nothing you
type is sent anywhere.

## Features

- **Three styles** — Minimal, Developer (tech-stack focus), and
  Founder/Agency (centered header, "What I do", "Selected work", "Work with me")
- **Live output** — the Markdown updates as you type, with a character count
- **Empty fields disappear** — no empty headings or broken sections
- **Skill badges** — comma-separated skills become shields.io badges,
  URL-encoded so `Node.js`, `C++` and `Meta Ads` all work
- **Featured projects** — one per line: `Name | URL | Description`
  (URL and description optional)
- **Safe by default** — Markdown/HTML in your text is escaped, only full
  `http(s)` links are emitted, and invalid usernames/emails are dropped with
  an on-screen warning instead of silently breaking your profile
- **Optional stats card** — off by default; tick the box only if you want the
  external GitHub stats image
- **Copy or download** — one click each, plus a built-in sample to start from

## How to use

1. Open `index.html` in any browser (or serve this folder with GitHub Pages).
2. Fill in your details — only your name is required. Use **Load sample** to
   see a filled-in example first.
3. Click **Copy Markdown** (or **Download README.md**).
4. On GitHub, create a **public** repository named exactly your username,
   add a `README.md`, paste, and commit. It now appears on your profile.

See [`examples/sample-profile-readme.md`](examples/sample-profile-readme.md)
for exactly what the Founder/Agency style generates.

## Files

| File | What it is |
|---|---|
| `index.html` | The tool page |
| `styles.css` | Styling (responsive, mobile-friendly) |
| `generator.js` | Dependency-free Markdown generator — browser + Node |
| `app.js` | Form wiring: live preview, copy, download, sample |
| `examples/sample-profile-readme.md` | Generated sample output |
| `test/generator.test.js` | Test suite — `node test/generator.test.js` |

## Verified

`node test/generator.test.js` — **12/12 tests pass**: all three styles,
empty-section omission, Markdown-injection escaping, username/URL/email
validation, skill de-duplication and badge encoding, project parsing, and
the opt-in stats card.

## Related tools by TZ Associates

- [COD Profit Calculator](https://github.com/Tzassociates-51214/shopify-cod-profit-calculator) — real profit after RTO, courier charges and ad spend
- [n8n Shopify COD Order Logger + Risk Check](https://github.com/Tzassociates-51214/n8n-shopify-cod-order-logger) — auto-log and risk-flag new Shopify orders in Google Sheets
- [COD RTO Reduction AI Skill Pack](https://github.com/Tzassociates-51214/cod-rto-reduction-ai-skill) — order risk scoring and confirmation scripts for COD sellers

## Want it done for you?

I build GitHub profiles, Shopify stores and automation systems for
e-commerce brands and founders. Message for a quote:
**Zilly Shah — TZ Associates** · pinspiremedia1234@gmail.com

MIT License.
