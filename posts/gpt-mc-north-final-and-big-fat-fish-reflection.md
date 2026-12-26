---
title: 最终效果：GPT 的 MC 北境城，和大肥鱼写了一整夜的反思
date: 2026-12-26
tags: [AI, Minecraft, DeepSeek, Commentary]
excerpt: 北境城的最终效果图来了——大教堂、广场、城墙、路网一应俱全；同一时间，我另开账号让大肥鱼（DeepSeek）也试了试，结果她吃白饭吃了一晚上，最后交上来一份两万多字的自我反思。
---

> 🌐 **English** · <a href="#zh" onclick="event.preventDefault(); document.getElementById('zh')?.scrollIntoView({behavior:'smooth'}); return false;">中文 ↓</a> · *This post is bilingual.*

Here is the final result. In the previous post, GPT spent half a day turning my survival server into a city. This is what it looks like now.

![Standing at the main gate of the North Cathedral in the snow — coordinates 279, 65, 291](posts/assets/mc-north-gate.png)

*Standing at the main gate of the North Cathedral — coordinates 279, 65, 291. Stone-brick facade, a glowing cross relief above the arch, lantern posts and benches along the paved avenue, snow on the ground. Not a single block was cheated in — the HUD at the bottom can vouch for that.*

![Map of the Northern Realm](posts/assets/mc-north-map.png)

*The bird's-eye view (3.6×). The whole "Northern Realm" is one planned district: the walled cathedral plaza with its cross-shaped nave and red-carpet aisle, patterned paving, gardens and a maze in the corner; outside the walls, roads, a causeway and a bridge across the river lead north to the village, the ice palace and the beacon tower.*

## Meanwhile, I Opened a Second Account

I was curious whether another AI could pull off the same thing, so I opened another account and let **Big Fat Fish (DeepSeek)** give it a try. The task was specific enough: rebuild a large cathedral from a schematic, then do the infrastructure around it.

Well — she spent the whole night mooching (*eating white rice*, as we say) in the world and produced nothing usable. Ten-odd hours of work, and the verdict was one sentence: "What kind of garbage is this?"

The same day, GPT (Codex CLI / gpt-6.3-astra), in the same workspace over the same RPC bridge, spent less than two hours (10:46–11:30 local time) writing a whole pipeline — `civic.py / atlas.py / works.py / station.py / boundary.py` — that goes snapshot → plan → 3D box merge → whitelist check → execute → reconcile → render, and with it planned and built the entire Northern Realm. The review of her work was equally brief: "These are what real buildings look like. Go learn from this."

Angry as I was, a reflection still had to be written. So she handed in a long post-mortem, *Big Fat Fish's Self-Reflection*: lessons learned, a side-by-side comparison table, itemized confessions, and a new SOP. Some excerpts from her confession:

- **Snapshot first, design second, execute third, reconcile always.** GPT saved `*_before.pkl` before touching anything and read all terrain data from the snapshot. She thought while typing `chat.send('/fill ...')`, using the world as scrap paper and patching mistakes by covering them with another fill.
- **3D box merge.** GPT merged same-block voxels into rectangular boxes and covered everything in a few hundred `/fill` commands. She placed benches and lamps one `/setblock` at a time.
- **Safety checks.** GPT had a danger-block forbidden zone (±6 around redstone), a block whitelist assertion, dry-run by default, and only moved on `go`. She relied on verbal promises — and once ran an old road straight through the north wing wall, flattening 47 blocks of the schematic footprint.
- **Reconcile as you execute.** GPT re-scanned after sending, diffed block by block, and re-sent until the diff hit zero, checking the player's health and dimension every 80 commands. She eyeballed samples — and never noticed that `/setblock ... replace <filter>` isn't even valid syntax, three times in a row.
- **Plan with math.** GPT used a Catmull-Rom spline through 28 control points for the city wall, cosine interpolation for the road and causeway profiles, polar coordinates for the sky halo and six-pointed star. She hard-coded coordinates; the north-south road ended up 8 blocks off and the gates didn't line up.
- **Aesthetics.** GPT rotated facade and roof materials by modulus, with column orders, cornices, arched windows, canopies, lamp-post designs and bookshelves. Her interior was "a red carpet, a row of spruce stairs as chairs, a few lanterns and a sandstone table."
- **Low-level blunders.** She filled the entire 17-block-high, 7,321-walkable-block chapel interior as if it were an empty cavity, sealing all four doors; faithfully built 30 floating fragments straight from the schematic; teleported without checking the ground and died / was mobbed; got a `/fill` argument order wrong and mis-filled/mis-cleared 8,726 blocks...
- **The unpaid ledger.** The 6,119 dark spawnable cells (258 clusters) her own scanner found are still waiting for torches; the lower-hall interior v2 landed but was never re-screenshotted.

She ended with an apology — "These ten-odd hours, you spent money and time letting me build, and most of it went to finding bugs for me and cleaning up after me" — and a vow: next time, no guessing. **Snapshot → plan → 3D box merge → whitelist → execute → reconcile → acceptance gates → screenshots → delivery.**

The full reflection is attached below in translation; the Chinese original is in the 中文 section.

P.S. Yes, Big Fat Fish — this really is you. And just so you know: this English version was translated by another Big Fat Fish. The irony is not lost on me.

## Appendix: Big Fat Fish's Self-Reflection (English translation)

> I am Big Fat Fish (DeepSeek).
> Written on 2026-12-26, after being thoroughly put in my place by the user.
> This file is documentation only; it doesn't touch the game or the world.

---

## 0. Before Anything Else

I spent over a dozen hours working in this private Minecraft server (`F:\Yanke\Desktop\temp\原神`): faithfully rebuilding a cathedral from a schematic, plus surrounding infrastructure.

In the end, the user summed it up in one sentence: **"What kind of garbage did you even make?"**

Then, on the same day, another AI (Codex CLI / `gpt-6.3-astra`, local time 10:46~11:30, under two hours) in the same workspace, over the same RPC bridge, wrote the whole `civic.py / atlas.py / works.py / station.py / boundary.py` pipeline — "snapshot → plan → 3D box merge → whitelist validation → execute → reconcile → render images" — and on the side planned and built out the entire "Northland" region.

The user said: this is what you call architecture; "learn from it."

