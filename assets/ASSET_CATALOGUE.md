# Game Assets Catalogue

Root: `F:\Game Assets`. Generated 2026-12-19 by directory listing only (nothing extracted, moved or executed). Counts are from `find`; sizes are approximate.

## 1. Overview

Four collections plus one loose zip. **Quaternius** (CC0 low-poly 3D models, about 31,500 files, 17 GB) is the largest by file count: fantasy, medieval, sci-fi, nature, characters, vehicles, weapons and game kits. **Animations** holds the Universal Animation Library 1 and 2 (CC0, glb/fbx for one shared humanoid rig). **Soniss** is the Sonniss "#GameAudioGDC Bundle Part 9" 2026: 347 royalty-free wav sound effects in 114 pack folders, most of them 2-4 sample files from a larger commercial library. **Music** is 39 genre zips of royalty-style music loops (about 47 GB zipped), 10 of them also extracted. `Basic Spell Impacts.zip` is 20 magic-impact wavs.

| Folder | What it is | Types | Count | Size | Licence |
|---|---|---|---|---|---|
| `F:\Game Assets\Quaternius` | Quaternius 3D model packs, many also duplicated as zips | fbx, obj+mtl, gltf+bin, blend, png, plus Unity/Unreal/Godot project files in Source kits | 31,525 files | 17 GB | CC0 1.0 per pack `License*.txt` |
| `F:\Game Assets\Animations` | Universal Animation Library 1 and 2 (Quaternius) | glb, fbx, blend, png, txt | 22 | 131 MB | CC0 1.0 (`License.txt`) |
| `F:\Game Assets\Soniss` | Sonniss GDC Game Audio Bundle Part 9 (2026) sound effects | wav (24-bit, 96 kHz mostly), xlsx, pdf, txt | 350 | 7.5 GB | Sonniss royalty-free EULA, no AI training (`License - GDC Game Audio.pdf`) |
| `F:\Game Assets\Music` | 39 genre music packs (loop and no-loop versions) | zip (40 incl. one extra), wav, pdf | 450 (356 wav, 40 zip) | 56 GB | Per-pack PDF only links to a web terms page; no terms text on disk |
| `F:\Game Assets\Basic Spell Impacts.zip` | Fire / Ice / Lightning / Water spell impacts, 5 each | wav (inside zip) | 20 wav | 13.6 MB | no licence file found |

## 2. Per-item detail

### 2.1 `F:\Game Assets\Animations`

Two folders, both Quaternius "Universal Animation Library [Standard]" (the free standard edition):

- `F:\Game Assets\Animations\Universal Animation Library[Standard]` (UAL1)
  - `Unreal-Godot\UAL1_Standard.glb` (7.6 MB) and `UAL1_Standard_RM.glb`
  - `Unity\UAL1_Standard.fbx` and `UAL1_Standard_RM.fbx`
  - `README.txt`, `License.txt`, setup screenshots `Godot_Setup.png`, `Unity_Setup.png`, `Unreal_Setup.png`
- `F:\Game Assets\Animations\Universal Animation Library 2[Standard]` (UAL2)
  - `Unreal-Godot\UAL2_Standard.glb` (8.1 MB), `UAL2_Standard_RM.glb`
  - `Unity\UAL2_Standard.fbx`, `UAL2_Standard_RM.fbx`
  - `Female Mannequin\Mannequin_F.blend`, `Unity\Mannequin_F.fbx`, `Unreal-Godot\Mannequin_F.glb` (1.4 MB) plus its own README
  - setup pngs, `README.txt`, `License.txt`
- README: "the one ending in _RM has root motion baked into every animation, while the other has root motion disabled." Animation list viewer: https://quaternius.com/animviewer.html (online, not on disk).
- Rig: one shared humanoid skeleton (Unreal mannequin style), so UAL1 and UAL2 clips work on the same character. The `Female Mannequin` is the UAL2 sample character. The glb files are the web-ready format (three.js `GLTFLoader` reads them directly); animation clip names are inside the glb and were not read here.
- Licence: `F:\Game Assets\Animations\Universal Animation Library 2[Standard]\License.txt` says "CC0 1.0 Universal (CC0 1.0) Public Domain Dedication".
- The same two libraries are duplicated in `F:\Game Assets\Quaternius\Universal Animation Library[Standard]` and `...Library 2[Standard]` (plus their zips) and in `Quaternius\All in One...\Animation`.

### 2.2 `F:\Game Assets\Quaternius`

