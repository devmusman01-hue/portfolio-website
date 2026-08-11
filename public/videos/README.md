# Hero scroll-scrub video

Drop your video here as **`hero-scrub.mp4`** (this exact filename, in this folder) and the Hero
section will automatically pick it up — no code changes needed. Until this file exists, the Hero
quietly shows your profile photo instead, so nothing looks broken in the meantime.

## What the effect does

As a visitor scrolls down from the top of the page, the video doesn't just autoplay — it scrubs
frame-by-frame in sync with the scroll position. Scroll a little, the video advances a little;
scroll to the very end of the Hero section, the video finishes exactly there. Scrolling back up
rewinds it. This only runs on desktop screens (`lg` breakpoint, ~1024px+) — phones and tablets
show your static photo instead, since scroll-scrubbing tends to feel janky on mobile.

## Shooting tips

- **Content**: start seated at your laptop (as if working), then stand and walk toward the
  camera, ending centered and reasonably close-up. 4-7 seconds total is plenty — it gets stretched
  across the whole scroll, not played at real-time speed.
- **Orientation**: portrait or a tall crop works best — the frame is roughly 320x416px (4:5-ish).
  Film a bit wider than that and crop in editing so nothing important gets cut off at the edges.
- **Camera**: keep it locked on a tripod/stand. Handheld footage looks distracting when scrubbed.
- **Background**: plain, uncluttered, decent lighting. It'll sit inside a rounded dark card, so
  a background that isn't too busy will look cleanest.
- **No audio needed**: the video plays muted, so don't worry about sound.

## Export settings

- Format: **MP4** (H.264 codec) — this is what the code expects (`hero-scrub.mp4`)
- Resolution: 720p or 1080p is enough (it's displayed small — no need for 4K, keeps file size down)
- Keep the file under ~10-15MB if you can, so it loads quickly on the page
- Trim any dead air at the start/end — the first frame is what visitors see before they scroll

## Tuning after you add the video

In `src/components/sections/Hero.tsx`:

- `PIN_HEIGHT_VH` (currently `220`) controls how much extra scrolling the effect takes — lower it
  if the Hero feels like it takes too long to scroll past, raise it for a slower, more deliberate
  scrub.