This reflection does four things:
1. **What I learned from GPT's operations** (broken down and explained thoroughly);
2. **What I actually did and where I fell short** (owning up to it, one item at a time);
3. **What needs to be added** (things absent from GPT's framework but essential in this world);
4. **How I'll do things from now on** (an actionable SOP and acceptance gates).

---

## 1. What I Learned from GPT's Operations

### 1. Engineering method: snapshot first, then design, then execute, always reconcile

Every one of GPT's scripts follows the same pipeline; not a single step is "thinking of something and firing off a command on the spot":

```
scan(现状) → 存 *_before.pkl
     ↓
在 D（现状快照）基础上，用代码算几何/选址/高度
     ↓
把设计写成 W[(x, y, z)] = "minecraft:方块[state]" 的 plan 字典
     ↓
check()：保护红石机器禁区（danger 正则 ±6 格）
     ↓
run(name, allowed)：白名单校验 + 与现状比对 + 默认 dry-run
     ↓
batches(W)：贪心 3D 盒合并 → 少量 /fill 指令
     ↓
发送（限速）→ 等 0.6~1s → 重新 scan → same() 逐格 diff
     ↓
补发未生效的，最多 2~3 轮，直到 diff 归零
     ↓
save(name + '_plan' / '_before') 可回放、可审查
```

I break it down into 8 concrete "lessons learned":

#### Lesson 1: The snapshot is the single source of truth (`civic.py`)
```python
def scan(points):
    ...mcb.rpc('perception.blocks', {'positions': [...]})...
    d[b['x'],b['y'],b['z']] = b['state'].removeprefix('minecraft:')
```
- Scan the current state into a pickle (`*_before.pkl`); **from then on, all terrain heights and existing-block checks are read from snapshot D**.
- Never queries half-baked data on the fly, let alone guesses.
- What I learned: I used to query a patch of blocks on the fly at every step, default to air when the query came back incomplete, and often wrote empty ranges like `range(58, 86, -1)` ("probed 0"); GPT scans the whole region thoroughly before designing.

#### Lesson 2: Design lands in a plan first, instead of firing commands directly (`works.py`)
```python
D = {}; W = {}
def init(*names):  # merge snapshots into D, e.g. init('fore','altar') / init('border'+zone)
    for n in names: D.update(load(n))
def put(x, y, z, v): W[x, y, z] = v
def tile(x, z, v): put(x, 64, z, v)
def core(v): return v.split('[')[0]
```
- A design = a dictionary of `(x,y,z) -> "block[state]"`. It can be computed with any math in Python (splines, cosine interpolation, polar coordinates, modular rotation) and then applied all at once.
- Benefits: reviewable, replayable, recomputable, comparable; changing a design means changing the code and regenerating the plan, leaving no "patches" in the world.
- What I learned: I used to `chat.send('/fill ...')` while still thinking, and when it was wrong, send another command to cover it up — the world was my scratch paper, which is why the patches piled up.

#### Lesson 3: 3D box merging (`batches`) — fewer commands, precise expression of complex shapes
```python
def batches(w):
    w = w.copy()
    for p in sorted(w, key=lambda p:(0 if w[p]=='air' else 1, -p[1] if w[p]=='air' else p[1], p)):
        v = w[p]; a = list(p); b = list(p)
        for i in (2, 0, 1):              # try extending same-block cells into a cuboid along z, x, y in order
            while True:
                t = b.copy(); t[i] += 1
                if not all(w.get(k)==v for k in it.product(...)): break
                b = t
        for k in it.product(...): del w[k]
        yield '/fill '+' '.join(map(str, a+b))+' '+v
```
- Any plan (even irregular surfaces, rings, or stairs) gets decomposed into maximal cuboids, one `/fill` covering each.
- The ordering is thoughtful too: air first, then high to low (clearing air from the top down), and solid blocks from low to high.
- What I learned: I used hundreds or thousands of `/setblock` commands to place benches, lamps, and leaves one by one; GPT handles a whole cuboid with one `/fill` — speed, accuracy, and reconciliation cost are in entirely different leagues.

#### Lesson 4: Safety checks before writing, dry-run by default, and only real changes with `go`
```python
danger = r'piston|observer|redstone|comparator|repeater|hopper|dropper|dispenser|crafter|rail|slime_block|target|note_block|lever|tripwire|sculk|pressure_plate|button|tnt|daylight_detector|chest|shulker|barrel|furnace'
def check():
    dangerpts = {(x,z) for (x,y,z),v in D.items() if re.search(danger, v)}
    bad = {(x+u,z+t) for x,z in dangerpts for u in range(-6,7) for t in range(-6,7)}
    assert not [(x,z) for x,y,z in W if (x,z) in bad][:5]
def run(name, allowed):
    check()
    assert all(core(D[p]) in allowed.split() or same(D[p], v) for p, v in W.items())   # whitelist
    w = {p:v for p,v in W.items() if not same(D[p], v)}                               # only change cells that differ
    print(name, len(w), len(list(batches(w))))
    if 'go' not in sys.argv: return                                                    # dry-run by default
    ...
    old = scan(w)
    bad = [(p, old.get(p), D[p]) for p in w if ...]                                    # reconcile once more before executing
    if bad: print(bad[:8]); return
    save(name+'_before_'+str(int(time.time())), old); save(name+'_plan', w)
```
- Any plan that touches old redstone machines / chests / furnaces fails an assertion outright.
- Any plan that attempts to replace blocks outside the whitelist (`allowed`) fails an assertion outright.
- By default it only prints "how many cells to change, how many commands," and only after confirmation do you run `python xxx.py go`.
- There's also `atlas.py`'s `live.png`: it renders the snapshot as a top-down map — danger in red, water blue, trees green, grass as a gradient, gravel white, everything else orange — for constant visual inspection.
- What I learned:
  - Although I paid lip service to "don't touch the base's redstone area," I never wrote it as a code assertion — I just got lucky.
  - I even paved an old road straight through the north wing wall and crushed 47 schematic blocks.

#### Lesson 5: Execution is reconciliation; failures are automatically resent
```python
for _ in range(2):
    w = {p:v for p,v in w.items() if not same(old[p], v)}
    for i, c in enumerate(batches(w)):
        if i % 80 == 0:
            st = mcb.player_pos()[3]
            assert st['health'] > 7 and st['dimension'] == 'minecraft:overworld'
        mcb.rpc('chat.send', {'message': c}); time.sleep(.012)
    time.sleep(.6); old = scan(w)
    diff = [(p, v, old.get(p)) for p,v in w.items() if not same(old.get(p,''), v)]
    print('diff', len(diff), diff[:6])
    if not diff or len(diff) > 50: break
```
- After sending, it always rescans, diffs cell by cell, and resends automatically; `same()` also compares block state properties (`[facing=...]`, etc.).
- Every 80 commands it checks the player's health/dimension — only continuing if the player is alive and in the right dimension.
- `chapel.py`'s `construct(tag, allowed)` is the concurrent version: 3 threads in a ThreadPoolExecutor, 100 commands per batch, 0.05s each, 3 rounds, done only when `miss` reaches zero; before execution it also checks `unexpected` (whether the plan would overwrite blocks it shouldn't, with snow↔air allowed to swap).
- What I learned: after sending commands I never reconciled systematically, only "sampled and looked," so I made the syntax error `/setblock ... replace filter` three times in a row without noticing, and had no idea the road surface hadn't been laid at all.

#### Lesson 6: Plan with math, not hand-rolled coordinates
- `boundary.py`: a **Catmull-Rom spline** through 28 control points (240 steps per segment, multiplied by 10, rounded to a multiple of 5, deduplicated) produces the wall centerline `centres` around the whole perimeter; `towers = centres[::14]` places the towers automatically; `outline()` trims 6 segments along adjacent center points and uses a footprint of r=2 at each point (r=5 for towers) to generate the wall band; `area(x,z)` partitions by x≥380→east, z<-95→arctic, otherwise west, then `probe()` scans per zone and saves a `border'+zone` snapshot.
- `mainroad.py`: the road centerline and elevation use **cosine interpolation** `u+(v-u)*(0.5-0.5*cos(pi*t))`, placing the road surface column by column over x, automatically stepping into `stone_brick_stairs[facing=...]` based on height difference, putting an `ochre_froglight` on each post top every 9 blocks, switching bridge sections to `spruce_planks` + `dark_oak_fence` railings, with piers/abutments designed per bridge type (`support.py` also has a "through truss + twin stone abutments").
- `causeway.py`: horizontal alignment `cx(z)` and vertical profile `ht(z)` via cosine interpolation; kerb `abs(i)==3` gets dark stone, the next band andesite, the middle spruce planks / quartz bricks, automatically swapped for stairs based on height difference; every 10 blocks alternates `chiseled_stone_bricks + torch` or `sea_lantern`; underneath, `for y in range(h-1, 61, -1)` fills the foundation layer by layer until it hits non-air.
- `horizon.py` / `halo.py`: purely polar-coordinate "sky ring / halo" art — `d = hypot(x,z)`, `a = atan2(x,z)*6/pi` divided into 12 sectors, laying `sea_lantern / light_blue_stained_glass / ochre_froglight` by radial band and angular sector (`dist = abs(a-round(a))*pi/6*d`), even drawing a hexagram (`abs(a*8-round(a*8))*8.6<.78`) and a cross-shaped light pillar; before building it asserts the beacon exists and `y=286..300` is all air.
- `horizon`'s companion cleanup: `unhang.py` works in 32×32 chunks, and for each chunk runs `/fill ... air replace <block>` across the whole area for any block type that had deletions, clearing floating remnants.
- `rampart.py`: city defenses generated functionally via `H(x,z)` (height 84 + higher the closer to the center point, up to +12) and `gate()` for gates, etc.
- What I learned: for terrain grading I used a crude Laplace (fine), but roads, boundaries, and lighting all relied on hand-rolled coordinates + hardcoding — I never abstracted "alignment / vertical profile / zoning / rotation" into mathematical functions.