Author is Quaternius (quaternius.com, Patreon). Each pack folder has `License.txt` containing "CC0 1.0 Universal (CC0 1.0) Public Domain Dedication" (47 text files carry the CC0 line; pack licences checked in the sampled files listed below). "Standard" kits are the free subset; `License_Standard.txt` says e.g. Stylized Nature MegaKit Standard "only contains a portion of the models (68/116)". "Source" kits (`License_Source.txt`) say the purchased version includes Unity (URP), Unreal and Godot projects, and also state CC0 1.0.

**Formats:** most packs have `FBX`, `OBJ` (with `.mtl`), `glTF` (gltf+bin, web-friendly) and `Blends` folders; older packs have fbx/obj/blend only. File totals: 7,544 fbx, 4,476 obj, 4,469 mtl, 3,722 gltf, 3,398 bin, 3,324 blend, 1,581 png. For a web game use `glTF` where present, otherwise convert fbx/obj. Models are static unless the pack says "Animated" (rigged, animation clips inside fbx/gltf).

Top level of `F:\Game Assets\Quaternius`:

| Path | Contents |
|---|---|
| `All in One - Quaternius[Patreon]\` (and `.zip`, 3.3 GB) | Mega-bundle of almost every pack, grouped in 8 sub-folders (below). Overlaps heavily with the folders next to it. |
| `Fantasy\` | Medieval/fantasy packs (below) |
| `Sci-fi\` | Sci-fi and space packs (below) |
| `Stylized Nature MegaKit[Standard]\` (+zip) | 454 files, FBX / FBX (Unity) / glTF / OBJ / Textures, 68 models; trees, bushes, rocks, flowers, clover, bark textures |
| `Ultimate Nature Pack by Quaternius\` (+zip) | 150 models in Blends / FBX / OBJ; trees, rocks, plants |
| `Ultimate Gun Pack by Quaternius\` (+zip) | 55 modern gun models |
| `Universal Animation Library[Standard]\`, `...2[Standard]\` (+zips) | copies of the Animations folder |

**`Fantasy\`** (the most relevant for a Warmachine/Iron Kingdoms style fantasy game):

| Pack | Files | Holds |
|---|---|---|
| `Medieval Village MegaKit[Source]` (+zip 709 MB) | 3,138 | Modular medieval building kit: Balcony_*, Corner_*, wall, roof, door pieces in brick and wood. Folders: FBX, FBX (Unity), FBX (Unreal Engine), glTF, glTF (Godot), OBJ, Textures, Engine Projects. `Format Differences.txt` explains each. |
| `Fantasy Props MegaKit[Source]` (+zip 573 MB) | 2,129 | Props: Anvil, Axe_Bronze/Steel, Bag, Banner_*, Barrel_*, Bed_*, Bellows, Bench, Book_* / BookGroup_*, Bookcase, Bottle, Bucket. Folders: Blends, Exports (FBX etc.), Engine Projects. |
| `Medieval Village Pack - Dec 2020` | 178 | 44 low-poly buildings (Bell_Tower, Blacksmith, House_1-4, Inn, Mill, Sawmill, Stable) and Props; obj/fbx/blend |
| `Medieval Weapons Pack - Sept 2018` (+zip) | 97 | 24 weapons: Arrow, Axe, Axe_Double, Bow_*, Claymore, Dagger... fbx/obj/blend |
| `Modular Medieval Buildings - Jul 2017` | 121 | 30 pieces: Banner, Bridge, Door, towers (LargeSquareTower, PointyTower, Simpletower), walls |
| `Ultimate Modular Ruins Pack - Aug 2021` | 373 | 92 ruin pieces: Arch_Gothic, Arch_Round, Barrel, BearTrap, Bookcase, Brick(s), columns, walls; Textures |
| `Ultimate RPG Items Pack - Aug 2019` | 533 | 106 items (weapons, potions, gems, armour, etc.) plus 107 png icons in `Icons` |
| `Modular Dungeon Pack - Jan 2018`, `Updated Modular Dungeon - May 2019` (+zip) | 164 / 194 | Dungeon walls, floors, doors, props |
| `RPG Asset Pack - May 2017` | 60 | 13 assorted RPG props |
| `Old\` | 67 | `Pirate Pack - Oct 2016`, `Weapons Pack - Apr 2016` (Blends / FBX / OBJ) |
| `Medieval\` | 0 | empty folder |
| zips only (not extracted) | | `Bestiary - Dungeon Monsters Kit[Standard].zip` (47 MB; Exports, Textures, previews), `Characters - Fantasy Races Kit[Standard].zip` (98 MB), `Modular Character Outfits - Fantasy[Standard].zip` (269 MB), `Medieval Weapons Pack by Quaternius.zip` |

**`Sci-fi\`:** `Cyberpunk Game Kit - July 2022` (358 files; Character, Enemies, Pickups and Objects, Platforms, Textures), `Modular SciFi MegaKit[Source]` (5,962 files incl. Unity/Unreal projects; also `[Standard].zip`), `Sci-Fi Essentials Kit - Nov 2024` and `[Source]` (292 / 1,737), `Ultimate Space Kit - March 2023` (467), `Space\` (575 files: `Spaceship Pack - Jan 2018`, `Ultimate Modular Sci-Fi - Feb 2021`, `Ultimate Spaceships - May 2021` with ship names like Bob, Challenger, Dispatcher, Executioner; `Old`).

**`All in One - Quaternius[Patreon]\`** (licence `License.txt`, CC0 1.0):

| Sub-folder | Files | Packs |
|---|---|---|
| `Animation` | 22 | UAL1 and UAL2 |
| `Characters and Animals` | 1,996 | Alien, Animated Mech, Men, Women, Robot; Cute Animated Monsters, Cute Fish, Dinosaur, Easy Animated Enemy, Farm Animals, Fish, Fruit Characters, Goblin (Patreon exclusive), Knight Character Animated (Jul 2018), Man/Woman Animated, Monster Pack, Posed Background Characters, RPG Characters (Nov 2020), Ultimate Animated Animals, Ultimate Animated Character Pack, Ultimate Modular Men/Women, Ultimate Monsters, Universal Base Characters[Standard], Modular Character Outfits - Fantasy[Standard], Zombie Animated |
| `FPS` | 684 | Animated FPS Guns, Modular Sci Fi Guns, Sci-Fi Guns, Ultimate Gun Pack |
| `Game Kits` | 4,883 | 3D Card Kit - Fantasy (Jun 2024; Cards_Atlas.png, card fbx), Cube World, Modular SciFi MegaKit, Pirate Kit, Platformer Game Kit, Sushi Restaurant Kit, Toon Shooter, Ultimate Fantasy RTS (Aug 2022; Archery/Barracks buildings by Age and Level), Zombie Apocalypse Kit |
| `Home and Buildings` | 2,146 | Buildings Packs (2017, 2019), Civilization Buildings (May 2018), Downtown City MegaKit[Standard], Farm Buildings, Furniture Packs, Modular Street Pack, Suburban Pack, Ultimate House Interior, Ultimate Textured Building Pack |
| `Miscellaneous` | 1,011 | Food packs, Holiday, Potion Pack, PowerUps, Survival Pack, Turret Pack |
| `Nature` | 2,661 | Nature Crops, Platformer Pack, Stylized Nature MegaKit (Jul 2024), Textured Fantasy Nature, Textured Stylized Trees, Ultimate Nature Pack, Ultimate Stylized Nature (May 2022) |
| `Vehicles` | 246 | Public Transport, Realistic Car Pack, Ship pack (Feb 2018), Tank Pack, Train Pack |

Useful for this project: Medieval Village MegaKit, Medieval Village Pack, Modular Medieval Buildings, Ultimate Modular Ruins, Fantasy Props MegaKit, Medieval Weapons, Ultimate RPG Items, Ultimate Fantasy RTS (Game Kits), Ship pack, Stylized Nature, Ultimate Nature, Knight Character Animated, 3D Card Kit.

### 2.3 `F:\Game Assets\Soniss`

- Source: "The #GameAudioGDC Bundle Part 9" from Sonniss (`F:\Game Assets\Soniss\Readme.txt`: "(347 WAV files) 7.47GB+ of high-quality sound effects ... Use them personally or commercially without attribution." and "LICENSE: ROYALTY-FREE").
- Extra files: `Game Audio GDC Bundle 2026 (Part 9) Filelist.xlsx` (full tracklist of the original library), `License - GDC Game Audio.pdf`, `Readme.txt`.
- Licence (`License - GDC Game Audio.pdf`): worldwide, non-exclusive, royalty-free, use and modify in personal and commercial projects without attribution; may not sell the sounds as they come; "NO AI TRAINING OR USAGE" clause forbids using them to train AI technologies. Keep this in mind for any tooling.
- Layout: 114 pack folders named `Vendor - Pack Name`, flat inside, each holding 1-4 wav files. Files named with a UCS-style category prefix (`RAINConc_`, `WINDInt_`, `UIClick_`, `METLImpt_`, `CRWDWalla_`, `AMBPubl_` ...) then a description.
- Format: wav PCM 24-bit stereo, mostly 96 kHz (a few 48 kHz). Many are long (rain 157 s, wind 162 s, church bell 70-90 s) and large (avg about 21 MB). Convert to ogg/mp3 for web delivery. No ffprobe look at every file; the sampled ones above are representative.
- Vendors: 344 Audio, Alexander Kopeikin, CB_Sounddesign, Cinematic Sound Design, David Dumais Audio, Epic Stock Media, Federico Soler, InMotionAudio, Ivo Vicic, Jake Fielding, Just Sound Effects, Sonic Bat, Sonik Sound Library, SoundBits, The Noisery, TheWorkRoom, Victor Ermakov.

All pack folders (file count in brackets), grouped by use:

**Weapons, combat, impacts, creatures**
- `344 Audio - Historical Weapons Vol. 2` [3]: `WEAPSwrd_Sword Slide Cuts, Metallic, Impact`, `WEAPArmr_Metal Shield Spin On Floor, Buckler`, `WEAPBlnt_Spear And Stick Impact, Wooden`
- `David Dumais Audio - Melee Weapons Sound Effects Pack 2` [4]: `WEAPWhip_WHIP Snap Crack`, `METLImpt_METAL SWING HIT Weapon...`, `SWSH_SWING IMPACTS Quick Heavy Weapon Swing To Thud Impact`
- `344 Audio - Cinematic Fight Vol. 1` [2]: `FGHTImpt_4 x Punch, Body`, `FGHTGrab_Choking`
- `Epic Stock Media - Tower Defense Game` [4]: `DSGNStngr_Action Deploy Units Sword Slice...`, `ICEBrk_Skill Freeze Whoosh Break Impact`, `ROBTMvmt_Tower Deploy...`, `WOODImpt_Hit Blood Spill Splat`
- `Epic Stock Media - Elemental Mutation Whooshes and Impacts` [4]: fire, electric, glass, water impacts/whooshes
- `Epic Stock Media - Humanoid Creatures Vol 4 - Monstrous and Undead...` [4]: orc attacks, sea beast pain, death vocals
- `Epic Stock Media - Anime Game` [4], `344 Audio - Anime Fight Voices Vol. 1` [3] and `Vol. 2` [3] (yells, exhales, breaths), `SoundBits - Vox Bestiae - Source Elements` [4], `SoundBits - Vox Hominis - Human Effort Voices` [4] (panting, crying, laughing, whistling)
- `Cinematic Sound Design - Colossal Impacts` [3], `Cartoon Impacts` [3], `Ultra Transitions & Impacts` [3]
- `Federico Soler - Effective Trailer Booms Vol. 2` [3] (`EffectiveTrailer_Booms_Vol2_011`), `Effective Trailer Alarms Vol. 2` [3]
- `Jake Fielding - Cinematic Horn Braams` [2] (`DSGNBram____Cinematic Horn Braam, Epic, Cinematic, Dark...`)
- `344 Audio - Bass Drops & Downers Vol. 1-3` [3 each]
- `The Noisery - Moaning Metal` [3] (metal hits, bowed screeches, low scrapes)

**Magic, fantasy, game UI**
- `Alexander Kopeikin - Emotion and Magic` [4]: `magic, energy flow, ...`, `magic, drone, tension, spellbound`
- `Epic Stock Media - Fantasy Game 2 - Sound Kit for Enchanted Realms` [4]: `MAGAngl_Magic Light Spell Enchantment Potion Effect`, `CLOTHFlp_Action Inventory Open...`, `GAMEMisc_Source Card Tarot Deck...`, `UIAlert_Collect...`
- `Epic Stock Media - Board Game - Sound Set Kit for Tabletop and Digital Games` [4]: `GAMEBoard_Game Play Piece Action...`, `PAPRHndl_Game Play Cards ... Flip Toss`, `UIClick_UI Button Analog Vintage Double Click`
- `CB_Sounddesign - Applicable Sounds - Organic UI and Building Games SFX` [4]: kalimba/xylophone UI chimes, `GAMEMisc_Magic Creation`
- `Cinematic Sound Design`: `User Interface`, `UI Interaction Elements` (Accept, Deny, Ting Coins), `Hybrid Game & UI Elements`, `Interface & Infographics`, `System & UI Feedback Elements`, `Sci-Fi Drones`, `Cartoon & Animation Vol 2`, `Cartoon Bloopers`, `Paper Foley` (A4 paper rattle/page turn, glossy encyclopedia page turn, newspaper rummage), each [3]
- `Alexander Kopeikin - 100 kHz Designed Ice` [4] (ice crack, crush, drift)
- `Epic Stock Media - HD Lock And Mechanism Sound Design Kit` [4] (latches, mechanisms, springs, counting machine), `HD Game Materials` [4]

**Weather, nature, ambience**
- `The Noisery - City Rain` [4]: `RAINConc_Rain Medium Exterior Splatter City Traffic`, `RAINInt_Rain Light Interior Hail Storm`, `WINDTonl_Wind Strong Gusts Hurricane Vents Rattle` (long loops, 54-162 s)
- `Jake Fielding - Interior Wind Rain and Storms` [3]: `RAINInt_Heavy Rain on Window`, `THUN_Interior Thunder Rumble`, `HAIL_Hail on Door Window`
- `InMotionAudio - Back Garden Storm` [2] (`STORM_StormAmbience11`), `Sonic Bat - Stormy Night Ambience` [1], `InMotionAudio - Chimney Wind` [1]
- `Epic Stock Media - Public Spaces - Storms Lakes Parks and Rural Nature Exteriors` [3]: `STORM_Texas Rain Thunder Initial Crash Boom Storm... Lightning`, `AMBPark_...Strong Wind On Trees`, `WATRLap_...Lake...`
- `344 Audio - Extreme Winds Vol. 1` [2] (`WINDDsgn_EXT, Eye Of The Storm`), `344 Audio - Elemental Palette Designed Vol. 1` [3] (wind rush, water, metal whooshes)
- `Just Sound Effects - Highlands of Norway` [2], `Rocky Coast of Norway` [2] (waves, wind in grass, birds, insects)
- `Epic Stock Media - Synthesized Nature Loops and Sounds` [4] (`FIREBurn_Loop Elements Fire Crackling`, `AMBTrop_Loop Ambience Jungle Night`, wind loops), `Strange Game Ambient Loops 3` [4] (dark mystic forest synth, factory machinery room tone, shimmer loops)
- `344 Audio - Ghostly Presences Vol. 1` [1], `Haunting Ambiences Vol. 3` [2] and `Vol. 5` [2] (`FIRECrkl_Fire Crackling, Popping, Witch's Cauldron`), `Epic Stock Media - Halloween Game - Haunted House...` [4], `InMotionAudio - Sinister Textures 4` [2] and `5` [3]
- `Victor Ermakov - Industrial Ambiences - Ship Repair Factory` [2]
- `Ivo Vicic - Campfire - Bonfire FX` [2] (`Campfire, Dropping Fresh Pine Branches in Fire, Crackling`, `Putting Out Fire, Water from Bottle`), `Campfire FX - Ambisonic` [1], `Church Bells` [2] (near tower, far rural), `Fireworks FX` [2], `Sonic Bat - Fireworks Ambience` [2]

