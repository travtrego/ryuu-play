# Ryuu-play progress log

Running log of automated work on this fork. Newest entry first.

---

## Next up / Blocked on

Rewrite this block each run. It is what a self-directing run should read first;
the entries below are the record of what happened, not what to do.

**Top priority since 2026-11-06 (owner decision): modern decks, one deck
end-to-end at a time**, worked in **PR #1** (`gpt/meta-ai-trainer`), which the
owner handed from the GPT lane to Claude. Issue #2's lane split is retired.

### 0. Modern decks (top priority)

- **Where:** PR #1. Update it by *merging* `origin/master` in, never
  rebase/force-push. Squash-merge it once deck 1 is end-to-end; later decks get
  normal `claude/ryuu-` PRs.
- **Deck 1, Team Rocket's Mewtwo ex — done end-to-end** (2026-11-06, second
  entry below): 23 of 23 cards, the deck is valid in the modern format, and
  bot mirror games finish with 0 errors and 0 rejected actions (CI step
  "modern Standard smoke").
- **Deck 2, Dragapult ex — done end-to-end** (2026-11-06, third entry
  below): the Fall 2026 Regionals stock list, 24 of 24 cards.
- **Deck 3, Dragapult ex / Dusknoir — done end-to-end** (2026-11-06, fourth
  entry below), 26 of 26 cards.
- **Deck 4, Dragapult ex / Blaziken ex — done end-to-end** (2026-11-06,
  fifth entry below), 25 of 25 cards.
- **Deck 5, Alakazam / Dudunsparce — done end-to-end** (2026-11-06, sixth
  entry below), 29 of 29 cards.
- **Deck 6, N's Zoroark ex — done end-to-end** (2026-11-07, first entry
  below), 28 of 28 cards.
- **Deck 7, Mega Excadrill ex — done end-to-end** (2026-11-08, first entry
  below), 22 of 22 cards. **The Mega Evolution Pokémon ex rule (3 Prize
  cards) is in the engine now**, so other Mega decks need cards only.
- **Deck 8, Slowking — done end-to-end** (2026-11-09, first entry below),
  29 of 29 cards. The bot now retreats for free into a Pokémon that can
  attack when its Active can't (this ended stalled Slowking mirrors).
- **Deck 9, Festival Lead — done end-to-end** (2026-11-10, first entry
  below), 26 of 26 cards. **The engine now lets a Pokémon attack more than
  once a turn** (`CheckAttackCountEffect`, used by the Festival Lead Ability).
- **Deck 10, Basic Box — done end-to-end** (2026-11-11, first entry
  below), 27 of 27 cards. **The engine now supports a different Bench size
  per player** (`CheckTableStateEffect.benchSizes`, used by Area Zero
  Underdepths), and has `CardTag.ANCIENT` / `CardTag.FUTURE`.