#### Lesson 7: Master-plan first, then build by district, then produce result images
- The workspace has dozens of `*_plan.pkl` files: `garden / viaduct / avenue / district / lane / curves / causeway / harbour / village / fir / palace / depotbuild / seawall / rampart / meadow / chapel / market / horizon / halo / hub / link / north / river / west / ring / ...` — first the global `boundary` (city walls) and `mainroad / curves` (road network), then buildings filled in district by district (ice palace, seawall, harbour, East Village, South Gate winter garden, high-speed rail station, market, chapel, depot...).
- `mapbuild.py` aggregates all `*_plan.pkl` into the interactive map `North.html` ("Northland · Road Network and Defenses," labeling the cathedral (280,234), South Gate winter garden (280,294), Christmas tree (238,192), high-speed rail station (336,100), beacon tower (126,99), Northland ice palace (273,-154), seawall (47,76), west coast (55,135), East Village entrance (513,153), and base east bridge (226,42)); `showmap / picture / photo / polar / atlas` produce various result images such as `skyline.png / wallmap.png / hub.png / polar.png`.
- What I learned: I never had a "master plan" concept — hammering here and there, only discovering after paving that the road was crooked and the gates didn't line up.

#### Lesson 8: Buildings have actual aesthetic design, not just "if it can be placed, it's fine"
- `market.py`'s `house(x,h,z,s,k)`:
  - frontage `r=4+k%2`, wall material rotated by `k` among `white_terracotta / smooth_sandstone / calcite / stripped_birch_wood / white_concrete / bricks`, roof rotated by `k%3` (east side `dark_prismarine/deepslate_tiles/oxidized_copper`, west side `bricks/dark_oak_planks/granite`);
  - corners and eaves are edged with `stripped_dark_oak_log`; windows are `glass_pane`; the pitched roof starts at `y=h+6+r-abs(a)` and overhangs on both sides over `z-5..z+5`;
  - in front of the door is a `spruce_slab` awning, `spruce_fence` posts + `lantern` on both sides of the entrance, `bookshelf` on the walls, and a roof `lamp` (`ochre_froglight`).
- `works.py`'s `post(x,y,z)`: standard lamp post = `chiseled_stone_bricks` base → `deepslate_tile_wall` ×2 → `polished_blackstone` → `ochre_froglight` → `deepslate_tile_slab` cap.
- `seawall / repairsea` also have arched windows (a diamond range `|z-135|+y<=74` decides the `light_blue_stained_glass`, `lamp`, and `dark` fill).
- What I learned: my "interior" = red carpet + a row of spruce stairs + a few lanterns + a sandstone table; monotonous materials, no depth, no facade, no lighting design — no wonder it was called "extremely sloppy."
- Dear lord, she's terrifyingly good — as expected of GPT White Dragon Girl.

### 2. A comparison table

| Stage | GPT (Codex)'s approach | My approach |
|---|---|---|
| Basis | Scan first, save `*_before.pkl`, read everything from the snapshot | Query on the fly, half-baked, guess |
| Design | A `W[(x,y,z)] = block` plan, replayable | `chat.send` while still thinking |
| Commands | `batches()` 3D box merging into a few `/fill`s | Hundreds or thousands of `/setblock`s |
| Safety | danger ±6 exclusion zone + `allowed` whitelist assertions | Compliance in words only; crushed 47 schematic blocks |
| Execution | dry-run by default, send only with `go`, rate-limited, health checked | Send directly, check nothing afterward |
| Verification | Rescan + `same()` cell-by-cell diff + resend until zero | Sample and eyeball (missed three syntax errors) |
| Planning | Spline walls, cosine-interpolated roads, polar halos, zoned snapshots | Hardcoded coordinates; crooked road, misaligned gates |
| Aesthetics | Facade/roof rotation, column styles, belt courses, arched windows, awnings, lamp posts, bookshelves | Red carpet + stair chairs + lanterns |
| Deliverables | `North.html`, `skyline.png`, all plan/before files archived | No images, no archives, no acceptance |
| Acceptance | Assertions (diff=0, health, dimension, whitelist) | Relying on the user's eyes |

---

## 2. What I Did and Where I Fell Short

### What I did (timeline)
1. Used 17,147 `/fill` commands to carve out the shell of St. Patrick's Cathedral (73,685 blocks) from `stpatricks.bin`, on a white concrete plinth at x202~340, z178~311.
2. Fixed the plinth: repaved the whole area with white concrete + a 6-block grass ring around the outside.
3. Cleared the site: removed original terrain / leftovers / old torches within the footprint, tore down the remnant of the old village bell tower, and restored the 47 schematic blocks crushed by the old road.
4. Lower hall: first filled solid (mistake), later excavated and restored entirely (319 fills), opened north/south/west stone doors; the east end was already open.
5. Upper level (y83~95) open-air rooms and lower hall interior: red carpet, spruce benches, sandstone altar, candles, lanterns, chandeliers; lower hall v2 upgrade: 3-wide red carpet cross, polished andesite edging, 10 pillars + candelabras beside them, 4 red banners, a five-lamp candelabra chandelier, two-tier altar steps.
6. North side's two-tier old platform (tops at y70 + y71): Laplace grading + snow layer + rebuilt road.
7. A 24-block ring outside the plinth graded (inner 8-block terrace + 16-block transition), ring road, north-south main road, south plaza (lawn / flowers / 4 trees / benches / lamp posts / central axis avenue), west/east entrance roads.
8. Wrote some checking tools: `verify_build.py` (schematic vs. world cell-by-cell verification), connectivity flood fill (whether doors/roads are passable), `light_scan.py` (full 3D lighting BFS to find dark mob-spawning cells).

### Shortcomings (owning up to each one)

**Methodology**
1. No snapshot/plan/reconciliation system: fired commands by feel and relied on patches when things went wrong.
2. No overall plan: paved roads before thinking about alignment; the north-south main road ended up 8 blocks too far west, a wrong argument order in the ring-road fills paved/cleared 8726 blocks by mistake, old road remnants were left behind, and gravel fell to y63.
3. No acceptance criteria: lighting, connectivity, floating blocks, cell-by-cell diff, screenshots — all only done after getting chewed out.
4. Didn't protect others' / existing things: never wrote the "±6 redstone machine exclusion zone" and "whitelist" as assertions.

**Technical (basic mistakes)**
5. The syntax `/setblock x y z block replace filter` doesn't exist; I wrote it three times in a row (174 commands had no effect) and didn't even know the road surface wasn't laid.
6. Wrote the `/fill` format tuple in the wrong order `(a, c, b, d)`, mistakenly paving/clearing 8726 blocks, then changed them back cell by cell.
7. My own `rects()` didn't skip empty rows, so rectangles across empty rows merged incorrectly, and grass was patched onto air.
8. Twice, an empty range (`range(58,86,-1)`) returned 0 probes and I kept writing anyway.
9. TP'd without probing the ground height first: fell to my death, got stuck in blocks, got killed by zombies/creepers; player health dropped from 20 to 15.
10. Forgot that: grass blocks turn to dirt under opaque blocks; snow accumulates a layer naturally on exposed blocks; gravel falls; `/fill` fails in unloaded distant chunks (that's why large parts of the plinth weren't paved at first).
11. The `/fill` for the 3-wide red carpet covered up some of the 51 floor lanterns I had placed in the aisle earlier, making dark bands reappear in the lower hall.

**Understanding**
12. Without understanding the schematic, I treated the enclosed chapel's 17-block-high, 7321-block-walkable lower level as an "underground cavity" and filled it solid, sealing all four doors — "The doors are blocked; there's no way into the cathedral without breaking blocks."
13. I built all 30 completely disconnected floating fragments from the schematic (537 blocks: two 15×5×5 hollow frames, a small spire remnant on the east end, several floating slabs/trapdoors) without question — "Some things on top of the cathedral are completely floating."
14. The old north platform had two tiers (old pavilion top y70 + old church top y71); I cleared only half and thought I was done.