**Crowds and places**
- `Epic Stock Media - Public Spaces - Crowds Walla and Everyday Ambiences` [4], `Urban Life Exteriors` [3], `Basic Transportation Sounds` [4]
- `Jake Fielding - British Walla and Crowd` [2] (pub walla), `Sonik Sound Library - Spanish Crowds` [2], `Spanish Wallas` [2], `Urban Life` [2], `TheWorkRoom - Nigerian Walla` [3], `South African Walla` [2]
- `Sonic Bat - Bars & Restaurants Ambience` [2], `Swimming Pool Ambience` [2], `Volleyball Match Ambience` [2], `Music Boxes` [4], `Vintage Radio` [3]
- `344 Audio - East Coast America Vol. 1` [2], `Cinema Experience Vol. 1` [3], `Casino Cards Vol. 1` [3], `Christmas Vol. 1` [3]
- `InMotionAudio - Grand Central Station`, `The Commute`, `USA Hotel`, `Car Interior Driving Ambience`

**Everyday foley and objects (low priority for this project)**
- `344 Audio - Antique Books` (`PAPRMisc_Antique Books Flicking Through Pages`, `Slow Page Turns`), `Antique Clocks`, `Antique Luggage`, `Antique Small Metals`, `Antique Telephone`, `Antique Typewriter`, `Barbershop Vol. 1-2`, `Climbing Gear Foley`, `Car Foley`, `Dog Vocalisations`, `Dinosaurs Vol. 1-2`, `British Police Radio`, `Air Designed` (jets)
- `InMotionAudio`: Arc (electric arcs), Christmas Cracker, Foley T-Shirt, Instrument Case, Medical Thermometer, Saxophone, Scratch Card, The Death Whistle, Velcro, Washing Basket Foley
- `SoundBits`: Cars - Mad Mustang Mercury, Motorcycles Honda / Kawasaki, Pass-By Trains Trucks & Cars 2
- `The Noisery`: Rich Glitch, Transit Tunes German Train; `TheWorkRoom`: Flip Flops, Wire Cars; `Jake Fielding - Fridge Hums Vol.2`; `Sonik Sound Library - Toy Quadcopter`
- `Epic Stock Media`: AAA Game Character British Female Detective / Police Officer, Shooter Game Announcer Voice, Fake Advertisements and Radio

