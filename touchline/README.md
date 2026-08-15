# Touchline landing page

Next.js 16 (App Router) + Tailwind CSS v4. A landing page for a fictional
football match-analysis service, written to avoid the common AI design tells.

## Running it

    npm install
    npm run dev        # http://localhost:3000
    npm run build
    npm start

## Files

    app/layout.tsx        fonts and metadata
    app/globals.css       design tokens, base type, focus styles, motion
    app/page.tsx          the page
    components/SiteHeader.tsx
    components/icons.tsx  three stroke icons on a 24px grid
    public/images/        four crops from the three supplied photographs

## Imagery

    stadium.jpg       hero above 768px, from mario-klassen-70YxSTWa2Zw-unsplash
    stadium-tall.jpg  hero below 768px, 4:5 portrait crop of the same frame
    boot-ball.jpg     analysis section, 4:5, from connor-coyne-OgqWLzWRSaI-unsplash
    pitch-band.jpg    closing section, 2.35:1 full width band of the ground
    mural.jpg         quote section, square, from jack-hunter-Ph0Aa13k5-c-unsplash

Each crop is cut at the ratio it is displayed at, so no subject is clipped by
the frame. The analysis and quote photographs are cut from portrait originals
and keep the whole composition; the two stadium crops are taken from different
parts of the panorama so they do not read as the same picture twice.

Photographs carry information rather than decorate. The analysis frame has a
clip tag laid over it, reading the same way a tagged possession reads inside
the product: a label, a timecode, and a row of markers with the active one in
clay. The closing band runs the
full width of the page so the page finishes on the ground itself.

Two frames change shape with the viewport, so they are art directed rather than
scaled. The hero swaps to a portrait crop under 768px, because a 1.76 panorama
in a tall phone viewport would keep only about a third of the frame. The quote
band holds the mural's own 1:1 ratio until the two column split takes over at
1024px, for the same reason: in a wide short band the square crop lost both the
ball and the player's head.

## Design decisions

Type is Inter for text and Newsreader for headings. No condensed face, no mono,
nothing set in caps, no outlined text. Body copy is 16px on mobile and 17px from
1024px up, and every heading has its own size at each breakpoint.

Colour is a warm paper neutral with a single clay accent (#8e4b36). There are no
gradients anywhere on the page and no pure black; the darkest value is #24211d.
Sections alternate between three close background tones so the page shifts as
you scroll. The two photographic sections that carry text over them use a single
flat tint rather than a gradient scrim.

Spacing runs on one scale: 80px between sections on mobile, 104px at tablet and
128px at desktop, with a 1px rule where two backgrounds meet. The container is
capped at 1200px, the email input at 260px, and buttons size to their label
except inside the pricing cards, where they run the full card width.

Alignment follows what each block is, not one blanket rule.

  - prose, headings and form fields are left aligned, always
  - section headers centre from md up where the block below them is a
    symmetrical grid: how it works, pricing and questions. The header is a
    short label for the whole grid, so centring it reads as a masthead. The
    grid content underneath stays left aligned, because that is reading matter
  - the stats band centres each figure over its label, as a scoreboard does
  - numerals use tabular lining figures so columns of digits line up
  - the closing timeline sets its day labels in a fixed 5.5rem column so the
    descriptions all start on one vertical edge

Everything reverts to left alignment below md: mobile measures zero centred
elements. No centred run of text exceeds two lines at any width.

Copy uses straight quotes and hyphens, no em dashes, and no bolded phrases mid
paragraph. Interactive elements all get cursor: pointer.

## Motion

Two moments, both a response to something the reader does rather than to scroll
position:

  - photographs push in slowly on hover (700ms, 1.035x). The image scales inside
    a fixed overflow-hidden frame, so the frame itself never moves and nothing
    around it is pushed. Gated behind (hover: hover) so it never fires on touch.
  - accordion answers open to their own height via interpolate-size and
    ::details-content, instead of snapping open.

Both are switched off under prefers-reduced-motion. Nothing on the page fades or
eases in on scroll.

## Note on next.config.ts

The CORS headers and allowedDevOrigins exist so the page works inside the
sandboxed preview iframe, where the document origin is "null". They are harmless
in production and can be removed once deployed normally.
