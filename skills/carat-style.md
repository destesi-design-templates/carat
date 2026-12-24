# Skill: Carat style

Read when: changing the look of, adding a section to, or creating a page on a shop started from the Carat template.

Carat is a jeweller's window at dusk: one piece in the dark, then a cool, quiet, bright gallery. Cormorant Garamond headings, DM Sans for the rest, square edges, no shadows.

## CSS tokens (`src/theme.css`)

| Token | Value | Role |
| --- | --- | --- |
| `--shop-bg` | `#f3f4f5` | Cool pearl page |
| `--shop-ink` | `#1f1418` | Near-black plum text |
| `--shop-surface` | `#e6e8ea` | Photo ground, ship-to bar, FAQ band |
| `--shop-line` | `#d9dadd` | Hairline |
| `--shop-muted` | `#655a5e` | Secondary text |
| `--carat-wine` | `#3d0f1c` | The only strong colour: announcement, cover scrim, story band, footer |
| `--carat-on-wine` | `#f6ecee` | Text and button fill on wine |
| `--carat-on-wine-soft` | `#d4bfc4` | Secondary text on wine |
| `--shop-accent` / `-ink` | `#3d0f1c` / `#f6ecee` | Demo default; a live shop applies its brand colour |
| `--shop-radius-button` | `2px` | Buttons and chips |
| `--shop-radius-card` | `0` | Photos |
| `--shop-section-y` | `clamp(64px, 7vw, 112px)` | Section air |
| `--shop-gutter` | `clamp(20px, 4vw, 64px)` | Side margin |

## Type

- Headings weight `500`, tracking `-0.01em`, sentence case. Cover `clamp(48px, 6.4vw, 104px)` at `1.1`, lining figures on all Cormorant text; section heads `clamp(44px, 4vw, 56px)`, `36px` on phones.
- Product names Cormorant `22px` weight `600`; prices DM Sans `15px` tabular numerals.
- Body `16px`, nothing under `14px`, no uppercase or tracked labels.

## Composition

- Cover: `hero` `overlay`, full bleed, `clamp(520px, 100svh - 161px, 820px)`. Photo untouched to 50% of the width, wine scrim near opaque from 60% (text there, left aligned); from the bottom on phones. Its button is a fixed pearl-rose fill.
- Showcase: `product_grid` (limit `12`) with exactly 5 or 8+ cards makes an asymmetric window (first piece 2x2, sixth 2x1; nine to twelve continue in a row of four); other counts are an even grid. Tiles are `5/6`.
- Story: `rich_text` with `image_side` is a wine band with the photo to the edge. Every `rich_text` and `cta` sits on wine.
- Home has no carousel (it would repeat the showcase); one added elsewhere shows 3.4 tiles. `faq` is title left, questions right on a surface band. `benefits` is one quiet line.
- Product page: photo in its natural shape, no frame (`max-height: min(110svh, 1000px)`), facts in a `420px` column that stays in view; promotions are ink on surface, never red.
- Phones: card badges sit under the photo; chips and sizes scroll in one row.

## Extending safely

- Add pages as `export function <Page>()` in `src/pages.jsx` with `<main>` and flat `<Section section={{ id, type, props }} />` literals, unique ids.
- Use wine for at most one band between bright ones; never use `--shop-accent` for text or large areas.
- Keep copy true for any shop: no delivery times, warranties, materials, discounts or reviews the merchant has not stated.