### 2.4 `F:\Game Assets\Music`

- 39 genre packs, each shipped as `<Name>.zip` (about 1.0-1.3 GB), 10 of them also extracted into folders of the same name. Packs look like the "I Need Music" library: the license PDF in each extracted pack reads only "Most up-to-date License Agreement: https://ineedmusic.co/policies/terms-of-service". No licence terms are on disk; check that page before shipping (not checked here).
- Layout inside each pack: `<Pack>\Loop\*.wav` (seamless loops) and `<Pack>\No Loop\*.wav` (full tracks with endings), the same tracks in both versions. Zips also contain `__MACOSX` junk. Each pack has 16-24 wav files total, so roughly 8-12 tracks. A track is long (the sampled loop is 275 s).
- Format: wav PCM 24-bit stereo 48 kHz (sampled Medieval Dublin Loop); about 70 MB per 4-minute-plus track. Convert to ogg/mp3 for web use.
- Extracted folders (use directly): `F:\Game Assets\Music\Medieval Music`, `Epic Music`, `Dark Ambient`, `Horror Music`, `Japanese`, `Metalcore Music`, `Symphonic Metal Music`, `DnB Music`, `EDM`, `Techno`. Example paths: `F:\Game Assets\Music\Medieval Music\Medieval Music\Loop\Medieval Kingdom Loop.wav`, `...\Epic Music\Epic Music\Loop\Epic - Ascension Loop.wav`.
- Zips only (extract to use): list below with example track names (Loop version names, `Loop.wav` suffix dropped).