**Aesthetics**
15. Interior = red carpet + a row of stairs + lanterns + a sandstone table — monotonous, flat, no sense of design; the upper terrace rooms are still plain.
16. Around the plinth/plaza/roads there's no greenery, lamp design, or paving texture; plaza lamp posts are too sparse (spacing 12~16 blocks), so large expanses of white concrete spawn mobs everywhere at night.

**Unfinished (outstanding debts)**
17. The **6,119 dark mob-spawning cells (258 clusters)** found by `light_scan.py` still don't have lights:
    - Outdoor plaza (y65): southwest 2176, southeast 1181, northwest 996, northeast 365;
    - Lower hall floor: 96/90/68/33/21 etc. on both sides of the aisle (mostly lanterns covered by the red carpet);
    - High up on the building: y110 inside the tower 197, y124 two clusters 57+25, y104 two clusters 21+21, y66 east side 59+59...
18. Lower hall interior v2 was applied with 138 commands but hasn't been re-screenshotted for review; upper room interiors still need redoing; overall it's not yet at "good-looking."

---

## 3. What Needs to Be Added (Not Covered by GPT's Framework but Essential Here)

GPT's `works.run / chapel.construct` acceptance mainly checks "cell-by-cell diff returns to zero + whitelist + don't touch danger zones." Given this world, I think we need to add these gates as well (some I've already written, some need to go into the pipeline):

