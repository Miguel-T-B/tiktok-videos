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

## Connected tools (use them when the run has them; carry on without them when it does not)
- **vidIQ**: 75 credits left on 22 Dec, 150 a month, renews 19 Jan. At most 5 credits a run: one `vidiq_instagram_tiktok_outlier_search`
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
| Longest_Day_03 | Wed 23 Dec 18:00 | race |
| NASA_Lost_Spaceship_3D_Part1_12 | Sun 20 Dec 12:00 | 3D story part 1 (Mars Climate Orbiter) |
| NASA_Lost_Spaceship_3D_Part2_13 | Sun 20 Dec 20:00 | 3D story part 2 |
| Hubble_Blurry_Part1_14 | Wed 23 Dec 12:00 | 3D story part 1 (Hubble mirror flaw), voiced |
| Hubble_Blurry_Part2_15 | Wed 23 Dec 20:00 | 3D story part 2 (3 washers) |