| Zip | wav count | Example tracks |
|---|---|---|
| `Action Music.zip` | 16 | Deserted, Sky Pirates, Gates of Hell, Fallen Castle |
| `Epic Music` (extracted) | 16 | Ascension, Brave, Coalition, Energy, Ganesha, Payback, Ship |
| `Medieval Music` (extracted) | 16 | Dublin, Howdy, Iris, July, Justice, Kingdom, Lilly, Newport |
| `Dark Ambient` (extracted) | 16 | Blur, Cyclops, Evil Is Coming, Ghost Town, Hostile, Infiltration, Reaper, Revolution |
| `Horror Music` (extracted) | 18 | Mr Ghosty, Bells and Whistles, Heartache, Red Eyed |
| `Symphonic Metal Music` (extracted) | 18 | Tempest of the Gods, Winds of Arcane, Gladiator, Twilight Embrace |
| `Classical.zip` | 18 | First Gallop, Bill and Bottle, Hatchlings, History Beckons |
| `Ethereal Music.zip` | 16 | Time To Go, The Forest, Relapse, Mystic |
| `Drumline.zip` | 16 | The Wizard Platoon, The Mouse Knight, The Invasion, The Parade |
| `Piano Music.zip` | 20 | Romantic Dinner, Window Glance, The Secret, The Princess |
| `Romantic Music.zip` | 18 | Save Me, Over You, Nina, Memory |
| `Japanese` (extracted) | 20 | Sanya, Osaka Castle, Kyoto, Tranquility |
| `Acoustic Guitar.zip` / `Vol2.zip` | 20 / 20 | Mellow Morning, Fire Dance, Forest Walk, Fireplace Folk; Marley, Train Station, Alabama |
| `Easy Listening.zip` / `Vol2.zip` | 16 / 16 | Bliss, Lull, Soothe, Whisper |
| `Downtempo.zip` | 16 | Hush, Calm, Shimmer, Velvet |
| `Big Band Music.zip`, `Bossa Nova.zip`, `Coffee Shop.zip`, `Comedic.zip`, `Country.zip`, `Disco.zip`, `Funk.zip`, `Hip Hop.zip`, `House.zip`, `Lo-Fi.zip`, `Punk Rock.zip`, `RnB.zip`, `Rock Music.zip`, `Spanish.zip`, `Synthwave.zip`, `Western African.zip` | 16-24 each | genre music |
| `8-Bit.zip`, `8 Bit Music Vol2.zip`, `DnB Music`, `Dubstep Music.zip`, `EDM`, `Techno`, `Metalcore Music` | 16-24 each | electronic / chiptune / metal |

