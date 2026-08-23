# Assets — replacing the procedural watches with photography

The site ships with a **self-contained asset layer**: every watch is drawn
procedurally as an SVG in `src/components/WatchRender.jsx`, so the experience
looks like one coherent photo campaign without shipping any binary images.

When real product photography is available, you can drop it in with **no
structural changes** to the site.

## The single seam

Everywhere a watch appears, the site renders:

```jsx
<WatchRender variant={watch.variant} className="w-full h-full" />
```

To use photos instead, create a thin component that keeps the same API and
falls back gracefully if an image fails to load:

```jsx
// src/components/WatchImage.jsx
import { useState } from "react";

const SOURCES = {
  steel:   "/assets/atlas-hero.webp",
  noir:    "/assets/noir-hero.webp",
  solaris: "/assets/solaris-hero.webp",
  orbit:   "/assets/orbit-hero.webp",
};

export default function WatchImage({ variant, className, alt = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed || !SOURCES[variant]) {
    // tasteful dark fallback — never a broken-image icon
    return <div className={`${className} bg-ink-2`} aria-label={alt} role="img" />;
  }
  return (
    <img
      src={SOURCES[variant]}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`${className} object-contain`}
    />
  );
}
```

Then swap `WatchRender` for `WatchImage` in the components you want to use
photos in (`Hero`, `WatchChapter`, `CollectionReveal`, `ProductDrawer`,
`FinalReveal`, `Details`). You can mix and match — keep the SVG in some
sections and use photography in others.

## Recommended image set

Photograph the full campaign against black with controlled reflections and
shallow depth of field. Export **WebP/AVIF**, transparent or black background,
roughly `400 × 560` aspect for the hero/portrait crops:

1. Hero macro watch          11. ORBIT movement
2. ATLAS front               12. mechanical gears
3. ATLAS side                13. watchmaker
4. ATLAS macro dial          14. polishing
5. ATLAS crown               15. engraving
6. NOIR hero                 16. leather
7. NOIR macro                17. sapphire
8. SOLARIS hero              18. steel
9. SOLARIS macro             19. titanium
10. ORBIT hero               20. collection image / 21. final cinematic shot

Place files in `public/assets/` and reference them as `/assets/<name>.webp`.

## Craft & Materials sections

`Craftsmanship.jsx` and `Materials.jsx` use CSS gradient "macro" panels.
Replace the `visual` background values (or the `.craft-visual` / material
panel `div`s) with `<img>` tags pointing at the photography above.
