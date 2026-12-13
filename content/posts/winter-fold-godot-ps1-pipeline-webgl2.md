---
title: "Building a Retro PS1 Rendering Pipeline, Procedural Audio Engine & WebGL2 Port in Godot 4 (Winter Fold)"
excerpt: "A technical breakdown of building Winter Fold: a deterministic Blender + Python asset pipeline, screen-space PS1 post-processing, stdlib audio synthesis, WebGL2 compatibility fixes, and automated 9:16 Shorts distribution."
date: "2026-12-13"
readingTime: "9 min read"
tags: ["Godot 4", "Shaders", "Audio DSP", "WebGL2", "Blender", "Game Dev"]
author: "Nguyễn Hạc Phong"
format: "Technical Case Study"
featured: true
---

# Building a Retro PS1 Rendering Pipeline, Procedural Audio Engine & WebGL2 Port in Godot 4

![Winter Fold: The Black Bell storefront banner](/images/winter-fold/banner.png)

When building **Winter Fold** ([hacphong.itch.io/winter-fold](https://hacphong.itch.io/winter-fold)), I set a strict engineering constraint: keep the game lightweight, deterministic, and reproducible from code—from 3D geometry and textures down to sound synthesis and marketing captures.

Rather than relying on heavy third-party asset packs or 4K PBR pipelines, the entire project was constructed around **Godot 4.7.2**, a **Blender Python (`bmesh`) generator**, a **zero-dependency Python DSP audio synthesizer**, and a dual-target **Windows + Single-Threaded WebGL2** export setup.

Here is how the rendering, audio, browser optimization, and distribution funnel were engineered under the hood.

---

## 1. Deterministic Low-Poly Geometry & Vertex Color AO in Blender

Low-poly retro games often suffer from the "programmer art box" look—flat planes lit identically from floor to ceiling with harsh CAD-like edges. Instead of baking expensive lightmaps in-engine, I wrote an automated scene builder (`scripts/build_winter_fold_blender.py`) using Blender's `bmesh` API to solve this at export time:

1. **Adaptive Subdivision for Vertex AO:** Large walls, floors, and terrain meshes are iteratively subdivided along long edges (`subdiv_max_edge` inside `create_mesh_obj()`) down to ~1.4–1.8m quads so vertex attributes can hold smooth spatial gradients.
2. **Procedural Vertex Color Ambient Occlusion:** `paint_mesh_ao()` computes per-corner grayscale AO factors based on world-space and local coordinates (darkening baseboards near `z < 0.4`, wall corners, eaves, and undercarriages) and writes them into a byte-color attribute layer named `"Col"`.
3. **Albedo Multiplication in Godot:** When instantiating `.glb` assets in `main.gd`, `_apply_psx_filter_recursive()` duplicates each `StandardMaterial3D` and enforces two settings across every surface:
   ```gdscript
   dup.texture_filter = BaseMaterial3D.TEXTURE_FILTER_NEAREST
   dup.vertex_color_use_as_albedo = true
   ```
4. **Controlled Imperfection & Shading Split:** Cylindrical and organic forms (sheep bodies, stove pipes, lantern glass, rifle barrels) are exported with smooth normals (`flat=False`), while rough lumber stays flat-shaded (`flat=True`) with randomized ±2–4° tilts on fence and lantern posts to break synthetic straightness.

![Snowy farmyard and barn exterior rendered with nearest-neighbor world textures and vertex color AO](/images/winter-fold/farm-night.png)
*Snowy farmyard at night showing world-space UV timber, vertex-color ambient occlusion, and lantern shadows.*

### Zero-Dependency Procedural Textures (`scripts/generate_textures.py`)

All 128×128 world textures and 64×64 RGBA particle/decal sprites (`breath_puff.png`, `snow_flake.png`, `footprint_bare.png`) are synthesized via pure Python `stdlib` (`zlib`, `struct`, `math`):
- **Guaranteed Seamless Tiling:** `value_noise_periodic()` and `fbm_tile()` wrap integer lattice lookups modulo `(px, py)` per octave, eliminating tile seams across long walls when `apply_box_uv()` projects UVs in world space.
- **Organic Clustering & Quantization:** Wool textures mix periodic FBM with cellular `worley_tile()` noise, pass through `quantize_psx(..., levels=24)` for 15-bit PS1-style color stepping, and hash texture names with `zlib.crc32()` instead of Python's `hash()` (which randomizes across runs due to `PYTHONHASHSEED`).

---

## 2. Screen-Space PS1 Post-Processing (`shaders/psx_post.gdshader`)

Classic PS1 visuals rely on two unmistakable artifacts: **pixel quantization / ordered dithering** and **color banding**. However, aggressive 3D world-space vertex snapping (`VERTEX` jitter) on first-person camera movement can quickly induce motion sickness on modern monitors.

I opted for a clean screen-space `canvas_item` post-process shader that preserves readable silhouette precision while locking the frame to a crisp retro look:

```glsl
void fragment() {
    // Snap screen UVs to a deterministic 1280x720 virtual grid
    vec2 pix_coord = floor(SCREEN_UV * target_resolution);
    vec2 snapped_uv = (pix_coord + 0.5) / target_resolution;
    vec3 col = texture(screen_texture, snapped_uv).rgb;

    // 4x4 Bayer ordered dithering + 56-level color quantization
    float d = bayer4x4(pix_coord) * (dither_strength / color_levels);
    col = floor((col + d) * color_levels + 0.5) / color_levels;

    // Subtle CRT scanline + animated film grain + vignette
    float scan = sin(pix_coord.y * 3.14159) * 0.5 + 0.5;
    col *= 1.0 - scanline_strength * (1.0 - scan);
    col += (hash12(pix_coord + fract(TIME * 17.3)) - 0.5) * grain_strength;

    vec2 centered = SCREEN_UV - vec2(0.5);
    col *= clamp(1.0 - dot(centered, centered) * vignette_strength * 2.2, 0.25, 1.0);
    COLOR = vec4(clamp(col, 0.0, 1.0), 1.0);
}
```

Separating the texture crispness (`TEXTURE_FILTER_NEAREST` per 3D material) from the canvas-level Bayer dithering gave us clean dark-room readability without muddy UI fonts.

![Close-up inspection in Winter Fold showing Bayer 4x4 ordered dithering and crisp 2D SpecialElite HUD typography](/images/winter-fold/psx-shader-inspect.png)
*Screen-space Bayer dithering and 56-level color quantization over `NEAREST` 3D materials, while keeping 2D HUD text sharp.*

---

## 3. Procedural Audio Synthesis in Pure Python (`scripts/generate_audio.py`)

To give the soundscape a cohesive 22,050 Hz, 16-bit mono lo-fi texture, I built a Python `stdlib` synthesizer before selectively swapping in custom real-world recordings for specific foley actions (protected by a `_preserve_or_build()` disk check).

Key DSP building blocks used across the 21 audio streams:

- **Inharmonic Metallic Partials (`make_bell_toll()`):** Real cast-iron bells don't follow clean integer harmonics. Summing inharmonic frequencies `[(140, 0.55, 0.8), (166, 0.42, 1.0), (210, 0.30, 1.4), (282, 0.22, 1.9), (352, 0.14, 2.5)]` with exponential decay, an initial white-noise strike transient, and `math.tanh()` saturation produces a heavy minor-third iron toll.
- **2-Pole Resonant Formant Filtering (`biquad_bandpass()`):** Raw additive sine stacks sound synthetic. Routing saw/harmonic oscillators + breath noise through dual resonant biquad bandpass filters tuned around vocal formants (~640–650 Hz and ~1320–1350 Hz) transforms flat tones into organic bleats (`make_sheep_baa_normal()`, `make_sheep_baa_mimic()`).
- **Click-Free Ambient Loops (`crossfade_loop()`):** Filtered noise buffers never match sample-to-sample at loop boundaries. Overlapping the final 0.35–0.40s tail onto the head with an equal-power `sin`/`cos` quarter-wave crossfade prevents audible pops in `wind_loop.wav` and `barn_roomtone.wav` (which layers muffled plank wind over a 45 Hz sub-bass drone).
- **Transient Impact Shaping (`make_power_down()`, `make_chop_wood()`, `make_door_knock()`):** Combining exponentially pitched-down sine thumps (`190 Hz * exp(-t * 3.4) + 38 Hz`) with sharp high-frequency noise bursts (`exp(-t * 36.0)`) creates tactile weight without external DAW plugins.

At runtime, `AudioManager` (`scripts/audio_manager.gd`) smoothly interpolates wind attenuation vs enclosed roomtone (`update_environment_acoustics()`) whenever the player crosses between the snowy yard, cabin, and barn.

![The Black Bell in the east farmyard of Winter Fold](/images/winter-fold/black-bell.png)
*The Black Bell anchor prop in the east yard—paired with inharmonic metallic partials synthesized via `make_bell_toll()`.*

---

## 4. Porting to WebGL2 & Fixing Real Browser Edge Cases

Shipping only a Windows `.exe` creates massive friction for casual itch.io visitors and Game Jam judges. However, exporting a Godot 4 Forward+ 3D project straight to HTML5 introduced three immediate problems in testing—all solvable through platform-gated overrides (`OS.has_feature("web")`).

### A. Single-Threaded WebAssembly (`export_presets.cfg`)
Multithreaded Godot Web exports require `SharedArrayBuffer` and strict `COOP`/`COEP` headers, which frequently break or display blank screens across embedded iframes and Safari. Exporting with `variant/thread_support=false` and `renderer/rendering_method.web="gl_compatibility"` drops the compressed browser bundle (`WinterFold_Web.zip`) to **15.6 MB** (`index.pck` at ~6.2 MB + `index.wasm` uncompressed ~39.5 MB / ~10 MB compressed) and guarantees compatibility across Chromium, Firefox, and Safari.

### B. Fixing WebGL2 Shadow Acne & Lighting Attenuation
On the first WebGL2 test build, curved sheep meshes near the central barn stove exhibited severe black zebra-striping (**shadow acne**), and interior wooden walls rendered significantly darker than in Vulkan Forward+.
- **Root Cause:** WebGL2's dual-paraboloid `OmniLight3D` shadow maps and lower depth buffer precision caused self-shadowing artifacts at default bias values.
- **Fix (`main.gd`):** Disable shadows specifically on the omnidirectional stove light on Web (`stove_light.shadow_enabled = not is_web`), boost WebGL2 `shadow_bias` (`0.10–0.14`) and `shadow_normal_bias` (`2.8`) on `lantern_spot` and `moon_light`, and apply a `1.32x` energy compensation inside interiors on Web.

![Interior sheep barn lit by the central stove without WebGL2 shadow acne](/images/winter-fold/barn-flock.png)
*Sheep barn interior after WebGL2 omnidirectional shadow and `1.32x` interior energy compensation adjustments.*

### C. Crisp UI Filtering, Browser Pointer Lock & First-Load UX
- **Font Filtering:** Setting global `default_texture_filter=0` (Nearest) caused thin serif/typewriter glyphs (`SpecialElite.ttf`) to drop pixels when browsers scaled the canvas to arbitrary window sizes. Switching `default_texture_filter=1` (Linear) in `project.godot` kept 2D HUD typography razor-sharp while 3D world materials stayed strictly `NEAREST` via `_apply_psx_filter_recursive()`.
- **Pointer Lock Guard:** In browsers, clicking an uncaptured canvas triggers an asynchronous Pointer Lock request and immediately fires a mouse-down event. Without interception, players aiming a single-shot rifle accidentally wasted their bullet locking the mouse. In `main.gd`, when `OS.has_feature("web") and Input.mouse_mode != Input.MOUSE_MODE_CAPTURED`, the first left-click exclusively captures the cursor and marks the event handled (`set_input_as_handled()`), paired with a secondary `[P]` pause key since browsers intercept the first `ESC` press to release pointer lock.
- **Progress Feedback (`index.html`):** Because downloading and compiling ~10 MB of compressed WASM takes ~10–15 seconds on a cold cache, updating `#status-hint` dynamically via Godot's `onProgress` callback (`Loading Winter Fold (~15 MB)... XX%`) reduced perceived hang time before engine boot.

---

## 5. Automated Video Funnel: YouTube Shorts (9:16) → itch.io

Having a working build isn't enough if nobody clicks through. Because the entire 3D farm and camera system live inside Godot scenes, I treated trailer production like a deterministic unit test:

- **Programmatic 9:16 Vertical Shorts (`record_yt_short.gd`):** Instead of manually recording and cropping 16:9 gameplay, a headless-compatible `SceneTree` script overrides `set_process(false)` on gameplay, animates exact camera curves, lighting drops, head-turn keyframes, and synced SFX cues over 540 frames (18 seconds @ 30 FPS) using Godot's `--write-movie` Movie Maker at `540×960`, then upscales to `1080×1920` H.264/AAC MP4 via Blender VSE.
- **Animated Storefront Cover (`00_cover_animated_630x500.gif`):** Captured directly from Godot frame buffers to improve itch.io browse CTR compared to static cover images.

![Animated itch.io storefront cover captured directly from Godot frame buffers](/images/winter-fold/cover-animated.gif)
*The `630×500` animated storefront cover captured directly from Godot frame buffers.*

### Early Funnel Telemetry (Snapshot)

| Channel / Metric | Observed Early Numbers | Key Engineering & Product Takeaway |
| :--- | :--- | :--- |
| **itch.io Impressions** | **4,083** | Tagging (`PSX`, `Horror`, `Atmospheric`), animated GIF cover, and entering 4 seasonal Game Jams drove initial catalog discovery. |
| **itch.io Page Views** | **186** (~4.55% CTR) | Shipping an instant **Play-in-Browser WebGL2** build alongside the **42.07 MB Windows ZIP** removes the biggest barrier for Game Jam judges and casual horror players. |
| **YouTube Shorts** | **~600 views** (fresh 0-sub channel) | Trailer-style hooks drive passive views (~600) with zero comments; shifting to gameplay-quirk hooks or viewer-choice questions ("Which one isn't breathing?") is needed to trigger comment velocity and pin-comment click-throughs. |

---

## Wrapping Up

Keeping assets, shaders, audio synthesis, and even trailer capture **code-driven** paid off massively when iterating on player feedback. When an early Let's Play highlighted UI friction, audio balance issues, and even an unintended AI doorway collision quirk, updating the scripts, running automated headless regression checks (`verify_modular.gd`), and re-exporting both the **Windows x64** and **WebGL2 HTML5** builds took minutes instead of days.

You can test the WebGL2 build directly in your browser—or grab the Windows binary—at **[hacphong.itch.io/winter-fold](https://hacphong.itch.io/winter-fold)**, and follow short-form builds on **[YouTube @hacphonghorror](https://www.youtube.com/@hacphonghorror)**.
