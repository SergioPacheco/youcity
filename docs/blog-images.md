# Blog image provenance

## Current published covers

Seven of the 17 published articles use the AI-generated PNG covers supplied in
`assets/blog/1.png` through `assets/blog/7.png`. The build uses local WebP
variants derived from those files:

- `1-*`: virtual city exploration (`explore-a-city-virtually-before-travelling`).
- `2-*`: local radio and city atmosphere (`discovering-a-citys-atmosphere-through-local-radio`).
- `4-*`: Paris itinerary (`paris-in-3-days`).
- `3-*`: Lisbon or Porto comparison (`lisbon-or-porto`).
- `5-*`: hotel location (`how-to-choose-hotel-location`).
- `6-*`: weekend city break (`plan-weekend-city-break`).
- `7-*`: self-guided city walk (`plan-self-guided-city-walk`).

Each source image is 1536×1024 (3:2). The generated WebP variants are
640×427, 960×640, and 1440×960. These are AI-generated editorial
illustrations supplied for YouCity, not documentary evidence of current
conditions, exact streets, landmarks, or accessibility.

These illustrations are labeled as non-documentary in article credits and alt
text; they do not represent exact streets, landmarks, or current conditions.
On 2026-12-01, the ten articles that shared `hero-blog-cover-*` were changed
to ten distinct Pexels photographs. Each cover has local 640×427, 960×640 and
1440×960 WebP variants (quality 82), cropped to the existing 3:2 cover layout.
The Paris itinerary and Lisbon/Porto covers were also swapped to match their
actual subjects; the other five existing distinct illustrations remain unchanged. No published
articles now share a cover. Old generic assets remain for history.

Photographer names, exact photo pages, download URLs, license links, verification
dates and source download SHA-256 hashes are recorded in
[`blog-photo-sources.json`](blog-photo-sources.json). These are free photos
under the [Pexels License](https://www.pexels.com/license/), not AI illustrations.
Article captions credit each photographer. General-topic photos identify their
actual location or illustrative purpose rather than claiming to depict the
linked city or an actual drone recording.

## Finding future free covers

- **Pexels:** search the city plus the specific subject (`Tokyo street`,
  `Barcelona seafront`, `travel planning map`). Check the photo page and license.
- **Unsplash:** choose photos marked free under the Unsplash License; paid
  Unsplash+ results use different terms. Record the photographer and source page.
- **Wikimedia Commons:** useful for identifiable landmarks. Check each file's
  own license; CC BY/CC BY-SA commonly require attribution and license notices.
- Download a fixed, selected photo to local assets rather than relying on random
  image URLs. Keep its source and license record. Avoid repeating a source across
  posts, and verify city/landmark identity before describing it as that place.
- Prefer landscape photos with room for a 3:2 crop. Export the three existing
  WebP sizes, check the crop on mobile, and describe what is actually visible in
  `imageAlt`. A related-city CTA does not establish a photo's location.

Older generated covers remain in `assets/blog/` for repository history but are
not referenced by the current article metadata. New articles should use a
destination-specific or clearly labeled non-documentary cover before
publication.