- **Deck 11, Dhelmise — done end-to-end** (2026-11-12, first entry
  below), 22 of 22 cards. **Hide 'n' Sneak** (prevent effects of the
  opponent's attacks and Abilities) is a shared helper,
  `set-pitch-black/hide-n-sneak.ts`; Cursed Blast and Adrena-Brain now
  respect it.
- **Deck 12, Ogerpon Meganium Hydrapple — done end-to-end** (2026-11-13,
  first entry below), 24 of 24 cards. **The engine now tells
  `CheckPokemonPlayedTurnEffect` which card a Pokémon evolves into**
  (`evolvesInto`, used by Forest of Vitality), and Myriad Leaf Shower counts
  Energy by what it provides (Wild Growth's GG counts as 2).
- **Deck 13, Mega Lucario ex — done end-to-end** (2026-11-13, second entry
  below), 22 of 22 cards.
- **Deck 14, Lopunny Dudunsparce — done end-to-end** (2026-11-13, third
  entry below), 25 of 25 cards.
- **Deck 15, Greninja ex — done end-to-end** (2026-11-14, first entry
  below), 32 of 32 cards.
- **Deck 16, Dragapult ex / Dudunsparce — done end-to-end** (2026-11-15,
  first entry below), 26 of 26 cards. No new cards were needed: every card
  was already in from decks 2, 5, 11, 13 and 14.
- **Deck 17, Team Rocket's Honchkrow — done end-to-end** (2026-11-16,
  first entry below), 20 of 20 cards. **The engine now records which
  Pokémon were Knocked Out** (`Player.knockedOutNames`,
  `StateUtils.wasKnockedOutLastTurnMatching`, used by Team Rocket's Archer).
- **Deck 18, Alakazam / Dusknoir — done end-to-end** (2026-11-17,
  first entry below), 26 of 26 cards. **Devolving is in** (Strange
  Timepiece) and **Patrat's Watchful Eye** is a shared check
  (`Patrat.blocksMovingDamage`, asked by Munkidori's Adrena-Brain).
- **Deck 19, Cynthia's Garchomp ex — done end-to-end** (2026-11-18,
  first entry below), 22 of 22 cards. `isCynthiasPokemon` (name starts
  with "Cynthia's") is in `set-destined-rivals/cynthia-utils.ts` for any
  later Cynthia's cards.
- **Deck 20, Mega Sharpedo ex / Toxtricity — done end-to-end**
  (2026-11-19, first entry below), 21 of 21 cards.
- **2026-11-20: deck 21 not started.** That run had web search but no tool
  to open a page (no WebFetch; subagents are ruled out by the run budget), so
  it could neither read a current list nor check card text. It did tutorial
  piece 4's after-game recap instead (entry below). A run that can open pages
  should pick this up.
- **2026-11-21: deck 21 not started again**, same reason (web search only,
  no tool to open a page; subagents ruled out). That run did deck primers
  (tutorial piece 4's second half, entry below).
- **2026-11-22: deck 21 not started a third time**, same reason (web search
  only, no tool to open a page; subagents ruled out). That run fixed a bot
  habit instead: wasting Ignition Energy (entry below). **The owner may want
  to give these runs a page-reading tool (WebFetch) or allow one web-fetch
  helper; without it no new deck can be checked.**
- **2026-11-23: deck 21 not started a fourth time**, same reason. That run
  fixed the N's Zoroark Night Joker choice instead (entry below). **Four runs
  in a row could not start a deck: the owner needs to give these runs a
  page-reading tool (WebFetch) or allow one web-fetch helper.**
- **Deck 21, Lucario Hariyama — done end-to-end** (2026-11-24, first
  entry below), 23 of 23 cards. This run was allowed one web-fetch helper
  for reading pages, which worked (dittobase.com and limitlesstcg.com deck
  pages, pkmncards.com and dittobase.com card pages).
- **Deck 22, Mega Golisopod ex — done end-to-end** (2026-11-25, first
  entry below), 24 of 24 cards. **Delta Reign (DLR) is in RyuuPlay now**
  (`set-delta-reign`, in the modern Standard format) with Wimpod, Mega
  Golisopod ex, Cacnea and Cacturne. The list is a content creator's
  (Flipside Gaming, 19 Nov 2026), not a tournament placing: no tournament
  list was found.
- **Deck 23, Grimmsnarl Froslass — done end-to-end** (2026-11-26, first
  entry below), 25 of 25 cards. `isMarniesPokemon` (name starts with
  "Marnie's") is in `set-destined-rivals/marnie-utils.ts`, and
  `TeamRocketsWatchtower.removesAbilities` answers "does this Pokémon have
  no Abilities right now" for effects that count Abilities.
- **Deck 24, Talonflame Dusknoir — done end-to-end** (2026-11-27, first
  entry below), 25 of 25 cards. **Abilities used from the hand are in**: the
  bot has a `UseHandAbilityTactic` and the hand in the client opens an
  ability button (Talonflame ex's Excited Dive). **Jamming Tower** is an
  engine flag (`TrainerCard.toolsInPlayHaveNoEffect`): while such a Stadium
  is in play the store does not pass effects to attached Pokémon Tools.
- **Deck 25, Mega Greninja ex — done end-to-end** (2026-11-28, first
  entry below), 27 of 27 cards. **Iron Thorns (26th) was skipped**: its
  newest list (theotheo95, 8th, Team Corna Weekly, 23 Nov 2026, on
  dittobase.com) plays 4 Legendary Pyroduct (DLR split Stadium).
- **Deck 26, Ethan's Typhlosion — done end-to-end** (2026-11-29, first
  entry below), 28 of 28 cards. `isEthansPokemon` (name starts with
  "Ethan's") is in `set-destined-rivals/ethan-utils.ts`.
- **Deck 27, Toucannon — done end-to-end** (2026-11-30, first entry
  below), 21 of 21 cards. **Spiky Energy JTG is in** (also used by Crustle).
- **Deck 28, Igglybuff — done end-to-end** (2026-12-01, first entry
  below), 20 of 20 cards. A deck with no Energy: every attack costs nothing.
- **Deck 29, Beedrill ex — done end-to-end** (2026-12-02, first entry
  below), 23 of 23 cards. This run had its own WebFetch tool (no helper
  needed).
- **Deck 30, Ogerpon Meganium Arboliva — done end-to-end** (2026-12-03,
  first entry below), 26 of 26 cards. **Smoliv and Dolliv DLR are in**, and
  Noctowl SCR's Jewel Seeker (evolve-from-hand, needs a Tera Pokémon in play).
- **Next: deck 31.** www.dittobase.com/tcg/decks/meta (Delta Reign, 6-30 Nov
  2026) archetypes not yet in RyuuPlay, by share: Mega Rayquaza 8.17% and
  Crustle 2.46% (blocked: DLR split Stadiums), Iron Thorns 0.80% (blocked:
  Legendary Pyroduct), **Mega Starmie 0.62%**, Manectric Eelektrik 0.58%,
  Lopunny Dusknoir 0.54%, Mega Malamar 0.54%, Mega Venusaur 0.51%, Okidogi
  Barbaracle 0.48%, Starmie Froslass 0.48%, Mega Charizard Y 0.47%. Try Mega
  Starmie next (search "dittobase Mega Starmie decklist"; Staryu POR is
  already in). Run meta-audit on the list first. **Web pages:** fetch only URLs
  that appeared in a web search result in the same run. On 2026-12-03
  limitlesstcg.com/cards/en/<SET>/<n>, serebii.net/card/<set>/<n>.shtml,
  pkmncards.com, dittobase.com card and deck pages, tcgstacked.com and
  pokedexia.com worked; bulbapedia failed ("client_error"); pikawiz.com and
  cardrake.com pages carry little or no card text.
- **Housekeeping:** branch `claude/ryuu-access-check` exists on GitHub (made
  by the setup dry-run check, which creates it when missing; the 2026-11-30
  run's dry run still reported "[new branch]", so it may already be gone).
  The owner can delete it if it is there.
- **Bot weakness with Talonflame Dusknoir:** 12 of 20 seeded mirrors ended
  by deck-out (Mega Kangaskhan ex's Run Errand draws 2 every turn it is
  Active, and Talon Hunt takes 2 more). Same family as priority 2(b).
- **Bot weakness with Honchkrow:** 17 of 20 seeded mirrors ended by deck-out
  (15 of 20 after the 2026-11-22 Ignition Energy fix). Traced 2026-11-22: it
  is mostly not over-drawing at the end (few draws happen below 10 cards in
  the deck) but long stalls. One side's Active has no Energy, no Energy in
  hand and no switch card, and both sides pass for 10+ turns while the
  turn draws empty the deck. The deck's Energy is all Special (Team
  Rocket's Energy, Ignition Energy), so Night Stretcher can't get it back.
  A fix would need the bot to plan two steps (e.g. Roto-Stick for Team
  Rocket's Giovanni to switch). Alakazam deck-outs look the same: long
  games, not late draws.
- **Bot stall seen 2026-11-14 (not a Greninja game):** adding sv-greninja to
  the combined modern smoke pool re-paired the seeded games, and one
  Alakazam vs Slowking game (60-game run, seed 1, game 52) hit the 200-turn
  guard with Prizes 1 vs 4. The combined smoke was kept at its 14 decks / 56
  games and Greninja got its own 6-game smoke step. Worth a look: reproduce
  with `--decks <the 15 sv decks> --games 60 --seed 1 --only 52`.
- **Mega Rayquaza (#1 online) was tried 2026-11-13 and skipped:** it needs
  Delta Reign (DLR) cards whose text the unattended run could not pin down.
  Card pages disagreed or were unreachable: Talonflame ex DLR 88 (Stage 2
  per limitlesstcg.com, "basic ex" per cardsrealm; an Ability that puts it
  onto the Bench from the hand), and **Legendary Pyroduct DLR 94/95**, a
  two-half ("split") Stadium whose text and rules were not found (one guide
  said it removes Abilities of Evolution Pokémon). A split card is also a new
  engine rule. Needed besides: Mega Rayquaza ex DLR 84 (Basic, 280 HP,
  Ruler's Roar, Storm Emerald 50× per R and L Energy on all your Pokémon),
  Ethan's Ho-Oh ex DRI 39, Iron Thorns ex TWM 77, Blowtorch PFL 86. List:
  AzulGG, 1st of 494, 7 Nov 2026,
  play.limitlesstcg.com/tournament/6a8723725a30714095575300/player/azulgg/decklist.
  **Crustle** (current list Shackalacka55, 1st of 60, 7 Nov 2026) and
  **Talonflame Dusknoir** also use DLR cards (Legendary Trench split
  Stadium, Azurill, Aarune; Talonflame ex). Lopunny Dudunsparce or Greninja
  may be easier.
- On 2026-11-13 limitlesstcg.com/cards/<SET>/<n> and serebii.net pages
  sometimes needed a permission the unattended run could not get;
  pkmncards.com, dittobase.com, scrydex.com and cardsrealm.com card pages
  (found through web search) worked.
- **Bot weakness with Dhelmise:** in 20 seeded mirrors, 8 ended by
  deck-out (Puppet Pull, Gwynn and Lillie's Determination draw a lot); one
  game (bench spec seed 2) ended on turn 2 because the bot went first with
  a lone Poltchageist (30 HP).
- **Card art missing for the decks 6-11 cards** (N's Zoroark, Mega
  Excadrill, Slowking, Festival Lead, Basic Box, Dhelmise): `packages/sets/scripts/fetch-card-images.js` (now also lists
  PBL) could not reach api.pokemontcg.io from the 2026-11-08 run (DNS
  failure), so `card-images.ts` still maps 71 cards. Rerun it where the API
  is reachable.
- **Bot weakness with Festival Lead:** 5 of 10 seeded mirrors ended with
  no Active Pokémon (two games on turn 3): the deck's Basics have 40-70 HP
  and the bot often starts with one Pokémon in play. Same family as the
  Dragapult "one fragile Pokémon" weakness below.
- **Bot weakness with Mega Excadrill:** it retreats a lot (in 6 seeded
  mirrors: Genesect ex 169 times, Metagross 89) and never used Metallic
  Hammer's discard or Empoleon ex's Iron Feathers. Games still finish.
- **Bot weakness with N's Zoroark:** ~~always copies Rampaging Thunder~~
  (fixed 2026-11-23: it takes an attack without the lock when that already
  Knocks Out). It still attacks with Night Joker when no N's Pokémon is on
  the Bench (the attack then does nothing).
- **Bot weakness with Alakazam:** it draws too much (Run Away Draw, Psychic
  Draw, Enriching Energy) and loses by deck-out in about half the mirror
  games (9 of 20).
- **Bot weakness seen with Dragapult:** it uses Dudunsparce's Run Away Draw
  even when that leaves one fragile Pokémon in play, and loses to "no Active
  Pokémon" (7 of 20 mirror games). Worth a bot change measured with
  `--decks sv-dragapult`. Tried 2026-11-06 and **not shipped**: a -200 score
  for having only one Pokémon in play. Against the old bot it went 55% with
  Dragapult, 53% in the BW era but 45% in the Base Set era (60-80 games each,
  within noise), and mirrors still ended with no Active Pokémon about as
  often. Needs a sharper fix (look at the Run Away Draw / Tuck Tail choice
  itself), measured the same way.
- ~~Superseded coach in `packages/simple-bot/src/coach`~~ — removed
  2026-11-23 (unused).

### Learn mode (now second)

The hold on new learn-mode UI ended on 2026-11-04 with the tutorial game;
pieces 1-3 are merged. The owner has still not played a live game. Piece 4
(deck primers and recap) waits until modern-deck work is blocked.

### 1. Tutorial game (second priority)

A slow first game that **sets each moment up, tells the player what to do,
waits for them to do it, then explains why.** Different from the guided game
(#29), which is a normal-speed game with situational tips.

Build in this order; each piece is usable when it lands:

1. ~~Fixed card order and scripted coin flips~~ — **done** (#37,
   `ScriptedArbiter`, `tutorial-decks.ts`).
2. ~~The lesson script and coach UI~~ — **done 2026-11-04**: a "Tutorial"
   button on the Games page and a coach panel at the table. See the entry
   below. Two things from the original plan were **not** built: the coach does
   not *highlight* its target on the board (it names it), and it does not
   block off-script moves (decided: guide, don't block).
3. ~~The bot pauses until the player clicks Continue~~ — **done 2026-11-05**
   (`BotPacer`, a Continue button in the coach panel). See the entry below.
4. ~~After-game recap~~ — **done 2026-11-20** (a "Game recap" panel in the
   sidebar, `game-recap.ts`). ~~Deck primers~~ — **done 2026-11-21** (a "Deck
   primers" page, see the entry below). Follow-ups: the recap is not shown in
   replays and has no "turning point" line yet; primers have no matchup notes
   (nothing measured to base them on) and the bot still plays from its own
   saved decks, so "play this deck against itself" needs the bot account to
   have the deck; a new modern deck needs a primer in
   `packages/play/src/app/primers/deck-primers.ts` (a spec fails otherwise).
5. Smaller follow-ups: the games page does not open the new table by itself
   (true of the guided game too: the player clicks "#1 bot" under Tables);
   highlight the coach's target card on the board; the coach is in the
   sidebar, which is an overlay on phones (#21), so a phone player must open it
   (and press Continue there); the "Why?" of an attack lands in the log
   after "Turn 3 / draws a card", because the attack itself ends the turn
   before the reason is appended (seen 2026-11-05).

Reuse rather than rebuild: `TutorialCoach` / `TUTORIAL_LESSONS` in
`packages/play/src/app/table/table-sidebar/tutorial-coach/`, `getLearnTips` in
`.../learn-tips/learn-tips.ts`, `RULES_SECTIONS` in
`packages/play/src/app/rules/`, `SimpleTactic.explain` and
`PromptResolver.explain` in `packages/simple-bot/src`.

Design choices made (2026-11-04): the coach **guides, it does not block** —
every legal move stays legal, and an off-script move just moves the coach on
(a lesson already done counts as done; one that can't happen yet waits without
holding up the rest). After the last lesson the game **rolls on as a normal
game** with the Tips panel; a recap is piece 4.

### 2. Everything else, now lower priority

- **More prompt answers could get a "Why?"**: `MoveDamagePrompt`,
  `PutDamagePrompt`, `MoveEnergyPrompt`, `AttachEnergyPrompt`.
  `ChooseEnergyPrompt` was done 2026-11-03. Deck searches, the starting Pokémon
  and hand contents stay silent **on purpose**: naming those cards would show
  the human hidden information.
- **Bot quality behind the reasons.** The new Active / switch-in choice counts
  attached Energy as of 2026-11-02. Still energy-blind: `RetreatTactic` itself
  (whether to retreat) and Pokémon choices for other effects. Measure any
  change with `bot-bench --era bs` / `--era bw` against a variant keeping the
  old behaviour, as done for `energy-blind-active`. Win rates are only
  comparable **within** an era (#27).
- **Cards: BW2 (79 left), then BW3 (53 left)** — fallback only, and only
  per-card review of code being changed. The daily-run prompt rules out mass
  spec-writing for whole sets. Black & White found 0 bugs in 45 cards, so this
  is confirming correctness rather than finding bugs.

### 3. Waiting on the owner, not on a run

- **Play a live game.** Nothing in learn mode has been seen working together in
  a browser by a person. `docs/HOSTING.md`, "Option A - your own machine":
  Docker locally, SQLite, no database server.
- **Hosting stays on hold.** Do not deploy anything or create accounts.
- **Merged `claude/ryuu-*` branches pile up**, one per run (66 merged branches
  on 2026-11-23). Deleting them is blocked for Claude sessions, even live
  ones (the GitHub proxy refuses ref deletion; changing the repo setting was
  refused too), so do not spend a run trying. The owner can
  turn on automatic branch deletion on merge in the repository settings.
  `git merge-base --is-ancestor` is the **wrong** merged-test here (every PR is
  squash-merged); check `merged_at` on the branch's PR. Exactly one `claude/*`
  branch is genuinely unmerged with no PR:
  `claude/pokemon-tcg-ai-trainer-3m3qqe` (2026-09-29). Leave it alone.

---

## 2026-12-03 (1) — Ogerpon Meganium Arboliva end-to-end (deck 30)

Branch `claude/ryuu-2026-12-03-ogerpon-arboliva`.

- **Meta check:** dittobase.com's Ogerpon Meganium Arboliva archetype page
  (read 2026-12-03): 0.62% of Delta Reign entries (#30 on that page; 109
  entries, 52.43% win rate, last played 1 Dec 2026). The archetypes above it
  not yet in RyuuPlay (Mega Rayquaza, Crustle, Iron Thorns) are still blocked
  on DLR split Stadiums. List: Victor Carreira, 1st of 95 (7-0-0) at Hit Cup
  #23 | TCG Live, 19 Nov 2026, the representative list on that page. 21
  Pokémon (4 Teal Mask Ogerpon ex, 2-2-2 Chikorita / Bayleef / Meganium MEG,
  2-2-2 Smoliv / Dolliv DLR / Arboliva ex DRI, 1-1 Hoothoot / Noctowl SCR,
  Budew, Fezandipiti ex, Meowth ex), 28 Trainers (3 Forest of Vitality), 11
  Grass Energy. Stored in `data/meta-decks/online-2026-ogerpon-meganium-arboliva.json`.
- **New cards (6), each with specs:** Chikorita MEG 8 (Basic G, 70 HP; Razor
  Leaf, G, 20; Retreat 1; **a different card from Chikorita ASC 8**, which
  deck 12 uses), Smoliv DLR 15 (Basic G, 60 HP; Spray Fluid, G, 20; Retreat
  1), Dolliv DLR 16 (Stage 1 G from Smoliv, 90 HP; Leaf Step, G, 40; Retreat
  1), Arboliva ex DRI 23 (Stage 2 G Pokémon ex from Dolliv, 310 HP; Oil
  Salvo, G: choose 1 of your opponent's Pokémon 6 times, 20 damage per
  choice, not affected by Weakness or Resistance; Aroma Shot, CCC, 160, this
  Pokémon recovers from all Special Conditions; Retreat 2), Hoothoot SCR 114
  (Basic C, 70 HP; Triple Stab, C, 10× per heads of 3 coins; Retreat 1),
  Noctowl SCR 115 (Stage 1 C, 100 HP; Ability Jewel Seeker: when played from
  the hand to evolve, if you have a Tera Pokémon in play, may search the deck
  for up to 2 Trainer cards, reveal them, put them into the hand, shuffle;
  Speed Wing, CC, 60; Retreat 1). The Grass cards are weak to Fire; Hoothoot
  and Noctowl are weak to Lightning and resist Fighting (-30).
- **No engine change.** Oil Salvo asks 6 single-Pokémon prompts (so the same
  Pokémon can be chosen again), then does the total for each chosen Pokémon
  at once as a `PutDamageEffect` (the step after Weakness and Resistance), so
  damage prevention and Bench protection still apply. Doing one Pokémon's
  hits as one total (rather than 20 at a time) is a reading of the text; no
  ruling was found. It matters only against "takes N less damage" effects.
  Jewel Seeker follows Kadabra's Psychic Draw (an `EvolveEffect` while the
  card is still in the hand; Rare Candy counts) and checks `CardTag.TERA`.
- **Verified against:** Arboliva ex on limitlesstcg.com, dittobase.com and
  serebii.net (agree). Smoliv on dittobase.com, serebii.net, tcgstacked.com
  and pokedexia.com (cardrake.com says Retreat "Free"; dittobase.com,
  serebii.net and pokedexia.com say 1). Dolliv on dittobase.com, serebii.net and tcgstacked.com (serebii shows
  no damage; the other two say 40; Stage 1 from dittobase.com only, and
  Smoliv is its only pre-evolution). Hoothoot on pkmncards.com and
  limitlesstcg.com (agree). Noctowl on pkmncards.com and dittobase.com
  (agree). Chikorita MEG on limitlesstcg.com
  and pkmncards.com (agree). The other 20 cards were already in RyuuPlay.
- **Deck:** `sv-ogerpon-arboliva` in `MODERN_DECKS`, valid in the modern
  Standard format (bot-bench spec), a primer, its own 6-game modern smoke
  step, 3 seeded "Why?" mirrors and a spec that the bot uses an Arboliva ex
  attack.
- **Bot:** 20 seeded mirrors (seed 1): every game had a winner, 0 errors, 0
  rejected actions; end reasons: prizes 17, deck-out 3. Average 29.1 turns
  (12-76); the player going first won 10 of 20 (seat A won 16 of 20).
- **Tests:** common 374, sets 3222, simple-bot 100, bot-bench 138, server
  76; 0 failures; lint ok in all of these and play (play Karma tests and
  `ng build` left to CI).
  meta-audit before: 34 decks, 845 unique cards, 823 implemented, 13 verify
  print, 9 missing (with the new list added, before the cards: 35 / 871 /
  843 / 14 / 14); after: 35 decks, 871 / 849 / 13 / 9.

## 2026-12-02 (1) — Beedrill ex end-to-end (deck 29)

Branch `claude/ryuu-2026-12-02-beedrill`.

- **Meta check:** www.dittobase.com/tcg/decks/meta (Delta Reign, 6-30 Nov
  2026, 256 events, 14,950 entries, re-read 2026-12-02). Beedrill is 0.66%
  (32nd); the archetypes above it not yet in RyuuPlay (Mega Rayquaza,
  Crustle, Iron Thorns) are still blocked on DLR split Stadiums. List:
  Kztyllo, 2nd of 83 (7-2-1) at Nightshades Monday Cup 8, 1 Dec 2026, the
  newest finish and the representative list on dittobase.com's Beedrill
  archetype page. 22 Pokémon (4-4-4 Weedle / Kakuna / Beedrill ex CRI, 4
  Dunsparce, 3 Dudunsparce, Fan Rotom, Fezandipiti ex, Meowth ex), 33
  Trainers (4 Forest of Vitality), 5 Grass Energy. Stored in
  `data/meta-decks/online-2026-beedrill.json`.
- **New cards (3), each with specs:** Weedle CRI 1 (Basic G, 50 HP; Surprise
  Attack, G, 30, flip a coin, tails does nothing; Retreat 1), Kakuna CRI 2
  (Stage 1 G, 80 HP; Ability Exoskeleton, takes 20 less damage from attacks
  after Weakness and Resistance; Hang Down, G, 20; Retreat 3), Beedrill ex CRI
  3 (Stage 2 G Pokémon ex, 310 HP; Rumbling Bees, G, 110× for each of your
  Beedrill and Beedrill ex in play; Retreat 1). All three: Fire Weakness, no
  Resistance.
- **No engine change.** Exoskeleton follows Bouffalant's Bouffer (reduces the
  `PutDamageEffect` during an attack, checked through a `PowerEffect` so an
  Ability lock turns it off; spec with Flutter Mane). Rumbling Bees counts
  your Pokémon named "Beedrill" or "Beedrill ex", Active and Bench.
- **Verified against:** Beedrill ex on limitlesstcg.com, dittobase.com and
  serebii.net (agree; serebii has a typo "Rubmling"). Kakuna on
  limitlesstcg.com and serebii.net (agree). Weedle on serebii.net and
  bulbapedia (agree). The other 20 cards were already in RyuuPlay.
- **Deck:** `sv-beedrill` in `MODERN_DECKS`, valid in the modern Standard
  format (bot-bench spec), a primer, its own 6-game modern smoke step, 3
  seeded "Why?" mirrors and a spec that the bot uses Rumbling Bees.
- **Bot:** 20 seeded mirrors (seed 1): every game had a winner, 0 errors, 0
  rejected actions; end reasons: prizes 18, no Active Pokémon 2. Average 16.8
  turns (9-24); the player going first won 6 of 20.
- **Tests:** common 374, sets 3211, simple-bot 100, bot-bench 134, server
  76; 0 failures; lint ok in all of these and play (play Karma tests and
  `ng build` left to CI).
  meta-audit before: 33 decks, 822 unique cards, 800 implemented, 13 verify
  print, 9 missing (with the new list added, before the cards: 34 / 845 /
  820 / 15 / 10); after: 34 decks, 845 / 823 / 13 / 9.

## 2026-12-01 (1) — Igglybuff end-to-end (deck 28)

Branch `claude/ryuu-2026-12-01-igglybuff`.

- **Meta check:** www.dittobase.com/tcg/decks/meta (Delta Reign, 6-30 Nov
  2026, 256 events, 14,950 entries, read 2026-12-01). Igglybuff is 0.68%
  (31st); the archetypes above it not yet in RyuuPlay (Mega Rayquaza,
  Crustle, Iron Thorns) are still blocked on DLR split Stadiums. List: Zack
  Guerrero-Welch, 7th of 12 at TAVERNA LEAGUE - SEASON 0 - DAY #11, 25 Nov
  2026, the newest finish on dittobase.com's Igglybuff archetype page (a small
  online event; the newest complete list found). 16 Pokémon (4 each of
  Igglybuff, Budew, Ethan's Pichu, Tyrogue, all 30 HP Basics with free
  attacks), 44 Trainers, **no Energy**. Stored in
  `data/meta-decks/online-2026-igglybuff.json`.
- **New cards (5), each with specs:** Igglybuff 30C 120 (Basic C, 30 HP;
  Bouncy Circle, no cost, 30× for each of your Benched Pokémon with a
  maximum HP of 30), Ethan's Pichu DRI 71 (Basic L, 30 HP; Zapping Draw, no
  cost, 30, draw a card), Tyrogue MEG 71 (Basic F, 30 HP; Pow-Pow Punching,
  no cost, 10+, flip until tails, 30 more for each heads; Weakness P),
  Pokémon Catcher POR 82 and Tool Scrapper ASC 212 (reprints that reuse the
  tested Black & White effects). Igglybuff and Pichu: Fighting Weakness, all
  three: no Resistance, Retreat 0.
- **No engine change.** Bouncy Circle reads maximum HP through
  `CheckHpEffect`, so an HP-changing Tool counts (spec). Tool Scrapper ASC
  says "up to 2 Pokémon Tools"; the shared effect picks up to 2 Pokémon with
  a Tool and discards their Tools, the same thing while a Pokémon can hold
  only 1 Tool.
- **Verified against:** Igglybuff on dittobase.com, pokedexia.com and
  tcgstacked.com (verbatim attack text agrees; Retreat 0 on pokedexia.com and
  the Japanese print on limitlesstcg.com). Ethan's Pichu on pkmncards.com,
  serebii.net and dittobase.com (agree; serebii omits damage and Retreat).
  Tyrogue on pkmncards.com and dittobase.com (agree). Pokémon Catcher on
  dittobase.com and serebii.net (same effect, different wording). Tool
  Scrapper on dittobase.com and cardcodex.com (agree; cardcodex from a page
  summary). The other 15 cards were already in RyuuPlay. **Not checked
  against limitlesstcg.com English pages.**
- **Deck:** `sv-igglybuff` in `MODERN_DECKS`, valid in the modern Standard
  format (bot-bench spec), a primer, its own 6-game modern smoke step, 3
  seeded "Why?" mirrors and a spec that the bot uses Bouncy Circle and
  Zapping Draw.
- **Bot:** 20 seeded mirrors (seed 1): every game had a winner, 0 errors, 0
  rejected actions; end reasons: prizes 18, no Active Pokémon 2. Average 11.8
  turns (2-14); the player going first won only 3 of 20.
- **Tests:** common 374, sets 3200, simple-bot 100, bot-bench 130, server
  76; 0 failures; lint ok in all of these and play (play Karma tests and
  `ng build` left to CI).
  meta-audit before: 32 decks, 802 unique cards, 780 implemented, 13 verify
  print, 9 missing (with the new list added, before the cards: 33 / 822 /
  795 / 15 / 12); after: 33 decks, 822 / 800 / 13 / 9.

## 2026-11-30 (1) — Toucannon end-to-end (deck 27)

Branch `claude/ryuu-2026-11-30-toucannon`.

- **Meta check:** www.dittobase.com/tcg/decks/meta (Delta Reign, 6-28 Nov
  2026, 240 events, 13,514 entries, read 2026-11-30). Toucannon is 0.79%
  (29th); the archetypes above it not yet in RyuuPlay (Mega Rayquaza,
  Crustle, Iron Thorns) are still blocked on DLR split Stadiums. List:
  Annaesse, 3rd of 25 at 16° Torneo del circuito CarroTCG/Prof. Fili, 5 Nov
  2026, the newest on dittobase.com's Toucannon archetype page (last played
  5 Nov 2026, so it is from just before the Delta Reign window; every card in
  it is in the modern Standard format). Not a big event, but the newest
  complete list found. Stored in `data/meta-decks/online-2026-toucannon.json`.
- **New cards (5), each with specs:** Pikipek PBL 66 (Basic C, 70 HP; Double
  Stab C, flip 2 coins, 10 for each heads), Trumbeak PBL 67 (Stage 1, 90 HP;
  Fly C 30: tails does nothing, heads prevents all damage from and effects of
  attacks done to it during the opponent's next turn), Toucannon PBL 68
  (Stage 2, 150 HP; Aerial Draw: once during your turn, draw a card; Feather
  Rondo C 60+, 20 more for each Benched Pokémon on both sides), Hassel TWM
  151 (Supporter: only if one of your Pokémon was Knocked Out during the
  opponent's last turn; look at the top 8 cards, put up to 3 into your hand,
  shuffle the rest back) and Spiky Energy JTG 159 (Special: provides C; if
  the Active Pokémon it is attached to is damaged by an opponent's attack,
  even if Knocked Out, put 2 damage counters on the Attacking Pokémon). All
  three birds: Lightning Weakness ×2, Fighting Resistance -30.
- **No engine change.** Aerial Draw is once per Toucannon (each one in play
  has its own), like Run Away Draw. Pikipek / Trumbeak / Toucannon do not
  check for Hide 'n' Sneak or other Ability blockers beyond what the engine
  already does for every Ability.
- **Verified against:** Trumbeak and Toucannon on serebii.net and
  dittobase.com (agree; dittobase gives the stage, serebii does not; Aerial
  Draw wording differs, same effect). Pikipek on dittobase.com and
  mydextcg.com (agree; cardcodex.com agrees on everything it shows). Hassel
  and Spiky Energy on pkmncards.com and serebii.net (agree). **Not on any
  page read:** "Evolves from" for Trumbeak (Pikipek) and Toucannon
  (Trumbeak); the pages give only the stage, and the line is the obvious
  one. **Not checked against limitlesstcg.com.**
- **Deck:** `sv-toucannon` in `MODERN_DECKS`, valid in the modern Standard
  format (bot-bench spec), a primer, its own 6-game modern smoke step, 3
  seeded "Why?" mirrors and a spec that the bot uses Feather Rondo and
  Aerial Draw.
- **Bot:** 20 seeded mirrors (seeds 1-20): every game had a winner, 0
  errors, 0 rejected actions; end reasons: prizes 16, no Active Pokémon 2,
  deck-out 2. Average 23.6 turns.
- **Tests:** common 374, sets 3188, simple-bot 100, bot-bench 126, server
  76; 0 failures; lint ok in all of these and play (play Karma tests and
  `ng build` left to CI). meta-audit before: 31 decks, 781 unique cards, 758
  implemented, 13 verify print, 10 missing; after: 32 decks, 802 / 780 / 13 /
  9 (Spiky Energy was also missing from Crustle).

## 2026-11-29 (1) — Ethan's Typhlosion end-to-end (deck 26)

Branch `claude/ryuu-2026-11-29-ethans-typhlosion`.

- **Meta check:** www.dittobase.com/tcg/decks/meta (Delta Reign, 6-28 Nov
  2026, 240 events, 13,514 entries, read 2026-11-29). Ethan's Typhlosion is
  0.86% (27th); the archetypes above it not yet in RyuuPlay (Mega Rayquaza,
  Crustle, Iron Thorns) are still blocked on DLR split Stadiums. List: Yasmin
  Kiss, 82nd at LAIC 2026-27 São Paulo, 20 Nov 2026
  (limitlesstcg.com/decks/list/31415), the newest on
  limitlesstcg.com/cards/en/DRI/34/decklists. Stored in
  `data/meta-decks/online-2026-ethans-typhlosion.json`.
- **New cards (7), each with specs:** Ethan's Cyndaquil DRI 32 (70 HP; Ember
  R 30, discard an Energy from this Pokémon), Ethan's Quilava DRI 33 (100 HP;
  Bonded by the Journey: once a turn, search the deck for an Ethan's
  Adventure; Combustion R 40), Ethan's Typhlosion DRI 34 (Stage 2, 170 HP;
  Buddy Blast R 40+, 60 more for each Ethan's Adventure in your discard pile;
  Steam Artillery RRC 160), Ethan's Adventure DRI 165 (Supporter: up to 3 in
  any combination of Ethan's Pokémon and Basic R Energy from the deck),
  Victini SSP 21 (70 HP; Victory Cheer: attacks by your Evolution R Pokémon do
  10 more to the opponent's Active, before Weakness; Flare RC 30), Redeemable
  Ticket JTG 156 (Item: Prize cards to the bottom of the deck, then as many
  new Prizes from the top) and Blowtorch PFL 86 (Item: discard a Basic R
  Energy from hand to discard a Tool or Special Energy from 1 of the
  opponent's Pokémon, or a Stadium in play).
- **No engine change.** Notes: a Supporter played this turn sits in
  `player.supporter` until the end of turn (the current rulebook), so it does
  not count for Buddy Blast until the next turn. Redeemable Ticket does not
  shuffle the Prize cards before putting them under the deck: they are face
  down and unknown to the player, so the order carries no information, and
  an unseeded shuffle would break repeatable bot games.
- **Verified against:** Buddy Blast's text disagreed: dittobase.com (verbatim),
  scrydex.com and cardcodex.com (page summaries) say "60 more damage for each
  Ethan's Adventure card in your discard pile"; serebii.net says "you may
  discard Ethan's Adventure from your hand; if you do, 60 more". The
  three-source reading is used; **a verbatim check on limitlesstcg.com or
  pkmncards.com is still owed**. "Evolves from Ethan's Quilava" is on
  cardcodex.com only (the obvious line). Cyndaquil on pkmncards.com and
  serebii.net (agree); Quilava on limitlesstcg.com and serebii.net (agree;
  limitlesstcg.com prints Weakness without "x2"); Ethan's Adventure on
  limitlesstcg.com and pkmncards.com (agree); Victini on limitlesstcg.com and
  bulbapedia (agree); Redeemable Ticket on pkmncards.com and serebii.net (same
  effect, different wording); Blowtorch on pkmncards.com and bulbapedia
  (agree).
- **Deck:** `sv-ethans-typhlosion` in `MODERN_DECKS`, valid in the modern
  Standard format (bot-bench spec), a primer, its own 6-game modern smoke
  step, 3 seeded "Why?" mirrors and a spec that the bot uses Buddy Blast and
  Bonded by the Journey.
- **Bot:** 20 seeded mirrors (seeds 1-20): every game had a winner, 0
  errors, 0 rejected actions; end reasons as reported: prizes 15, no Active
  Pokémon 5, deck-out 1. Average 18.8 turns.
- **Tests:** common 374, sets 3175, simple-bot 100, bot-bench 122, server
  76; 0 failures; lint ok in all of these and play (play Karma tests and
  `ng build` left to CI). meta-audit before: 30 decks, 753 unique cards, 730
  implemented, 13 verify print, 10 missing; after: 31 decks, 781 / 758 / 13 /
  10.

## 2026-11-28 (1) — Mega Greninja ex end-to-end (deck 25)

Branch `claude/ryuu-2026-11-28-mega-greninja`.

- **Meta check:** dittobase.com/tcg/decks/meta (Delta Reign, 6-26 Nov 2026,
  216 events, read 2026-11-28). Iron Thorns (0.91%, 26th) was skipped: its
  newest list plays the Legendary Pyroduct split Stadium. Mega Greninja is
  0.85% (27th). List: Yan Barbosa, 383rd of 2646 at LAIC 2026-27 São Paulo,
  20 Nov 2026 (limitlesstcg.com/decks/list/31616), the newest Mega Greninja
  ex list on limitlesstcg.com/cards/en/MEP/81/decklists. Not a top finish,
  but the newest complete list found. Stored in
  `data/meta-decks/online-2026-mega-greninja.json`.
- **New cards (4), each with specs:** Mega Greninja ex CRI 22 (Stage 2 from
  Frogadier, Water, 350 HP, Mega Evolution ex; Mortal Shuriken: once during
  your turn, in the Active Spot, discard a Basic W Energy card from your hand
  to put 6 damage counters on 1 of the opponent's Pokémon; Ninja Spinner WW
  120+, may put a W Energy from it into your hand for 80 more), Greninja ex
  30C 21 (a different card from Greninja ex TWM: Water, 300 HP; Stealthy
  Slash W, 30 for each damage counter on 1 of the opponent's Pokémon; Aqua
  Edge WW 160), Zinnia's Trust DLR 103 (Supporter: switch your Active
  Pokémon with a Benched one, then move an Energy from the old Active to the
  new one) and Surfing Beach MEG 129 (Stadium: once during each player's
  turn, switch their Active W Pokémon with a Benched W Pokémon). Mortal
  Shuriken respects Hide 'n' Sneak and Battle Cage like Cursed Blast.
- **No engine change:** the Mega Evolution ex rule (3 Prize cards) was
  already in. Not checked by a spec: Rare Candy from Froakie straight to
  Mega Greninja ex (the bot games play the deck's 3 Rare Candy without
  errors).
- **Verified against:** Mega Greninja ex on dittobase.com and serebii.net
  (agree on every field) and limitlesstcg.com's JP page with its unofficial
  translation (calls the Ability "Deadly Shuriken"; the English sites say
  Mortal Shuriken, which is used). "Evolves from Frogadier" is on
  limitlesstcg.com only. Greninja ex 30C on limitlesstcg.com, dittobase.com
  and serebii.net (agree). Zinnia's Trust on limitlesstcg.com and
  dittobase.com (same text). Surfing Beach on dittobase.com and
  tcgcollector.com (same text). pokemoncard.io failed.
- **Deck:** `sv-mega-greninja` in `MODERN_DECKS`, valid in the modern
  Standard format (bot-bench spec), a primer, its own 6-game modern smoke
  step, 3 seeded "Why?" mirrors and a spec that the bot uses Mortal Shuriken.
- **Bot:** 20 seeded mirrors (seeds 1-20): every game had a winner, 0
  errors, 0 rejected actions; ended by prizes 19, no Active Pokémon 1, no
  deck-outs. Average 19.3 turns.
- **Tests:** common 374, sets 3158, simple-bot 100, bot-bench 118, server
  76; 0 failures; play lint ok (play Karma tests and `ng build` left to CI).
  meta-audit before: 29 decks, 726 unique cards, 703 implemented, 13 verify
  print, 10 missing; after: 30 decks, 753 / 730 / 13 / 10.

## 2026-11-27 (1) — Talonflame Dusknoir end-to-end (deck 24)

Branch `claude/ryuu-2026-11-27-talonflame-dusknoir`.

- **Meta check:** dittobase.com/tcg/decks/meta (Delta Reign, 6-26 Nov 2026,
  216 events, read 2026-11-27) has Talonflame Dusknoir at 3.38% (8th), the
  highest-share archetype not yet in RyuuPlay that is not blocked by a DLR
  split Stadium. List: Damian Fernandez Urroz, 2nd of 2646 at LAIC 2026-27
  São Paulo, 20 Nov 2026 (limitlesstcg.com/decks/list/31360), the newest
  Talonflame Dusknoir list on limitlesstcg.com/cards/DLR/88/decklists.
  Stored in `data/meta-decks/online-2026-talonflame-dusknoir.json`. The list
  plays no Fletchling line: Talonflame ex only comes into play through its
  Excited Dive Ability.
- **New cards (4), each with specs:** Talonflame ex DLR 88 (Stage 2, 280
  HP; Excited Dive: once during your turn, from your hand, if you have a C
  Mega Evolution Pokémon ex in play, put it onto your Bench; Talon Hunt CC
  150, search the deck for up to 2 cards), Dusk Ball SSP 175 (a Pokémon
  from the bottom 7 cards of the deck), Neo Upper Energy TEF 162 (ACE SPEC:
  C, or every type 2 at a time on a Stage 2 Pokémon) and Jamming Tower TWM
  153 (Stadium: Pokémon Tools in play have no effect).
- **Engine and client:** (1) Abilities used from the hand were already
  allowed by the engine (`useFromHand`) but nothing used them: the bot now
  has `UseHandAbilityTactic` (with a "Why?" naming the card) and clicking
  such a card in your hand opens it with an ability button. (2) Jamming
  Tower: `TrainerCard.toolsInPlayHaveNoEffect`; while a Stadium with it is
  in play, `Store.propagateEffect` skips Pokémon Tool cards attached to
  Pokémon. Tools stay attached and other cards can still see or discard
  them. No card in an older format sets the flag, so older formats play
  as before.
- **Verified against:** Talonflame ex on limitlesstcg.com, dittobase.com
  (DLR 88 and 124), serebii.net, pokemoncard.io and cardcodex.com: all
  agree on HP, type, Excited Dive, Talon Hunt 150, Weakness Lightning ×2,
  Resistance Fighting -30 and the ex rule. **Disagreements / single-source:**
  Retreat Cost 0 is shown on limitlesstcg.com only (no other page showed a
  value); Stage 2 is on limitlesstcg.com and dittobase.com, but
  limitlesstcg.com says "Evolves from Fletchling" while cardcodex.com says
  Fletchinder; Fletchinder is used (a Stage 2 evolves from a Stage 1, and
  the deck plays neither). serebii.net names the attack "Hunting Talons";
  limitlesstcg.com and dittobase.com say Talon Hunt. cardcodex.com's summary
  gave Talon Hunt one C; dittobase.com shows CC, which is used. Dusk Ball:
  pkmncards.com and dittobase.com (same text). Neo Upper Energy:
  pkmncards.com and tcgcollector.com (same text). **Jamming Tower was read
  on serebii.net only** (bulbapedia failed).
- **Deck:** `sv-talonflame-dusknoir` in `MODERN_DECKS`, valid in the modern
  Standard format (bot-bench spec), a primer, its own 6-game modern smoke
  step, 3 seeded "Why?" mirrors and a spec that the bot uses Excited Dive.
- **Bot:** 20 seeded mirrors (seeds 1-20): every game had a winner, 0
  errors, 0 rejected actions; ended by deck-out 12, prizes 8 (see the bot
  weakness note in Next up).
- **Tests:** common 374, sets 3140, simple-bot 100, bot-bench 114, server
  76; 0 failures; play lint ok. meta-audit before: 28 decks, 701 unique
  cards, 676 implemented, 13 verify print, 12 missing; after: 29 decks, 726
  / 703 / 13 / 10 (Jamming Tower was also missing from the NAIC Dragapult
  Dusknoir list and Dusk Ball from the NAIC Clefairy list; still missing:
  the NAIC Crustle list's 8, Poke Pad ASC 198 and Koraidon ex ASC 121).

## 2026-11-26 (1) — Grimmsnarl Froslass end-to-end (deck 23)

Branch `claude/ryuu-2026-11-26-grimmsnarl-froslass`.

- **Meta check:** dittobase.com/tcg/decks/meta could not be opened this run
  (permission request not answered in time); on 2026-11-24 it had
  Grimmsnarl Froslass at 1.07% (25th) for Delta Reign, 6-23 Nov 2026. List:
  Bruno Henrique Alves E Silva, 440th at LAIC 2026-27 São Paulo, 20 Nov 2026
  (limitlesstcg.com/decks/list/31650), the newest list on the
  limitlesstcg.com Marnie's Grimmsnarl ex (ASC 287) decklists page. Stored
  in `data/meta-decks/online-2026-grimmsnarl-froslass.json`.
- **New cards (5), each with specs:** Marnie's Impidimp DRI 134 (Filch:
  draw a card; Corkscrew Punch 10), Marnie's Morgrem DRI 135 (Corkscrew
  Punch 60), Marnie's Grimmsnarl ex DRI 136 (Punk Up: when played from the
  hand to evolve, also through Rare Candy, up to 5 Basic Darkness Energy
  from the deck onto your Marnie's Pokémon in any way; Shadow Bullet 180 and
  30 to 1 Benched Pokémon), Froslass TWM 53 (Freezing Shroud: during
  Pokémon Checkup, 1 damage counter on each Pokémon in play with an Ability
  except any Froslass; each Froslass adds its own) and Spikemuth Gym DRI 169
  (Stadium: once during each player's turn, search the deck for a Marnie's
  Pokémon, reveal it, put it into the hand). No engine change was needed.
- **Choices made:** Freezing Shroud skips Pokémon that "have no Abilities"
  under Team Rocket's Watchtower (C Pokémon) and the opponent's Pokémon
  with Hide 'n' Sneak. Other "no Abilities" effects (none are in the
  modern pool's decks today besides Watchtower) are not checked by it.
- **Verified against:** limitlesstcg.com (Impidimp, Morgrem, Grimmsnarl ex,
  Froslass), scrydex.com (Grimmsnarl ex: same text, Weakness Grass ×2, the
  Pokémon ex rule), dittobase.com and serebii.net (Spikemuth Gym: same
  effect, only the Stadium reminder text is worded differently). **Not
  verified on a second source:** Impidimp, Morgrem and Froslass were read on
  limitlesstcg.com only.
- **Deck:** `sv-grimmsnarl-froslass` in `MODERN_DECKS`, valid in the modern
  Standard format (bot-bench spec), a primer, its own 6-game modern smoke
  step and 3 seeded "Why?" mirrors in the bot-bench spec.
- **Bot:** 6-game smoke 0 errors, 0 rejected actions, 0 stalls. 20 seeded
  mirrors (seeds 1-20): every game had a winner, 0 errors, 0 rejected
  actions; ended by prizes 18, no Active Pokémon 2.
- **Tests:** common 374, sets 3131, simple-bot 100, bot-bench 110, server
  76, play 222; 0 failures; play lint and `ng build` ok. meta-audit before:
  27 decks, 676 unique cards, 651 implemented, 13 verify print, 12 missing;
  after: 28 decks, 701 / 676 / 13 / 12 (the missing list is unchanged: the
  NAIC Crustle and Clefairy lists).

## 2026-11-25 (1) — Mega Golisopod ex end-to-end (deck 22)

Branch `claude/ryuu-2026-11-25-mega-golisopod`.

- **Meta check:** Mega Golisopod was 1.26% (22nd) on dittobase.com for Delta
  Reign, 6-23 Nov 2026 (read 2026-11-24; the page could not be opened this
  run). No tournament list was found: the limitlesstcg.com card page for
  Mega Golisopod ex lists no decks in its main database (4 Japanese City
  League lists only). The list used is LittleDarkFury's, from Mike Likes,
  "Searching Standard: Mega Golisopod ex", Flipside Gaming, 19 Nov 2026.
  It gives card numbers without set codes; most look like Ascended Heroes
  reprints, so the RyuuPlay printing of the same card is listed. Stored in
  `data/meta-decks/online-2026-mega-golisopod.json`.
- **New set and cards (4), each with specs:** a new `set-delta-reign` (DLR,
  added to the modern Standard format) with Wimpod DLR 10 (Punk Out: no
  Retreat Cost while the opponent has any Pokémon ex in play), Mega
  Golisopod ex DLR 11 (Finishing Blow 60, +160 if the opponent's Active
  already has damage counters; Quadruple Hold 160, the Defending Pokémon
  can't retreat next turn; Mega Evolution ex rule), Cacnea DLR 4 (Knock
  Away 10, +10 on heads) and Cacturne DLR 5 (Linear Attack 30 to any 1 of
  the opponent's Pokémon; Punishing Needles 10, +50 for each of the
  opponent's Pokémon in play with an Ability). Hero's Cape TEF was already
  in. No engine change was needed.
- **Verified against:** limitlesstcg.com (Mega Golisopod ex, Cacturne),
  dittobase.com (Wimpod, Cacnea, Cacturne, Punishing Needles attack page),
  serebii.net (Mega Golisopod ex, Wimpod, Cacturne). **Disagreement:**
  serebii says Punishing Needles counts the opponent's *Benched* Pokémon
  with an Ability; limitlesstcg.com and dittobase.com both say "Pokémon in
  play", which is what is implemented. **Not verified:** Cacnea was read on
  dittobase.com only; Dreepy 158 / Drakloak 159 in the list are taken to be
  reprints of the TWM cards (not checked).
- **Deck:** `sv-mega-golisopod` in `MODERN_DECKS`, valid in the modern
  Standard format (formats spec), a primer, its own 6-game modern smoke step
  and 3 seeded "Why?" mirrors in the bot-bench spec.
- **Bot:** 6-game smoke 0 errors, 0 rejected actions, 0 stalls. 20 seeded
  mirrors (seeds 1-20): every game had a winner, 0 errors, 0 rejected
  actions; ended by prizes 17, no Active Pokémon 2, deck-out 1.
- **Tests:** common 374, sets 3120, simple-bot 100, bot-bench 107, server
  76, play 222; 0 failures; modern smoke green. meta-audit: 27 decks, 676 unique cards (was 26 /
  652), 651 implemented, 13 verify print, 12 missing (was 627 / 13 / 12); the missing list is unchanged
  (the NAIC Crustle and Clefairy lists).

## 2026-11-24 (1) — Lucario Hariyama end-to-end (deck 21)

Branch `claude/ryuu-2026-11-24-lucario-hariyama`.

- **Meta check:** dittobase.com/tcg/decks/meta (Delta Reign, 6-23 Nov 2026)
  has Lucario Hariyama at 1.18% (23rd). List: Victor Muñoz, 55th at Special
  Event Buenos Aires, 14 Nov 2026 (limitlesstcg.com/decks/list/31312),
  cross-checked with a 24 Oct Puebla Regional list (same core). Stored in
  `data/meta-decks/online-2026-lucario-hariyama.json`.
- **New cards (4), each with specs:** Makuhita MEG 72, Hariyama MEG 73
  (Heave-Ho Catcher when it evolves from the hand, also through Rare Candy;
  Wild Press 210 and 70 to itself), Mega Signal MEG 121 (Item, a Mega
  Evolution Pokémon ex from the deck) and Salvatore TEF (Supporter, evolves a
  Pokémon from the deck into a card with no Abilities, also a Pokémon put
  down at setup or put into play this turn). No engine change was needed.
  Salvatore lets a Basic put into play this turn evolve but not a Pokémon
  that already evolved this turn (it was not "put into play" this turn); the
  player going first still can't play it on turn 1 (modern Supporter rule).
- **Verified against:** pkmncards.com (Hariyama, Mega Signal, Salvatore),
  dittobase.com English and limitlesstcg.com French (Makuhita: attack names
  differ only by language; costs, damage, HP, Retreat match). **Not
  verified:** Salvatore's text was partly paraphrased by the page reader
  (the conditions above were confirmed); the list gives Salvatore as TEF 160 (the uncommon 160/162 print, per a
  shop listing); the card page read was TEF 202, a higher-rarity print.
- **Deck:** `sv-lucario-hariyama` in `MODERN_DECKS`, valid in the modern
  Standard format (formats spec), a primer, its own 6-game modern smoke step
  and 3 seeded "Why?" mirrors in the bot-bench spec.
- **Bot:** 6-game smoke 0 errors, 0 rejected actions, 0 stalls. In 20 seeded
  mirrors (seeds 1-20) every game finished with a winner; the bot played
  Salvatore 18 times, Mega Signal 9, Wild Press 40, Aura Jab 127, Mega Brave
  80.
- **Tests:** common 374, sets 3110, simple-bot 100, bot-bench 104, server
  76, play 222; 0 failures. meta-audit: 26 decks, 652 unique cards (was 25
  / 629), 627 implemented, 13 verify print, 12 missing (unchanged: the NAIC
  Crustle and Clefairy lists).

## 2026-11-23 (3) — Repo cleanup

Branch `claude/ryuu-2026-11-23-repo-cleanup`. Asked for by the owner in a
live session ("make sure it's cleaned up and everything is in the right
place").

- **Checked:** no open PRs; master CI green after #67; every one of the 66
  non-master branches belongs to a merged PR except
  `claude/pokemon-tcg-ai-trainer-3m3qqe` (2026-09-29, no PR; left alone); no
  stray logs, databases or large files tracked; issue #2 (retired agent
  board) is the only open issue.
- **Removed:** the superseded coach (`packages/simple-bot/src/coach`, its
  exports and its spec). Nothing imported it; the bot's "Why?" notes and
  learn mode don't use it.
- **Rewrote `AGENTS.md`** for how the fork works now (one agent, nightly
  run, docs map, merge rules, the invariants that still matter). The
  two-agent lanes and issue #2 board are described as retired.
- **README:** a short "this fork" note at the top pointing to the docs.
- **docker-compose.yml** now builds this fork's `master` instead of
  upstream's `develop` (HOSTING.md updated). Not built here (no Docker).
- **BUILD.md:** play tests do run in CI (the old "no test runner" note was
  stale); the 838-spec line now points at CI for current counts.
- **Not done, needs the owner:** deleting the 66 merged branches, and turning
  on "Automatically delete head branches" in the repo settings (both refused
  for Claude). Closing issue #2 is left to the owner.

## 2026-11-23 (2) — "Copy game for Claude" button

Branch `claude/ryuu-2026-11-23-copy-for-claude`. Asked for by the owner in a
live session.

- **What the player sees:** a copy icon in the Messages (game log) header.
  Clicking it copies the table as plain text and shows "Game copied. Paste it
  into a chat with Claude and add your question." The text starts with a
  one-line request ("I'm learning the Pokémon TCG... please explain..."), then
  format, turn and whose turn it is (or who won), each side's Prize cards
  left, deck and hand counts, the player's own hand, both Active and Benched
  Pokémon (name with set code, type, HP left / printed HP, what it evolved
  from, Energy, Tool, Special Conditions), both discard piles, the Stadium,
  the last 40 log lines including the bot's "Why?" notes, and ends with "My
  question: ".
- **Hidden information stays hidden:** the opponent's hand (unless revealed),
  both decks and face-down Prize cards are only counted, never named, even
  though the client may hold their names. A spectator gets no hand at all.
- Code: `packages/play/src/app/table/table-sidebar/game-logs/claude-snapshot.ts`
  (pure function), wired in `GameLogsComponent.copyForClaude()` with the CDK
  clipboard. No server, account or AI service involved.
- Not done: HP shown is printed HP (HP-raising Tools not counted); the log
  part is what the Messages panel holds (it keeps the last 100 lines; clearing
  it clears them from the copy too). Not yet tried by a person in a browser.
- Tests: play 222 specs (7 new), lint and `ng build` ok. No other package
  changed.

## 2026-11-23 (1) — Bot keeps its Pokémon able to attack next turn

Branch `claude/ryuu-2026-11-23-attack-lock`.

- **Why not deck 21:** a fourth run with web search but no way to open a
  page (no WebFetch; subagents are ruled out by the run budget). A search
  for a current Lopunny Dusknoir list returned only titles and links, no
  list or card text. Learn-mode piece 4 is done, so the run took a
  modern-deck bot weakness from Next up instead (N's Zoroark).
- **What was wrong:** when N's Zoroark ex copied an attack with Night Joker,
  the bot picked the attack with the biggest printed damage, so with N's
  Zekrom on the Bench it always took Rampaging Thunder (250, "During your
  next turn, this Pokémon can't use attacks") even when Shred (70) or N's
  Reshiram's Virtuous Flame (170) already Knocked Out the Active Pokémon.
- **Change (simple-bot):** new `attack-utils.ts` with
  `locksOwnAttackNextTurn(attack)`, read from the attack text (modern "During
  your next turn, this Pokémon can't attack / use X" and older "Onix can't
  attack during your next turn"; locks on the opponent and retreat locks
  don't count). `ChooseAttackPromptResolver`, when copying during an attack,
  takes an attack without the lock if its printed damage (doubled for a ×2
  Weakness) already reaches the defender's remaining HP. `AttackTactic`
  does the same for a Pokémon's own attacks, using its simulation: if the
  best attack locks the attacker and another attack takes as many Prize
  cards, it uses that one, and the "Why?" note says so ("It takes as many
  Prize cards as Rampaging Thunder, which would stop this Pokémon attacking
  next turn."). Switch: `scores.tactics.avoidAttackLock` (default true);
  bot-bench variant `attack-lock-blind` keeps the old behaviour.
- **Measured:** the copy rule fires in N's Zoroark games (6 seeded mirrors:
  Rampaging Thunder -> Shred 12 times, -> Virtuous Flame 16 times, counting
  the bot's look-ahead simulations). The own-attack rule did not fire in 6
  Mega Lucario or 6 Dragapult / Blaziken mirrors. **No measurable win-rate
  gain:** default vs `attack-lock-blind`, N's Zoroark only, 180 games
  (seeds 1, 7, 11): 85 wins, 47.2% (±7 points at 95%), so inside noise.
  Shipped on the argument that the same Knock Out without the lock is never
  worse, not on a measured gain.
- **Not done:** N's Zoroark still attacks with Night Joker when no N's
  Pokémon is on the Bench (the attack does nothing; the turn would end
  anyway, so it costs nothing but a log line).
- meta-audit (unchanged, no deck work): 604 of 629 (13 to verify, 12 missing).
- Tests: simple-bot 102 specs (7 new), bot-bench 101, common 374, 0 failures;
  old-format smoke (21 games, end reasons unchanged: no-active 11, prizes 8,
  deck-out 2) and modern Standard smoke 0 errors and 0 rejected bot actions;
  sets, server and play not changed (CI runs them).
- **CI:** the modern Standard smoke step's limit went from 5 to 10 minutes.
  Master's own run after #65 (2026-11-22) and this PR's first run both hit
  the 5-minute limit (the step took about 3 minutes on #65's branch); no
  game failed, the step was just slow.

## 2026-11-22 (1) — Bot keeps Ignition Energy for a turn it can attack

Branch `claude/ryuu-2026-11-22-one-turn-energy`.

- **Why not deck 21:** a third run with web search but no way to open a page,
  so no current list or card text could be checked. Learn-mode piece 4 is
  done, so the run took a modern-deck bot weakness instead.
- **What was wrong:** Ignition Energy (Honchkrow and Greninja lists) is
  discarded at the end of the turn. The bot attached it like any Energy, so
  in 10 seeded Honchkrow mirrors 25 of 69 Ignition Energy were attached on a
  turn the bot then did not attack, i.e. thrown away.
- **Change (simple-bot `AttachEnergyTactic`):** before attaching, the bot
  simulates the attachment and the end of the turn. If the card would no
  longer be on any of its Pokémon, it only attaches it to the Active Pokémon
  and only when that lets the Active use an attack it can't use without it.
  Otherwise it tries the next-best attachment or keeps the card. Card-agnostic
  (no card names), so any later "discard at end of turn" Energy is covered.
  The "Why?" note says so: "Ignition Energy is gone at the end of the turn,
  so the bot only attaches it when it lets X use Y right away."
- **Measured (seed 1):** Honchkrow mirrors, 10 games: wasted Ignition
  attachments 25 of 69 -> 6 of 59. 20 games: deck-outs 17 -> 15 (within
  noise). Greninja mirrors, 20 games: games ended by Prizes 17 -> 18 of 20.
  The 21-game old-formats smoke is unchanged (no-active 11, prizes 8,
  deck-out 2), as expected (no such Energy there). Bench time is about 25%
  longer (two extra simulations per Energy attachment).
- **Not done:** the remaining 6 wasted attachments are turns where the
  attack got unlocked but the bot then did something else (e.g. retreated).
  The Honchkrow stall (see Next up) is untouched.
- meta-audit (unchanged, no deck work): 604 of 629 (13 to verify, 12 missing).
- Tests: simple-bot 95 specs (3 new), bot-bench 101, 0 failures; old-format
  smoke and modern Standard smoke 0 errors and 0 rejected bot actions.
  common, sets, server and play not changed (CI runs them).

## 2026-11-21 (1) — Deck primers (tutorial piece 4, second half)

Branch `claude/ryuu-2026-11-21-deck-primers`.

- **Why not deck 21:** like 2026-11-20, this run could search the web but not
  open pages, so no current list or card text could be checked. Modern-deck
  work was blocked; the run did the last learn-mode piece.
- **What the player sees:** a "Deck primers" page (sidebar, and a link on
  the Decks page). One button per modern deck (all 20); each primer has a
  written game plan and 3-4 tips, an "Add to my decks" button that copies the
  60 cards into the player's decks (name made unique, e.g. "Dragapult ex 2",
  with an "Open in the deck editor" link), the evolution lines (e.g. "4×
  Dreepy → 4× Drakloak → 3× Dragapult ex", with a note when a line starts
  from a Pokémon whose pre-evolution is not in the list), the deck make-up
  (Pokémon / Supporters / Items / Tools / Stadiums / Energy), how many
  Pokémon ex and Mega Pokémon ex it has (2 / 3 Prize cards), and every
  Pokémon with stage, HP, Prize cards, Weakness, Retreat, Abilities and
  attacks (click a name for the full card). The selected deck is in the URL
  (`/primers#sv-dragapult`).
- **Where the text comes from:** the generated half reads the same card
  objects the table plays with. The written half was written from the card
  text as implemented in packages/sets (dumped for all 20 decks) and makes no
  matchup or win-rate claims. **Not verified:** the written tips were not
  checked against official rulings or by a player.
- **Refactor:** the 20 modern lists moved from `bot-bench/src/decks.ts` to
  `common/src/game/modern-decks.ts` (`MODERN_DECKS`), so the client and the
  bot benchmark share one copy. Checked that `modernBenchDecks` and
  `benchDecks` are byte-for-byte the same as before (JSON compare of the old
  and new compiled modules).
- **Checked in a browser** (local server, Playwright, 2026-11-21): the page
  renders at 1280 px and 390 px wide, "Add to my decks" twice gave
  "Dragapult ex" and "Dragapult ex 2", both valid in "Standard (Scarlet &
  Violet)" on the Decks page, the card popup opens, and all 20 decks show 0
  unknown cards. The last small template change (the "not in this deck"
  note) was checked by spec and `ng build` only (the local login rate limit
  stopped the re-run).
- meta-audit (unchanged, no deck work): 604 of 629 (13 to verify, 12 missing).
- Tests: common 374 specs (5 new), play 215 (14 new), simple-bot 92,
  bot-bench 101, server 76, 0 failures; modern Standard smoke 0 errors and 0
  rejected bot actions; play lint and `ng build` ok. sets not re-run locally
  (no change there; CI runs it).

## 2026-11-20 (1) — After-game recap (tutorial piece 4, first half)

Branch `claude/ryuu-2026-11-20-game-recap`.

- **Why not deck 21:** this run could search the web but not open any page,
  so no current list and no card text could be checked; per the rules,
  card work was skipped rather than guessed. Modern-deck work was blocked, so
  the run did the next learn-mode item.
- **What the player sees:** when a game ends, a "Game recap" panel appears at
  the top of the table sidebar (above Tips) with: who won and in how many
  turns; how it ended (last Prize card, Active Knocked Out with an empty
  Bench, no card to draw, left the game, ran out of time); Prize cards taken
  by each side; which Pokémon each side Knocked Out (with "(2 Prizes)" /
  "(3 Prizes)" for ex and Mega ex); and up to 2 lessons, each restating a
  rule from the "How to play" page with a "Learn more" link: keep a Pokémon
  on the Bench (lost by empty Bench), watch your deck size (lost by
  deck-out), protect Pokémon ex / Mega ex (one of yours gave up 2 or 3
  Prizes), power up a backup (any other loss), or read the bot's "Why?"
  notes (won). Not shown to spectators, in replays, or for a game that ended
  before it started.
- **Engine (log only, no rule change):** the Knock Out log line
  (`LOG_POKEMON_KO`) now also carries the owner's name and the Prize count
  (`{ name, player, prizes }`); the visible log text is unchanged. Older
  saved logs without the owner are skipped by the recap. If both players
  have the same name, the Knock Out lists are left out.
- **Not verified:** not seen in a browser by a person; checked only by unit
  specs and `ng build`. The Prize count in the log is the count when the
  Pokémon was Knocked Out; if fewer Prize cards were left, fewer were taken.
- meta-audit (unchanged, no deck work): 604 of 629 (13 to verify, 12 missing).
- Tests: common 369 specs (1 new), play 201 (14 new), simple-bot 92, server
  76, 0 failures; play lint and `ng build` ok. sets and bot-bench not re-run
  locally (no change there; CI runs them).

## 2026-11-19 (1) — Mega Sharpedo ex / Toxtricity end-to-end

Branch `claude/ryuu-2026-11-19-sharpedo-toxtricity`.

- **List:** CapTheAvenger, 2nd place, the representative list on dittobase's
  30C Sharpedo Toxtricity page,
  dittobase.com/tcg/decks/meta/30c/sharpedo-toxtricity/variants/sharpedo-toxtricity-c8a3c3a4d8a4d581
  (`data/meta-decks/online-2026-sharpedo-toxtricity.json`). The archetype
  was 3.01% of the 30C meta (10th) on 2026-11-19, the highest not yet in
  RyuuPlay. **Not verified:** the 1st of 397 list (RedwingPhoenix, 24 Oct
  2026) could not be opened (permission), so the exact event and size of
  the representative list are not recorded. A Pitch Black list
  (EvanCampbell94, 7th of 263, 14 Sep 2026) runs the same core. No Delta
  Reign cards.
- **5 new cards**, each checked on 2026-11-19 against two or three card
  pages: Carvanha PFL 60 (limitlesstcg.com, pkmncards.com: Basic D, 70 HP,
  Reckless Charge D 30, 10 damage to itself, Weakness G, Retreat 1); Mega
  Sharpedo ex PFL 61 (limitlesstcg.com, pkmncards.com: Stage 1 from
  Carvanha, Mega Evolution ex, 330 HP, Greedy Fang D 70 draw 2, Hungry Jaws
  DD 120+, 150 more if it has any damage counters, Weakness G, **no Retreat
  Cost**); Toxel PFL 67 (pkmncards.com, mydextcg.com: Basic D, 70 HP, Call
  for Family D up to 2 Basic Pokémon, Playful Kick DC 20, Weakness F,
  Retreat 1); Toxtricity PFL 68 (limitlesstcg.com, pkmncards.com,
  scrydex.com: Stage 1, 140 HP, Ability Sinister Surge: once during your
  turn search the deck for a Basic D Energy, attach it to 1 of your Benched
  D Pokémon, shuffle, and if you attached put 2 damage counters on that
  Pokémon; Gentle Slap DDC 100 (pkmncards.com showed DC, the other two
  DDC); Weakness F, Retreat 2); Yveltal MEG 88 (limitlesstcg.com,
  pkmncards.com: Basic D, 110 HP, Clutch D 20 the Defending Pokémon can't
  retreat during the opponent's next turn, Dark Feather DDC 110, Weakness L,
  Resistance F-30, no Retreat Cost). The other 16 cards were already in from
  earlier decks and were not re-checked.
- **Choices (not verified against official rulings):** Sinister Surge can't
  be used without a Benched D Pokémon in play; the player may find nothing
  (then no damage counters). It reads the printed type (as Pecharunt ex's
  Subjugating Chains does).
- No engine change.
- meta-audit: this deck before 16 of 21 (4 missing, Carvanha to verify),
  after 21 of 21. All decks: before (24 decks) 583 of 608 (13 to verify,
  12 missing); with the new list 599 of 629 (14 to verify, 16 missing);
  after 604 of 629 (13 to verify, 12 missing).
- Bot: new bench deck `sv-sharpedo-toxtricity`. 20 seeded mirrors (seed 1):
  0 errors, 0 rejected actions, 0 guard/stalled (prizes 19, deck-out 1;
  20.5 turns on average). Added to the modern smoke as its own 6-game step
  (full modern smoke clean locally), to the modern bench spec (mirror,
  "Why?" notes for seeds 1-3) and to the sets format spec (the 60-card list
  is a valid modern Standard deck). **Not checked:** how well the bot plays
  it (e.g. whether it uses Sinister Surge to turn Hungry Jaws on).
- Tests: sets 3097 specs (13 new), bot-bench 101, 0 failures. common,
  simple-bot and server unchanged (not re-run locally; CI runs them). Card
  art for the new cards not fetched.

## 2026-11-18 (1) — Cynthia's Garchomp ex end-to-end

Branch `claude/ryuu-2026-11-18-cynthias-garchomp`.

- **List:** dukefan417, 8th of 117 (8-4) at Moujii's Dojo (5 Nov 2026),
  dittobase.com/tcg/decks/meta/30c/cynthia-garchomp-ex/6ae4ccc50d00101b48bf267c-8
  (`data/meta-decks/online-2026-cynthias-garchomp.json`). The largest recent
  event with a complete list on dittobase's 30C archetype page (Delta Reign /
  30th Celebration / Pitch Black), where Cynthia's Garchomp ex was 1.56% of
  the meta (checked 2026-11-18). Other top lists there (Packs12 3rd of 67,
  4 Nov; Nacho858071 1st of 54, 27 Oct) run the same 18-Pokémon core. No
  Delta Reign cards.
- **7 new cards**, each checked on 2026-11-18: Cynthia's Gible DRI 102
  (dittobase.com: Basic F, 70 HP, Rock Hurl F 20 not affected by Resistance,
  Weakness G, Retreat 1); Cynthia's Gabite DRI 103 (scrydex.com and
  dittobase.com: Stage 1, 100 HP, Ability Champion's Call: once during your
  turn search your deck for a Cynthia's Pokémon, reveal it, put it into your
  hand, shuffle; Dragonslice F 40; Weakness G, Retreat 1); Cynthia's
  Garchomp ex DRI 104 (limitlesstcg.com, scrydex.com, cardcodex.com: Stage 2,
  330 HP, Corkscrew Dive F 100 "you may draw until you have 6 cards",
  Draconic Buster FF 260 discard all Energy from this Pokémon, Weakness G,
  **no Retreat Cost** (limitlesstcg.com says 0, scrydex.com shows none));
  Cynthia's Roselia DRI 7 (limitlesstcg.com and dittobase.com: Basic G,
  70 HP, Spike Sting C 20, Weakness R, Retreat 1); Cynthia's Roserade DRI 8
  (limitlesstcg.com and dittobase.com: Stage 1, 130 HP, Ability Cheer On to
  Glory: attacks by your Cynthia's Pokémon do 30 more to the opponent's
  Active before Weakness and Resistance; Leaf Step GCC 80; Weakness R,
  Retreat 1); Cynthia's Spiritomb DRI 129 (limitlesstcg.com and
  dittobase.com: Basic D, 70 HP, Raging Curse C 10× per damage counter on
  your Benched Cynthia's Pokémon, not affected by Weakness; Weakness G,
  Retreat 1); Cynthia's Power Weight DRI 162 (pkmncards.com: Tool, the
  Cynthia's Pokémon it is attached to gets +70 HP). The other 15 cards were
  already in from earlier decks and were not re-checked.
- **Choices (not verified against official rulings):** each Roserade in
  play adds its own 30 (two Roserade = +60), and Cheer On to Glory only adds
  to an attack that already does damage (so a Raging Curse with no damage
  counters stays 0), as Premium Power Pro already does. Corkscrew Dive asks
  "draw cards?" only when the hand has fewer than 6 cards.
- No engine change; a shared `isCynthiasPokemon` helper.
- meta-audit: this deck before 15 of 22 (7 missing), after 22 of 22.
  All decks: before (23 decks) 561 of 586 (13 to verify, 12 missing); with
  the new list 576 of 608 (19 missing); after 583 of 608 (13 to verify,
  12 missing).
- Bot: new bench deck `sv-cynthias-garchomp`. 20 seeded mirrors (seed 1):
  0 errors, 0 rejected actions, 0 guard/stalled (end reasons reported:
  prizes 15, no-active 8; 18 turns on average). Added to the modern smoke as
  its own 6-game step (full modern smoke clean), to the modern bench spec
  (valid in the modern Standard format, "Why?" notes for seeds 1-3) and to
  the sets format spec (the 60-card JSON list is a valid modern Standard
  deck). **Not checked:** how well the bot plays the deck (e.g. whether it
  saves Draconic Buster for big targets).
- Tests: sets 3084 specs (14 new), bot-bench 98, 0 failures. common,
  simple-bot and server unchanged (not re-run locally; CI runs them). Card
  art for the new cards not fetched.

## 2026-11-17 (1) — Alakazam / Dusknoir end-to-end, devolving, Watchful Eye

Branch `claude/ryuu-2026-11-17-alakazam-dusknoir`.

- **List:** Capra1811, 3rd of 194 (8-2) at Surge's TCG Vault Winner Takes
  All (15 Sep 2026),
  dittobase.com/tcg/decks/meta/pbl/alakazam-dusknoir/6a9eeea7ab080c8c957fcf3e-3
  (`data/meta-decks/online-2026-alakazam-dusknoir.json`). The largest event
  among the best recent finishes dittobase lists for the archetype; the
  other top lists there run the same 24 Pokémon. Alakazam Dusknoir was
  1.27% of play.limitlesstcg.com Standard on 2026-11-16 (previous run's
  check; that site was not reachable this run). The list is from the PBL
  format (before Delta Reign); no DLR cards. **Not verified:** that the
  list is still what people play after DLR.
- **5 new cards**, each checked against a card page on 2026-11-17:
  Abra TWM 80 (scrydex.com: Basic P, 40 HP, Ability Teleporter: once during
  your turn, if Active, shuffle it and all attached cards into your deck;
  Beam P 10; Weakness D, Resistance F-30, Retreat 1); Patrat CRI 70
  (limitlesstcg.com via search, and Bulbapedia: Basic C, 70 HP, Ability
  Watchful Eye: damage counters on each Pokémon can't be moved to other
  Pokémon; Bite C 10; Weakness F, Retreat 1); Strange Timepiece MEG 128
  (pkmncards.com: Item, devolve 1 of your evolved P Pokémon by putting any
  number of Evolution cards on it into your hand; it can't evolve this
  turn); Prime Catcher TEF 157 (pkmncards.com: ACE SPEC Item, switch in an
  opponent's Benched Pokémon, if you do switch your Active Pokémon with 1 of
  your Benched Pokémon); Enhanced Hammer TWM 148 (pkmncards.com: same
  effect as Enhanced Hammer DEX, now a TWM printing). The other 21 cards
  were already in (decks 3, 5, 11, 14 and others) and were not re-checked.
- **Engine / shared code:** devolving lives in the Strange Timepiece card
  (`removableEvolutionCount`): the top 1 or 2 Evolution cards go to the
  hand, damage stays, Special Conditions and other effects end, and
  `pokemonPlayedTurn` is set so it can't evolve this turn; checkState
  Knocks it Out if its HP is now too low. Watchful Eye is a static check,
  `Patrat.blocksMovingDamage(store, state)` (off under an Ability lock);
  the only modern card that moves damage counters, Munkidori's
  Adrena-Brain, asks it first. Older formats unchanged.
- **Choices (not verified against official rulings):** Teleporter is
  refused with an empty Bench (using it would leave no Pokémon in play),
  as Dudunsparce's Run Away Draw already is. Prime Catcher can't be played
  if the opponent has no Benched Pokémon; with nothing on your own Bench
  only the opponent's Pokémon are switched. Strange Timepiece asks which
  Pokémon to leave on top (e.g. "Kadabra" or "Abra") instead of asking for
  a number of cards.
- meta-audit: this deck before 21 of 26 (2 to verify, 3 missing), after
  26 of 26. All decks (23): before 555 of 586 (15 to verify, 16 missing);
  after 561 of 586 (13 to verify, 12 missing). Prime Catcher was also
  missing from the Crustle list.
- Bot: new bench deck `sv-alakazam-dusknoir`. 20 seeded mirrors (seed 1):
  0 errors, 0 rejected actions, 0 guard/stalled (end reasons: Prizes 6,
  deck-out 9, no Active 5; 24 turns on average). Same deck-out weakness as
  the Alakazam / Dudunsparce deck. Added to the modern smoke as its own
  6-game step (clean), to the modern bench spec (valid in the modern
  Standard format, "Why?" notes for seeds 1-3) and to the sets format spec
  (the 60-card JSON list is a valid modern Standard deck). An 8-game count
  showed the bot trying Strange Timepiece, Prime Catcher, Enhanced Hammer
  and Teleporter; **not checked** whether its Strange Timepiece plays are
  sensible (it may devolve an Alakazam for no gain).
- Tests: sets 3069 specs, bot-bench 95, 0 failures. common, simple-bot and
  server unchanged (not re-run locally; CI runs them). Card art for the
  new cards not fetched.

## 2026-11-16 (1) — Team Rocket's Honchkrow end-to-end, Knock Out names

Branch `claude/ryuu-2026-11-16-rockets-honchkrow`.

- **List:** MewEX1, 1st of 32 at LAIC Tests #2 (14 Nov 2026),
  play.limitlesstcg.com/tournament/6af75704b2fccaf0272d1198/player/mewex1/decklist
  (`data/meta-decks/online-2026-rockets-honchkrow.json`). Rocket's
  Honchkrow was 1.91% of play.limitlesstcg.com Standard (checked
  2026-11-16). No Delta Reign cards. A second winning list (Marcelo Seiti,
  Hit Challenge #59, 7 Nov) differs only by 1 Team Rocket's Mimikyu,
  4 Poké Pad, 2 Night Stretcher and no Ultra Ball.
- **7 new cards**, each checked against card pages on 2026-11-16:
  Team Rocket's Murkrow DRI 127 (pkmncards.com: Basic D, 80 HP, Deceit C
  search a Supporter, Torment DC 30 + chosen attack can't be used next
  turn (the shared Amnesia helper), Weakness L, Resistance F-30, Retreat 1);
  Team Rocket's Honchkrow ASC 127 (scrydex.com and dittobase.com: Stage 1,
  130 HP, Rocket Feathers CC 60× per "Team Rocket" Supporter discarded from
  hand, Hammer In DCC 100, Weakness L, Resistance F-30, Retreat 1);
  Team Rocket's Porygon DRI 153 (pkmncards.com: 60 HP, Hacking C); Team
  Rocket's Porygon2 DRI 154 (pkmncards.com and dittobase.com: 90 HP,
  R Command CCC 20× per "Team Rocket" Supporter in the discard pile);
  Team Rocket's Archer DRI 170 (cardcodex.com: only if a Team Rocket's
  Pokémon was Knocked Out during the opponent's last turn; both shuffle hands
  in, draw 5 / opponent draws 3); Roto-Stick PRE 127 (pkmncards.com: top 4,
  take any number of Supporters); Miracle Headset SSP 183 (dittobase.com:
  ACE SPEC Item, up to 2 Supporters from the discard pile). The other
  13 cards were already in (deck 1 and later decks) and were not re-checked.
  Not verified: Porygon's and Archer's text came from one site each.
- **Engine:** `Player.knockedOutNames` (names of the Pokémon Knocked Out in
  `knockedOutTurn`) and `StateUtils.wasKnockedOutLastTurnMatching`. Older
  formats unaffected (a new field; old saved games without it read as
  empty). Known limit, shared with Unfair Stamp: only the latest turn with a
  Knock Out is kept, so if one of your own Pokémon is Knocked Out during your
  turn before you play Archer, Archer can no longer see last turn's Knock Out.
- meta-audit: this deck before 13 of 20 (7 missing), after 20 of 20.
  All decks: before (21 decks) 514 of 540 (13 to verify, 13 missing); with
  the new list 527 of 560 (20 missing); after 534 of 560 (13 to verify,
  13 missing).
- Bot: new bench deck `sv-rockets-honchkrow`. 20 seeded mirrors (seed 1):
  0 errors, 0 rejected actions, 0 guard/stalled (end reasons: deck-out 17,
  Prizes 3; 37 turns on average). Added to the modern smoke as its own
  6-game step and to the modern bench spec (valid in the modern Standard
  format, "Why?" notes recorded for seeds 1-3).
- Tests: common 368 specs, sets 3051, simple-bot 92, bot-bench 92, all
  0 failures; full modern smoke clean. Server type-checks; play not rebuilt
  locally (CI builds it). Card art for the new cards not fetched.

## 2026-11-15 (1) — Dragapult ex / Dudunsparce end-to-end

Branch `claude/ryuu-2026-11-15-dragapult-dudunsparce`.

- **List:** Niceas, 2nd at Rare Candy Club Showdown #50 (2 Nov 2026), the
  representative list on
  dittobase.com/tcg/decks/meta/30c/dragapult-ex/variants/dragapult-dudunsparce-a15b3dd453427ce4
  (checked 2026-11-15; newest top-placing complete list there)
  (`data/meta-decks/online-2026-dragapult-dudunsparce.json`). Dragapult
  Dudunsparce was 2.57% of play.limitlesstcg.com Standard (checked
  2026-11-13). No Delta Reign cards.
- **No new cards.** All 26 were already implemented with specs (Dragapult
  line, Budew, Munkidori, Fezandipiti ex, Meowth ex and the Trainers from
  deck 2; Dudunsparce TEF from deck 5; Shaymin DRI from deck 9; Dawn PFL from deck 3;
  Dudunsparce ex JTG from deck 13). Re-checked on 2026-11-15 against
  pkmncards.com: Dudunsparce ex JTG (Stage 1, C, 270 HP, Tenacious Tail C
  60× per opponent's Pokémon ex in play, Destructive Drill CCC 150 not
  affected by effects on the opponent's Active, Weakness F, Retreat 3)
  matches the code. The other cards were not re-checked this run.
- No engine change.
- meta-audit: this deck 26 of 26 (0 to verify, 0 missing). All decks:
  before (20 decks) 488 of 514 (13 to verify, 13 missing); after (21 decks)
  514 of 540 (13 to verify, 13 missing).
- Bot: new bench deck `sv-dragapult-dudunsparce`. 20 seeded mirrors (seed
  1): 0 errors, 0 rejected actions, 0 guard/stalled (end reasons: Prizes 19,
  no Active 1; 17.8 turns on average). Added to the modern smoke as its own
  6-game step (keeps the combined pool's pairings unchanged, see the stall
  note in Next up) and to the modern bench spec (valid in the modern
  Standard format, "Why?" notes recorded for seeds 1-3).
- Tests: bot-bench 89 specs, 0 failures; modern smoke clean. common, sets,
  simple-bot, server and play were not changed (compiled only).

## 2026-11-14 (1) — Greninja ex end-to-end, Grand Tree, Ignition Energy

Branch `claude/ryuu-2026-11-14-greninja`.

- **List:** Neo7hinker, 2nd of 128 (6-1-0) at "CHALLENGE OF DOOM! GOODBYE
  TO 30TH FORMAT!" (3 Nov 2026), via dittobase.com/tcg/decks/meta/30c/greninja-ex
  (`data/meta-decks/online-2026-greninja.json`). Greninja was 1.88% of
  play.limitlesstcg.com Standard (checked 2026-11-13). No Delta Reign cards.
  The PizzaParrker list named last run could not be opened (permission).
- **9 new cards** (text checked 2026-11-14 on at least two of
  pkmncards.com, dittobase.com, pocketmonsters.net, serebii.net,
  scrydex.com, bulbapedia, mydextcg.com): Greninja ex TWM; Froakie,
  Frogadier, Bubbly Water Energy CRI; Staryu, Mega Starmie ex POR;
  Colress's Tenacity SFA; Grand Tree SCR (ACE SPEC Stadium); Ignition Energy
  WHT. Staryu POR had been flagged "verify print" (same name as Base Set
  Staryu); it is now its own card. 16 specs in
  `tests/standard/set-twilight-masquerade/greninja-deck.spec.ts`.
- No engine change.
- meta-audit for this deck: before 23 of 32 (1 to verify, 8 missing), after
  32 of 32. All decks: before (19 decks) 456 of 482 (13 to verify, 13
  missing); after (20 decks) 488 of 514 (13 to verify, 13 missing).
- Bot: 20 seeded mirrors, 0 errors, 0 rejected actions (end reasons:
  Prizes 17, no Active 4). In 10 mirrors the bot used Shinobi Blade 136
  times, Mirage Barrage 6, Jetting Blow 32, Summoning Jutsu 9 and Grand
  Tree 68. Added to the modern smoke as its own 6-game step (see "Next up"
  for why not in the combined pool) and to the modern bench spec.
- Tests: sets 3035, simple-bot 92, bot-bench 86 specs, 0 failures; bot
  smoke and modern smoke clean. common, server and play were not changed.

### Choices and limits (not verified against official rulings)

- **Greninja ex is a Fighting-type (Tera) Pokémon with Psychic Weakness**,
  as pkmncards.com, dittobase.com and pocketmonsters.net all print, even
  though its attacks cost W. So Bubbly Water Energy does not protect it.
- Mirage Barrage: "Discard 2 Energy" means 2 Energy cards (one Ignition
  Energy is one card), chosen by the player, discarded before the damage.
  The 2 targets may be any 2 of the opponent's Pokémon (Active or Bench);
  with only 1 Pokémon in play, it hits that one. Weakness/Resistance apply
  only to the Active.
- Nebula Beam places its damage directly, like N's Zekrom's Shred, but
  without Weakness/Resistance; the attacker's own boosts still apply.
- Ignition Energy provides CCC on any Stage 1 or Stage 2 Pokémon (Mega
  Evolution Pokémon ex included) and is discarded at the end of every turn
  in which it is attached.
- Bubbly Water Energy recovers/blocks Special Conditions only while the
  Pokémon is W, checked on every effect (as Festival Grounds).
- Grand Tree: can't be used with no Basic that may evolve now (not put into
  play this turn, not the first turn) or an empty deck; using it spends the
  once-per-turn use even if the search finds nothing. Evolving this way does
  not raise `EvolveEffect` (as Evosoda), so "when you play from your hand"
  triggers don't fire.
- Colress's Tenacity: each search is optional (0 or 1 card), and it can't
  be played with an empty deck.
- Weakness ×2 is the era's standard value.
- No card art for the 9 new cards.

## 2026-11-13 (3) — Lopunny Dudunsparce end-to-end, "moved to the Active Spot this turn"

Branch `claude/ryuu-2026-11-13-lopunny`.

- **List:** SnazzyPlatypus, 5th of 161 (8-3) at Vault of Games #10 (8 Nov
  2026), play.limitlesstcg.com/decks/lopunny-dudunsparce
  (`data/meta-decks/online-2026-lopunny-dudunsparce.json`). Lopunny
  Dudunsparce was 2.42% of play.limitlesstcg.com Standard (checked
  2026-11-13). No Delta Reign cards.
- **6 new cards** (text checked 2026-11-13 on at least two of pkmncards.com,
  dittobase.com, pocketmonsters.net, scrydex.com, limitlesstcg.com): Mega
  Lopunny ex, Buneary PFL; Snorunt, Mega Froslass ex ASC; Fan Rotom SCR;
  Wally's Compassion MEG. Buneary PFL had been flagged "verify print" (same
  name as OP9 Buneary); it is now its own card. 13 specs in
  `tests/standard/set-phantasmal-flames/lopunny-deck.spec.ts`.
- **Engine:** `Player.movedActiveThisTurn` (a boolean, set by
  `switchPokemon` for retreats and switching effects, not by promoting a new
  Active after a Knock Out; cleared for both players at the end of each
  turn). Mega Lopunny ex's Gale Thrust reads it (+170 damage). It is a
  Player field, not a slot field, so the many retreat/switch tests that
  deep-compare a PokemonSlot are unchanged.
- meta-audit for this deck: before 19 of 25 (1 to verify, 5 missing), after
  25 of 25. All decks: before (18 decks) 431 of 457 (13 to verify, 13
  missing); after (19 decks) 456 of 482 (13 to verify, 13 missing).
- Bot: 20 seeded mirrors, 0 errors, 0 rejected actions (all 20 by Prizes).
  Added to the modern smoke (CI, now 56 games over 14 decks) and the modern
  bench spec.
- Tests: common 367, sets 3019, simple-bot 92, bot-bench 83, server 76
  specs, 0 failures; bot smoke and modern smoke clean.

### Choices and limits (not verified against official rulings)

- "Moved from your Bench to the Active Spot this turn" is read as: the
  player used retreat or a switching effect this turn (the current Active is
  the one that moved). Promoting a new Active after a Knock Out does not
  count. An attack that switches (Buneary's Run Around) ends the turn, so it
  does not enable Gale Thrust the same turn.
- Mega Froslass ex attack costs: pocketmonsters.net and scrydex.com agree
  Resentful Refrain is 1 Water and Absolute Snow is Water + 2 Colorless
  (dittobase.com differed); the two-source reading is used.
- Spiky Hopper skips effects on the opponent's Active Pokémon the same way
  as N's Zekrom's attack.
- Fan Call: "during your first turn" is turns 1-2; once per turn; searches
  for Colorless Pokémon with 100 HP or less.
- Wally's Compassion heals a Mega Evolution Pokémon ex and, only if any
  damage was healed, puts all its Energy into the hand; it can't be played
  with no Mega Evolution Pokémon ex in play.
- Weakness ×2 / Resistance −30 are the era's standard values.
- No card art for the 6 new cards.

## 2026-11-13 (2) — Mega Lucario ex end-to-end

Branch `claude/ryuu-2026-11-13-mega-lucario` (started for Mega Rayquaza,
which was skipped; see "Next up").

- **List:** geberuto, 2nd of 194 (13-1) at Moujii's Dojo (12 Nov 2026),
  play.limitlesstcg.com/decks/mega-lucario-ex
  (`data/meta-decks/online-2026-mega-lucario.json`). Mega Lucario was 2.17%
  of play.limitlesstcg.com Standard (checked 2026-11-13). The list has no
  Delta Reign cards.
- **11 new cards** (text checked 2026-11-13 on at least two of
  pkmncards.com, dittobase.com, scrydex.com, limitlesstcg.com): Mega Lucario
  ex, Riolu, Solrock, Lunatone, Fighting Gong, Premium Power Pro MEG; Riolu
  PRE; Dudunsparce ex JTG; Gravity Mountain, Lisia's Appeal SSP; Rocky
  Fighting Energy POR. Riolu, Solrock and Lunatone had been flagged "verify
  print" (same names as older cards); each is now its own card. 17 specs in
  `tests/standard/set-mega-evolution/mega-lucario-deck.spec.ts`.
- No engine change: Mega Lucario ex is a Stage 1 Mega Evolution Pokémon ex
  (3 Prize cards, already in the engine).
- meta-audit for this deck: before 11 of 22 (4 to verify, 7 missing), after
  22 of 22. All decks: before (17 decks) 408 of 435 (13 to verify, 14
  missing); after (18 decks) 431 of 457 (13 to verify, 13 missing).
- Bot: 20 seeded mirrors, 0 errors, 0 rejected actions. Added to the modern
  smoke (CI, now 52 games over 13 decks) and the modern bench spec.
- Tests: sets 3006, simple-bot 92, bot-bench 80 specs, 0 failures; bot
  smoke and modern smoke clean. common, server and play were not changed.

### Choices and limits (not verified against official rulings)

- Lunar Cycle: one Lunar Cycle per player per turn, whichever Lunatone; the
  Energy is discarded as the cost, then 3 cards are drawn.
- Lisia's Appeal can't be played when the opponent has no Benched Basic
  Pokémon.
- Premium Power Pro boosts damage to the opponent's Active Pokémon from
  attacks by a Pokémon that is F type when it attacks; several copies add up.
- Destructive Drill skips effects on the opponent's Active Pokémon the same
  way as N's Zekrom's attack (Weakness/Resistance still apply).
- Rocky Fighting Energy works like Mist Energy, only while the Pokémon is F
  type.
- The Mega Brave / Accelerating Stab lock uses the shared
  `duringYourNextTurn` marker on the Active Spot (as N's Zekrom).
- Weakness ×2 / Resistance −30 are the era's standard values.
- No card art for the 11 new cards.

## 2026-11-13 (1) — Ogerpon Meganium Hydrapple end-to-end, Forest of Vitality

Branch `claude/ryuu-2026-11-13-ogerpon-meganium`.

- **List:** TrialbyCalmBat, 1st of 226 (8-0) at Sunny's Weekly #281 (9 Nov
  2026), the best-placed list on play.limitlesstcg.com/decks/ogerpon-meganium-hydrapple
  (`data/meta-decks/online-2026-ogerpon-meganium-hydrapple.json`). The deck
  was 3.75% of play.limitlesstcg.com Standard (checked 2026-11-13), the
  highest-share deck not yet done whose cards all predate Delta Reign.
- **8 new cards** (text checked 2026-11-13 on at least two of
  limitlesstcg.com, pkmncards.com, serebii.net, scrydex.com, dittobase.com):
  Chikorita ASC; Bayleef, Meganium, Celebi, Forest of Vitality MEG;
  Hydrapple ex, Briar SCR; Tapu Bulu SFA. 19 specs in
  `tests/standard/set-stellar-crown/ogerpon-meganium-deck.spec.ts`. The
  other 16 cards were already in (earlier decks). Celebi MEG was flagged
  "verify print" (same name as Celebi HGSS); it is now its own card.
- **Engine:** `CheckPokemonPlayedTurnEffect.evolvesInto` (optional, set
  only for a normal evolution from the hand, so Rare Candy is unchanged).
  Forest of Vitality uses it: a G Pokémon played this turn may evolve into
  a G Pokémon, not on turn 1 or 2, so Chikorita -> Bayleef -> Meganium in
  one turn works. **Wild Growth** sets `provideAmount = 2` on its owner's
  Basic G Energy (it does nothing under an Ability lock, and two Meganium
  give the same 2). **Teal Mask Ogerpon ex's Myriad Leaf Shower** now counts
  Energy by what it provides instead of by card count (no change without
  Wild Growth or a 2-Energy card).
- meta-audit for this deck: before 16 of 24 (1 to verify, 7 missing),
  after 24 of 24. All decks: before (16 decks) 384 of 411 (13 to verify, 14
  missing); with the new deck before 400 of 435 (14 to verify, 21 missing),
  after 408 of 435 (13 to verify, 14 missing).
- Bot: 20 seeded mirrors, 0 errors, 0 rejected actions (17 by Prizes, 3
  no Active Pokémon). Added to the modern smoke (CI, now 48 games over 12
  decks) and the modern bench spec (seeds 1-3, "Why?" notes checked).
- Tests: common 367, sets 2989, simple-bot 92, bot-bench 77, server 76
  specs, 0 failures; bot smoke and modern smoke clean. play was not built
  locally (CI builds it); only an optional field was added to common.

### Choices and limits (not verified against official rulings)

- Counting Energy under Wild Growth: "for each Energy" / "for each G
  Energy" counts provided Energy, so one Basic G Energy counts as 2 for
  Myriad Leaf Shower and Syrup Storm (the same rule as Double Colorless
  Energy for older "for each Energy" attacks). This is what makes the deck
  work; I did not find a ruling that names these cards.
- Hydrapple ex Syrup Storm: two sources (limitlesstcg.com, dittobase.com)
  give cost CC and "attached to all of your Pokémon"; serebii.net said
  "this Pokémon". The two-source reading is used.
- Tapu Bulu Wood Hammer self-damage: limitlesstcg.com and scrydex.com say
  30, serebii.net 20; 30 is used.
- Chikorita Seed Bomb: limitlesstcg.com and dittobase.com say GG,
  serebii.net GGG; GG is used.
- Briar: the engine does not record what caused a Knock Out, so a Knock Out
  of the opponent's Active Pokémon during this player's attack while their
  Active is a Tera Pokémon takes 1 more Prize (same reading as Legacy
  Energy). Only Teal Mask Ogerpon ex is Tera in this deck.
- Growl (Chikorita): reduces damage the Defending Pokémon's attacks do to
  the other player's Pokémon only (not self-damage); if Chikorita leaves
  play before then, the reduction stops (it is tracked by the card).
- Forest of Vitality checks the Pokémon's current type (CheckPokemonTypeEffect)
  and the printed type of the evolution card.
- Weakness ×2 is the era's standard value (card pages show only the type).
- No card art for the 8 new cards.

## 2026-11-12 (1) — Dhelmise end-to-end, Hide 'n' Sneak

Branch `claude/ryuu-2026-11-12-dhelmise`.

- **List:** Nino Brodar, 12th at Regional Gdańsk (31 Oct 2026),
  limitlesstcg.com/decks/list/31087 (checked 2026-11-12), the best-placed
  Dhelmise list on limitlesstcg.com/cards/PBL/34/decklists
  (`data/meta-decks/regional-2026-dhelmise.json`). Dhelmise was 5.00% of
  Regional Puebla, the highest-share deck not yet done.
- **9 new cards** (text from limitlesstcg.com card pages, 2026-11-12):
  Poltchageist, Sinistcha, Shuppet, Banette, Dhelmise, Gwynn PBL;
  Explorer's Guidance TEF; Bloodmoon Ursaluna ex, Legacy Energy (ACE SPEC)
  TWM. 19 specs in `tests/standard/set-pitch-black/dhelmise-deck.spec.ts`.
  The other 13 cards of the list were already in (earlier decks).
- **Hide 'n' Sneak** (`set-pitch-black/hide-n-sneak.ts`): every effect of
  an opponent's attack except damage is prevented (the Mist Energy /
  Empoleon ex shape, so Matcha Spin's and Dragapult's damage counters,
  Special Conditions etc. don't land); an Ability lock turns it off. For
  Abilities the engine has no general "effect of an Ability" event, so the
  two modern Abilities that touch an opponent's Pokémon now ask
  `HideNSneak.protects`: **Cursed Blast** (Dusclops/Dusknoir PRE) and
  **Adrena-Brain** (Munkidori) can't choose such a Pokémon, and can't be
  used when every opponent's Pokémon is protected.
- meta-audit for this deck: before 13 of 22 (9 missing), after 22 of 22.
  All decks: before 375 of 411 implemented (13 to verify, 23 missing, 16
  decks), after 384 of 411 (13 to verify, 14 missing).
- Bot: 20 seeded mirrors, 0 errors, 0 rejected actions (ends: 12 by
  Prizes, 8 deck-out). Added to the modern smoke (CI, now 44 games over 11
  decks) and the modern bench spec. The bench spec uses seeds 1, 3, 4 for
  this deck: seed 2 is a real 2-turn game (a lone Poltchageist Knocked Out
  on turn 2), too short for the "Why?" check (it needs more than 10 notes).
- Tests: sets 2970, simple-bot 92, bot-bench 74 specs, 0 failures; bot
  smoke and modern smoke clean. common, server and play were not changed.

### Choices and limits (not verified against official rulings)

- Gwynn can't be played with no Pokémon without a Rule Box in hand, and
  then asks for at least 1 (the card says "up to 2"; playing it to discard
  nothing would only spend the Supporter).
- Hide 'n' Sneak for Abilities covers only Cursed Blast and Adrena-Brain
  (blocked as targets rather than "chosen, then nothing happens"). Other
  Abilities that affect the opponent's Pokémon as a group (Flutter Mane's
  Ability lock, Lillie's Clefairy ex changing Dragon Weakness) are not
  stopped by it; I did not find a ruling.
- Attack effects that move the opponent's Pokémon without an attack-effect
  event in this engine (for example some "switch the opponent's Active"
  attacks that edit the board directly) are not stopped by Hide 'n' Sneak.
- Legacy Energy: "Knocked Out by damage from an attack" is read as
  "Knocked Out during the opponent's attack" (same as Lillie's Pearl); the
  once-per-game mark is per player, across all their Legacy Energy.
- Weakness ×2 and Resistance −30 are the era's standard values (the card
  page shows only the type).
- No card art for the 9 new cards (see "Card art missing" above).

## 2026-11-11 (1) — Basic Box end-to-end, 8 Bench spots with Area Zero

Branch `claude/ryuu-2026-11-11-basic-box`.

- **List:** Luc Gantner's Regional Nice winner (17-18 Oct 2026, pokezentrum.de
  winners article); the same 60 cards are his Frankfurt list,
  limitlesstcg.com/decks/list/29659, whose print codes are used
  (`data/meta-decks/regional-2026-basic-box.json`). Basic Box is #2 in
  Standard on limitlesstcg.com (8.86%, checked 2026-11-11), the
  highest-ranked deck not yet done.
- **9 new cards** (text from limitlesstcg.com card pages, Iron Crown ex also
  pkmncards.com, 2026-11-11): Teal Mask Ogerpon ex, Wellspring Mask Ogerpon
  ex TWM; Raging Bolt ex, Iron Crown ex, Iron Leaves ex TEF; Chien-Pao,
  Passimian SSP; Glass Trumpet, Area Zero Underdepths SCR. 21 specs in
  `tests/standard/set-temporal-forces/basic-box-deck.spec.ts`.
- **Engine:** `CheckTableStateEffect.benchSizes` gives each player their own
  Bench size (unset entries fall back to `benchSize`, so every older card
  behaves as before). Area Zero Underdepths sets 8 for a player with a Tera
  Pokémon in play; when that player has none left, or the Stadium leaves
  play, the existing check asks them to discard down to 5. New tags
  `CardTag.ANCIENT` and `CardTag.FUTURE` (Cobalt Command boosts Future
  Pokémon).
- meta-audit for this deck: before 18 of 27 (9 missing), after 27 of 27. All
  decks: before 331 of 362 implemented (13 to verify, 18 missing, 14 decks),
  after 362 of 389 (13 to verify, 14 missing, 15 decks).
- Bot: 10 seeded mirrors, 0 errors, 0 rejected actions (ends: 8 by Prizes,
  1 no Active, 1 deck-out). Every new card was played or used; most used
  were Sob (43 times in 10 games), Prism Edge 17, Teal Dance 11, Burst Roar
  10; Twin Shotels was never chosen. Added to the modern smoke (CI, now 40
  games over 10 decks) and the modern bench spec.
- Tests: common 367, sets 2951, simple-bot 92, bot-bench 71, server 76
  specs, 0 failures.

### Choices and limits (not verified against official rulings)

- Twin Shotels places its 50 damage directly (no Weakness/Resistance, no
  damage-reduction effects on the targets) but still respects the Tera rule
  on a Benched Tera Pokémon.
- Myriad Leaf Shower counts Energy cards on both Active Pokémon (same choice
  as Rabsca).
- Torrential Pump is only offered when the opponent has a Benched Pokémon
  (shuffling Energy away would otherwise do nothing).
- When Area Zero Underdepths leaves play, both players discard in player
  order, not "the player who played it first"; the result is the same.
- Flutter Mane TEF was not given the new ANCIENT tag (nothing reads it yet).

## 2026-11-10 (1) — Festival Lead end-to-end, attacking twice

Branch `claude/ryuu-2026-11-10-festival-lead`.

- **List:** Limitless 30813, Ciaran Farah, 29th Regional Puebla 24 Oct 2026
  (`data/meta-decks/regional-2026-festival-lead.json`). Festival Lead is #8
  in Standard (thetoploader.com/meta, data of 8 Nov 2026, 3.58%) and the
  highest-ranked deck not yet done.
- **15 new cards** (text from serebii.net, pkmncards.com, dittobase.com,
  limitlesstcg.com, mydextcg.com and scrydex.com card pages, 2026-11-10):
  Applin TWM 17, Applin TWM 126 (the Dragon one, `fullName` "Applin TWM
  126"), Dipplin, Grookey, Thwackey, Goldeen, Festival Grounds, Lana's Aid
  TWM; Rellor, Rabsca TEF; Seaking PRE; Shaymin DRI; Gladion's Final Battle
  PBL; Brave Bangle WHT; Growing Grass Energy POR. Specs for each in
  `tests/standard/set-twilight-masquerade/festival-lead-deck.spec.ts`.
- **Engine rule:** after an attack the engine asks `CheckAttackCountEffect`
  how many attacks the Active Pokémon may use (1 unless a card raises it).
  If another is allowed, Knock Outs are resolved first (Prizes, the
  opponent's new Active Pokémon, game end), then the player gets a
  cancellable "attack again" prompt listing the attacks they can pay for.
  Only the same Pokémon may attack again. Nothing changes for cards that
  don't raise the count; all older specs pass unchanged.
- meta-audit for this deck: before 11 of 26 (12 missing, 3 to verify),
  after 26 of 26. All decks: before 302 of 336 implemented (14 to verify,
  20 missing, 12 decks), after 331 of 362 (13 to verify, 18 missing, 13
  decks).
- Bot: 10 seeded mirrors, 0 errors, 0 rejected actions; 18 turns with two
  attacks in 114 attacks. Added to the modern smoke (CI) and the modern
  bench spec.

### Choices and limits

- "For each Energy attached" (Rabsca's Psychic) counts Energy cards.
- Festival Grounds removes Special Conditions from every Pokémon with Energy
  whenever any effect is processed while it is in play, and blocks new ones
  from attacks; a condition put on some other way lasts only until the next
  effect (before Poison/Burn checks between turns).
- Rabsca's Spherical Shield blocks every attack effect from the opponent on
  the Bench (damage, damage counters, discards, conditions); Shaymin's Flower
  Curtain blocks only damage (`PutDamageEffect`/`DealDamageEffect`), so
  damage counters still land, as printed.
- Thwackey's Boom Boom Groove checks the Active Pokémon's Ability by name
  ("Festival Lead"); it does not check whether that Ability is blocked.
- Lana's Aid and Gladion's Final Battle can't be played when they would do
  nothing / aren't the last card in hand.
- Not verified in a browser: the "attack again" prompt in the UI (it is the
  existing Choose-attack prompt with cancel enabled, and a new en.json text).

---

## 2026-11-09 (1) — Slowking end-to-end, free retreat into an attacker

Branch `claude/ryuu-2026-11-09-slowking`.

- **List:** Limitless 30199, Matthew Dennery, 74th Regional Louisville KY
  10 Oct 2026 (`data/meta-decks/regional-2026-slowking.json`). Slowking is
  #5 in Standard (thetoploader.com/meta, data of 8 Nov 2026, 5.13%) and the
  highest-ranked deck not yet done. Only a lower-placed list was found by
  search; the Pokémon core matches the other Louisville and Nice Slowking
  lists on the Drapion POR decklist page.
- **12 new cards** (text from pkmncards.com, limitlesstcg.com, dittobase.com
  and serebii.net card pages, 2026-11-09): Slowpoke, Slowking SCR; Mega
  Kangaskhan ex MEG; Kyurem, Academy at Night SFA; Latias ex SSP; Annihilape
  PBL; Drapion POR; Zeraora DRI; Mew ex 30C (new `set-30th-celebration`,
  added to the modern format); Ciphermaniac's Codebreaking TEF; Boomerang
  Energy TWM. No new engine rules were needed (the Mega rule came with deck 7).
- meta-audit for this deck: before 17 of 29 (9 missing, 3 to verify), after
  29 of 29.
- **Bot change** (`RetreatTactic`): when the Active can't pay for any attack
  and a retreat costs no Energy (Latias ex's Skyliner makes Basic Pokémon
  free), the bot retreats into a Benched Pokémon that can attack. Before,
  the state score (HP and printed damage) kept Latias ex or Meowth ex Active,
  Seek Inspiration (no printed damage) looked worthless, and both bots used
  Academy at Night every turn to stay out of deck-out: 2 of 20 mirrors hit
  the 200-turn guard. After: 20 of 20 by Prizes, 22 turns on average (was
  41). Not measured against the old bot in the BS/BW eras; it only acts
  when the Active can't attack and the retreat is free.

### Choices and limits

- Seek Inspiration: the copied attack is used by Slowking ("this Pokémon"
  means Slowking), with no further Energy check. A discarded Slowking can be
  copied (Seek Inspiration again or Super Psy Bolt). Nothing happens with an
  empty deck.
- Copied attacks written for this deck (Trifrost, Hazardous Tail, Thunder
  Raid) act on the attacker, not on the card they are printed on.
- Boomerang Energy comes back when a `DiscardCardsEffect` of its own
  Pokémon's attack discards it (Trifrost, Thunder Raid and the older cards
  that discard that way); an attack that moves Energy to the discard pile
  directly would not trigger it. It is reattached on the attack's end of
  turn.
- Durable Body flips on damage from any attack (the opponent's or the
  attacker's own) that leaves Annihilape at 0 HP or less; damage counters
  (Ghostly Blow, Phantom Dive) are not damage and don't trigger it.
- Memory Helix works like Mew-EX BW's Versatile: an Ability used from the
  Active Spot opens the list of attacks of your Benched Pokémon that the
  attached Energy can pay for.
- Run Errand: one per player per turn across all Mega Kangaskhan ex.
- Plasma Bane checks for "Colress" in the name of any card in the opponent's
  discard pile; there are no Colress cards in the modern pool yet.
- Academy at Night counts as used only once a card is chosen (cancel is
  allowed).
- **Not verified:** Mega Kangaskhan ex being a Basic Pokémon (no page stated
  the stage; Kangaskhan has no evolution) and Annihilape's Ghostly Blow cost
  (Limitless described it as two Psychic Energy, no symbols). Weakness x2 and
  Resistance -30 are the standard values where a page left them out.

### Results

- 20 mirror games (seed 1): 0 errors, 0 rejected bot actions, 20 by Prizes.
  The bot used Seek Inspiration (copying Trifrost and others), Super Psy
  Bolt and Academy at Night (seen in the game logs of a stalled game before
  the bot change; the logs after the change were not inspected).
- Modern smoke is now an eight-deck round robin (28 games) plus two
  mirrors: 0 errors, 0 rejected actions. bot-bench spec plays 3 seeded
  Slowking mirrors with "Why?" notes. Older-era smoke (21 games): 0 errors.
- Specs: common 367, sets 2910, simple-bot 92, bot-bench 65, server 76.
  The play package was not built locally (CI builds it).

---

## 2026-11-08 (1) — Mega Excadrill ex end-to-end, Mega Evolution ex rule

Branch `claude/ryuu-2026-11-08-mega-excadrill`.

- **List:** Limitless 30008, Riguel Assis, 5th Regional Recife 3 Oct 2026
  (`data/meta-decks/regional-2026-mega-excadrill.json`). Compared with
  Limitless 30828 (49th Puebla, 24 Oct 2026) and 30062 (75th Recife): same
  core. Mega Excadrill is #7 in Standard (thetoploader.com, 5 Nov 2026; not
  re-fetched today). I picked it over #5 Slowking because it needs the Mega
  Evolution ex rule that Slowking lists also need, and has fewer complex
  cards.
- **Engine rule:** new `CardTag.MEGA_EVOLUTION_EX`. A Mega Evolution Pokémon ex
  carries both `POKEMON_EX` and this tag, so it still counts as a Pokémon ex
  for Kieran, Maximum Belt, Black Belt's Training etc., and gives up 3 Prize
  cards. No older card has the tag, so older formats play as before (XY-era
  M Pokémon-EX are not implemented). Spec in `common`.
- **15 new cards** (limitlesstcg.com card pages, 2026-11-08): Drilbur and Mega
  Excadrill ex PBL (new `set-pitch-black`, added to the modern format);
  Beldum, Metang, Hero's Cape (ACE SPEC) TEF; Beldum, Metagross CRI; Piplup,
  Empoleon ex, Jumbo Ice Cream PFL; Genesect ex BLK; Mega Skarmory ex POR;
  Kieran TWM; Pokégear 3.0 SVI and Switch MEG (reprints of the existing
  cards). meta-audit for this deck: before 7 of 22 (13 missing, 2 to verify;
  Pokégear 3.0 was already in as "Pokegear 3.0"), after 22 of 22.

### Choices and limits

- Limitless does not print Rule Box text or Weakness/Resistance values. The
  Mega rule (3 Prizes), Weakness x2 and Resistance -30 are the standard
  Scarlet & Violet / Mega Evolution values, not read off these cards.
  Hero's Cape is ACE SPEC (shop listings say "ACE SPEC Rare"); Limitless
  showed "Ultra Rare".
- Mega Skarmory ex is a Basic Pokémon (Skarmory has no evolution). The Sonic
  Ripper cost M M C comes from the attack line; the page showed no symbols.
- Emperor's Stance (Empoleon ex) prevents attack effects that go through an
  attack effect object, like Mist Energy. **It does not stop an attack that
  switches it out** (e.g. Metagross's Bounce Back): switching the Defending
  Pokémon is not an effect object in this engine, the same limit Mist Energy
  has today. (Boss's Orders is a Trainer, so it is not affected anyway.)
- "Takes 30/60 less damage during your opponent's next turn" (Genesect ex,
  Empoleon ex) uses the existing opponent-next-turn marker on the Pokémon's
  slot, as Graveler FO does; it is not cleared if the Pokémon retreats.
- Metal Maker shuffles the cards it did not attach and puts them under the
  deck; it can't be used with an empty deck (engine convention).
- Jumbo Ice Cream can't be played if the Active has fewer than 3 Energy cards
  or no damage (the engine's Potion convention). "3 or more Energy" counts
  Energy cards.
- Kieran: with an empty Bench it goes straight to the damage choice. There
  are no Pokémon V in the modern format, so only ex is boosted.
- Metallic Hammer asks first whether to discard (only offered with 3 M
  Energy attached).

### Results

- 20 mirror games (seed 1): 0 errors, 0 rejected bot actions; 16 by Prizes,
  3 by deck-out, 1 by no Active Pokémon. In 6 seeded mirrors the bot used
  Metal Maker, Metallic Signal, Undermine, Maximum Drilling, Bounce Back,
  Sonic Ripper, Protect Charge, Call for Family, Call for Support, Iron
  Tackle, Kieran, Jumbo Ice Cream, Hero's Cape, Pokégear 3.0, Switch and Rare
  Candy (into Metagross and Empoleon ex). Not seen: Iron Feathers and the
  Metallic Hammer discard.
- Modern smoke is now a seven-deck round robin (21 games) plus two mirrors:
  0 errors. bot-bench spec plays 3 seeded mirrors of the new deck too, with
  "Why?" notes.
- Specs: common 367, sets 2890, simple-bot 91, bot-bench 62, server 76.
  The play package was not built locally (CI builds it).

---

## 2026-11-07 (1) — N's Zoroark ex end-to-end

Branch `claude/ryuu-2026-11-07-ns-zoroark`.

- **List:** Limitless 30215, Ian McGregor, 102nd Regional Louisville KY
  10 Oct 2026 (`data/meta-decks/regional-2026-ns-zoroark.json`). Its Pokémon
  core matches a 7 Oct 2026 list on dittobase.com. N's Zoroark is #4 in
  Standard (thetoploader.com, 5 Nov 2026; not re-fetched today). A
  higher-placed list was not found this run.
- **16 new cards** (limitlesstcg.com card pages, 2026-11-07): N's Zorua,
  N's Zoroark ex, N's Purrloin, N's Reshiram, N's PP Up, Brock's Scouting,
  Black Belt's Training JTG; N's Zekrom, Air Balloon ASC; Pecharunt ex SFA;
  Tatsugiri, Secret Box (ACE SPEC) TWM; Cyrano SSP; Janine's Secret Art,
  Binding Mochi PRE; Punk Helmet PFL. No new engine rules were needed.
- meta-audit for this deck: before 11 of 28 implemented (16 missing, 1
  basic-Energy print to verify), after 28 of 28.

### Choices and limits

- Night Joker copies an attack with the same mechanism as Team Rocket's
  Mimikyu. Another N's Zoroark ex's Night Joker is blocked in the prompt (it
  would only ask again). "This Pokémon" in a copied attack is the attacker:
  Powerful Rage counts the damage on N's Zoroark ex, and a copied Rampaging
  Thunder stops N's Zoroark ex attacking next turn.
- Shred follows Rayquaza DRV: the attacker's boosts (Black Belt's Training,
  Maximum Belt) and Weakness/Resistance apply, then the damage is placed
  directly, skipping the step where the defender's damage reduction lives.
  "When damaged" effects (Lucky Helmet, Punk Helmet) still trigger. A
  defending card that changes damage at the `DealDamageEffect` step would
  still apply; none in the modern pool does that to its own damage today.
- Trade can't be used with an empty deck (the engine convention, as with
  Fezandipiti ex), though the card would allow discarding for nothing.
- Brock's Scouting asks first: 2 Basic Pokémon or 1 Evolution Pokémon.
- Janine's Secret Art can be played with no Basic D Energy in the deck (the
  search just finds nothing).
- Card costs for Rampaging Thunder (R L L C), Powerful Rage (R L) and Surf
  (R W) are as Limitless lists them; I did not check them against a scan.

### Results

- 20 mirror games (seed 1): 0 errors, 0 rejected bot actions; 15 by Prizes,
  4 by deck-out, 1 by no Active Pokémon. In 6 seeded mirrors the bot used
  every new card (Trade, Night Joker, Subjugating Chains, Attract Customers,
  N's PP Up, Janine's Secret Art, Secret Box, Cyrano, Brock's Scouting, Black
  Belt's Training, Air Balloon, Binding Mochi, Punk Helmet), with "Why?"
  notes. Bot weakness: see Next up.
- Modern smoke is now a six-deck round robin (15 games) plus two mirrors:
  0 errors. Specs: sets 2866, simple-bot 91, bot-bench 59, server 76.
  The play package was not built locally (CI builds it).

---

## 2026-11-06 (6) — Alakazam / Dudunsparce end-to-end

Branch `claude/ryuu-2026-11-06-alakazam`.

- **List:** Limitless 31085, Cho Tsun Leung, 9th Regional Gdańsk 31 Oct 2026
  (best-placed Alakazam there), `data/meta-decks/regional-2026-alakazam-dudunsparce.json`.
  #3 in Standard (thetoploader.com, 5 Nov 2026).
- **19 new cards** (limitlesstcg.com, 2026-11-06): Abra, Kadabra, Alakazam
  MEG; Dunsparce JTG 120, Lillie's Pearl JTG; Flutter Mane, Eri, Mist Energy
  TEF; Elgyem BLK (new `set-black-bolt`); Genesect SFA; Hilda WHT (new
  `set-white-flare`); Wondrous Patch, Battle Cage PFL; Sacred Ash DRI;
  Handheld Fan TWM; Nighttime Mine ASC; Telepathic Psychic Energy POR;
  Enriching Energy SSP (new `set-surging-sparks`).

### Choices and limits

- Psychic Draw (Kadabra, Alakazam) triggers on any evolve from the hand,
  Rare Candy included, and asks first.
- Abra's Teleportation Attack deals its damage from Abra first, then
  switches (so Weakness uses Abra's type).
- Lillie's Pearl: the engine does not record what caused a Knock Out, so a
  Knock Out during the opponent's attack counts, whether from damage or from
  damage counters. On the card only damage counts.
- Battle Cage stops attack damage counters (`PutCountersEffect`) and Cursed
  Blast on the other player's Bench. It does **not** stop Munkidori's
  Adrena-Brain (moving counters); I could not confirm a ruling for that.
- Sacred Ash with fewer than 5 Pokémon in the discard pile shuffles them all.
- Elgyem's Slight Shift is an attack (Limitless shows a P cost before it).

### Results

- 20 mirror games: 0 errors, 0 rejected bot actions; 11 by Prizes, 9 by
  deck-out (see bot weakness in Next up). The bot uses Powerful Hand, Dawn,
  Hilda, Eri, Sacred Ash, Special Red Card, Wondrous Patch, Hex Hurl.
- Modern smoke now a five-deck round robin (10 games) plus two mirrors.
- meta-audit 29 of 29. Specs: common 366, sets 2833, simple-bot 91, bot-bench
  56, server 72; play build ok.

---

## 2026-11-06 (5) — Dragapult ex / Blaziken ex end-to-end

Branch `claude/ryuu-2026-11-06-dragapult-blaziken`.

- **List:** Limitless 31089, Alp Ehliz, 14th Regional Gdańsk 31 Oct 2026
  (`data/meta-decks/regional-2026-dragapult-blaziken.json`). #6 in Standard
  with the best win rate of the Dragapult decks (thetoploader.com, 5 Nov 2026).
- **New cards** (limitlesstcg.com, 2026-11-06): Torchic DRI 40, Combusken
  DRI 41, Blaziken ex JTG 24, Chi-Yu TWM 39. Everything else was already in.
- Smolder-sault's "can't attack during your next turn" uses the existing
  `duringYourNextTurn` marker on the Active slot, so it follows Blaziken ex
  if it retreats and comes back the same turn.
- **Results:** 20 mirror games, 0 errors, 0 rejected bot actions (17 by
  Prizes, 3 by no Active Pokémon). Four-deck round robin, 36 games, 0 errors.
  meta-audit 25 of 25. bot-bench spec plays 3 seeded mirrors of every modern
  deck.

---

## 2026-11-06 (4) — Dragapult ex / Dusknoir end-to-end

Branch `claude/ryuu-2026-11-06-dragapult-dusknoir`.

### The list

Limitless decklist 30539, Aleksander Rutowicz, 10th at Regional Gdańsk on
31 Oct 2026. Saved as `data/meta-decks/regional-2026-dragapult-dusknoir.json`.
Dragapult Dusknoir is the #2 Standard deck (thetoploader.com, data of 5 Nov
2026). It shares 17 cards with Dragapult; 7 were new.

### New cards (limitlesstcg.com card pages, 2026-11-06)

Duskull, Dusclops, Dusknoir PRE (new `set-prismatic-evolutions`), Dawn PFL
(new `set-phantasmal-flames`), Rare Candy MEG (same code as Rare Candy SUM),
Special Red Card CRI, Team Rocket's Watchtower DRI.

### Choices and limits

- Cursed Blast (Dusclops 5 counters, Dusknoir 13): the user is Knocked Out
  through the normal Knock Out check, so the opponent takes its Prize card
  and the Knock Out counts for Fezandipiti ex / Unfair Stamp next turn.
- Special Red Card puts the opponent's hand under their deck without
  shuffling it first (the engine has no shuffle for a hand; nobody can see
  the order).
- Team Rocket's Watchtower blocks every Ability of a C Pokémon in play
  through the engine's PowerEffect check (Meowth ex, Dudunsparce here).
- Dawn asks three times (Basic, then Stage 1, then Stage 2).

### Results

- 20 mirror games: 0 errors, 0 rejected bot actions (13 by Prizes, 7 by no
  Active Pokémon). The bot uses Cursed Blast, Come and Get You, Flip the
  Script and Adrena-Brain in these games.
- Three-deck round robin, 30 games: Dragapult 17-3, Dragapult Dusknoir 8-12,
  Team Rocket's Mewtwo 5-15, 0 errors. (Bot play, not a meta judgment.)
- meta-audit: this list 26 of 26. The older NAIC Dragapult lists now miss
  only 3 cards each.
- Specs: common 366, sets 2794, simple-bot 91, bot-bench 50, server 72; play
  build ok.

---

## 2026-11-06 (3) — Dragapult ex end-to-end

Branch `claude/ryuu-2026-11-06-dragapult`.

### The list

Re-checked on 2026-11-06: Dragapult ex is still the most-played Standard deck
(thetoploader.com, Oct/Nov 2026). The list is Limitless decklist 29678, the
most common Dragapult list at Regional Gdańsk on 31 Oct 2026 (3rd place and five
more top-41 finishes). It is saved as `data/meta-decks/regional-2026-dragapult.json`
with its source. The older NAIC Dusknoir/Blaziken lists are kept but not built.

### Cards (all text read from limitlesstcg.com card pages on 2026-11-06)

Dreepy, Drakloak, Dragapult ex (Tera), Munkidori, Unfair Stamp (ACE SPEC)
TWM; Budew, Fezandipiti ex ASC; Dunsparce, Dudunsparce, Buddy-Buddy Poffin
TEF; Meowth ex, Judge, Poké Pad, Crushing Hammer, Rosa's Encouragement POR
(new `set-perfect-order`); Crispin SCR (new `set-stellar-crown`); Boss's
Orders, Risky Ruins MEG. Reprints reuse older code: Crushing Hammer POR =
Crushing Hammer EPO, Boss's Orders MEG = Boss's Orders (Ghetsis) PAL.

### Engine

- `Player.knockedOutTurn` and `StateUtils.wasKnockedOutLastTurn` for "if any
  of your Pokémon were Knocked Out during your opponent's last turn"
  (Fezandipiti ex, Unfair Stamp). Default -1; old saved games never match.
- `StateUtils.hasRuleBox` (ex, GX, LV.X) for Poké Pad.

### Choices and limits

- Phantom Dive's 6 damage counters go through `PutCountersEffect`, so they
  land on a Benched Tera Pokémon (counters are not damage) but are stopped
  by effects that block attack effects.
- Munkidori asks how many counters to move (3, 2 or 1; the bot takes the most).
- Dudunsparce's Run Away Draw is refused when it is your only Pokémon in play
  (doing it would lose the game on the spot). Not on the card; a guard.
- Budew's Itchy Pollen also blocks Pokémon Tools (they are Item cards).
- Risky Ruins: Pokémon already in play when the turn starts, or when Risky
  Ruins comes into play, are not affected. One edge is not handled: the same
  card put onto the Bench twice in one turn only gets counters the first time.
- Meowth ex's Tuck Tail returns it to the hand at the end of the attack turn.

### Results

- 20 mirror games (`--decks sv-dragapult --seed 1`): 0 errors, 0 rejected
  bot actions; 14 ended by Prizes, 7 by "no Active Pokémon" (see the bot
  weakness in Next up). Dragapult vs Team Rocket's Mewtwo, 20 games: 14-6 for
  Dragapult, 0 errors.
- `bench:smoke:modern` now plays both mirrors and the cross matchup in CI.
- meta-audit, Dragapult list: before 3 of 24 (Lillie's Determination, Ultra
  Ball, Night Stretcher); after 24 of 24.
- Specs: common 366, sets 2783, simple-bot 91, bot-bench 47, server 72; play
  build ok.

### Not verified

- Nobody has played Dragapult by hand in the browser.
- Card-page reads were done through a summarising fetch tool; numbers and
  short texts were quoted back, but a typo in a long text could slip through.

---

## 2026-11-06 (2) — Team Rocket's Mewtwo ex end-to-end: Mimikyu, Tera, bot mirror

The owner approved merging PR #1 early and asked to keep going. PR #1 was
squash-merged; this work is on `claude/ryuu-2026-11-06-tr-mewtwo-complete`.

### What changed

- **Team Rocket's Mimikyu DRI 87** (HP 60, P, Weakness D, Resistance F -30,
  Retreat 0 — Limitless). *Gemstone Mimicry* (P C) copies an attack of the
  opponent's **Active Tera Pokémon**, ignoring its cost; against anything else
  it does nothing.
- **Tera in the engine:** `CardTag.TERA`, and the Tera rule — a Benched Tera
  Pokémon takes no damage from attacks (either player's). Applied where attack
  damage is put on a Pokémon (`PutDamageEffect`), so it covers both normal and
  Bench-sniping damage; damage counters (an effect, not damage) still land.
  No Tera cards exist in the code yet.
- **Bot bench, modern deck:** `modernBenchDecks` in `packages/bot-bench`
  (`sv-tr-mewtwo`, the NAIC list) played with `modernStandardRules()` when both
  decks are modern (`rulesForDecks`). Kept out of the default pool so the older
  benchmarks and the smoke run are unchanged. New `npm run
  bench:smoke:modern` (10 mirror games) runs in CI.
- **Card text check finished:** Ultra Ball MEG, Night Stretcher SFA, Bug
  Catching Set TWM and Energy Switch SVI now also read from card pages; all
  match. Every card of the list has now been checked against a card page.

### Results

- `--decks sv-tr-mewtwo --games 20 --seed 1`: 20 wins (17 by Prizes, 3 by
  deck-out), 0 errors, 0 rejected bot actions, 0 guard/stalled, avg 23 turns.
- New bot-bench spec plays 3 seeded mirrors under the modern rules and checks
  the bots give "Why?" reasons for their moves (more than 10 per game).
- meta-audit, Team Rocket's Mewtwo ex: 23 of 23 implemented, 0 missing.
- Specs: common 362, sets 2742, simple-bot 91, bot-bench 44, server 72; play
  187 Karma specs; lint and `ng build` ok.

### Not verified

- Nobody has played this deck by hand in the browser yet.
- The bot's play quality with it (e.g. whether it uses Erasure Ball's
  discards well) was not judged, only that games finish cleanly.

---

## 2026-11-06 — Modern Standard format, first-turn attack rule, 4 more Team Rocket's Mewtwo ex cards

Worked on PR #1 (`gpt/meta-ai-trainer`). Not merged: the deck still misses one
card (Team Rocket's Mimikyu) and has not been bot-benched.

### What changed

- **A real modern format.** New format **"Standard (Scarlet & Violet)"**
  (`packages/sets/src/formats.ts`, registered in `init.js` and in bot-bench's
  `card-setup.ts`). It holds only the Scarlet & Violet / Mega Evolution sets
  plus the 8 basic Energy types (reused from Diamond & Pearl; no Fairy). The
  old **"Standard"** format is back to exactly what master has — PR #1 had
  added the modern sets to it, which would have mixed eras. It is listed
  first, so the create-game popup picks it when the player has a deck for it.
- **Today's first-turn rules** in that format: the player going first draws,
  can't play a Supporter (unless the card allows it, e.g. Team Rocket's Proton)
  and **can't attack**. The last one is a new engine rule,
  `Rules.firstTurnAttack` (default `true`, so older formats and old saved games
  play as before; only an explicit `false` blocks). There is a matching
  checkbox in the create-game popup.
- **New cards** (text read from Limitless / Dittobase / pkmncards on
  2026-11-06): Team Rocket's Articuno DRI 51, Team Rocket's Energy DRI 182,
  Lucky Helmet TWM 158, Maximum Belt TEF 154 (ACE SPEC, new
  `set-temporal-forces`).
- **Fixes to cards already on PR #1:** Team Rocket's Spidops' Ability is
  *Charging Up* (was "Charge Up"); Team Rocket's Mewtwo ex's Power Saver now
  stops applying when Abilities are blocked.

### Verified against the real card text

Team Rocket's Mewtwo ex, Spidops, Tarountula, Articuno, Energy, Ariana,
Giovanni, Proton, Petrel, Factory, Transceiver; Lillie's Clefairy ex, Lillie's
Determination, Prism Tower, Lucky Helmet, Maximum Belt (fetched pages).
Ultra Ball, Night Stretcher, Bug Catching Set, Energy Switch: checked from
knowledge only.

### Known limits

- Repelling Veil (Articuno) blocks every attack effect that goes through the
  engine's attack-effect classes (Special Conditions, discards, moves, damage
  counters, markers...). An attack that changes the board directly without
  those classes is not blocked.
- Pokémon ex and old Pokémon-EX share one tag, so Maximum Belt would also hit
  an old Pokémon-EX; only matters if eras are mixed (the "all cards" option).

### Tests

New specs: first-turn attack rule (common, 4), modern format (sets, 5:
rules, basic Energy, no old sets, every implemented card of the Mewtwo list is
in the format, ACE SPEC limit), Articuno (8), Team Rocket's Energy (5), Lucky
Helmet (4), Maximum Belt (3), Mewtwo ex (4), Spidops (3).
common 358, sets 2738, simple-bot 91, bot-bench 38, server 72 specs, all
passing; play 187 Karma specs pass, lint and `ng build` ok; bench smoke 0
rejected actions, 0 errors (older eras only — no modern deck in the pool yet).

meta-audit, Team Rocket's Mewtwo ex: before 18 of 23 implemented, 5 missing;
after 22 of 23, 1 missing (Team Rocket's Mimikyu).

---

## 2026-11-05 — Tutorial game, piece 3: the bot waits for Continue

In a tutorial game the bot no longer plays its whole turn in a blur. On its
turn the Tutorial panel shows "The bot waits for you. Read its last move and
the "Why?" note in the game log, then press Continue for its next move." and a
**Continue** button. Each press lets the bot make exactly one move (attach,
attack, end turn, answer its own prompt), and that move's "Why?" note lands in
the log before the next pause. The bot-turn lesson now mentions the button.
Once all 12 lessons are done the panel tells the server to stop pausing, and
the rest of the game plays at normal bot speed. Tutorial games also have **no
clock** now: the bot spends its turns waiting for the player, and a slow first
game could otherwise run either player's 30 minutes out.

### How it works

- `BotPacer` (server, `game/core/bot-pacer.ts`): `wait()` / `step()` /
  `release()` / `clear()`. One press = one move; presses don't add up; a
  press left over when the bot's turn ends is dropped so it can't skip the
  first pause of the next turn. `release()` lets everything through.
- `Game.botPacer` is set only by `createTutorialGame` (with
  `timeLimit = 0`). Normal and guided games have none and are untouched
  (spec'd).
- `BotGameHandler` waits on the pacer only when it is the bot's own turn in
  `PLAYER_TURN`; setup and answers on the player's turn are never paced. It
  decides the move first, then waits, then dispatches and logs the reason, as
  before.
- New socket message `game:action:botContinue {gameId, release?}`; only a
  player in the game may send it, and it is a no-op without a pacer.
- Client: `TutorialView.botWaiting` is true on the bot's turn when the player
  has no prompt of their own to answer (e.g. choosing a new Active after a
  Knock Out), and false once the tutorial is finished.
  `GameService.botContinueAction`.

### Tests

- server 60 → **72 specs** (5 pacer, 5 handler pacing, 2 tutorial game).
  A first version of one handler spec let a released move land in the next
  spec under some random seeds; fixed by awaiting it, then checked with 8
  seeds.
- play 182 → **187 specs** (2 coach, 3 coach panel). `ng lint` clean,
  `ng build` ok (8.83 MB initial).
- **Headless browser run** (Playwright, local server on SQLite, built UI):
  Tutorial → table → chose Charmander → End your turn. On the bot's turn the
  Continue box showed and the log did not change for 11 seconds. Continue #1:
  "bot attaches a Lightning Energy to the Pikachu" + "Why? Attached Lightning
  Energy to Pikachu so it can use Gnaw this turn." Continue #2: Gnaw, end of
  turn, and its "Why?". Then it was the player's turn and the button was gone.
- Not seen running: the release after the last lesson (spec only), a phone
  layout (the coach is in the sidebar overlay, as before), and a person
  playing.

---

## 2026-11-04 — Tutorial game, piece 2: the lesson script and coach

There is now a **Tutorial** button on the Games page, next to "Guided first
game". It starts a game against the bot with the fixed-order tutorial decks
from #37, and the table shows a **Tutorial** panel in the sidebar, above Tips.
The panel tells the player what to do ("Your move: Drag Fire Energy from your
hand onto Charmander."), waits until the board shows they did it, then says
why it mattered ("Why: Attacks cost Energy ... You can attach only one Energy
card per turn, so attach one every turn."). Each step has a "Learn more" link
to the matching section of /rules, and a "1 of 12" progress count.

The 12 lessons, in order: setup and Prizes, attach Energy, Bench a Pokémon,
play a Trainer (Bill), attack and damage, the bot's turn, evolve, Weakness,
retreating, taking a Prize, losing a Prize, how the game is won. "Do" lessons
finish when the game state shows the move; "read" lessons finish on a "Got it"
button. After the last one the panel says the tutorial is complete and the game
carries on normally.

### How it works

- `state.rules.tutorial` (new, default false) marks the game. It is set only by
  `createTutorialGame`, before the first dispatch; the engine never reads it.
  A spec asserts the guided game and default settings are not marked.
- `tutorial-coach.ts` (play) holds the lesson list and `TutorialCoach`, which
  works the current lesson out from the state on every change and remembers
  only which lessons are finished. Every instruction and "why" is built from
  the cards actually on the board or in the player's own hand (names, attack
  costs, HP, damage, Weakness, Retreat Cost), so the text can't drift from the
  game, and nothing hidden is shown.
- Guides, does not block (see the design note above). Lessons the player did
  out of order are counted; lessons done before the coach first saw the game
  (a page reload) finish quietly rather than explaining an old move.
- The Trainer lesson only uses a "Draw ..." Trainer, so it can't send the
  player to play a card that would fail for want of a target.

### Tests

- play 163 → **182 specs** (12 for the lesson script, 4 for the coach panel,
  3 for the Tutorial button). `ng lint` clean, `ng build` ok.
- server 59 → **60 specs** (the tutorial flag). common 350, sets 2698,
  simple-bot 89, bot-bench 38: all pass; smoke benchmark 0 errors / 0 rejected
  bot actions.
- **Headless browser run** (Playwright against a local server with SQLite):
  Tutorial button → table → setup lesson; chose Charmander; then, by dragging
  cards as a player would, attached Fire Energy, Benched Growlithe, played Bill
  and attacked with Scratch. After each move the panel showed the right "why"
  and the next lesson, ending on "Charmeleon evolves from Charmander. Drag
  Charmeleon from your hand onto Charmander to evolve it." on turn 3. The bot's
  own "Why?" notes appeared in the log as before. Card images were blank (no
  scans downloaded in the sandbox).

### Not verified

- Lessons after evolving (Weakness, retreat, Prizes, the end) were checked only
  in specs, not in the browser.
- The bot's turn is too fast for the "bot's turn" lesson to be seen in time;
  that is piece 3.
- Not played by a person.

---

## 2026-11-03 — "Why?" note for which Energy the bot discards

When the bot retreats, or uses an attack that discards Energy (Ninetales'
Fire Blast, Charizard's Fire Spin and about 30 others), it now says which
Energy it gave up and, when there was a real choice, why it kept the rest.
That is a small but real lesson for a new player: pay with plain Energy and
keep the flexible ones (Rainbow, Double Colorless) for later.

Examples, from 40 headless bot-vs-bot games on the bench decks:

- Discarded Fire Energy for the effect, which asks for 1 Fire Energy. It kept
  Double Colorless Energy and Fire Energy: the bot pays each typed Energy with
  the Energy that can provide the fewest types and uses no more Energy than
  needed.
- Discarded Water Energy to pay the Retreat Cost (1 Colorless). It kept 2 Water
  Energy.
- Discarded Lightning Energy to pay the Retreat Cost (1 Colorless). That was all
  the Energy it could choose from.

### How it works

- `ChooseEnergyPromptResolver.explain` restates the resolver's real order:
  typed costs first, each with the Energy that can provide the fewest types;
  then the Colorless part with the Energy that provides the least (its
  existing `getEnergyCardScore`); then Energy that is not needed is dropped.
  Only the rules that applied to this cost are named.
- No rule is quoted when the only Energy left is more of the same card (there
  was no real choice), or when it used everything. When the Energy cannot pay,
  it says so ("Did not retreat: ...").
- Attached Energy is public, so nothing hidden is revealed.
- New helpers in `explain-utils`: `describeCost` ("1 Fire and 2 Colorless",
  Colorless last as on the cards) and `countedNames` ("2 Fire Energy and
  Rainbow Energy").
- Bot behaviour is unchanged; this only adds the note. It reuses the existing
  `LOG_BOT_REASON` path, so no UI change.

### Tests

- simple-bot 80 → **89 specs** (7 for the energy note: retreat, typed discard
  keeping Rainbow, mixed cost listing all three rules, all Energy used, only
  same cards left, cannot pay, other prompts silent; 2 for the helpers). Lint
  clean.
- bot-bench 38, server 45 specs pass; smoke (21 seeded games) passes with 0
  errors/guard/stalled/illegal moves.

### Not verified

- Not seen in a live game in the browser; the note rendering is the existing,
  spec-covered `LOG_BOT_REASON` path.

---

## 2026-11-02 — Bot: put up a Pokémon that can attack

The 2026-11-01 notes made a weak habit visible: when the bot chose its new
Active Pokémon after a Knock Out, or which Pokémon to switch in, it ranked them
by HP, attack damage, Abilities and Retreat Cost and **ignored attached
Energy**. It could promote a big Pokémon with no Energy over a smaller one
ready to attack, and the "Why?" note would honestly explain that, which is
the wrong lesson for a learner. "Promote something that can attack" is one of
the first rules of thumb a new player is taught.

### What changed

- `ChoosePokemonPromptResolver`: for `CHOOSE_NEW_ACTIVE_POKEMON` and
  `CHOOSE_POKEMON_TO_SWITCH`, a Pokémon whose attached Energy already pays for
  one of its attacks gets `scores.activeChoice.canAttack` (default 60) added to
  its Pokémon score. That is enough to beat a typical HP or damage gap, so
  being able to attack decides first and the old factors break ties. The
  ranking is the same function for both sides, so on the opponent's side
  (Gust of Wind style switches) the bot now prefers to drag up a Pokémon that
  **cannot** attack yet.
- Energy is read as printed (`provides` x `provideAmount`, matched with
  `StateUtils.checkEnoughEnergy`), the same reading the bot's `EnergyScore`
  uses. Effects that change what Energy provides are not simulated here.
- The "Why?" note follows the real ranking. For these prompts the measure
  reads "first whether the attached Energy already pays for an attack, then
  HP, attack damage, Abilities and Retreat Cost", and when Energy decided it,
  one more sentence: "Its attached Energy already pays for an attack, so it
  can attack right away." (or, for the opponent's Pokémon, "It does not have
  the Energy for any of its attacks yet, so it cannot attack right away.").
- New bot-bench variant `energy-blind-active` (`canAttack: 0`) keeps the old
  behaviour for comparison. Setting the score to 0 also restores the old
  note wording.

### Tests

- simple-bot 73 → **80 specs**: promotes the ready Pokémon over a bigger one
  (with the full note), Colorless vs wrong-type Energy, all ready → falls back
  to HP, switch-in prompt, opponent's unready Pokémon dragged up (with note),
  other prompts ignore Energy, `canAttack: 0` restores the old choice and
  wording. Lint clean.
- bot-bench 38, server 45 specs pass; smoke (21 seeded games) passes with 0
  errors/guard/stalled/illegal moves. common, sets and play are unchanged.
- Strength, 200 games per era, seed 5, default vs `energy-blind-active`:
  BS 49.0% / 51.0%, BW 53.5% / 46.5%. Both within noise. This is a change for
  what the learner sees the bot do, not a measured strength gain; it is not a
  measured loss either.

### Not verified

- Not seen in a live game in the browser; the note rendering is the existing,
  spec-covered `LOG_BOT_REASON` path.
- How often the new rule changes the choice in real games was not counted.

---

## 2026-11-01 — Learn mode: "Why?" notes for the bot's choices in prompts

Until now the bot explained its turn actions (attach, evolve, play a Trainer,
retreat, attack, pass) but not the choices it makes when a card or the rules
ask it to pick something. Those are often the interesting ones for a learner:
which Pokémon it promotes after a Knock Out, which of your Pokémon it drags
out with Gust of Wind, which Pokémon it puts damage on. They now get a note.

Examples, from headless bot-vs-bot games on the bench decks:

- Chose Raichu as its new Active Pokémon: it is its own strongest Pokémon by
  the bot's measure (comparing HP, attack damage, Abilities and Retreat Cost).
- Chose the opponent's Squirtle to switch into the Active Spot: it is the
  opponent's weakest Pokémon by the bot's measure (...).
- Chose the opponent's Alakazam to discard cards from: it is the opponent's
  strongest Pokémon by the bot's measure (...).
- Chose Pikachu as its new Active Pokémon: it was the only choice.

### Why this and not the BW2 cards the last entry pointed at

The daily-run prompt puts learn features first and rules out mass
spec-writing for whole sets. This change is bot-side only: it reuses the
existing `LOG_BOT_REASON` note (the server already logs a reason for *any*
bot action, prompt answers included, as soon as the bot provides one), so it
adds no new screen to the UI the owner is about to evaluate.

### How it works

- `PromptResolver.explain(state, player, prompt, action)`: new, returns `''`
  by default. `SimpleTacticsAi.resolvePrompt` calls it (guarded, like the
  tactics) and, when it is non-empty, records a `BotDecision` with the
  resolver's name as `tactic`. No reason → no decision → no note, as before.
- `ChoosePokemonPromptResolver.explain` describes the ranking the resolver
  really uses: the Pokémon score (HP, attack damage, Abilities, Retreat
  Cost), highest first for helpful effects on its own Pokémon and harmful
  effects on the opponent's, lowest first otherwise. It says "only choice",
  "strongest"/"weakest" on that side, "all rank equally ... took the first
  one", lists several picks, or explains choosing none.
- `ChooseCardsPromptResolver.explain` only covers **discards from the bot's
  own hand** (the cards become public): the least useful cards to keep by its
  hand evaluation. Deck searches, starting Pokémon and other card choices get
  no reason, because naming them would reveal hidden cards to the human.

### Tests

- simple-bot 62 → **73 specs** (7 for the Pokémon reasons: own strongest,
  opponent's strongest as damage target, forced weakest, cancel, only choice,
  several picks, other prompt; 2 for cards: hand discard named, deck search
  silent; 2 in `SimpleTacticsAi`: a prompt answer records the resolver and
  its reason, a hidden-card answer records none). Lint clean.
- bot-bench smoke (21 seeded games) **identical** to master apart from wall
  time: explaining does not change what the bot does. bot-bench 38, server 45
  specs pass; common, sets and play are unchanged.

### Not verified

- No hand discard came up in the 21 bench games, so that sentence is covered
  by spec only.
- Not seen in a live game in the browser; the note rendering is the existing,
  spec-covered `LOG_BOT_REASON` path.

### Noticed, not changed

The bot picks its new Active without looking at attached Energy (see Next up,
item 3). The note reports the real reason, which is the point, but it is a
weak play to learn from.

---

## 2026-10-31 (later) — Hosting options written up (docs/HOSTING.md)

Priority 3 of the daily run has been "hosting waits on an owner decision
(free/local vs. a small paid host); you may write docs/HOSTING.md comparing
options". That doc now exists. Nothing was deployed and no account or service
was created.

### The finding that shapes the answer: SQLite works

`config.storage` defaults to MySQL, but `Storage.connect()` spreads that config
straight into TypeORM with `synchronize: true`, and **`sqlite3` is already a
production dependency of `packages/server`**. So the switch is config, not code.

Verified on Node 18.20.8: the server started with
`config.storage = { type: 'sqlite', database: ... }`, created `ptcg.sq3`,
synchronized all seven tables (`avatar`, `conversation`, `deck`, `match`,
`message`, `replay`, `user`) and answered HTTP on its port.

Not verified: a full game through the UI on SQLite, concurrent websocket load,
or the long-running scheduler tasks.

This matters because it removes the database server from the free option: no
MySQL to install, run, back up or secure. For one player and a bot, running on
your own machine is genuinely the whole answer.

### What the doc says

- **What the app needs**, measured from the repo: Node 18.20.8, one long-lived
  process serving API + websockets + UI on one port, a persistent disk, and CPU
  for the in-process bot.
- **Static and serverless hosts cannot run the server** (no long-lived process,
  no websockets, no disk). They could serve `packages/play` alone, but the
  Docker image already serves both halves.
- **The build is much heavier than the run**, so on a small host build the image
  elsewhere and ship it.
- **Option A, your own machine, free**: A1 Docker (`docker compose up --build`,
  overriding `REPO`/`TAG` because `docker/Dockerfile` defaults to upstream
  `keeshii/ryuu-play`), A2 straight from the checkout, A3 a tunnel if you want
  it reachable.
- **Option B, a small paid host**: what to look for in priority order
  (persistent volume, websockets, no forced sleep, 1 vCPU / 1 GB floor), the
  shape of each class of host, and the deployment steps including that
  `EXTERNAL_URL` is baked into the Angular bundle at build time.
- **Recommendation: start with A1 locally.** Costs nothing, reversible, fastest
  route to actually playing the bot, which is the point of the learn-mode work.
- A pre-public checklist: change `config.backend.secret` from `'!secret!'`,
  decide `registrationEnabled`/`serverPassword`, and note that
  `synchronize: true` alters the schema on boot.

### Known risk recorded, not hit here

`docker/Dockerfile` runs a plain `npm install` at the repo root, which pulls
`packages/cordova` and its `cordova-plugin-statusbar-patched` plain-HTTP tarball
(see `docs/BUILD.md`). On a network that blocks plain HTTP, or if that host is
down, the image build fails. The doc points at the no-Docker path as the way
round it.

---


## 2026-10-31 — Learn mode: a guided first game

The Games page has a new **Guided first game** button next to *Create game*.
One click starts a game against the bot with two ready-made beginner decks;
the player does not need a deck of their own (before, a brand-new player hit
"you need a deck" first). The game opens like any other bot game, with the
bot's "Why?" notes and the Tips panel.

### The decks

`packages/common/src/game/beginner-decks.ts`, Base Set cards only:

| | Pokémon (Basic → Stage 1) | Trainers | Energy |
| --- | --- | --- | --- |
| Player: **Beginner Fire** | Charmander 4 → Charmeleon 3, Growlithe 4 → Arcanine 2, Ponyta 4, Magmar 3 | Bill 4, Potion 4, Switch 2, PlusPower 2 | Fire 28 |
| Bot: **Beginner Lightning** | Pikachu 4 → Raichu 3, Rattata 4 → Raticate 3, Electabuzz 3, Voltorb 3 | same | Lightning 28 |

No Stage 2, no Pokémon Powers, four easy Trainers, and neither side is weak to
the other (Fire is weak to Water, Lightning/Colorless to Fighting), so the
first game is decided by play, not by Weakness. Bot vs bot on this matchup,
20 seeded games: 8-12, ~26 turns, 0 errors.

### How it works

- `server`: new socket call `core:createGuidedGame` →
  `createGuidedGame(core, client)` (`game/bots/guided-game.ts`) finds the
  first connected bot, and creates the game with the player's beginner deck,
  default settings and the bot invited. Fails with `ERROR_BOT_NOT_FOUND` when
  no bot is online.
- `Core.createGame` takes an optional `invitedDeck`, stored as
  `game.invitedDeck`; `BotClient` plays it instead of picking one of its
  saved decks. Normal games pass nothing and behave as before.
- `play`: `MainService.createGuidedGame()` and the button (with a tooltip);
  "no bot online" gets its own toast.

### Tests

- sets 2673 → **2684** (beginner decks: cards exist, legal 60, Basic/Stage 1
  only, no Powers, every Stage 1 has its Basic, easy Trainers + basic Energy,
  no Weakness to the other deck; the Weakness check was mutation-tested by
  swapping in Squirtle).
- bot-bench 32 → **38** (6 seeded full games of the guided matchup finish
  without errors).
- server 40 → **45** (guided game invites the bot with both decks, passes
  copies, errors without a bot; bot plays the preset deck and skips its saved
  decks; normal games still load a saved deck).
- play → **163 specs** (4 new GamesComponent specs: button renders, starts a
  guided game without the deck popup, the two error toasts). `ng lint` clean,
  `ng build` ok (8.78 MB).
- common 350, simple-bot 62 unchanged; bench smoke: 0 errors.

### Not verified

- A live guided game end to end (the server needs MySQL, not available here).
  The pieces are covered separately: server wiring by spec, the matchup by
  headless bot-vs-bot games, the button by Karma.
- The Games toolbar at phone width with two buttons was not checked in a
  browser.

---

## 2026-10-30 (later) — Learn mode: situation tips at the table, linked to /rules

A **Tips** panel now sits above the game log while you play. It shows at most
two short tips about your situation, each with a **Learn more** link that opens
the matching section of the "How to play" page in a new tab (the game stays on
screen). Examples:

> Your Charmander is Poisoned: it takes 10 damage between turns. Retreating or
> evolving it cures it. *Learn more*
>
> You haven't attached an Energy this turn. You can attach one Energy card from
> your hand, like Fire Energy, to one of your Pokémon. *Learn more*

### How it works

- `play/.../table-sidebar/learn-tips/learn-tips.ts`: `getLearnTips(state, clientId)`,
  a pure function over what the player can already see (own hand and board).
  Most relevant first: Special Conditions on your Active → empty Bench with a
  Basic in hand → an evolution in hand → Energy not yet attached this turn →
  Trainers in hand → "attack last". The setup phase gets the setup tip; the
  opponent's turn gets "follow it in the log". Spectators, replays, deleted and
  finished games get none.
- Tips restate rules the engine enforces rather than recommend plays: the
  evolve tip uses the engine's own check (`pokemonPlayedTurn < turn`) and says
  "not this turn" otherwise; the Energy tip uses `energyPlayedTurn`; the
  condition tip does not suggest retreating an Asleep/Paralyzed Pokémon. Text
  is English, like the bot's notes; only the labels are translation keys.
- `LearnTipsComponent` renders them; a collapse toggle is remembered in
  localStorage (guarded).
- Rules page: `RULES_SECTIONS` exported; `/rules#<section>` now scrolls to
  that section on load (unknown fragments are ignored).

### Tests

- play: 137 → **158 specs** (14 for `getLearnTips`, including one asserting
  every tip links to a section that exists on the rules page; 4 component
  specs: rendering, `/rules#setup` link with `target=_blank`, no tips in
  replays/deleted games, toggle; 3 rules-page specs: every anchor exists,
  fragment scrolls, unknown fragment ignored).
- `ng lint` clean; `ng build` ok (8.78 MB initial).
- Headless Chromium against the built app: `/rules#conditions` lands on the
  Special Conditions section with no page errors.
- Other packages untouched.

### Not verified

- The panel inside a live game: the server needs MySQL, which this environment
  does not run. Covered by the Karma component specs in headless Chrome only.

---

## 2026-10-30 — Benchmark win rates made measurable (`--era`)

The 2026-10-27 baseline recorded deck win rates from 16.7% to 94.4% and called
levelling the pool a prerequisite for using win rate as an AI metric. That
turned out to be the wrong diagnosis, in a useful way.

### The decks were never unbalanced

Measured within each pool, 60 games, default bot on both sides:

| pool | spread | detail |
| --- | --- | --- |
| Base Set only (5 decks) | **12.5 points** | 41.7% - 54.2% |
| BW era only (2 decks) | **13.4 points** | 43.3% - 56.7% |
| all 7 decks (cross-era) | **77.7 points** | 16.7% - 94.4% |

Both eras are individually well balanced. The entire spread came from **mixing
them in one round robin**. `bs-psychic` reads 16.7% against the mixed pool and
41.7% among its own era; `bs-fighting` reads 22.2% and 54.2%.

Twelve years of power creep separate the pools: a BW list has Professor
Juniper (draw 7), Pokemon Catcher and a 120-damage attacker, against a Base
Set list whose best draw card is Bill (draw 2). The BW deck wins on card power
whichever bot is driving it.

So no deck needed rebuilding. The harness needed to stop pairing across eras
when the question is "how good is the bot".

### Change

- `BenchDeck` carries an `era` (`bs` | `bw`); `decksForEra(era)` and
  `benchEras` exported from `src/decks.ts`.
- `--era bs` / `--era bw` on the CLI. Rejects an unknown era, and refuses to
  be combined with `--decks`.
- Default pool unchanged (all 7, cross-era), so the CI smoke run and its
  21-game round robin are untouched. That is deliberate: for crash coverage
  the cross-era pool exercises *more* card interactions per game. It just must
  not be read as a win rate.
- `docs/BOT_BENCHMARK.md` has an "Eras" section with the measurements and the
  rule: `--era` when measuring the bot, default pool when hunting crashes.

bot-bench 30 -> **32 specs**.

### Why this matters now

Learn mode (#25, #26) changed what the bot is for. It used to be an opponent;
it now explains its reasoning at the table. A bot that plays badly and explains
confidently teaches wrong play, so bot quality acquired a user-facing cost in
the last two runs. Being able to measure a change to `simple-bot` is the thing
that makes improving it possible at all.

---

## 2026-10-29 — Learn mode, part 2: "Why?" notes at the table

The bot's reasons from part 1 now reach the human player. After every bot
move that has a reason, the game log shows an indented, italic note with a
lightbulb and **Why?**, directly under the log line for that move, e.g.

> Bot attaches Fire Energy to Charmander.
> 💡 Why? Attached Fire Energy to Charmander so it can use Ember this turn.

### How it works

- `@ptcg/common`: new game log type `LOG_BOT_REASON` (`{ text }`).
- `server`: `BotGameHandler` reads `ai.explainLastAction?.()` right after
  `decodeNextAction`, dispatches the action, and only if the game accepted it
  appends a `LOG_BOT_REASON` entry from the bot's client id. Empty reasons,
  bots without the hook, and errors while explaining are all ignored, so the
  bot plays exactly as before. Prompt answers still have no reason (as in
  part 1), so no note is logged for them.
- `play`: `GameLogsComponent` renders `LOG_BOT_REASON` entries as "Why?"
  notes. A lightbulb toggle appears in the Messages header once a reason has
  been logged; it hides/shows the notes and the choice is remembered in the
  browser (localStorage, guarded). The log keeps 100 entries instead of 50
  because the notes add about one entry per bot move.
- Reasons are part of the game state's log, so they also appear in saved
  replays. Text is English (it comes from the bot); only the "Why?" label and
  tooltips are translation keys.

### Tests

- server: 35 → **40 specs** (new `bot-game-handler.spec.ts`: reason logged
  after the action with the bot's id; blank reason, throwing explainer, bot
  without the hook, rejected action → no note).
- play: 134 → **137 specs** (note rendering, toggle, no toggle without
  reasons); `ng lint` clean; `ng build` ok (8.76 MB initial).
- common 350, sets 2673, simple-bot 62, bot-bench 30 — unchanged, all green.

### Not verified

- No live end-to-end game: the server needs MySQL, which this environment
  does not run. The UI was checked in headless Chrome through the Karma
  component specs, not in a full game against the bot.

### Next

- Prompt answers (targets, searched cards, discards) still have no reason.
- Learn-mode polish: guided first game with fixed beginner decks and tips;
  links from game situations to /rules.

## 2026-10-28 — Learn mode, part 1: the bot explains its moves (bot side)

First step of the "learn against the bot" work. `simple-bot` now produces a
short plain-language reason for every turn action it takes. Nothing reaches
the web client yet; that is the next run.

### How it works

- `SimpleTactic.explain(state, player, action)` returns the reason for an
  action the tactic just chose, from the same state it looked at. The
  default (used by trainers, supporters, stadiums, tools and abilities, which
  all pick "whatever scores best in a simulation") names the action and lists
  what the bot's own simulation predicts will change: cards drawn or
  searched, damage, Knock Outs, Prize cards, healing, Energy attached or
  removed, switching, Special Conditions, new Bench Pokémon.
- Tactics with a specific rule override it so the reason matches that rule:
  **attach Energy** (which attack it unlocks this turn / later, or how much
  more Energy the attack still needs, or retreat), **evolve** (HP and damage
  gain; the bot always evolves when it can), **play Basic** (the bot always
  fills empty Bench spots), **retreat** (Special Condition, the new Active can
  attack and the old one can't, heavy damage, Energy discarded) and **attack**
  (simulated damage / Knock Out / Prizes; flags attacks that depend on coin
  flips, because the bot's simulator assumes heads).
- Passing the turn is explained too (Paralyzed, Asleep, no attacks, not
  enough Energy, or no attack scored better than passing).
- `SimpleTacticsAi.getLastDecision()` returns `{ action, tactic, reason }`;
  `explainLastAction()` returns just the text and is declared as an optional
  method on `BotAi` in `@ptcg/common`, so the server can read it from any bot.
- Explaining never changes what the bot does and never throws (errors give an
  empty reason). The 21-game bot-bench smoke run is **identical** to master
  (same seeds, same results, same action counts); the extra simulation per
  action did not measurably change the run time (~55 s either way).

Sample reasons from real bot-vs-bot games (bs-fire, bw-zekrom, bw-emboar,
bs-psychic):

- Attached Lightning Energy to Zekrom so it can use Bolt Strike this turn.
- Attached Fire Energy to Ponyta to get closer to Smash Kick (it still needs
  1 more Energy).
- Evolved Tepig into Pignite (HP goes from 60 to 100 and its strongest attack
  goes from 20 to 50 damage).
- Played Professor Juniper: it gets 7 cards from its deck.
- Played Pokemon Catcher: it brings Kadabra out as the opponent's Active
  Pokémon.
- Used Eelektrik's Dynamotor: it attaches 1 Energy to Zekrom.
- Retreated Gastly for Drowzee: Drowzee has the Energy to use Confuse Ray, and
  Gastly cannot attack yet.
- Attacked with Zekrom's Outrage: it Knocks Out Charmander and takes 1 Prize
  card.
- Ended the turn without attacking: Reshiram does not have enough Energy for
  any attack yet.

### Not covered yet

- Prompt answers (which Pokémon to target, which cards to search for, which
  Energy to discard) have no reason yet. They are decided by the prompt
  resolvers, which would need the same treatment.
- Some reasons are generic when the simulation shows no visible change
  ("the result scored better than not doing it").
- Text is English only; the web client uses translation keys for log
  messages, so the UI step must decide whether reasons are shown as plain
  text or translated.

### Next run (UI)

Server: in `BotGameHandler.onStateChange`, after `decodeNextAction`, read
`ai.explainLastAction?.()` and deliver it to the human player (a new game log
type or a side channel). Play: show it as a "Why?" note next to the bot's log
entries or in a small panel at the table; verify with ng lint, ng build and a
headless browser check.

### Tests

simple-bot **62 specs** (+18: reasons for each tactic and for passing, plus the
change-description helpers), common 350, server 35, bot-bench 30 + smoke 21
games — all passing. Lint and compile clean.

---

## 2026-10-27 (later) — play tests in CI, first recorded bot baseline

### play test suite wired into CI

`packages/play` already had 105 spec files and a headless Karma launcher
(`ChromeDocker` in `karma.conf.js`); nothing had ever run them. The suite
passes as-is: **134 specs, ~2s**. One CI step was all that was missing (#23).

The browser has to be named explicitly — the default list in `karma.conf.js`
is `['Chrome', 'ChromeDocker']` and tries to launch both, and the desktop
Chrome has no display on a runner:

```bash
npm run test -w packages/play -- --watch=false --browsers=ChromeDocker
```

GitHub Actions' preinstalled Chrome is found automatically; no `CHROME_BIN`
needed there. Locally in a container, point it at a Chromium binary.

**Caveat worth repeating:** 92 of the 105 spec files are Angular CLI
scaffolding (`expect(component).toBeTruthy()`). This is a smoke net for broken
DI, templates and module imports, not behaviour coverage.
`card-text.component.spec.ts` is the exception and the shape the rest should
grow into.

### First recorded bot benchmark baseline

`packages/bot-bench` was already complete and already in CI (lint, test,
compile, plus a 21-game seeded smoke run). Earlier entries in this log
understated it. What was missing was simply a **recorded baseline** to compare
future AI work against, so here is one.

`node dist/cli.js --games 63 --seed 7`, default bot vs default bot, 168s:

| | |
| --- | --- |
| Games completed | 63 / 63 |
| Errors, stalls, guard aborts, illegal moves | **0** |
| Rejected bot actions (GameError) | **0** |
| A vs B (mirror) | 46.0% / 54.0% |
| Went first | 50.8% |
| Turns | avg 29.5 (min 1, max 70) |
| Bot actions | avg 104.8 (min 6, max 198) |

Per deck:

| Deck | Win rate | | Deck | Win rate |
| --- | ---: | --- | --- | ---: |
| bw-zekrom | **94.4%** | | bs-water | 50.0% |
| bw-emboar | 66.7% | | bs-fire | 44.4% |
| bs-lightning | 55.6% | | bs-fighting | 22.2% |
| | | | bs-psychic | **16.7%** |

**The engine is solid under this load** — 63 full games, zero failures of any
kind, and the mirror match at 46/54 is within noise for 63 games.

**The deck pool is not balanced**, and that limits what the harness can
currently tell us. A spread of 16.7% to 94.4% means a bot-vs-bot result is
dominated by which deck each side drew, not by decision quality. Until the
pool is levelled, a change to `simple-bot` would have to be large to show up
above that noise. Levelling the benchmark decks is the prerequisite for using
win rate as an AI metric.

One oddity checked and cleared: the 1-turn game (index 10, seed 3020631464) is
not a bug. A was down to a single Basic, B knocked it out on the first turn,
A had no Bench to promote from. Correct rules behaviour, just unlucky.

### Tests

common 350, sets 2673, simple-bot 44, server 35, **play 134**, bot-bench
smoke 21 games — all passing. Lint and compile clean.

---

## 2026-10-27 — Black & White specced (45 of 45 cards)

First slice of the per-set split agreed on 2026-10-24. BW is the smallest of
the three Standard sets, so it went first.

### Delivered

Specs for all 43 BW cards that had none, joining the 2 that already did:

- **Pokemon (14):** Tepig, Piplup, Tynamo NV, Tynamo DEX, Durant, Prinplup,
  Reshiram, Rayquaza DRV, Rayquaza EX, Terrakion, Pignite, Emboar, Emolga,
  Empoleon, Shuckle.
- **Special Energy (3):** Prism, Rainbow, Rescue.
- **Trainers (25):** Bianca, Cheren, Colress, Computer Search, Crushing
  Hammer, Dowsing Machine, Energy Retrieval, Enhanced Hammer, Exp Share,
  Level Ball, Max Potion, PlusPower, Pokegear 3.0, Pokemon Catcher, Pokemon
  Communication, Professor Juniper, Professor Oak's New Theory, Quick Ball,
  Rare Candy, Revive, Skyarrow Bridge, Super Rod, Switch, Tool Scrapper,
  Ultra Ball.

**No card bugs found.** Every spec passes against the code as written, so
unlike the Ruby & Sapphire / Sandstorm run there is no follow-up fix PR. That
is a result worth recording, not an absence of work: these cards were already
correct.

### Tests

sets 2502 -> **2673** (+171), 0 pending. common 350, simple-bot 44, server 35.
All passing, lint and compile clean.

Card coverage: BW 2/45 -> **45/45**. Repo-wide 541 -> **584 of 861** (62.8% ->
67.8%).

### Notes for the next run

- **Per-set split works.** Each batch was committed and pushed as it went, so
  a spend-limit cutoff would have cost one batch, not the set.
- **BW2 is 81 cards**, close to Ruby & Sapphire (96) and Sandstorm (100),
  which each took a full run and turned up 30 bugs between them. Expect BW2 to
  need more than one run, or splitting again; BW3 (53) should fit in one.
- Engine behaviours worth knowing when writing specs, all learned the hard way
  here: played Supporters go to `player.supporter`, not the discard pile; a
  Knock Out leaves both a promotion prompt and the opponent's prize prompt
  pending; promoting a Benched Pokemon swaps the slot objects, so hold a
  reference to the slot rather than indexing `bench[0]` afterwards;
  `energyPlayedTurn` and `stadiumUsedTurn` both default to 0 and collide with
  turn 0, so set them to -1 to test the card rather than the once-per-turn
  guard.

---

## 2026-10-24 — Three rules questions settled from primary sources

All three open rules questions from 2026-10-23 were resolved against the
Pokemon Rulings Compendium rather than secondhand quotes, and the 7 pending
specs are now active. Sets: 2492 running + 7 pending -> 2502 running, 0 pending.

### 1. Mirror Move copies the Special Condition — card was wrong

Confirmed, with primary sources:

> Q. Can Spearow's Mirror Move poison the opponent if (let's say) the final result of the last attack was
> 30 damage and poison? **A. Yup! It would do 30 damage and Poison.** (May 4, 2000 WotC Chat, Q28)

> "If the attack also has a special condition, you would do that back as well (like poison)."
> (Feb 7, 2002 WotC Chat, Q300 & Q302; Feb 14, 2002 WotC Chat, Q12, Q18, Q39)

The "errata" the helper cited was not an errata. The text quoted in its comment
is the printed wording of the **later Pidgeot reprint** (DP:Secret Wonders
onwards), a different card, and the 2016 TPCi ruling about not copying effects
attaches to that card. Neither reprint exists in this package, so only the WotC
rulings ever applied here.

`mirrorMove` now takes the printed wording — `'final result'` (Pidgeotto BS,
Spearow JU) or `'damage only'` (the later reprints, unused so far) — so adding
a reprint later will not change how the originals behave. The two wordings
genuinely differ; that is the card, not an inconsistency.

### 2. Mirror Move also ignored Bench damage — second bug, same ruling set

> Q. If an opponent's attack damages my benched Pidgeotto, can Pidgeotto then do "Mirror Move" during my
> next turn and attack for the amount of damage it received while on the bench? **A. Yes.**
> (May 23, 2002 WotC Chat, Q273)

The helper bailed out unless the damaged Pokemon was Active. Fixed, and the
end-of-turn marker cleanup now covers the Bench too, so the markers it records
there cannot leak into a later turn.

Two behaviours checked and deliberately left alone, both already correct:
Weakness/Resistance is baked into the recorded number (the pipeline is
`DealDamage -> ApplyWeakness -> PutDamage -> AfterDamage`), and placed damage
counters correctly do not register, because `PutCountersEffect` never
dispatches `AfterDamageEffect`.

### 3. Camerupt / Slaking "does nothing" — cards were wrong

> Q. "If tails, that attack does nothing". Does this mean that the attack cannot be made or that the attack
> can be made but neither damage nor effects can happen?
> **A. The attack will be made, but damage and effects don't happen.** (Oct 19, 2000 WotC Chat, Q185)

Both threw `NOT_ENOUGH_ENERGY`, making the attack unusable. They were the only
2 of the 33 cards whose text says "this attack does nothing" to do that; the
rest already followed the ruling. Now they resolve and do nothing.

"Effects don't happen" covers the drawback, so Slaking is **not** locked out of
attacking next turn when Critical Move does nothing. Covered by a spec.

### 4. Illumise / Lunatone / Solrock "in play" — cards were already right

> Q. Lunatone's "Lunar Eclipse" power says "If Solrock is in play..." Does this count for ANY Solrock
> (yours or opponent's) or only your own? **A. No. There was an error in translation that left it vague -
> a player must have both of them in play on their side, to use those Poke-Powers.**
> (Sep 26, 2003 PUI Rules Team)

Identical rulings exist for Solrock/Lunatone and Illumise/Volbeat. Own side
only — the usual "in play means either side" reading does not apply, because
the wording is an acknowledged translation error. **No behaviour change.** The
three pending specs asserted the opposite, so they were inverted rather than
enabled.

One readability trap fixed while here: `Player.forEachPokemon(playerType, ...)`
only ever iterates **that player's own** Pokemon — the `PlayerType` argument
just labels the `CardTarget` it builds. Illumise called it on a variable named
`opponent` that was actually its own controller, which read like a bug and
would eventually have been "fixed" into one. Renamed, and all three cards now
carry the ruling in a comment.

### Tests

common 350, sets 2502 (0 pending), simple-bot 44, server 35 — all passing.

### Still open

- The org monthly API spend limit still blocks the next unattended run. Needs
  an admin to raise it; nothing in this repo can work around it.
- BW / BW2 / BW3 specs (45 / 81 / 53 cards) remain the next body of work.
  Worth splitting per set so a mid-run limit costs one set, not all three.

---

## 2026-10-23 — 43 card bugs fixed, Ruby & Sapphire / Sandstorm specced

### Delivered (PRs)

- **#13** (from 2026-10-22) Jungle + Team Rocket specs: merged master in, regenerated SET_COVERAGE, merged.
- **#16** fixed 21 of the 23 pending specs from #13, after checking each printed card.
  - **Engine:** new `ConfusionDamageEffect`, so cards can change or prevent confusion self-damage.
  - **Engine:** `DealDamageEffect.source` now reaches `ApplyWeaknessEffect`, so damage from a non-Active Pokémon checks Weakness against the right Pokémon.
  - **Engine:** new `GameMessage.CANNOT_USE_ATTACK`.
  - **Cards:** Digger, Challenge!, Dark Gyarados, Dugtrio, Persian, Rapidash, Primeape, Golbat, Dragonair, Machoke, Machamp (TR); Venomoth and Vileplume (JU).
  - common 350 specs.
- **#17** specs for Ruby & Sapphire (96 cards) and Sandstorm (100 cards), +886 specs. Cards with a spec: 345 → 541 of 861.
- **#18** fixed 30 card bugs those specs found.
  - **Ruby & Sapphire:** Beautifly, Cascoon, Silcoon, Gardevoir, Pelipper, Ralts, Skitty, Slaking, Swampert, Swellow, Wailmer.
  - **Sandstorm:** Azurill, Baltoy, Cradily, Dunsparce, Kecleon, Linoone, Shroomish, Typhlosion ex, Rare Candy, Wally's Training.
  - **Rain Dish double heal:** Lotad, Lombre, Ludicolo, Root Fossil.
- **Tests:** common 350, sets 2499 (7 pending), simple-bot 44, bot-bench 30, server 35, all passing. Bench smoke: 0 rejected actions.

### Open rules questions (pending specs, owner to decide)

- **Mirror Move (Pidgeotto BS, Spearow JU):** WotC chat answers (2000–2002, quoted secondhand) say it also copies a Special Condition the attack actually applied.
- **Camerupt RS Fire Spin / Slaking RS Critical Move:** without enough basic Energy, is the attack unusable (current behaviour) or does it "do nothing"?
- **Illumise / Lunatone / Solrock SS:** "if X is in play": should the opponent's X count?

### Process note

This run stopped early: it hit the org's monthly API spend limit while BW / BW2 / BW3 spec agents were starting. Nothing from those agents was kept.

---

## 2026-10-22 (interactive) — Known card bugs

- **Engine:** when a Pokémon uses a power, every other card now reacts to the `PowerEffect` before the
  power's own card (store.ts `propagateEffect`). Before, cards reacted in alphabetical order, so a power
  could act before a blocker checked it (Dragonite's Step In switched before Muk's Toxic Gas looked at
  Muk's Special Conditions). Ditto RG's "blocked" spec now reports `BLOCKED_BY_ABILITY`, the accurate reason.
- **Muk FO:** an Asleep/Confused/Paralyzed Active Muk no longer stops Dragonite's Step In (follows from the engine fix).
- **Haunter FO:** Transparency now also protects a Benched Haunter (coin flip; tails applies the effect).
- **Sableye SF:** Impersonate shuffles the deck before using the Supporter's effect.
- **Pidgeotto BS Mirror Move:** left as-is. Printed text says "final result of that attack"; the shared
  implementation copies damage only and cites an errata. Needs an official ruling; spec stays pending.
- `isEvolved` in play-pokemon-effect was already fixed on master.
- Still open: abort-game scores a DRAW when the player who quit is ahead on prizes.
  This is upstream's deliberate policy (aborts also cover timeouts and arbiter bans); left for the owner to decide.
- **Learn mode v1 — "How to play" page** (`packages/play/src/app/rules`, route `/rules`, sidebar link). Plain-language
  rules reference covering winning, setup and mulligans, turn order, Energy, evolving, retreating, damage/Weakness/
  Resistance, Special Conditions, Trainer types and beginner tips. Every rule stated was checked against what the
  engine enforces (e.g. first player draws on turn 1, Burn = flip/tails 20, Confusion = tails 30 to itself).
  Verified with `ng lint`, `ng build` and headless screenshots at desktop and phone widths.
- ~~Noticed: the sidebar stays open on phone widths and takes half the screen.~~ Fixed 2026-10-26: below 768 px the sidebar is an overlay menu (closed by default, opened from the RyuuPlay button, closes after choosing a link). Desktop unchanged.

---

## 2026-10-22 — Engine targeting fix, 1,000+ card specs, card bug fixes

**Goal:** close the engine issues noted on 2026-10-21, then give the base-era
sets behavioural evidence (only 1 Base Set card and 0 Fossil cards had specs).

### Delivered (PRs)

- **#9** (from 2026-10-21) audit spec fix — master was red; merged by the owner.
- **#10** play-card: Energy, Pokémon and Tools can no longer be played onto the
  opponent's side (`TOP_PLAYER`/`ANY` targets threw nothing before). Fixed the
  always-true `isEvolved` expression. common 333 → 337.
- **#11** specs for every Base Set and Fossil card (+583). **Audit fix:** Jungle,
  Fossil and Team Rocket print every holo twice; the "16/16/17 missing cards"
  roadmap item was that double count. Jungle and Team Rocket are complete;
  Fossil lacks only Ditto.
- **#12** six card fixes found by those specs: Maintenance BS, Blastoise BS Rain
  Dance (+ `AttachEnergyPrompt.validate` now enforces `blockedTo`), Alakazam BS
  Damage Swap, Electrode BS Buzzap (KO/Prize now processed; `checkState`
  exported), Gastly FO, Slowpoke FO.
- **Jungle + Team Rocket specs** (this PR): Jungle all 43 non-vanilla cards
  (+221); Team Rocket 46 files (+269) — the TR batch was cut short by an API
  spend limit and its 18 pending specs are suspected bugs not yet reviewed.

Cards with a spec: 124 → 344 of 861.

### Known card bugs (pending `xit` specs, not yet fixed)

- Pidgeotto BS / Spearow JU Mirror Move copy damage only (ruling uncertain).
  (Haunter FO, Muk FO and Sableye SF were fixed in #14.)
- Venomoth JU Shift: no once-per-turn marker; changes the Active instead of
  Venomoth when benched. Vileplume JU Heal: once-per-turn marker shared by all
  Vileplume. Text typos in Victreebel JU Acid / Persian JU Pounce ("your next
  turn" should be "your opponent's next turn"; behaviour is right).
- Team Rocket: 18 pending specs (Digger, Challenge!, Dark Gyarados Final Beam,
  Dark Dugtrio, Dark Persian, Dark Rapidash, Dark Primeape, Dark Golbat,
  Dark Dragonair, Dark Machoke, Dark Machamp) — verify each against the printed
  card before fixing.

### Process note

Self-merging via the API is still refused by the session permission classifier
("Merge Without Review"); the owner merged #9–#11 during the run.

---

## 2026-10-21 — Reducer tests, bot benchmark, set audit, card fixes

**Goal:** the three top roadmap items (reducer coverage, bot benchmark, set
audit), then act on what the audit found.

### Delivered (PRs)

- **#4 common turn-flow reducer tests.** Line coverage: player-turn 11% → 100%,
  setup 15% → 99%, play-card 19% → 100%, abort-game 18% → 100%,
  player-state 18% → 96%; common overall 49.8% → 82.4%. common specs 243 → 333.
  Fixed `ReorderBenchAction` accepting an out-of-range `to` index (bench grew to
  8 slots with `undefined` holes).
- **#5 card/set coverage audit.** `npm run audit:sets -w packages/sets`
  regenerates [SET_COVERAGE.md](./SET_COVERAGE.md). 861 cards: 800 implemented,
  59 vanilla, 1 partial, 1 needs logic; only 120 (13.9%) have specs.
- **#6 bot-vs-bot benchmark** (`packages/bot-bench`, see
  [BOT_BENCHMARK.md](./BOT_BENCHMARK.md)). Seeded, deterministic, loop-guarded;
  CI runs a 21-game smoke. Baseline over 588 games: no errors, stalls or guard
  hits; avg ~26 turns; first player wins ~55%; BW decks win 80–90% vs Base Set
  decks; ~half of games end by bench-out.
- **#7 card bug fixes:** Potion BS (did nothing), Rotom OP9 (bonus never
  applied), Oddish UND (missing coin flip), PokeDex HANDY909 RG and Evosoda XY
  (missing shuffle). sets specs 516 → 525 (before #5's +10).
- This doc update (BUILD.md now includes bot-bench).

### Engine issues noted, not changed

- play-card lets `TOP_PLAYER`/`ANY` targets resolve to the opponent for every
  card type (own energy/basics onto the opponent's side).
- `play-pokemon-effect.ts`: `isEvolved = stage === STAGE_1 || Stage.STAGE_2` is
  always true (harmless today; the stage comparison still blocks bad evolutions).
- abort-game: if the culprit is ahead on prizes the result is DRAW. Pinned by
  specs as current behaviour; intent unverified.
- Sableye SF Impersonate does not shuffle after searching (needs restructuring).

### Process note

The scheduled run could push and open PRs, but self-merging and the Gmail report
were refused by the session's permission classifier ("Merge Without Review",
"External System Writes"). Unless the scheduled task is set to auto-approve,
future runs will leave green PRs for the owner to merge.

---

## 2026-10-20 — Install / build / test baseline + CI

**Goal:** get a clean, repeatable install → build → test baseline so daily
automated runs have something to stand on.

### What was found

The repo was in better shape than expected: **no source, config or test
changes were needed**. Every package lints, tests and compiles clean. The only
thing standing between a fresh clone and a green run was the install step.

`npm ci` at the repo root fails:

```
npm error code E405
npm error 405 Method Not Allowed - GET http://dev.ryuu.eu/distfiles/cordova-plugin-statusbar-patched-2.4.3.tar.gz
```

`packages/cordova` dev-depends on a tarball served over **plain HTTP from a
third-party host**, not the npm registry. The host is alive, but any
environment that cannot issue plain-HTTP requests — HTTPS-only proxies,
sandboxed CI — fails the install, and because it is a workspace, the whole
root `npm ci` fails with it. Nothing else in the monorepo can be installed
until that one Android-only dependency resolves.

Fix: scope the install to the five packages that are actually buildable here.
Cordova needs the Android SDK anyway, so it was already out of scope.

### Node version

Pinned **18.20.8** in `.nvmrc`. No package declares `engines`; the binding
constraint is Angular 16 + nyc 17 → **Node >= 18.10**, and every package
dev-depends on `@types/node@^18`, so Node 18 keeps compile-time types and
runtime in agreement. Node 22.22.0 was also verified green end to end,
including `ng build` — the pin is for reproducibility, not necessity.

### Baseline results

| Package    | lint | test                      | compile |
| ---------- | ---- | ------------------------- | ------- |
| common     | pass | **243 specs, 0 failures** | pass    |
| sets       | pass | **516 specs, 0 failures** | pass    |
| simple-bot | pass | **44 specs, 0 failures**  | pass    |
| server     | pass | **35 specs, 0 failures**  | pass    |
| play       | pass | not run (`ng test`/Karma) | `ng build` pass, 8.70 MB |
| cordova    | skipped — needs Android SDK | | |

**838 specs, 0 failures.** No known failing tests. Full pipeline from clean
checkout ≈ 6 min (install ≈ 2.5 min).

### Delivered

- `.nvmrc` pinning Node 18.20.8
- `.github/workflows/ci.yml` — backend job (lint/test/compile for common, sets,
  simple-bot, server in dependency order) and play job (lint + `ng build`)
- `docs/BUILD.md` — commands, timings, known gaps
- this log

---

## Roadmap for future runs

Rough priority order. Each item is meant to be a self-contained day's work.

### Next up

1. **Specs for the Standard folders**: BW (45), BW2 (81), BW3 (53) and the
   rest have ~0 specs; past rounds found a bug in roughly 1 card in 6.
2. **Owner rulings** on the open rules questions in the 2026-10-23 entry.
3. **Ditto FO** (only missing base-era card); abort-draw rule; Sableye shuffle.
4. **Bot quality** now that the benchmark exists: a balanced deck pool first
   (BW decks dominate), then prize-trade / bench-management heuristics measured
   against the baseline.

### Tooling and infrastructure

- **Make root `npm ci` work.** Replace the plain-HTTP
  `cordova-plugin-statusbar-patched` tarball (needs an Android build to verify).
- **Wire up `packages/play` tests** (Karma headless + CI job).
- **Dependency backlog**: 139 `npm audit` findings; drop protractor, then
  eslint 9, then Angular 17 → 18 → 19.
- **Replace `jasmine-ts`** (unmaintained; blocks TypeScript 5).
- **Coverage reporting / floor in CI** (common is now 82% lines).
- Optionally gate CI on `npm run audit:sets -- --check`.

### Engine rules

- **Prompt coverage**: attach-energy, choose-attack, put-damage, move-energy,
  order-cards prompts still ~12–20%.
- **Edge-case rules**: special conditions stacking, Pokémon-ex/V rules,
  ability lock interactions, deck-out and sudden-death.

### Web UI (`packages/play`)

- Karma tests (see tooling); bundle size (8.70 MB initial); Angular upgrade.
