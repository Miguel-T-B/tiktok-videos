> **TikTok posting stopped on 23 Dec 2026 (Miguel's choice). The active channel is YouTube: see YOUTUBE.md. This file stays as the guide to the 3D toolkit.**

# TikTok studio playbook (@sockonhead1)

Goal: grow the TikTok account to 5,000 followers. Niche: space and science.

**Main format since 19 Dec (Miguel asked for it): 2-part true stories in 3D** (v12, v13; flat 2D first drafts were v10, v11).
3D engine: `gl3d.js` (WebGL toon renderer written from scratch, no libraries: rbox/sphere/cylinder/cone meshes, outlines, blob shadows,
`person()` 3D characters P3A/P3B with painted faces and poses PZ.*, `probe3()`, `globe()` textured planets with `tex_*.jpg`, `proj()` for 2D labels).
Scenes draw a 2D background on `x`, then `begin3()`, `camera()`, meshes, then `end3()`, then 2D captions. `film2.py` already starts Chrome with SwiftShader so WebGL works.
Modelled on a story video Miguel liked: a short true story with a twist, cartoon characters acting it out,
2–4 word captions popping in one after another (lower third), and Part 1 ending on a cliffhanger, with Part 2 posted
the same day (midday, then evening). Use real space and engineering stories, for example why Hubble needed glasses,
how Pluto lost planet status, Apollo 13's square filter in a round hole, or the Mir fire. Check every fact against NASA or other primary sources.
Toolkit: `story.js` (engineer characters ENGA/ENGB, poses PS.*, probe(), rocket(), control room, workshop, planet(),
capLine() captions, topTitle() 'PART 1' label, endCard()). Scenes are a list [start time, key] in `vNN.js`, as in v10.js/v11.js.
Music: `snd4.py` (pulse, arp, clock, heartbeat, beep, rumble, glide). Mux with `-af loudnorm=I=-13:TP=-1.5:LRA=9`.

**Voiceover (since 22 Dec, every story video has one).** Free and unlimited, runs here: `say.py` (Kokoro voice).
1. `pip install --break-system-packages kokoro-onnx soundfile`
2. Write the script in `linesN.txt`: one short sentence per line, `|` between captions, `^word^` for a yellow word.
3. `python3 say.py linesN.txt voN.wav` (default voice `am_michael`; keep the same voice on every story, it is the channel's narrator).
   It prints the length and writes `voN.json`, which is the CAP array for `capLine()`. Do this BEFORE the scenes:
   the voice sets DUR and every scene change, so the picture changes on the word it shows.
4. Mix the voice on top and duck the music under it:
   `ffmpeg -i silentN.mp4 -i voN.wav -i vN.wav -filter_complex "[1:a]apad,asplit[v][k];[2:a]volume=0.5[m];[m][k]sidechaincompress=threshold=0.03:ratio=6:release=300[d];[v][d]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-13:TP=-1.5:LRA=9[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart Name_NN.mp4`

**Look and story upgrades (from the cartoon-3d-short plugin; read its STORYTELLING.md and bible/ files if the skill is installed).**
- Hook = the absurd fact in one line, with a number. No date or background before it.
- One sentence = one shot, and each beat bigger than the last. Join beats with "so" and "but", never "and then".
- Do not say what the picture already shows. End Part 1 mid-action.
- Nobody is ever frozen: everyone breathes, blinks and looks around. Eyes move first, then the head, then the body.
- Fill the sets. v12/v13 looked empty: add 6 to 10 props per set (lamps, cables, mugs, papers, shelves, windows), a clear
  foreground, middle and background, and a light with a visible direction.
- Vary the camera: wide, medium, close-up and an insert of the key object, each with a slow move. Never the same framing twice in a row.
- Keep faces, props and captions out of the TikTok buttons: right 16 %, bottom 25 %, top 8 % of the frame. The caption line must not cover a face.
- Rockets, probes and planets look as close to the real thing as the engine allows: check a NASA photo first.


**3D story toolkit v2 (22 Dec, used for v14-v17; every new story should start here).**
- `props3d.js`: set dressing (desk, chair, crt, monitorFlat, mug, papers, shelf, crate, plant, wallClock, ceilPanel, cable/sag, rope,
  windowPane, cart, toolbox, floorStripes), `hubble()` model, `earth3()`, `spaceBg()`, `glow()` billboards, `shot(a,b,q)` camera moves,
  `post()` grade (vignette, soft-light tint, light beams, dust motes, flash, caption scrim), `sceneAt()`, `hitk()` overshoot keys,
  `cap2()` captions at y=1300 (above the TikTok buttons) and `title2()` at y=262 (below the top tabs), `partPill()`.
- `gl3d.js` now has key light colour `Lc`, hemisphere ground light `gnd`, two point lights `pts:[{p,c,r}]`, additive draws (`add:1`),
  auto blink + breathing on every `person()`, moods grin/shock/think/squint, `pitch` (lean forward), hand props (`prop`, `torch`),
  outfits `hood` (clean-room suit), `helmet` + `backpack` (astronaut/pilot), `cap`. Old v12/v13 still render the same.
- `hubble_sets.js` (cleanRoom, controlRoom, warehouse, mirror, nullTool, shuttle stack, orbiter, poses PZ2.*) and `genesis_sets.js`
  (desert, capsule, parafoil, heli with pilot, trackCam, genesisCraft, gswitch). Reuse the rooms: dress them differently per story.
- Music: `snd5.py` (Hubble) and `snd6.py` (Genesis) add click, clink, shimmer, rotor, wind, buzz to the snd4 kit.
- Lessons: keep the camera 2.5 m+ from any person (closer = a wall of head); light faces from the camera side or add a point light;
  a person in a vehicle needs a see-through canopy; captions must not overlap (cap2 shows each chunk only inside its own times);
  check every shot as stills before rendering, then fix the 3 weakest.
- Results so far (19-22 Dec): story parts ~760 views each, the same as the best what-if, and Part 2 kept almost all of Part 1's views.
  Likes are lower than the dance edits, so end every Part 2 with a strong one-line payoff card.

## Connected tools (use them when the run has them; carry on without them when it does not)
- **vidIQ**: about 70 credits left after the 22 Dec evening run (75 minus one outlier search), 150 a month, renews 19 Jan. Outliers on 22 Dec: 3D animated true stories with a voiceover and a concrete number in the first line (Skylab repair, "he drilled a hole in the train") are breaking out at 50-90x their median. At most 5 credits a run: one `vidiq_instagram_tiktok_outlier_search`
  (space story shorts) to see which hooks are breaking out now. Copy the pattern, never the video. Paid voice, music and AI clips need Miguel's yes first.
- **Firecrawl / Parallel Search**: fact checks on nasa.gov, esa.int and other primary sources.
- The workspace cannot download from mcp.vidiq.com or huggingface.co, so vidIQ sounds and clips cannot go into a video for now. Use `snd*.py`.

Older formats, still fine to mix in now and then:
1. **Science races / what-ifs**: one question hook, real numbers, payoff at the end (v1 to v6).
2. **"In this town, everyone dances" edits**: trend format with original characters (v7 to v9).

## Accounts
- Metricool brand (blogId) **8981894**, TikTok **@sockonhead1**, timezone **Europe/Madrid**.
- Videos are hosted in this public repo under `videos/`. Metricool takes the raw URL:
  `https://raw.githubusercontent.com/Miguel-T-B/tiktok-videos/main/videos/<file>.mp4`
- The owner (Miguel) has given standing consent to make videos and post them automatically.
  Never ask for or use the TikTok password: Metricool does the posting.

- v102 (strawberries) adds `berry_sets.js`: night farm beds, sprinklers, ice shells, talking flower and berry, thermometer, sinkhole cutaway; `person()` takes `ch.top()` for hats and moustaches. Render time was 17 minutes and the CRF 17 file was 102 MB, so re-encode to CRF 21 when muxing (95 MB limit).
- v103 (crane) adds `crane_sets.js`: lattice tower crane that turns, bends and falls, storm/evening building site, wind streaks, 3D arrows (`arrow3`), lever box, cabin with a live window, weathervane. Colours need six digits (`#ffffff`, not `#fff`). `say.py` takes about 2 minutes, so run it in the background; speed 1.14 gives 55.8 s for 155 words.
- **v501 (first long video, 4:03):** `chi_sets.js` has an 1850s street with talking buildings (`street`, `bld`), a cutaway ground with river and pipe (`cut5`), jackscrews (`jack`, `under`), a river map (`map5`), a tunnel, `studio()` close-ups (in v501.js), mule, cart, elephant. Scenes are one function per key in `SC5`; captions come from `caps()`. `film3.py` does contact sheets of any size and section renders (`rlong.sh` runs two at a time and skips finished sections). `join501.py` splices extra voice lines in and sets the pauses: `say.py` now reads years properly ("eighteen fifty-six") and has a `SAY` list for hard names; alone it leaves only 0.12 s between lines, too tight for a long video. Voice takes about 2 s of work per second of speech. Do not dress a character in top hat + white moustache (it looks like a famous board-game mascot).
- v104 (sunken boats) adds `boat_sets.js`: planked rowing boat with gaps that open and close (`boat`, `gap` 0..1, `level` = water inside), dawn/noon lake with jetty, lakebed with fish and weeds, boat shed, `cutaway()` of three planks with filler and a rib that snaps. Portrait framing is narrow: two people side by side need the camera 6 to 7 m away. The render took 17 minutes. One-pass loudnorm stopped at -15.3 LUFS, so add `,volume=2.2dB,aresample=192000,alimiter=limit=0.76:level=false:attack=3:release=60,aresample=48000` after loudnorm in the mix and check that the true peak stays below 0.
- v105 (soft tires) adds `dune_sets.js`: dune desert (day/dusk), ice cream truck with a melting cone that has a face, `tire()` whose bottom really flattens (`k` 0..1), camel, `sect()` sand cross-section, `glassFloor()` seen from below, crawler, 1942 swimming truck on a beach, `cabIn()` cab view, road. Rendering in two halves with `film3.py N --part 0 2` and `1 2` at the same time, then an ffmpeg concat, took under 10 minutes instead of 17.
- v106 (buried bell) adds `bell_sets.js`: `lathe()` for any round shape, `bell()` with a face, swing and a chunk that breaks off, `mould()` (clay that bulges and cracks, or bolted iron), `foundry()` room in 3 looks with a real pit in the floor, `section()` painted cut-through, 1737 fire night, bell frame on a hill. Names declared twice across set files stop the whole file from loading ("already been declared"), so check new names first. A pause for a sound (1.15 s before the bell) was spliced into the voice and its JSON after `say.py`. Two-part render took 5 minutes.
- v107 (weep holes) adds `weep_sets.js`: hillside street in 3 moods (`street7`: day, storm, morn), `rwall()` garden wall with a face that bulges, leans, cracks and leaks from up to 12 holes, `collapse()`, `sec7()` soil cross-section (water level, gravel, filter, dirt heap, water tank), flamingo, lemon tree, umbrella, floating car, garage. A 2D `timer()` in v107.js counts down through the story. Two-part render took 4 minutes.
- v108 (rubber shop) adds `quake_sets.js`: snowy village at blue hour (`town8`, `q` = seconds since the quake began), two open-front shops whose floors shift separately (`shop8`), plates that fall one by one and smash (`brk`), `stack8()` layered rubber and steel foot that shears or spreads apart, jelly, hospital on feet (`hosp8`), falling snow. `rbox` with a corner radius bigger than half its depth sticks out further than its depth, so put decals in front of the radius. Two-part render took 6 minutes.
- v109 (white railway) adds `rail_sets.js`: sunflower valley in 4 moods (`rail9w`: day, heat, uk, gold), two parallel tracks where one buckles (`track9`, `b` 0..1, `wz` = white from the front back to that z), sun with a face, engine (`eng9`), big rail piece with a face and grime (`rbig9`), thermometers, wheel, snail, bucket. Look at both tracks from above: the running surface needs its own colour or both look white. To fix one shot after the render, use `film3.py N --part i 16` for that sixteenth only and splice it in with ffmpeg trim + concat. Two-part render took 7 minutes.
- **v502 (second long video, 4:00):** `ice_sets.js` has `gnd2()`, a cut through the ground with seven tracks: trains are sliced open at the cut and show their passengers (`train2`), pipes, ice, a pit, a tunnel box that moves (`tn`), a digger (`chew`), ropes, and ground that rises or sinks (`hv`). Also `plat2()` (station platform, sideways trains, bent track with `wave`), `boxF2()` (the tunnel from the front with workers in six rooms), penguin, snail, freezer, pools and road tunnel. Ice needs strong blue under the orange summer light or it looks beige. **New tools for long videos:** `pace.py N` makes the voice and sets the pauses (a `~` at the end of a line = long pause; changing only pauses takes seconds), `sheet.py N 0.65` draws one still of every shot, `rlong.sh N 10` renders in sections and joins them, `mix.sh N seconds` mixes, and `thumb502.py` shows how to draw a thumbnail picture. The cuts list uses line numbers, so add lines before writing scenes. `enc.sh N out.mp4` encodes to about 89 MB. **Fault found here:** boxes whose size changes every frame filled the memory and the 3D picture vanished for seconds (only sky and captions left, no error). `gl3d.js` now clears them and `film3.py` stops if it happens. Always look at one frame per second of the finished file (`ffmpeg -vf "fps=1,scale=120:-1,tile=16x16"`) before posting.

## Making a video (all in this folder)
- Every video is a 1080x1920 canvas page: `vN.html` loads `lib.js` (text, captions, astronaut),
  `rig.js` (dancers, moves, planets with faces), `town.js` (town backdrop, camera, captions) and `vN.js`.
  `vN.js` defines `DUR`, `draw(T)` and `window.ready`.
- Check stills first: `python3 film2.py N 1.0 4.5 9.2` writes `cN.jpg`. Look at them.
- Render: `python3 film2.py N` writes `silentN.mp4` (30 fps, H.264).
- Music: original only. `snd3.py` has a 130 BPM funk engine (`funk`, `impact`, `roll`, `scratch` and more).
  Add a function `vN()` and an entry to `D`, then run `python3 snd3.py vN`. Aim for about -12 LUFS.
- Mux: `ffmpeg -i silentN.mp4 -i vN.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart Name_NN.mp4`
- Planet art: `h_<planet>.png` (static), `r_<planet>.webp` (180-frame spin sheets, 220 px),
  `r2_jupiter.webp` / `r2_venus.webp` (120 frames, 400 px). `sprites*.py` regenerate them.
- Needs Python (numpy, scipy, opencv, playwright) and Chrome at /usr/bin/google-chrome.

## Rules
- Original characters and music only: no Roblox, games, cartoons, brands or real people.
- Check every number or fact with a web search before it goes in a video.
- Hook in the first second. 15 to 25 seconds long (stories up to 40). Big captions in the top band (Anton font). End on a payoff or a loop.
- Posting: 2 a day, at 10:00 and 18:00 Madrid time. TikTok needs `tiktokData.title` (use the caption),
  `isAigc: true`, `PUBLIC_TO_EVERYONE`, `autoPublish: true`. Use `videoCoverMilliseconds` to pick a frame showing the hook.
- Metricool's free plan allows a limited number of scheduled posts. If a post is refused, stop and tell Miguel.

## Log
| File | Posted (Madrid) | Format |
|---|---|---|
| Solar_System_Dance_09 | Sat 19 Dec 10:00 | in-this-town (space) |
| Moon_Was_A_Planet_05 | Sat 19 Dec 18:00 | what-if |
| Monster_Dances_First_08 | Sun 20 Dec 10:00 | in-this-town |
| Planet_Drop_Race_01 | Sun 20 Dec 18:00 | race |
| Everyone_Dances_Except_Dave_07 | Mon 21 Dec 10:00 | in-this-town |
| Sun_Turns_Off_06 | Mon 21 Dec 18:00 | what-if |
| Jump_On_6_Worlds_02 | Tue 22 Dec 10:00 | race |
| Race_To_The_Moon_04 | Tue 22 Dec 18:00 | race |
| Longest_Day_03 | Wed 23 Dec (NOT posted, draft) 18:00 | race |
| NASA_Lost_Spaceship_3D_Part1_12 | Sun 20 Dec 12:00 | 3D story part 1 (Mars Climate Orbiter) |
| NASA_Lost_Spaceship_3D_Part2_13 | Sun 20 Dec 20:00 | 3D story part 2 |
| Hubble_Blurry_Part1_14 | Wed 23 Dec 12:00 | 3D story part 1 (Hubble mirror flaw), voiced |
| Hubble_Blurry_Part2_15 | Wed 23 Dec (NOT posted, draft) 20:00 | 3D story part 2 (3 washers) |
| Genesis_Catch_Part1_16 | Thu 24 Dec (NOT posted, draft) 12:00 | 3D story part 1 (Genesis capsule, stunt pilots), voiced |
| Genesis_Catch_Part2_17 | Thu 24 Dec (NOT posted, draft) 20:00 | 3D story part 2 (4 upside-down switches) |