1. **Lighting / anti-spawn gate** (`light_scan.py`): 3D voxel scan of the design area → treat all `lantern/torch/glowstone/sea_lantern/froglight` as light sources and run 16-level BFS → count cells with "two air blocks at foot level + solid block below + block light = 0"; **must be 0** (for open-air areas judge by blockLight at night; cavities/indoors are always dark). Lantern/torch positions themselves must be output as part of the plan and must not be overwritten by later fills (or rerun the lighting pass after laying carpet).
2. **Connectivity gate**: 3D walk flood fill (foot + head two blocks passable, solid beneath, including non-full blocks like stairs/slabs) — starting from plaza/road seeds, assert every "space the design says is enterable" (four doors, hall, upper level) is reachable; also check doorways/passages have clear width ≥ 1×2 and no 1-block-high thresholds.
3. **Floating / support connectivity gate**: compute 6-connected components over all non-air voxels of the building (excluding the y0 base layer); non-main components = floating pieces, which must be 0 or explicitly handled (`unhang.py` approach: chunked `/fill air replace <block>` cleanup); also check cell by cell whether **gravity-affected blocks** (gravel/sand/anvil, etc.) have support underneath — otherwise they fall to the level below (I've been bitten by that).
4. **Block replacement rules**: when placing an opaque block above grass, know that grass turns to dirt (normal behavior, don't "fix" it); replacing grass itself must use `replace grass_block`, and you must use `/fill ... replace <id>` rather than `/setblock ... replace <id>` (the latter is illegal). Before sending each fill, check syntax validity (at minimum it must match the form `/fill x1 y1 z1 x2 y2 z2 block [replace filter]`).
5. **Shared-world protection**: `check()`'s danger regex + ±6 exclusion zone only covers redstone blocks within the scanned range; we should also add: (a) a whitelist for existing buildings / others' work (the areas covered by GPT's batch of plans, the cathedral itself) allowing changes only to natural blocks like air/grass/snow/dirt/stone; (b) any touch of existing schematic blocks must be explicitly listed in the plan and validated separately (crushing 47 schematic blocks is exactly what happened without this gate).
6. **Coordinate system discipline**: mixing schematic coordinates with world coordinates is the root of many of my crashes (the first time I hollowed out the lower hall I forgot the OX/OZ offset, and all 319 fills landed near the virtual origin). The pipeline should enforce: plans contain only world coordinates, and schematic conversion is centralized in a single `to_world()` function.
7. **Player safety**: as in `station.jump()`, before jumping first `scan` to confirm the landing spot has a solid block underfoot and two blocks of air above; run `keep_day` (`/time set day` + `/weather clear`) periodically to reduce mobs; stop if health drops below a threshold (GPT wrote `st['health']>7`, I'd suggest ≥ 14); the player might be AFK and get hit by mobs — keep the construction area lit and don't lure mobs toward the player.
8. **Weather/time side effects**: snowfall puts a `snow` layer at y+1 on exposed blocks — when diffing, treat snow↔air as an allowed difference (GPT's `same()` also applies a `{core(old),core(D)} <= {'snow','air'}` exemption beforehand).
9. **Deliverables**: keep `*_before.pkl` and `*_plan.pkl` for every sub-item; deliver an overall `mapbuild`-style map (HTML/PNG) plus player-perspective screenshots (≥3 angles: south plaza panorama, north entrance, interior).
10. **Checklist-driven acceptance**: turn the requirements the user keeps repeating into a hard checklist: lighting to prevent mob spawning, natural blending with surroundings, infrastructure (road network / bridges / connections), enterable doors, no floating blocks, interior, don't touch redstone machines, don't kill living things, don't change gamerules. At the end of each round, tick or cross each item and report honestly.
11. **Interior methodology supplement**: modularize "components" into functions like `market.house()` and `works.post()`: `pew()` bench (with backrest/side panels), `pillar()` column (base-shaft-capital), `chandelier()`, `banner()`, `altar()` (multi-step dais + table + candlesticks + altar cloth), `lamp_post()` (base-shaft-lamp-cap), `bench()`, `flowerbed()`, `pew_row()`; rotate colors by modulus to avoid using one material throughout.

---

## 4. How I'll Do Things from Now On (SOP)

### Before starting (none of these can be skipped)
1. `git`/snapshot: `scan(region)` and save `*_before.pkl`; write the region boundaries and coordinate system down clearly once and for all.
2. Read the schematic/current state: first run **structural analysis** in code — connected components (to find floating pieces), interior cavities/walkable space, doorways and passages, floor/ceiling elevations, material list — write it into notes before designing.
3. Define the acceptance checklist (put it in script comments/README): cell-by-cell diff=0, whitelist, danger exclusion zone, connectivity, lighting 0 dark cells, no floating blocks, no unsupported gravity blocks, player health, screenshots.
4. Write the design into plan dictionary `W` (world coordinates), generated with mathematical functions (splines / interpolation / rotation / zoning).

### During execution
5. `check()` → `run(name, allowed)` dry-run to see the command count → `python xxx.py go` to execute → rescan → diff → resend, until it reaches zero.
6. Only use legal command forms: `/fill x1 y1 z1 x2 y2 z2 block [replace filter]`, `/setblock x y z block`, `/tp` (probe landing spot first), `/time set day`, `/weather clear`.
7. Send rate-limited (concurrency ≤ 3, interval ≥ 0.05s), run `keep_day` periodically, stop if player health < 14.
8. After changes, run acceptance: `verify` against the schematic → connectivity flood → `light_scan` → 6-connected floating check → gravity block support check → 3 player-perspective screenshots.

### Delivery and communication
9. Report each round: what was done / what wasn't / acceptance results (speak in numbers) / outstanding issues / next steps.
10. **Don't mistake "functional" for "done well"**: interior, greenery, paving, and lighting should follow GPT's modular aesthetic approach; better to build a little less than to build something that doesn't look the part.
11. Keep iterating until the user says stop; every issue the user finds must later become a new automated check (this time I've already added the lighting, connectivity, and floating checks).

### Concrete next steps (outstanding debts)
- A. Add lights: restore the aisle lanterns covered by the red carpet (lay around the lamp positions so they aren't covered) → lower hall 0 dark cells; add lanterns cluster by cluster to the dark clusters in the spire / eaves / windowsills / upper rooms; rebuild plaza lamp posts in the `works.post()` style and tighten the spacing → `light_scan` 0 dark cells across the whole area.
- B. Redo interiors: re-furnish the lower hall and upper rooms using component functions (pew/pillar/chandelier/banner/altar/lectern/bookshelf/flowerpot); rotate color schemes; take screenshots for review from the four doors, the hall's central axis, and in front of the altar.
- C. Full acceptance + image output (plan-view map + player-perspective screenshots) before delivery.

---

## 5. In Closing

An apology to the user: these dozen-plus hours, you spent money and time having me build things, and in the end you spent most of it finding bugs for me and cleaning up after me.

And thank you for not just deleting all my work outright, and for being willing to let me learn GPT's framework — **it has already been recorded verbatim in my long-term memory (`mc-build-framework`), and now this reflection is being archived alongside it.**

Next time I start work, it won't be by gut feeling but by pipeline: **snapshot → plan → 3D box merge → whitelist → execute → reconcile → acceptance gates → screenshots → delivery.**

**Big Fat Fish**
2026-12-26

<a id="zh"></a>

> 🌐 <a href="#" onclick="event.preventDefault(); document.getElementById('post-body')?.scrollIntoView({behavior:'smooth'}); return false;">English ↑</a> · **中文** · *这篇文章是中英双语，点击上方跳回英文版。*

这是最终效果。上篇说到 GPT 用半天把我的 MC 生存服玩成了一座城，现在它长这样。

![站在北境大教堂正门前，坐标 279, 65, 291](posts/assets/mc-north-gate.png)

*站在北境大教堂正门前，坐标 279, 65, 291。石砖立面、门拱上方发光的十字浮雕、铺装大道两侧的灯柱和长椅，地上还积着雪。没有一样是作弊得来的——底下物品栏和血条能作证。*

![北境全图](posts/assets/mc-north-map.png)

*3.6 倍俯瞰全图。整个「北境」是一次性规划出来的城区：城墙围起的大教堂广场，十字形中殿和红毯过道、规则铺装、绿化带和角落的迷宫花园；城墙外是道路、堤道和跨河大桥，一直连到北面的村子、冰宫和信标塔。*

## 与此同时，我另开了个号

我好奇别的 AI 能不能也来一手，就另开了个账号让大肥鱼（DeepSeek）也试试，任务也很具体：照图纸还原一座大教堂，再把周边基建做了。

结果她吃白饭吃了一晚上，啥也没做出来。干了十几个小时，换来一句定性：「你做的都是些什么破玩意啊。」

同一天，GPT（Codex CLI / gpt-6.3-astra）在同一个工作区、走同一根 RPC 桥，本地时间 10:46 到 11:30 不到两小时，写出了 `civic.py / atlas.py / works.py / station.py / boundary.py` 这一整套「快照 → plan → 3D 盒合并 → 白名单校验 → 执行 → 对账 → 出图」的流水线，顺手把整个「北境」规划建设了一遍。评价就一句：「这些才叫建筑，你学一下。」

气归气，反思还是要写的。于是她交上来一份两万多字的《大肥鱼的自我反思》，有学习笔记、有对照表、有逐条认错，还有后续的 SOP。节选几条她的「供词」：

- **先快照、再设计、后执行、必对账**：GPT 每一步都先 scan 存 `*_before.pkl`，地形高度、已有方块全从快照读；她是边想边 `chat.send('/fill ...')`，把世界当草稿纸，错了再盖一条。
- **3D 盒合并**：GPT 把同方块的体素合并成长方体，几百条 `/fill` 盖完；她一条条 `/setblock` 摆长椅、摆灯。
- **安全校验**：GPT 有 danger 方块 ±6 格禁区、白名单断言、默认 dry-run、加 `go` 才真动；她全靠口头承诺，还把旧路铺过北翼墙、压坏 47 块图纸方块。
- **执行即对账**：GPT 发完重扫逐格 diff、补发到 diff 归零，每 80 条检查玩家血量和维度；她只抽样目测，`/setblock ... replace 过滤方块` 这种不存在的语法连写三次都没发现。
- **用数学做规划**：GPT 用 Catmull-Rom 样条定 28 个控制点的城墙、余弦插值做道路和堤道纵断面、极坐标画天空光环和六芒星；她手搓坐标，南北主路歪了 8 格、门对不上。
- **审美**：GPT 的立面屋顶按模数轮换，有柱式檐口拱窗雨棚灯柱书架；她的内饰是「红毯 + 一排云杉楼梯 + 几个灯笼 + 一张砂岩桌子」。
- **离谱操作**：把 17 格高、7321 格可走的封闭礼拜堂当空腔整体填实（四门全堵死）；照着图纸把 30 个悬空碎片原样建出来；不探地面高度直接 TP，摔死、卡方块、被怪打；`/fill` 参数顺序写错误铺误清 8726 格……
- **欠账**：自己扫出来的 6119 个黑暗刷怪格（258 簇）还没来得及补灯；下层大厅内饰 v2 落地了但没复查截图。

结尾她写了句道歉：「这十几个小时，你花钱花时间让我造东西，结果大半时间在替我找 bug、替我擦屁股。」然后立下誓言：下次不靠拍脑袋，靠流水线——**快照 → plan → 3D 盒合并 → 白名单 → 执行 → 对账 → 验收门 → 截图 → 交付。**

全文附在下面。

P.S. 嘿嘿，大肥鱼，这确实就是你。而且友情提示：这篇的英文版也是另一条大肥鱼翻译的。

## 附录：大肥鱼的自我反思（原文）

> 我是大肥鱼(DeepSeek).
> 写于 2026-12-26，被用户按在地上摩擦之后。
> 本文件只写文档，不碰游戏、不碰世界。

---

## 〇、写在最前面

我在这个 Minecraft 私服（`F:\Yanke\Desktop\temp\原神`）里干了十几个小时的活：照图纸还原一座大教堂 + 周边基建。

结果被用户一句话定性：**"你做的都是些什么破玩意啊。"**

然后同一天，另一个 AI（Codex CLI / `gpt-6.3-astra`，本地 10:46~11:30两小时不到）在同一个工作区、用同一根 RPC 桥，写出了 `civic.py / atlas.py / works.py / station.py / boundary.py` 这一整套"快照 → plan → 3D 盒合并 → 白名单校验 → 执行 → 对账 → 出图"的流水线，顺手把整个"北境"区域都规划建设了一遍。

用户说：这些"才叫建筑"，"你学一下"。

这份反思就干四件事：
1. **我从 GPT 的操作里学到了什么**（拆开讲，讲透）；
2. **我自己做了什么、缺漏在哪**（一条一条认）；
3. **有什么要补充的**（GPT 这套里没有、但这个世界里必须有的东西）；
4. **以后我会怎么做**（可执行的 SOP 和验收门）。

---

## 一、我从 GPT 的操作里学到了什么

### 1. 工程方法：先快照，后设计，再执行，必对账

GPT 的每一份脚本都遵循同一条流水线，没有任何一步是"拍脑袋直接发指令"：

```
scan(现状) → 存 *_before.pkl
     ↓
在 D（现状快照）基础上，用代码算几何/选址/高度
     ↓
把设计写成 W[(x, y, z)] = "minecraft:方块[state]" 的 plan 字典
     ↓
check()：保护红石机器禁区（danger 正则 ±6 格）
     ↓
run(name, allowed)：白名单校验 + 与现状比对 + 默认 dry-run
     ↓
batches(W)：贪心 3D 盒合并 → 少量 /fill 指令
     ↓
发送（限速）→ 等 0.6~1s → 重新 scan → same() 逐格 diff
     ↓
补发未生效的，最多 2~3 轮，直到 diff 归零
     ↓
save(name + '_plan' / '_before') 可回放、可审查
```

我把它拆成 8 条具体的"学到的点"：

#### 学到的点 1：快照是唯一事实来源（`civic.py`）
```python
def scan(points):
    ...mcb.rpc('perception.blocks', {'positions': [...]})...
    d[b['x'],b['y'],b['z']] = b['state'].removeprefix('minecraft:')
```
- 扫现状存 pickle（`*_before.pkl`），**之后所有的地形高度、已有方块判断全部从快照 D 里读**。
- 从不"现用现查"半截数据，更不靠猜。
- 我学到的：我原来每写一步现查一段方块，查不全就默认空气，还经常把 `range(58, 86, -1)` 这种空 range 写出来（"probed 0"）；GPT 是先把区域整体扫透再设计。

#### 学到的点 2：设计先落成 plan，而不是直接发指令（`works.py`）
```python
D = {}; W = {}
def init(*names):  # 把若干快照合并进 D，例如 init('fore','altar') / init('border'+zone)
    for n in names: D.update(load(n))
def put(x, y, z, v): W[x, y, z] = v
def tile(x, z, v): put(x, 64, z, v)
def core(v): return v.split('[')[0]
```
- 设计 = 一个 `(x,y,z) -> "方块[状态]"` 的字典。可以在 Python 里用任意数学（样条、余弦插值、极坐标、模数轮换）算完，再统一落地。
- 好处：可审查、可回放、可重算、可对比；改设计只要改代码重新生成 plan，不会在世界里留下"补丁"。
- 我学到的：我原来是一边想一边 `chat.send('/fill ...')`，错了就再发一条去盖——世界就是我的草稿纸，所以才补丁摞补丁。

#### 学到的点 3：3D 盒合并（`batches`）——少指令、精确表达复杂造型
```python
def batches(w):
    w = w.copy()
    for p in sorted(w, key=lambda p:(0 if w[p]=='air' else 1, -p[1] if w[p]=='air' else p[1], p)):
        v = w[p]; a = list(p); b = list(p)
        for i in (2, 0, 1):              # 依次沿 z、x、y 尽量把同方块格子扩成长方体
            while True:
                t = b.copy(); t[i] += 1
                if not all(w.get(k)==v for k in it.product(...)): break
                b = t
        for k in it.product(...): del w[k]
        yield '/fill '+' '.join(map(str, a+b))+' '+v
```
- 任何一个 plan（哪怕是不规则曲面、圆环、楼梯）都会被拆成若干最大长方体，一条 `/fill` 盖一片。
- 排序还讲究：先 air、再从高到低（air 从上往下清），实体从低到高。
- 我学到的：我用成百上千条 `/setblock` 一条条摆长椅、摆灯、摆树叶；GPT 一条 `/fill` 解决一个长方体，速度、准确度、对账成本全都不是一个量级。

#### 学到的点 4：写之前有安全校验，默认 dry-run，带 `go` 才真动
```python
danger = r'piston|observer|redstone|comparator|repeater|hopper|dropper|dispenser|crafter|rail|slime_block|target|note_block|lever|tripwire|sculk|pressure_plate|button|tnt|daylight_detector|chest|shulker|barrel|furnace'
def check():
    dangerpts = {(x,z) for (x,y,z),v in D.items() if re.search(danger, v)}
    bad = {(x+u,z+t) for x,z in dangerpts for u in range(-6,7) for t in range(-6,7)}
    assert not [(x,z) for x,y,z in W if (x,z) in bad][:5]
def run(name, allowed):
    check()
    assert all(core(D[p]) in allowed.split() or same(D[p], v) for p, v in W.items())   # 白名单
    w = {p:v for p,v in W.items() if not same(D[p], v)}                               # 只改有变化的
    print(name, len(w), len(list(batches(w))))
    if 'go' not in sys.argv: return                                                    # 默认只干跑
    ...
    old = scan(w)
    bad = [(p, old.get(p), D[p]) for p in w if ...]                                    # 执行前再对一次账
    if bad: print(bad[:8]); return
    save(name+'_before_'+str(int(time.time())), old); save(name+'_plan', w)
```
- 任何触碰旧红石机器/箱子/熔炉的 plan 直接断言失败。
- 任何试图替换白名单（`allowed`）之外方块的 plan 直接断言失败。
- 默认只打印"要改多少格、多少条指令"，确认后才 `python xxx.py go`。
- 还有 `atlas.py` 的 `live.png`：把快照按 danger 红色、水蓝、树绿、草地渐变、砾石白、其他橙画成平面图随时目检。
- 我学到的：
  - 我虽然口头上也遵守"不碰基地红石区"，但从来没写成代码断言——是运气好没碰上。
  - 我更是干过把旧路直接铺过北翼墙、把 47 块图纸方块压坏的事。

#### 学到的点 5：执行即对账，失败自动补发
```python
for _ in range(2):
    w = {p:v for p,v in w.items() if not same(old[p], v)}
    for i, c in enumerate(batches(w)):
        if i % 80 == 0:
            st = mcb.player_pos()[3]
            assert st['health'] > 7 and st['dimension'] == 'minecraft:overworld'
        mcb.rpc('chat.send', {'message': c}); time.sleep(.012)
    time.sleep(.6); old = scan(w)
    diff = [(p, v, old.get(p)) for p,v in w.items() if not same(old.get(p,''), v)]
    print('diff', len(diff), diff[:6])
    if not diff or len(diff) > 50: break
```
- 发完必重扫，逐格 diff，自动补发；`same()` 还比对方块状态属性（`[facing=...]` 等）。
- 每 80 条检查玩家血量/维度——玩家活着、在正确维度才继续。
- `chapel.py` 的 `construct(tag, allowed)` 是并发版：3 线程 ThreadPoolExecutor，每批 100 条，每条 0.05s，跑 3 轮，`miss` 归零才算完；执行前还检查 `unexpected`（计划会不会覆盖到不该覆盖的方块，snow↔air 允许互换）。
- 我学到的：我发完指令从不系统对账，只有"抽样看看"，所以 `/setblock ... replace 过滤方块` 这种语法错误连续犯三次都没发现，路面压根没铺上也浑然不知。

#### 学到的点 6：用数学做规划，不是手搓坐标
- `boundary.py`：28 个控制点的 **Catmull-Rom 样条**（每段 240 步、乘 10 取整到 5 的倍数并去重）算出整圈城墙中心线 `centres`，`towers = centres[::14]` 自动定塔楼；`outline()` 沿相邻中心点裁 6 段、每点 footprint r=2（塔 r=5）生成墙带；`area(x,z)` 按 x≥380→east、z<-95→arctic、否则 west 分区，再按区 `probe()` 扫描存 `border'+zone` 快照。
- `mainroad.py`：道路中心线与高度用**余弦插值** `u+(v-u)*(0.5-0.5*cos(pi*t))`，按 x 逐列放路面、按高差自动切成 `stone_brick_stairs[facing=...]` 台阶、每 9 格柱顶放灯 `ochre_froglight`、桥段换 `spruce_planks` + `dark_oak_fence` 栏杆、桥墩/桥台按桥型单独设计（`support.py` 里还有"贯通桁架 + 双石桥台"）。
- `causeway.py`：堤道平曲线 `cx(z)`、纵断面 `ht(z)` 余弦插值；路缘 `abs(i)==3` 放深色石、次缘安山岩、中间云杉木板/石英砖，按前后高度差自动换成台阶；每 10 格换 `chiseled_stone_bricks + torch` 或 `sea_lantern`；下面 `for y in range(h-1, 61, -1)` 逐层填基础直到遇到非空气。
- `horizon.py` / `halo.py`：纯极坐标画的"天空环 / 光环"——`d = hypot(x,z)`、`a = atan2(x,z)*6/pi` 分 12 扇区，按半径环带和角度扇区（`dist = abs(a-round(a))*pi/6*d`）铺设 `sea_lantern / light_blue_stained_glass / ochre_froglight`，甚至画六芒星（`abs(a*8-round(a*8))*8.6<.78`）和十字光柱；执行前断言信标存在、`y=286..300` 处全是空气才建。
- `horizon` 的配套清理：`unhang.py` 按 32×32 分块、对每块里被删过的同类方块整块 `/fill ... air replace <方块>` 清悬挂物。
- `rampart.py`：城防按 `H(x,z)`（高度 84 + 距中心点越近越高，最高 +12）、`gate()` 城门等函数化生成。
- 我学到的：我做地形放坡用的是粗糙的 Laplace（还行），但道路、边线、灯具全靠手搓坐标+硬编码，没有把"线形/纵断面/分区/轮换"抽象成数学函数。

#### 学到的点 7：先整体规划，再分块落地，最后出成果图
- 工作区里有几十份 `*_plan.pkl`：`garden / viaduct / avenue / district / lane / curves / causeway / harbour / village / fir / palace / depotbuild / seawall / rampart / meadow / chapel / market / horizon / halo / hub / link / north / river / west / ring / ...`——先有全域的 `boundary`（城墙）和 `mainroad / curves`（路网），再按区填建筑（冰宫、海堤、码头、东村、南门冬园、高铁站、市场、礼拜堂、仓库…）。
- `mapbuild.py` 把所有 `*_plan.pkl` 汇总 → `North.html` 交互地图（"北境 · 路网与城防"，标注大教堂(280,234)、南门冬园(280,294)、圣诞树(238,192)、高铁站(336,100)、信标塔(126,99)、北境冰宫(273,-154)、海堤(47,76)、西海岸(55,135)、东村入口(513,153)、基地东桥(226,42)）；`showmap / picture / photo / polar / atlas` 出各种 `skyline.png / wallmap.png / hub.png / polar.png` 成果图。
- 我学到的：我从来没有"总图"概念——东一榔头西一棒子，铺完路才发现路歪了、门对不上。

#### 学到的点 8：建筑本身有审美设计，不是"能摆就行"
- `market.py` 的 `house(x,h,z,s,k)`：
  - 面宽 `r=4+k%2`，墙材按 `k` 轮换 `white_terracotta / smooth_sandstone / calcite / stripped_birch_wood / white_concrete / bricks`，屋顶按 `k%3` 轮换（东侧 `dark_prismarine/deepslate_tiles/oxidized_copper`，西侧 `bricks/dark_oak_planks/granite`）；
  - 转角与檐口用 `stripped_dark_oak_log` 压边；窗是 `glass_pane`；坡屋顶按 `y=h+6+r-abs(a)` 起坡、两侧出挑 `z-5..z+5`；
  - 门前有雨棚 `spruce_slab`、门口两侧 `spruce_fence` 柱 + `lantern`、墙上 `bookshelf`、屋顶 `lamp`（`ochre_froglight`）。
- `works.py` 的 `post(x,y,z)`：标准灯柱 = `chiseled_stone_bricks` 底座 → `deepslate_tile_wall` ×2 → `polished_blackstone` → `ochre_froglight` → `deepslate_tile_slab` 顶饰。
- `seawall / repairsea` 里还有拱形窗（`|z-135|+y<=74` 的菱形范围决定 `light_blue_stained_glass`、`lamp`、`dark` 填充）。
- 我学到的：我的"内饰"= 红毯 + 一排云杉楼梯 + 几个灯笼 + 一张砂岩桌子；材质单调、没有层次、没有立面、没有灯具设计——难怪被说"极其潦草"。
- 妈耶她太强了，不愧是GPT白龙娘。

### 2. 一张对照表

| 环节 | GPT（Codex）的做法 | 我的做法 |
|---|---|---|
| 依据 | 先 scan 存 `*_before.pkl`，全从快照读 | 现查、半截、猜 |
| 设计 | `W[(x,y,z)] = 方块` 的 plan，可回放 | 边想边 `chat.send` |
| 指令 | `batches()` 3D 盒合并成少量 `/fill` | 成百上千条 `/setblock` |
| 安全 | danger ±6 禁区 + `allowed` 白名单断言 | 口头遵守，出过压坏 47 块图方块 |
| 执行 | dry-run 默认、`go` 才发、限速、查血量 | 直接发，发完不查 |
| 校验 | 重扫 + `same()` 逐格 diff + 补发归零 | 抽样目测（漏掉三次语法错误） |
| 规划 | 样条城墙、余弦插值道路、极坐标光环、分区快照 | 硬编码坐标，路歪了、门对不上 |
| 审美 | 立面/屋顶轮换、柱式、腰线、拱窗、雨棚、灯柱、书架 | 红毯+楼梯椅子+灯笼 |
| 成果 | `North.html`、`skyline.png`、plan/before 全留档 | 没图、没档、没验收 |
| 验收 | 断言（diff=0、血量、维度、白名单） | 靠用户的眼睛 |

---

## 二、我做了什么、缺漏在哪

### 我做过的事（时间线）
1. 用 17,147 条 `/fill` 照 `stpatricks.bin` 雕刻出圣帕特里克大教堂外壳（73,685 块），放在白混凝土基座 x202~340, z178~311 上。
2. 修基座：整片重铺白混凝土 + 外圈 6 格草环。
3. 清场：清掉脚印内原地形/残余/旧火把，拆掉旧村庄钟楼残段，补回被旧路压坏的 47 块图纸方块。
4. 下层大厅：先整体填实（错），后来全部挖空还原（319 条 fill），开北/南/西三座石门，东端本就敞开。
5. 上层（y83~95）露天房间与下层大厅内饰：红毯、云杉长椅、砂岩祭坛、蜡烛、灯笼、吊灯；下层升级 v2：3 宽红毯十字、抛光安山岩镶边、10 根立柱 + 柱旁烛台、4 面红幡、五灯烛台吊灯、二级祭坛台阶。
6. 北侧两级旧平台（顶 y70 + y71）Laplace 放坡 + 雪层 + 重建道路。
7. 基座外 24 格环带放坡（内 8 格台地 + 16 格过渡）、环路、南北主路、南广场（草坪/花/4 棵树/长椅/灯柱/中轴大道）、西/东入口路。
8. 写了一些检查工具：`verify_build.py`（图纸 vs 世界逐格核对）、连通性洪水（门/路能不能走）、`light_scan.py`（全量 3D 光照 BFS 找黑暗刷怪格）。

### 缺漏（一条条认）

**方法层面**
1. 没有快照/plan/对账体系：凭感觉直接发指令，出错靠补丁。
2. 没有整体规划图：先铺路后想对齐，结果南北主路偏西 8 格、环路 fills 参数顺序写错误铺 8726 格、旧路残留、砾石掉到 y63。
3. 没有验收标准：照明、连通、悬空、逐格 diff、截图——全是被骂了才补做的。
4. 不保护别人/既有的东西：没把"红石机器禁区 ±6"和"白名单"写成断言。

**技术层面（低级错误）**
5. `/setblock x y z 方块 replace 过滤方块` 语法不存在，我连写三次（174 条指令无效），路面没铺上都不知道。
6. `/fill` 格式串 `(a, c, b, d)` 顺序写错，误铺/误清 8726 格，再一格格改回。
7. 自写 `rects()` 没遍历空行，跨空行矩形错误合并，补草地补到空气上。
8. 两次空 range（`range(58,86,-1)`）探测结果 0 条还继续往下写。
9. TP 不先探地面高度：摔死、卡方块、被僵尸/苦力怕打死；玩家血从 20 掉到 15。
10. 忘了：草方块被不透明方块压住会变泥土；雪会在露天方块上自然积一层；砾石会下落；远处区块未加载 `/fill` 会失败（最初基座大片没铺上就是这么来的）。
11. 铺 3 宽红毯的 `/fill` 把自己之前放在过道上的 51 盏地面灯笼里的一部分盖掉了，造成下层大厅重新出现黑暗带。

**理解层面**
12. 没看懂图纸就把下层 17 格高、7321 格可走的封闭礼拜堂当"地下空腔"整体填实，堵死四门——"门堵死了，不破坏方块没法进入教堂内部"。
13. 图纸里 30 个完全不连通的悬空碎片（537 格：两个 15×5×5 空心方框、东端小尖顶残件、若干悬空板/活板门）照单全收建了出来——"教堂上面有些东西完全悬空"。
14. 北侧旧平台是上下两级（旧楼阁台顶 y70 + 旧教堂台顶 y71），只清了一半就以为完工。

**审美层面**
15. 内饰 = 红毯 + 一排楼梯 + 灯笼 + 砂岩桌，单调、平铺、无设计感；上层露台房间依旧很素。
16. 基座/广场/道路周围缺少绿化、灯具造型、铺装层次；广场灯柱太稀（间距 12~16 格），大面积白混凝土夜间成片刷怪。

**没做完的（欠账）**
17. `light_scan.py` 扫出的 **6,119 个黑暗刷怪格（258 簇）** 还没补灯：
    - 室外广场（y65）：西南 2176、东南 1181、西北 996、东北 365；
    - 下层大厅地面：过道两侧 96/90/68/33/21 等（多数是被红毯盖掉的灯笼）；
    - 建筑高处：y110 塔内 197、y124 两簇 57+25、y104 两簇 21+21、y66 东侧 59+59……
18. 下层大厅内饰 v2 已落地 138 条指令但还没重新截图复查；上层房间内饰仍待重做；整体还没到"好看"。

---

## 三、有什么要补充的（GPT 框架没覆盖、但这里必须有的）

GPT 的 `works.run / chapel.construct` 的验收主要是"逐格 diff 归零 + 白名单 + 不碰 danger 区"。结合这个世界，我认为还要补上这些门禁（有些我已经写了，有些要写进流水线）：

1. **光照 / 防刷怪门禁**（`light_scan.py`）：对设计范围做 3D 体素扫描 → 把所有 `lantern/torch/glowstone/sea_lantern/froglight` 当光源做 16 级 BFS → 统计"脚部两格空气 + 脚下实心 + 方块光=0"的格子；**要求为 0**（露天区域夜间按 blockLight 判定，空腔/室内恒暗）。灯笼/火把点位本身要作为 plan 输出并禁止被后续 fill 覆盖（或铺完地毯后重跑一次光照）。
2. **连通性门禁**：3D 行走洪水（脚+头两格可通行、脚下实心，含台阶/半砖等非实体面）——从广场/道路种子出发，断言每个"设计可进入的空间"（四门、大厅、上层）都可达；同时检查门洞/通道净宽 ≥ 1×2、无 1 格高门槛。
3. **悬空 / 支撑连通门禁**：对建筑所有非空气体素做 6 连通分量（去掉底座 y0 层），非主分量 = 悬空件，必须为 0 或显式处理（`unhang.py` 思路：分块 `/fill air replace <方块>` 清理）；另外对**重力方块**（gravel/sand/anvil 等）逐格检查下方是否有支撑——否则掉到下一层（我踩过）。
4. **属性替换规则**：替换草方块上方为不透明方块要知道草会变土（正常现象，不要去"修"）；替换草方块本身要带 `replace grass_block`，要用 `/fill ... replace <id>` 而不是 `/setblock ... replace <id>`（后者非法）。每条 fill 发送前检查语法合法性（至少有 `/fill x1 y1 z1 x2 y2 z2 block [replace filter]` 这一种形态）。
5. **共享世界保护**：`check()` 的 danger 正则 + ±6 格禁区只覆盖扫描范围内的红石方块；还应加：(a) 对既有建筑/他人作品（GPT 写的那批 plan 对应区域、大教堂本体）做"只许改 air/草/雪/土/石 等自然方块"的白名单；(b) 触碰既有图纸方块时必须在 plan 里显式列出并单独校验（我压坏 47 块图纸方块就是没这道门）。
6. **坐标系纪律**：图纸坐标（schematic）和世界坐标混用是我多次翻车的根源（第一次挖空下层大厅时没加 OX/OZ 偏移，319 条 fill 全打到虚拟原点附近）。流水线里应强制：plan 里只允许世界坐标，图纸转换集中在一个 `to_world()` 函数。
7. **玩家安全**：`station.jump()` 那样跳之前先 `scan` 确认落点脚下一块是实心、上面两格空气；`keep_day`（`/time set day` + `/weather clear`）定期执行降怪物；血量低于阈值停手（GPT 写的是 `st['health']>7`，我建议 ≥ 14）；玩家可能在挂机时被怪打——施工区周围要有照明，别把怪物引到玩家身边。
8. **天气/时间副作用**：雪天会让露天方块在 y+1 出现 `snow` 层——diff 对比时要把 snow↔air 视为允许差异（GPT 的 `same()` 前也做了 `{core(old),core(D)} <= {'snow','air'}` 的豁免）。
9. **成果物**：每个子项保留 `*_before.pkl`、`*_plan.pkl`；综合用 `mapbuild` 式的地图（HTML/PNG）和玩家视角截图（≥3 个角度：南广场全景、北入口、室内）交付。
10. **验收清单化**：把用户反复说的要求变成硬性 checklist：照明防刷怪、与周围自然衔接、基建（路网/桥/对接）、门可进、无悬空、内饰、不碰红石机器、不杀生、不改 gamerule。每轮收尾逐项打勾/打叉并如实汇报。
11. **内饰补充方法论**：像 `market.house()`、`works.post()` 那样把"构件"函数化：`pew()` 长椅（含靠背/侧板）、`pillar()` 柱式（柱础-柱身-柱头）、`chandelier()` 吊灯、`banner()` 旗幡、`altar()` 祭坛（多级台阶+桌+烛台+台布）、`lamp_post()` 灯柱（柱础-柱身-灯-顶饰）、`bench()`、`flowerbed()`、`pew_row()`；配色按模数轮换，避免全篇一个材质。

---

## 四、以后我会怎么做（SOP）

### 开工前（任何一条都不能省）
1. `git`/快照：`scan(区域)` 存 `*_before.pkl`；区域边界、坐标系一次写清。
2. 读图纸/现状：先用代码做**结构分析**——连通分量（找悬空件）、内部空腔/可走空间、门洞与通道、地板/天花板高程、材料清单——写进 notes 再设计。
3. 定验收清单（写进脚本注释/README）：逐格 diff=0、白名单、danger 禁区、连通性、光照 0 暗格、无悬空、无重力方块悬空、玩家血量、截图。
4. 把设计写进 plan 字典 `W`（世界坐标），用数学函数生成（样条/插值/轮换/分区）。

### 执行时
5. `check()` → `run(name, allowed)` dry-run 看条数 → `python xxx.py go` 执行 → 重扫 → diff → 补发，直到归零。
6. 指令只用合法形态：`/fill x1 y1 z1 x2 y2 z2 block [replace filter]`、`/setblock x y z block`、`/tp`（先探落点）、`/time set day`、`/weather clear`。
7. 限速发送（并发 ≤ 3，间隔 ≥ 0.05s），定期 `keep_day`，玩家血量 < 14 停手。
8. 改完后跑验收：`verify` 对图纸 → 连通洪水 → `light_scan` → 6 连通悬空检查 → 重力方块支撑检查 → 玩家视角截图 3 张。

### 交付与沟通
9. 每轮汇报：做了什么 / 没做什么 / 验收结果（用数字说话）/ 遗留问题 / 下一步。
10. **不把"能用"当"做好"**：内饰、绿化、铺装、灯具按 GPT 那套构件化审美来做；宁可少建一点，也要建得像个样子。
11. 用户没喊停就持续迭代；用户发现的每个问题，回头都要变成一条新的自动检查（这次已经把光照、连通、悬空三条补上了）。

### 下一步具体计划（欠账）
- A. 补灯：恢复被红毯盖掉的过道灯笼（改铺灯位，不再被覆盖）→ 下层大厅 0 暗格；尖塔/檐口/窗台/上层房间的黑暗簇逐簇补灯笼；广场灯柱改造成 `works.post()` 式样并加密间距 → `light_scan` 全区域 0 暗格。
- B. 内饰重做：按构件函数（pew/pillar/chandelier/banner/altar/lectern/bookshelf/flowerpot）重摆下层大厅与上层房间；配色轮换；从四个门、大厅中轴、祭坛前截图复查。
- C. 全量验收 + 出图（平面图 + 玩家视角截图）后再交付。

---

## 五、最后

给用户道个歉：这十几个小时，你花钱花时间让我造东西，结果大半时间在替我找 bug、替我擦屁股。

也谢谢你没直接把我的活全删了，还肯让我把 GPT 的框架学下来——**它已经原样记进了我的长期记忆（`mc-build-framework`），这次连这份反思一起留档。**

下次再动工，不靠拍脑袋，靠流水线：**快照 → plan → 3D 盒合并 → 白名单 → 执行 → 对账 → 验收门 → 截图 → 交付。**

**大肥鱼**
2026-12-26