Best fits for a medieval-fantasy strategy game: Medieval Music, Epic Music, Action Music, Dark Ambient, Horror Music, Ethereal Music, Drumline, Classical, Symphonic Metal, Piano Music.

### 2.5 `F:\Game Assets\Basic Spell Impacts.zip` (13.6 MB, not extracted)

20 wav files in 4 folders, 5 each: `Fire Spell Impacts\Fire Spell Impact 1-5.wav`, `Ice Spell Impacts\Ice Spell Impact 1-5.wav`, `Lightning Spell Impacts\Lightning Spell Impact 1-5.wav`, `Water Spell Impacts\Water Spell Impact 1-5.wav`. Each 0.5-1.4 MB (short one-shots). Author/licence: no licence file found inside the zip.

## 3. Quick finder

Paths under `F:\Game Assets\Soniss\` unless stated. Listed files are samples of what is in each folder; list the folder for exact filenames.

| Need | Best source |
|---|---|
| Rain loop | `Soniss\The Noisery - City Rain\RAINConc_Rain Medium Exterior Splatter City Traffic 6_...wav` (157 s), `RAINInt_Rain Light Interior Hail Storm_...wav` (84 s); `Soniss\Jake Fielding - Interior Wind Rain and Storms\RAINInt_Heavy Rain on Window...` |
| Thunder | `Soniss\Jake Fielding - Interior Wind Rain and Storms\THUN_Interior Thunder Rumble_...`; `Soniss\Epic Stock Media - Public Spaces - Storms Lakes Parks and Rural Nature Exteriors\STORM_Texas Rain Thunder Initial Crash Boom Storm 01 Clap Lightning_...`; `Soniss\InMotionAudio - Back Garden Storm`; `Soniss\Sonic Bat - Stormy Night Ambience` |
| Wind | `Soniss\The Noisery - City Rain\WINDTonl_Wind Strong Gusts Hurricane...`; `Soniss\344 Audio - Extreme Winds Vol. 1`; `Soniss\InMotionAudio - Chimney Wind`; `Soniss\Epic Stock Media - Synthesized Nature Loops and Sounds` (wind loops) |
| Crowd cheer | not found as a clean "cheer"; closest crowd/walla beds: `Soniss\Epic Stock Media - Public Spaces - Crowds Walla and Everyday Ambiences`, `Soniss\Jake Fielding - British Walla and Crowd` (pub crowd), `Soniss\Sonik Sound Library - Spanish Crowds` (after-a-show crowd), `Soniss\Sonic Bat - Volleyball Match Ambience` |
| Sword clash | `Soniss\344 Audio - Historical Weapons Vol. 2` (`WEAPSwrd_Sword Slide Cuts, Metallic, Impact`, shield, spear), `Soniss\David Dumais Audio - Melee Weapons Sound Effects Pack 2`, `Soniss\Epic Stock Media - Tower Defense Game` (sword slice) |
| Cannon / gunfire | not found as dedicated gunfire or cannon. Closest big booms: `Soniss\Federico Soler - Effective Trailer Booms Vol. 2`, `Soniss\Cinematic Sound Design - Colossal Impacts`, `Soniss\Ivo Vicic - Fireworks FX` (explosions) |
| Steam hiss | not found. Closest: `Soniss\Epic Stock Media - HD Lock And Mechanism Sound Design Kit` (mechanisms), `Soniss\344 Audio - Air Designed` (jet air), `Soniss\Epic Stock Media - Strange Game Ambient Loops 3` (factory vent loop) |
| Machinery | `Soniss\Epic Stock Media - HD Lock And Mechanism Sound Design Kit`, `Soniss\Victor Ermakov - Industrial Ambiences - Ship Repair Factory`, `Soniss\Epic Stock Media - Strange Game Ambient Loops 3` (factory heavy machinery), `Soniss\Epic Stock Media - Tower Defense Game` (robot servo) |
| UI click | `Soniss\Epic Stock Media - Board Game - Sound Set Kit for Tabletop and Digital Games` (`UIClick_UI Button Analog Vintage...`), `Soniss\Cinematic Sound Design - UI Interaction Elements`, `...User Interface`, `...System & UI Feedback Elements`, `Soniss\CB_Sounddesign - Applicable Sounds - Organic UI and Building Games SFX` |
| Page turn | `Soniss\344 Audio - Antique Books` (`Slow Page Turns`, `Flicking Through Pages`), `Soniss\Cinematic Sound Design - Paper Foley` (`Encyclopedia Glossy Page Turn Muted`, `A4 Printing Paper Rattle Page Turn Tail`) |
| Quill / paper | `Soniss\Cinematic Sound Design - Paper Foley` (newspaper rummage), `Soniss\344 Audio - Antique Typewriter` (paper movement; no quill found) |
| Bell | `Soniss\Ivo Vicic - Church Bells` (near tower, far rural); `Soniss\Epic Stock Media - Strange Game Ambient Loops 3` (shimmer small bell) |
| War drums | sound effect: not found. Music: `F:\Game Assets\Music\Drumline.zip` (Wizard Platoon, Invasion, Parade; zip) |
| Battle music | `F:\Game Assets\Music\Epic Music\Epic Music\Loop\` (Ascension, Brave, Coalition, Payback), `F:\Game Assets\Music\Action Music.zip`, `F:\Game Assets\Music\Symphonic Metal Music\Symphonic Metal Music\Loop\` |
| Calm map music | `F:\Game Assets\Music\Medieval Music\Medieval Music\Loop\` (Dublin, Kingdom, Lilly...), `F:\Game Assets\Music\Ethereal Music.zip`, `Classical.zip`, `Piano Music.zip`, `Acoustic Guitar.zip`, `Downtempo.zip` |
| Ambient wilderness | `Soniss\Just Sound Effects - Highlands of Norway` (meadow, wind in grass, birds), `Soniss\Just Sound Effects - Rocky Coast of Norway` (waves), `Soniss\Epic Stock Media - Public Spaces - Storms Lakes Parks and Rural Nature Exteriors`, `Soniss\Epic Stock Media - Synthesized Nature Loops and Sounds` |
| Fire crackle | `Soniss\Ivo Vicic - Campfire - Bonfire FX`, `Soniss\Ivo Vicic - Campfire FX - Ambisonic`, `Soniss\Epic Stock Media - Synthesized Nature Loops and Sounds` (`FIREBurn_Loop`), `Soniss\344 Audio - Haunting Ambiences Vol. 5` (cauldron) |
| Explosion | `Soniss\Ivo Vicic - Fireworks FX`, `Soniss\Federico Soler - Effective Trailer Booms Vol. 2`, `Soniss\Cinematic Sound Design - Colossal Impacts`, `F:\Game Assets\Basic Spell Impacts.zip` (fire) |
| Magic impact | `F:\Game Assets\Basic Spell Impacts.zip` (fire / ice / lightning / water, 5 each), `Soniss\Epic Stock Media - Elemental Mutation Whooshes and Impacts`, `Soniss\Alexander Kopeikin - Emotion and Magic`, `Soniss\Epic Stock Media - Fantasy Game 2 - Sound Kit for Enchanted Realms`, `Soniss\Alexander Kopeikin - 100 kHz Designed Ice` |
| Body / weapon hit, monster voice | `Soniss\344 Audio - Cinematic Fight Vol. 1`, `Soniss\Epic Stock Media - Humanoid Creatures Vol 4 - Monstrous and Undead Creature Vocalization Sound Sets` |
| Cards / board pieces | `Soniss\Epic Stock Media - Board Game - Sound Set Kit for Tabletop and Digital Games`, `Soniss\344 Audio - Casino Cards Vol. 1` |
| Dark / horror ambience | `Soniss\344 Audio - Ghostly Presences Vol. 1`, `...Haunting Ambiences Vol. 3 / 5`, `F:\Game Assets\Music\Dark Ambient\`, `F:\Game Assets\Music\Horror Music\` |
| Medieval buildings (3D) | `F:\Game Assets\Quaternius\Fantasy\Medieval Village MegaKit[Source]\glTF`, `...\Medieval Village Pack - Dec 2020`, `...\Modular Medieval Buildings - Jul 2017` |
| Props / weapons / items (3D) | `F:\Game Assets\Quaternius\Fantasy\Fantasy Props MegaKit[Source]\Exports\FBX`, `...\Medieval Weapons Pack - Sept 2018\FBX`, `...\Ultimate RPG Items Pack - Aug 2019` |
| Trees / terrain (3D) | `F:\Game Assets\Quaternius\Stylized Nature MegaKit[Standard]\glTF`, `F:\Game Assets\Quaternius\Ultimate Nature Pack by Quaternius\FBX` |
| Ships (3D) | `F:\Game Assets\Quaternius\All in One - Quaternius[Patreon]\Vehicles\Ship pack - Feb 2018`; `...\Fantasy\Old\Pirate Pack - Oct 2016`; `...\Game Kits\Pirate Kit - Nov 2023` |
| Characters and animation | `F:\Game Assets\Animations\...\Unreal-Godot\UAL2_Standard.glb`, characters in `...\All in One...\Characters and Animals` (Knight, RPG Characters, Ultimate Modular Men/Women) |

## 4. Notes for agents

- Nothing here is web-ready for audio: all audio is wav (24-bit), so convert and trim before shipping. Music tracks are 70 MB+ each.
- Quaternius glTF folders are the most web-friendly 3D format; fbx works with three.js `FBXLoader`; blend files are Blender sources.
- Sound packs in `Soniss` are samplers (1-4 files each), so a specific need often has only a few candidate files. The full original libraries are listed in `Soniss\Game Audio GDC Bundle 2026 (Part 9) Filelist.xlsx`.
- Not read: contents of any xlsx or glb, animation clip names, and the Music extra `.DS_Store` files.
