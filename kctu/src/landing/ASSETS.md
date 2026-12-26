# Landing page film: brief for the production team

The page has six film scenes. Scrolling moves each film forwards and backwards. All six work today with licensed stock clips. This file lists what is in place, what should replace it, and how to deliver a new clip.

The people and factories in the stock clips are not Karnataka MSMEs, and the page does not say they are. Replacing them is the main job.

## What is in place

| Scene | Clips in `reels/` | Where defined | Replace? |
|---|---|---|---|
| Opening | `assets/hero-owner.webp` (still picture), then lathe, hands | `hero`, `sections/Hero.tsx` | Yes, shots 1 and 2 |
| SME Connect | handshake | `connect` | Yes, shot 4 |
| Waste Exchange | scrap | `waste` | Optional |
| Brand Karnataka | coffee (Kodagu), toy (Channapatna) | `brand` | No, filmed in Karnataka |
| RAMP | `assets/ramp-team.webp`, circuits, handshake, `assets/advice.webp`, sewing (still pictures) | in `sections/RampGoals.tsx` | Yes, shot 5 |
| Project reports | `assets/report-owner.webp` (still picture); report plays when the visitor presses Play film | `sections/ProjectReport.tsx` | Yes, shot 6 |

Scenes are set in `engine/scenes.ts`. Sources and licences are in `reels/CREDITS.txt`. The `robots`, `welding`, `report`, `waste`, `sewing`, `tailor` and `clothes` clips and `fruit.webp` are not used by any scene; the RAMP section uses the still pictures of `circuits`, `handshake` and `sewing`. The still `lathe.webp` is also the background of the schemes section.

## Shots to film or generate

Filming real Karnataka businesses, with signed releases, is better than generating them. If you generate, use these prompts.

**Add to every prompt:** Photorealistic documentary film, natural light, 35 mm lens, one continuous take, slow steady camera, constant exposure. The main object stays in frame from start to finish. No text, logos, emblems, captions, banknotes, bank branding or uniforms.

**Same person in shots 1 and 2:** An Indian woman in her late thirties, owner of a small precision-engineering unit in Mysuru. Dark hair tied back, navy cotton kurta, clear safety glasses on her head or in use, calm and practical. Use one reference image for both shots.

1. **Opening, workshop.** She stands beside a CNC lathe in a tidy small workshop. The spindle turns and coolant runs. She watches the cut, then turns towards a workbench on the right. Keep the left 40% of the frame simple and dark for text.
2. **Opening, laptop.** Continue from shot 1. She sits at the workbench and opens a laptop. The camera moves slowly towards her hands on the keyboard. Keep the right 35% simple.
3. **Textile unit (spare, no scene uses it yet).** A small garment unit in Karnataka with five Indian women at industrial sewing machines. Start close on one needle stitching blue cotton, then pull back to show the owner checking a finished shirt. Keep the right 35% simple.
4. **SME Connect, buyer visit.** An Indian buyer and a workshop owner stand at a table with machined shafts. The buyer measures one with a caliper, nods, and they shake hands. Keep the right 35% simple.
5. **RAMP, training.** An Indian trainer shows a component to eight small-business owners around a workbench in a district training centre. One participant takes the part and tries the step. Keep the left 35% simple.
6. **Project reports, bakery.** A small Indian bakery. Trays of buns move from the oven to a cooling rack, and an owner in an apron and hairnet checks them. Keep the right 35% simple.

**Not in the page yet, useful later:** a consultant going through papers with an owner (Experts and businesses), and a real award ceremony (Awards). Both sections work without film.

**Hero picture:** `assets/hero-owner.webp` is computer-generated and does not show a real business owner. Replace it with a photo of a real Karnataka owner, with a signed release, when one is available. Confirm the right to use it before launch.

**Project report picture:** `assets/report-owner.webp` (816 × 552) is cropped from a design picture, and the button in its corner was painted out. It looks computer-generated and does not show a real business owner, and it looks a little soft on large screens. Replace it with a photo at least 1600 px wide and confirm the right to use it before launch. The films `produce` and `filling` are no longer used on the page.

**Awards picture:** `assets/trophy.webp` is a still picture supplied by the project team. The light, shine and particles are added in code. **Confirm its source and the right to use it before launch**, then record both in `reels/CREDITS.txt`.

**Experts and businesses pictures:** `assets/advice.webp` (905 × 321) and `assets/biz-*.webp` (248 × 84) are cropped from the design pictures, so they look a little soft on high-resolution screens. They look computer-generated. Replace them with real photos, at least 1800 px and 500 px wide, and confirm the right to use them before launch.

**Phones:** the page crops the wide films. For better framing, also deliver each shot as 9:16 with the main object in the top half. The page needs a small code change to use them.

## Delivering a clip

- 4 to 7 seconds, 1280 × 720, 30 frames a second, no sound, about 1 to 3 MB
- H.264, a keyframe every 8 frames, no B-frames
- One poster image with the same name, from the first frame, as WebP

```bash
ffmpeg -i source.mov -t 6 -an -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=30" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 25 -g 8 -keyint_min 8 -sc_threshold 0 -bf 0 \
  -movflags +faststart src/landing/reels/NAME.mp4
node scripts/build-reel-index.mjs
```

Then set the clip name in `engine/scenes.ts` and update `keys`: the position of the labelled object at even steps through the shot, as fractions of width and height. The label line follows those points. Add the source and licence to `reels/CREDITS.txt` and to the policies dialog in `sections/Dialogs.tsx`.

Do not zoom or pan a still image and call it film. Do not generate the State emblem or the KCTU logo; use the official files in `assets/`.

**RAMP team picture:** `assets/ramp-team.webp` (1520 × 892) is cut from the design picture supplied by the project team, with the text and buttons painted out. It looks computer-generated. Replace it with a real photo, or confirm the right to use it, before launch.
