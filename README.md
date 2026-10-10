# Deeen Codes portfolio

[Open the portfolio](https://deeencode.vercel.app/)

A static, responsive portfolio with 20 project cards. Recent builds appear first: Remain, GapWitness, Interminal, AfterHours, and Allopal. Precursor and Bulkhead are included, and SeeTru and SendMe have separate cards.

Every project has its actual asset, code-defined mark, or original wordmark, a tagline, a short scope description, technology chips, and available app/source links. Branding origins are recorded in [assets/projects/README.md](assets/projects/README.md).

## Run locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. No dependencies or build step are required.

## Browse the catalog

Search by name, chain, concept, or technology. Domain filters and search combine, and the result count updates automatically. Cards are present in HTML so projects and links also work without JavaScript.

## Project status

The catalog describes implemented scope, not a claim that every app is production ready. Remain links the original app before its isolated Paper Studio simulation and keeps real-money execution disabled. Allopal is marked in development with private source. Testnet and prototype projects are labeled. The old Cynosure deployment returned 404 on October 10, 2026, so its card links only to public source.

App URLs come from the project's README or repository homepage. Availability can change independently of this portfolio. Do not add credentials, private keys, or operational configuration to cards or assets.

## Validation

Checked in Chromium on October 10, 2026: all 20 cards and taglines, logo loading, source/app link order, domain filters, combined search, empty results and recovery, mobile navigation, and the JavaScript-disabled fallback. Horizontal overflow checks passed at 320, 390, 768, and 1440 pixels. JavaScript syntax, SVG XML, local asset paths, unique IDs, and whitespace checks also passed.
