// Quiz content. Source: "[ALL MATCHUPS] [26.14] Ekko Guide 2000LP+ EUW Challenger" (Mobafire).
// To add a champion, append an object to CHAMPIONS with the same shape.
// Card ids must stay stable once published — progress is saved per id.
// In q/a text, **double asterisks** render as bold.

window.CHAMPIONS = [
  {
    "id": "general",
    "name": "General",
    "ddragon": "Ekko",
    "threat": "General",
    "cards": [
      {
        "id": "general-01",
        "phase": "Laning",
        "q": "How do you dodge enemy spells while you're last-hitting?",
        "a": "Move with **intention** and **bait their spells**: **pretend to go for a low-HP minion**, then **sidestep** when you think they'll throw. Once they've wasted the spell, **punish with your combo** or **take the last hit** safely.",
        "right": "Fake going for a low-HP minion, sidestep, then punish or last-hit",
        "wrong": [
          "Stand behind your casters and only last-hit when they're out of mana",
          "Walk straight in for every CS and use E to dodge whatever they throw",
          "Last-hit only with Q from max range so their spells can't reach you"
        ],
        "sources": [
          "Syndra"
        ]
      },
      {
        "id": "general-02",
        "phase": "Levels 1–3",
        "q": "The enemy mid has **Bone Plating** at level 1 and hasn't wasted a spell. Should you E start onto them?",
        "a": "Usually **no**. **Start Q** and **poke the Bone Plating off** while focusing on CS, and **let the wave push to you** so it's on your side for later trades. Jumping in lets them shrug off your burst and outtrade you (e.g. vs Ryze, Yone, Galio, Twisted Fate, Aurelion Sol, Nasus, Diana). Exceptions are lanes you must win early, like **Kassadin** or **Akali**, where you jump anyway.",
        "right": "No: start Q, poke the plating off and let the wave come to you",
        "wrong": [
          "Yes: E start anyway, since plating only blocks your first auto",
          "No: start W so the shield absorbs their level 1 trade back",
          "Yes: E start, but only after you've pushed the first wave in"
        ],
        "sources": [
          "Ryze",
          "Yone",
          "Galio",
          "Twisted Fate",
          "Aurelion Sol",
          "Nasus",
          "Diana",
          "Veigar",
          "Tristana",
          "Kassadin",
          "Akali"
        ]
      },
      {
        "id": "general-03",
        "phase": "Levels 1–3",
        "q": "The enemy mid has **no Bone Plating** at level 1. How do you look for the ideal E start?",
        "a": "E start is usually **strong**, but pick the moment: wait for them to **use a spell on the wave** or be **in an auto/last-hit animation**, then E on top and proc passive with **Hail of Blades** (e.g. Yone Q'ing the wave, Taliyah Q + auto, Kog'Maw autoing, Cassiopeia autoing a minion). Galio, Orianna, Swain and Katarina are also punishable this way.",
        "right": "Wait until they spend a spell or auto on the wave, then E in",
        "wrong": [
          "E in the instant the first minions meet, before they can act",
          "Skip E entirely and start W to guarantee a stun on them",
          "Wait for level 2 first, since no plating means they'll play passive"
        ],
        "sources": [
          "Yone",
          "Taliyah",
          "Kog'Maw",
          "Cassiopeia",
          "Galio",
          "Orianna",
          "Swain",
          "Katarina",
          "Aurelion Sol"
        ]
      },
      {
        "id": "general-04",
        "phase": "Levels 1–3",
        "q": "At level 1, how do you find out whether the enemy took **Bone Plating** or which spell they started?",
        "a": "**Click on them** to check their runes and stats (many players use **preset runes**; bonus armor/MR on Orianna means she started E). Otherwise watch for tells: Fizz's autos **bleed** minions if he started W, Talon W'ing the wave, or just **wait for them to show a spell**.",
        "right": "Click on them to check runes/stats and watch for spell tells",
        "wrong": [
          "Assume they took it and play the matchup the same way regardless",
          "Trade one auto with them and check how much damage it blocks",
          "Look at their summoner spells, since Bone Plating pairs with Ignite"
        ],
        "sources": [
          "Yone",
          "Galio",
          "Orianna",
          "Fizz",
          "Talon"
        ]
      },
      {
        "id": "general-05",
        "phase": "Levels 1–3",
        "q": "It's level 1 and the enemy **hasn't shown any spell** yet. What do you do with your skill point?",
        "a": "**Hold your level-up** and space aggressively. Many mids can **start E or W to deny your passive**, so don't E onto someone who hasn't shown a spell. Skill **E reactively** when they waste a spell (e.g. dodge Lux/Brand's E or W), otherwise just **start Q** to farm (e.g. vs Sylas, Lux, Mel, Talon, Zoe, Naafiri, Xerath).",
        "right": "Hold it, bait a spell, then skill E reactively or start Q",
        "wrong": [
          "Level E right away so you're ready to jump the moment they move",
          "Level W first so the shield covers any trade they start",
          "Level Q right away and fire it at them to force their reaction"
        ],
        "sources": [
          "Sylas",
          "Lux",
          "Mel",
          "Talon",
          "Zoe",
          "Naafiri",
          "Xerath",
          "Brand"
        ]
      },
      {
        "id": "general-06",
        "phase": "Trading",
        "q": "When is the **safest moment to EQ** onto an enemy mid in lane?",
        "a": "When they're **locked in a last-hit or auto animation**, or have **just used a key spell on the wave**. They can't dodge or deny your passive in time, so you can proc it with Hail of Blades and **run out** (e.g. Cho'Gath, Nasus, Naafiri, Zed, Kog'Maw, Vladimir, Azir).",
        "right": "When they're locked in a last-hit animation or just used a spell",
        "wrong": [
          "When they've just backed off to the edge of their own wave",
          "Right after they level up, before they can use the new rank",
          "When your Q is coming off cooldown and theirs is still up"
        ],
        "sources": [
          "Cho'Gath",
          "Nasus",
          "Naafiri",
          "Zed",
          "Kog'Maw",
          "Vladimir",
          "Azir",
          "Irelia",
          "Quinn"
        ]
      },
      {
        "id": "general-07",
        "phase": "Trading",
        "q": "The enemy has **every spell up**, including their dash/shield/CC. How do you trade?",
        "a": "Don't jump in raw. Either **wait until their key spell is on cooldown** and punish it, or **only trade with your W shield** up so their trade-back is absorbed (e.g. Diana W, Akshan, Mel W+E, Tristana W, Irelia W, Brand, Lux, Vel'Koz).",
        "right": "Wait for their key spell to go down, or trade with your W shield",
        "wrong": [
          "Jump in anyway and use the whole combo before they can react",
          "Trade with autos only and save every spell for a later all-in",
          "Fire Q from max range and let your passive slow finish the job"
        ],
        "sources": [
          "Diana",
          "Akshan",
          "Mel",
          "Tristana",
          "Irelia",
          "Brand",
          "Lux",
          "Vel'Koz",
          "Aurora",
          "Kennen",
          "Naafiri"
        ]
      },
      {
        "id": "general-08",
        "phase": "Trading",
        "q": "Against a champion that can **deny your passive** with a dash or CC (Ahri, Azir, Mel, Galio, Vex), how do you start your combo?",
        "a": "**EQ, then hold E2** (or press **S**) and pretend to jump in, to **bait their spell**. If they use it, dodge it and **E2 onto them**, or E2 to a minion or let it expire. Then trade on their cooldown. Changing up your **E2 timing** is the mindgame.",
        "right": "EQ, hold E2 or press S to bait their spell, then E2 in after",
        "wrong": [
          "E2 onto them instantly so they have no time to react at all",
          "Throw Q alone first and only use E if the Q connects",
          "Walk in for a Hail of Blades auto first, then E away to proc"
        ],
        "sources": [
          "Ahri",
          "Azir",
          "Mel",
          "Galio",
          "Vex",
          "Yone",
          "Cho'Gath",
          "Lux"
        ]
      },
      {
        "id": "general-09",
        "phase": "Ult & combos",
        "q": "Against a mage whose key self-peel is their E/W (Taliyah, Vel'Koz, Ziggs, Morgana), how do you make the E2 mindgame **unwinnable** for them?",
        "a": "Go **EQ → W**: they're stuck in your **Q slow** while the **W stun** lands on top of them, and you just **E2 reactively** to their spell. Even if they use it on themselves, you **get the shield** and still proc passive because they're stunned.",
        "right": "EQ then W on them, and E2 reactively to whatever they cast",
        "wrong": [
          "W first from max range, then wait for the stun before you E",
          "E2 straight away, then W yourself for the shield afterwards",
          "Throw Q first, then E2 only after it hits so they see it coming"
        ],
        "sources": [
          "Taliyah",
          "Vel'Koz",
          "Ziggs",
          "Morgana"
        ]
      },
      {
        "id": "general-10",
        "phase": "Ult & combos",
        "q": "How do you **guarantee** your W stun on an immobile champion?",
        "a": "**Hit your Q slow first**: once they're clipped, they're stuck inside your Q and can't walk out of the W. Use **EQ → W → E2** or **EQ → E2 → AA → W** (e.g. Cho'Gath, Kog'Maw, Aurelion Sol). This is especially strong when **receiving a gank**.",
        "right": "Land the Q slow first, then cast W so they can't walk out",
        "wrong": [
          "Cast W from fog first and only then go for the EQ",
          "Cast W directly on them as you E2, so it lands as you arrive",
          "Wait for them to auto a minion, then W behind them to cut it off"
        ],
        "sources": [
          "Cho'Gath",
          "Kog'Maw",
          "Aurelion Sol",
          "Taliyah",
          "Vladimir",
          "Galio"
        ]
      },
      {
        "id": "general-11",
        "phase": "Ult & combos",
        "q": "You get hit by a **knockback, knockup, stun or root** (Syndra E, Ziggs W, Veigar cage, Lux Q) while your **E2 is still ready**. What can you do?",
        "a": "**Buffer the CC with E2**: time the blink so it **cancels or shortens the CC** and lets you **connect and proc passive** or escape (e.g. Syndra QE, Ziggs W, Veigar cage, Lux Q, Vex fear, Galio E, Zac, Singed E, Twisted Fate gold card).",
        "right": "Time E2 to buffer the CC so you still connect or escape",
        "wrong": [
          "Nothing: E2 is cancelled by any CC, so save it for after",
          "Flash out immediately so the CC doesn't lead to their follow-up",
          "Ult instantly, since R is the only thing that clears CC"
        ],
        "sources": [
          "Syndra",
          "Ziggs",
          "Veigar",
          "Lux",
          "Vex",
          "Galio",
          "Zac",
          "Singed",
          "Twisted Fate",
          "Brand",
          "Taliyah"
        ]
      },
      {
        "id": "general-12",
        "phase": "Ult & combos",
        "q": "The enemy has a **dash or relocating ult** (Tristana R, Kassadin R, Zoe R, Yone R). How can you stay on them?",
        "a": "**Hold E2** while they can use it and **follow them with E2** after the dash. Your E2 can follow many of these with good timing (e.g. Tristana R, Kassadin R, Zoe R, Yone R; Ryze R and TF R are possible but unreliable).",
        "right": "Hold E2 and use it to follow them right after they dash",
        "wrong": [
          "Use E2 first so you're already on them when they dash",
          "Ult forward to the spot they dash to, then E2 back after",
          "Let them go and W the area so you get vision of their landing"
        ],
        "sources": [
          "Tristana",
          "Kassadin",
          "Zoe",
          "Yone",
          "Ryze",
          "Twisted Fate"
        ]
      },
      {
        "id": "general-13",
        "phase": "Trading",
        "q": "The enemy uses a short **untargetable/defensive spell** as you jump in (Vladimir pool, Naafiri W, Fizz E). How do you respond?",
        "a": "**Keep walking forward**: your **E2 outlasts** the spell, so you can **jump on them right after it expires** instead of wasting E2 into it (e.g. Vladimir pool, Naafiri W, Fizz E held to full duration).",
        "right": "Keep walking forward and E2 onto them right after it expires",
        "wrong": [
          "Back off at once, since your E2 will expire before it ends",
          "E2 into it anyway so the Hail of Blades autos get queued",
          "Use W on yourself and wait for the shield before re-engaging"
        ],
        "sources": [
          "Vladimir",
          "Naafiri",
          "Fizz"
        ]
      },
      {
        "id": "general-14",
        "phase": "Ult & combos",
        "q": "An enemy goes into **Zhonya's, Guardian Angel or a stasis** like Zilean R or Bard R. How do you time your follow-up?",
        "a": "Time your **W and Q1+Q2 to land at the same moment they come out**, so the stun and full Q damage connect instantly and you **kill them again**. The author says the same trick works vs **GA, Zhonya's, Bard R and TPs**.",
        "right": "Time W and Q1+Q2 to land exactly as they come out of it",
        "wrong": [
          "Back off and save your combo until they've moved away from it",
          "Throw your W early so it expires before they come out of it",
          "Auto them during the stasis so your passive is stacked for later"
        ],
        "sources": [
          "Zilean"
        ]
      },
      {
        "id": "general-15",
        "phase": "Roaming & map",
        "q": "An enemy is about to **dash away through your minions or to a set spot** (Yasuo, Irelia, Tristana W, Aurora R). Where do you place your W?",
        "a": "Place it **where they'll dash to**, not on them: **on your own minions** vs Yasuo/Irelia when ganking, **extremely deep** to cut off Tristana's W, or the **far end** of Aurora's ult. Many players don't expect it (also Kassadin R, LeBlanc return spots).",
        "right": "Where they'll land: on your minions or deep along their path",
        "wrong": [
          "Directly on top of them, so the stun is guaranteed on cast",
          "Behind yourself, so you get the shield while they dash in",
          "On their own minions, so they can't dash back toward safety"
        ],
        "sources": [
          "Yasuo",
          "Irelia",
          "Tristana",
          "Aurora",
          "Kassadin",
          "LeBlanc"
        ]
      },
      {
        "id": "general-16",
        "phase": "Ult & combos",
        "q": "The enemy **pops their ult in lane** or is **forced to ult** in a trade (Annie Tibbers, Swain, Singed, Ahri). What should you do?",
        "a": "**Be happy and take the win.** Don't fight into it: **kite it out or let it run out**, and don't overcommit afterwards (e.g. Annie's Tibbers, Swain and Singed's ult, Ahri being forced to ult, Nasus ult).",
        "right": "Take the win: kite or let the ult run out, don't overcommit",
        "wrong": [
          "Fight right away, since their ult is now on cooldown for you",
          "Ult back instantly, so your clone heals off their ult damage",
          "Back off to base, since the trade is lost the moment they ult"
        ],
        "sources": [
          "Annie",
          "Swain",
          "Singed",
          "Ahri",
          "Nasus"
        ]
      },
      {
        "id": "general-17",
        "phase": "Ult & combos",
        "q": "An enemy commits their **big ult to run you down** (Kayle, Vladimir, Morgana, Akali). When do you use your R?",
        "a": "Usually **ult out right away** instead of trying to statcheck them, before your clone ends up in a bad spot. **Your R has a much lower cooldown** than theirs, so trading ults is worth it (e.g. Kayle, Vladimir; also Morgana, Akali).",
        "right": "Ult out right away: your R is much lower cooldown anyway",
        "wrong": [
          "Hold R until the last second, then ult back for max healing",
          "Never ult: walk out with passive and save R for a teamfight",
          "Ult forward into them, since their ult makes them stand still"
        ],
        "sources": [
          "Kayle",
          "Vladimir",
          "Morgana",
          "Akali"
        ]
      },
      {
        "id": "general-18",
        "phase": "Ult & combos",
        "q": "How can your **R's untargetability** counter certain enemy ults (Zed, Sylas, Veigar)?",
        "a": "Time R to **dodge targeted ults**: ult his ult to make **Zed's mark not apply** (or ult **instantly** so your own ult hits him as he pops out), dodge **Sylas stealing your ult**, or dodge **Veigar's execute**.",
        "right": "Ult to dodge targeted ults like Zed's mark or Sylas' steal",
        "wrong": [
          "Ult only for the heal, since it can't dodge any enemy ult",
          "Ult early so the healing outlasts their whole ult damage",
          "Ult only after their ult lands, so you heal off the damage"
        ],
        "sources": [
          "Zed",
          "Sylas",
          "Veigar"
        ]
      },
      {
        "id": "general-19",
        "phase": "Ult & combos",
        "q": "You're taking ult damage and deciding **how long to hold your R**. What's the rule?",
        "a": "It depends on their burst. Vs **slow, predictable damage** you can **edge your R** to the last second for maximum healing (e.g. Vel'Koz R). Vs **high burst or auto resets** (Azir knockup autos, Twisted Fate W reset, Jayce's E execute), **don't hold it too long**; ult early if you must.",
        "right": "Edge it vs slow damage; ult early vs burst or auto resets",
        "wrong": [
          "Always ult the moment you take damage so the clone heals most",
          "Always hold it to the last second, as the heal scales on missing HP",
          "Only ult once they've used every spell, regardless of damage"
        ],
        "sources": [
          "Vel'Koz",
          "Azir",
          "Twisted Fate",
          "Jayce"
        ]
      },
      {
        "id": "general-20",
        "phase": "Roaming & map",
        "q": "What changes at **level 7**, and how should you play from then on?",
        "a": "Level 7 is your **waveclear breakpoint**: against most champions you can **W yourself and Q the wave** to one-shot it, then **push and roam** to impact the map instead of handshaking (e.g. Brand, Lissandra, Syndra, Orianna, Taliyah, Zoe). Be careful vs champs like **LeBlanc** and **Mel** who can punish you Q'ing the wave.",
        "right": "W yourself, one-shot the wave with Q, then push and roam",
        "wrong": [
          "Stop pushing and freeze the wave so the jungler can gank you",
          "Start all-inning every wave, since level 7 is your kill spike",
          "Hold the wave under your tower until you've finished DnD"
        ],
        "sources": [
          "Brand",
          "Lissandra",
          "Syndra",
          "Orianna",
          "Taliyah",
          "Zoe",
          "Sylas",
          "LeBlanc",
          "Mel"
        ]
      },
      {
        "id": "general-21",
        "phase": "Roaming & map",
        "q": "You're against an **immobile mage with weak waveclear** (Veigar, Kog'Maw, Xerath, Vel'Koz, Annie, Vladimir). What's the mid-lane plan once you can't punish them 1v1?",
        "a": "**Push and impact the map.** They **can't follow your roams**, are slow and vulnerable in **river**, and can't match your waveclear or skirmishing, so play for **roams, dives and 2v2s** with your jungler (e.g. Veigar, Kog'Maw, Xerath, Vel'Koz, Annie, Vladimir, Azir).",
        "right": "Push and roam: they can't follow you or match your waveclear",
        "wrong": [
          "Stay mid and keep trading, since they can't escape your combo",
          "Freeze the wave near your tower and farm until you hit 3 items",
          "Shadow their movements, since they'll roam when you leave mid"
        ],
        "sources": [
          "Veigar",
          "Kog'Maw",
          "Xerath",
          "Vel'Koz",
          "Annie",
          "Vladimir",
          "Azir",
          "Brand"
        ]
      },
      {
        "id": "general-22",
        "phase": "Roaming & map",
        "q": "When do you **roam** against a mid that takes **towers and plates very fast** (Tristana, Ziggs)?",
        "a": "**Choose your timers wisely**: roam **right after one-shotting the wave**, and **never leave on a cannon wave**, or they'll destroy your tower. Don't **overcommit** to the roam (the author says to treat Ziggs like an AP Tristana).",
        "right": "Right after one-shotting the wave, never leaving on a cannon wave",
        "wrong": [
          "Any time their wave is pushing, since your tower has full HP",
          "Only once they've left lane, so you never lose plates at all",
          "Right as the cannon wave arrives, so their back timer gets worse"
        ],
        "sources": [
          "Tristana",
          "Ziggs"
        ]
      },
      {
        "id": "general-23",
        "phase": "Roaming & map",
        "q": "You're against a mid with **strong roams** (Ryze, Akshan, Quinn, Taliyah, Ahri). What should you do when they disappear?",
        "a": "**Ping your team in advance** whenever they go into fog, and stay at least **even in tempo** so you can match or punish them. Vs Ahri especially, **don't give her free access to the wave**, as she can match or outtempo you.",
        "right": "Ping your team in advance and keep at least even tempo",
        "wrong": [
          "Take their tower plates, since a roam always costs them more",
          "Stay mid and freeze the wave, so they lose CS from roaming",
          "Ignore it and invade their jungle with your jungler instead"
        ],
        "sources": [
          "Ryze",
          "Akshan",
          "Quinn",
          "Taliyah",
          "Ahri"
        ]
      },
      {
        "id": "general-24",
        "phase": "Roaming & map",
        "q": "Against a long-range **artillery mage** (Vel'Koz, Ziggs, Xerath), what objective does the author call very valuable?",
        "a": "**Taking the mid tier-1 tower.** It **severely limits their safety and push** in the midgame, and these champs are very vulnerable once forced into sidelanes (e.g. Vel'Koz, Ziggs, Xerath).",
        "right": "Taking the mid tier-1 tower to limit their safety and push",
        "wrong": [
          "Taking an early Herald to break their mid tower in one charge",
          "Getting a deep ward on their raptors to track their jungler",
          "Contesting the first Drake so they have to rotate bot lane"
        ],
        "sources": [
          "Vel'Koz",
          "Ziggs",
          "Xerath"
        ]
      },
      {
        "id": "general-25",
        "phase": "Scaling",
        "q": "The enemy mid buys a **Ruby Crystal / HP item** (Ryze, Twisted Fate, Galio, Kassadin, Viktor). How does that change your lane?",
        "a": "They start to **statcheck you**: it's **no longer worth trading 1v1**. Only trade for **lane control/denying CS** with W up, and otherwise **push and play the map** with your jungler (e.g. Ryze, TF, Galio, Kassadin, Viktor).",
        "right": "Stop trading them 1v1 and push to play the map instead",
        "wrong": [
          "Trade more, since HP items make your W% damage stronger now",
          "Buy a Ruby Crystal yourself and keep trading on equal stats",
          "All-in them before they finish the item they're building"
        ],
        "sources": [
          "Ryze",
          "Twisted Fate",
          "Galio",
          "Kassadin",
          "Viktor",
          "Zilean"
        ]
      },
      {
        "id": "general-26",
        "phase": "Scaling",
        "q": "You're against a champion that will **beat you 1v1 later** (Yasuo/Yone/Irelia with BotRK, Nasus, Ryze, Kassadin). What's your plan?",
        "a": "**Don't play their game 1v1.** Use your **better waveclear** and play for **2v2s, 3v3s and teamfights**, where you're much stronger. **Patience and scaling** beat them, even if you have a lead (e.g. Yasuo, Yone, Irelia, Nasus, Ryze, Kassadin).",
        "right": "Avoid their 1v1 and win through skirmishes and teamfights",
        "wrong": [
          "Force 1v1s in sidelane while your item lead is still big",
          "Duel them early and often so they never reach their spike",
          "Match them in sidelane with a split-push build instead"
        ],
        "sources": [
          "Yasuo",
          "Yone",
          "Irelia",
          "Nasus",
          "Ryze",
          "Kassadin"
        ]
      },
      {
        "id": "general-27",
        "phase": "Scaling",
        "q": "You're in a **hard early lane** and failing to get a lead (Akali, Zoe, Aurora, Ryze, Kassadin). What mindset does the author recommend?",
        "a": "**Don't get desperate.** As long as you **stay even and farm well**, Ekko **outscales** many of these champions (Akali at ~2 items, Aurora once you have DnD, Zoe can't match you in sidelane). Play for good recalls instead of forcing trades.",
        "right": "Don't force it: stay even, farm well and outscale them",
        "wrong": [
          "Force early fights, as these lanes only get worse over time",
          "Roam every wave, since you can't win this lane at any point",
          "Ask for repeated ganks until one of them finally works"
        ],
        "sources": [
          "Akali",
          "Zoe",
          "Aurora",
          "Ryze",
          "Kassadin",
          "Lux",
          "Quinn"
        ]
      },
      {
        "id": "general-28",
        "phase": "Runes & items",
        "q": "What does finishing **Dusk and Dawn** change against champions who deny your passive with CC (Mel, Vex, TF, Brand, Veigar, Kennen)?",
        "a": "You can **proc your passive through their CC/denial** (Mel E, Vex fear, TF gold card, Brand stun, Veigar cage, Kennen), so you can **EQ, proc, and kite out** with your W shield and keep trading in sidelane.",
        "right": "You proc passive through their CC, so you can EQ and kite out",
        "wrong": [
          "It gives you tenacity, so their CC lasts a lot shorter",
          "It lets you skip W, since the item shield replaces it",
          "It makes your Q un-blockable, so it ignores spell shields"
        ],
        "sources": [
          "Mel",
          "Vex",
          "Twisted Fate",
          "Brand",
          "Veigar",
          "Kennen",
          "Ziggs",
          "Morgana",
          "Annie"
        ]
      },
      {
        "id": "general-29",
        "phase": "Runes & items",
        "q": "When should you consider buying **Mercury's Treads**?",
        "a": "When the enemy mid has strong **CC/burst** and **their team has additional CC threats**, so the boots give value against more than one champion (e.g. Syndra, Twisted Fate, Annie, Vex, Veigar, Zoe; Lissandra if they have +2 CC).",
        "right": "When their mid has CC and the rest of their team has CC too",
        "wrong": [
          "Whenever the enemy mid is an AP champion, from first back",
          "Only when the enemy mid is the single CC threat on their team",
          "Only after finishing Dusk and Dawn, as a sixth-item swap"
        ],
        "sources": [
          "Syndra",
          "Twisted Fate",
          "Annie",
          "Vex",
          "Veigar",
          "Zoe",
          "Lissandra"
        ]
      },
      {
        "id": "general-30",
        "phase": "Trading",
        "q": "The enemy is a **high-HP champion** (Ryze, Swain, Vladimir, Galio). Why are they still killable once low?",
        "a": "Your **W% (passive-empowered autos) and Dusk and Dawn procs** do a lot of damage to **high-HP targets**, so if they get low you can finish them (e.g. Ryze, Swain, Vladimir, Galio).",
        "right": "Your W% autos and DnD procs deal huge damage to high-HP targets",
        "wrong": [
          "Their resistances drop once low, so your Q deals true damage",
          "High-HP champs have no escape spells, so Ignite always finishes",
          "Your ult heals off their max HP, so you win long fights"
        ],
        "sources": [
          "Ryze",
          "Swain",
          "Vladimir",
          "Galio"
        ]
      },
      {
        "id": "general-31",
        "phase": "Laning",
        "q": "The enemy has **AOE that splashes off minions** (Taliyah Q, Swain E, Ziggs Q, Quinn Q, Brand E, TF red card). Where do you stand?",
        "a": "**Not directly next to or behind your minions.** Stand **outside the wave** (or well in front/behind it) so you don't get poked for free when they hit the wave. You can also use this to **bait** the spell (e.g. Taliyah, Swain, Ziggs, Quinn, Brand, Twisted Fate, Kog'Maw).",
        "right": "Outside the wave, not directly next to or behind your minions",
        "wrong": [
          "Right behind your minions, so they block the incoming spell",
          "In the middle of your wave, so the damage is shared",
          "Beside your tower, so you can last-hit with Q from range"
        ],
        "sources": [
          "Taliyah",
          "Swain",
          "Ziggs",
          "Quinn",
          "Brand",
          "Twisted Fate",
          "Kog'Maw",
          "Galio"
        ]
      },
      {
        "id": "general-32",
        "phase": "Laning",
        "q": "Why use your **E to dodge poke** even when you can't trade with it?",
        "a": "Dodging their poke with E **costs you much less mana than their spell costs them**, and staying healthy keeps your **threat of jumping on them** alive. It's worth it **for the mana-to-HP ratio** (e.g. Ziggs, Xerath, Orianna, Brand, Mel).",
        "right": "It costs you less mana than them and keeps your threat alive",
        "wrong": [
          "It resets your passive stacks so your next combo is stronger",
          "It lowers your E cooldown, so you can use it again soon",
          "It pushes the wave for you, so you get to roam earlier"
        ],
        "sources": [
          "Ziggs",
          "Xerath",
          "Orianna",
          "Brand",
          "Mel"
        ]
      },
      {
        "id": "general-33",
        "phase": "Laning",
        "q": "Where do you want the **wave early**, and why is jumping in a **long lane** dangerous?",
        "a": "Keep the wave **on your side** so you get **repeated chances to jump on them** and can run back to safety. If you jump in a **long lane** (wave on their side) with their spells up, they can **run you down** before you proc passive (e.g. Yasuo, Ryze, Irelia, Qiyana, Vladimir, Azir, Kog'Maw).",
        "right": "On your side; in a long lane they can run you down after",
        "wrong": [
          "On their side, so you can dive them and take plates early",
          "Shoved under their tower, so you can roam whenever you want",
          "Frozen in the middle, so neither side has a gank threat"
        ],
        "sources": [
          "Yasuo",
          "Ryze",
          "Irelia",
          "Qiyana",
          "Vladimir",
          "Azir",
          "Kog'Maw",
          "Galio",
          "Kayle"
        ]
      },
      {
        "id": "general-34",
        "phase": "Trading",
        "q": "Against champions with **short cooldowns** (Orianna, Taliyah, Twisted Fate, Yasuo), how long should your trades be?",
        "a": "**Short.** **Proc your passive and run**: don't extend trades, as their low cooldowns let them trade back hard in long fights. Only extend if you have **extreme kill pressure** (e.g. Orianna, Taliyah, TF's 6s W, Yasuo).",
        "right": "Short: proc your passive and run, don't extend the trade",
        "wrong": [
          "Extended: stay in until both your Q and E come back up",
          "Long: your passive heal wins any trade that goes past 5 seconds",
          "All-in: their short cooldowns mean they lack burst damage"
        ],
        "sources": [
          "Orianna",
          "Taliyah",
          "Twisted Fate",
          "Yasuo"
        ]
      },
      {
        "id": "general-35",
        "phase": "Levels 1–3",
        "q": "The enemy mid has **no Bone Plating** and an early-weak setup (e.g. **First Strike** Syndra, no-plating Veigar). What level 1 play can you make?",
        "a": "**Wrap around the raptor wall and gank your own lane** at level 1, and you can take a big chunk of their HP (e.g. half of Syndra's HP), or force E start and make their game hard from level 1.",
        "right": "Wrap around the raptor wall and gank your own lane at level 1",
        "wrong": [
          "Invade their red buff with your jungler to steal it at level 1",
          "Leave the first wave to them and save HP for a level 2 all-in",
          "Hold the first wave under your tower to set up a level 2 gank"
        ],
        "sources": [
          "Syndra",
          "Veigar"
        ]
      },
      {
        "id": "general-36",
        "phase": "Teamfights",
        "q": "How do you engage a teamfight against **champions with strong burst + CC** (Lux, Syndra, Qiyana, Cho'Gath, Ryze)?",
        "a": "**Come from flanks / multiple angles** and **never go in first**; getting caught by their CC with teammates around usually means death. Only dive the backline when the key CC is down or you can **proc passive and run out** quickly (e.g. Lux, Syndra, Ryze, Galio, Heimerdinger).",
        "right": "Come from flanks or multiple angles and never go in first",
        "wrong": [
          "Go in first so their CC lands on you instead of your carries",
          "Wait at max range and only use Q to poke them down slowly",
          "Engage head-on with R ready, as your ult clears their CC"
        ],
        "sources": [
          "Lux",
          "Syndra",
          "Qiyana",
          "Cho'Gath",
          "Ryze",
          "Galio",
          "Heimerdinger"
        ]
      },
      {
        "id": "general-37",
        "phase": "Roaming & map",
        "q": "The enemy mid is **very immobile** (Diana, Brand, Swain, Anivia, Nasus, Xerath). How do you exploit it?",
        "a": "**Hit W from fog of war**: their lack of mobility makes your **W stun easy to land**, in lane, in sidelane and in teamfights. Set them up for your **jungler** (e.g. Diana, Brand, Swain, Anivia, Nasus, Xerath).",
        "right": "Land W on them from fog and set them up for your jungler",
        "wrong": [
          "Chase them down with Ignite, since they can't run from you",
          "Fight them in lane right away, since they can't dodge your Q",
          "Ignore them and split-push, as they can't come to stop you"
        ],
        "sources": [
          "Diana",
          "Brand",
          "Swain",
          "Anivia",
          "Nasus",
          "Xerath"
        ]
      }
    ]
  },
  {
    "id": "akali",
    "name": "Akali",
    "ddragon": "Akali",
    "threat": "Extreme",
    "cards": [
      {
        "id": "akali-01",
        "phase": "Levels 1–3",
        "q": "How should you play levels 1–3 vs Akali?",
        "a": "**Very aggressive**, to get a good first recall off and use **offense as defence**.",
        "right": "Very aggressive — offense as defence, for a good first recall",
        "wrong": [
          "Very passive — farm under tower and wait for her to misuse shroud",
          "Shove and roam at level 2 so she can't punish you in lane early",
          "Even — trade only when your jungler is close enough to collapse"
        ]
      },
      {
        "id": "akali-02",
        "phase": "Levels 1–3",
        "q": "What's the safer level 1 trade option vs Akali?",
        "a": "**Bait her Q's** by spacing them and pretending to go for a last hit, then **E on top of her and fistfight**, even if she has **Bone Plating**.",
        "right": "Bait her Q's by faking a last hit, then E on top and fistfight",
        "wrong": [
          "E to the side to dodge her Q, then jump on her with HOB for the proc",
          "Q her from max range, then walk away before she can close the gap",
          "Wait for her to E onto you first, then W the spot and fight back"
        ]
      },
      {
        "id": "akali-03",
        "phase": "Levels 1–3",
        "q": "What's the riskier level 1 option, and why is it risky?",
        "a": "**Skillcheck her**: E to the **side to dodge her Q**, then jump on her. It's risky because she can just **start E** and completely ruin your game.",
        "right": "E to the side to dodge her Q, then jump — she can start E and ruin your game",
        "wrong": [
          "Bait her Q by faking a last hit, then fistfight — her Bone Plating wins it",
          "Start W and stun her as she walks up — she can shroud and dodge the stun",
          "Flash onto her and auto for the passive — she has Ignite and wins the duel"
        ]
      },
      {
        "id": "akali-04",
        "phase": "Levels 1–3",
        "q": "What does winning the early aggression vs Akali give you?",
        "a": "**Control over the first few waves**, a setup for your **Doran's Ring + Dark Seal** base, and some **kill pressure** on her.",
        "right": "Early wave control, a Dring + Dark Seal base and kill pressure",
        "wrong": [
          "An early Dusk and Dawn back and a free roam to bot side",
          "Nothing lasting — she out-sustains the trades and scales anyway",
          "Priority for the first dragon and a free Scuttle for your jungler"
        ]
      },
      {
        "id": "akali-05",
        "phase": "Passive denial",
        "q": "How can Akali deny your passive?",
        "a": "With her **Q slow**, **passive movespeed**, **shroud** and her **E**.",
        "right": "Q slow, passive movespeed, shroud and E",
        "wrong": [
          "Only with her ult dash and the R2 execute",
          "Only with her shroud — nothing else stops it",
          "Her Ignite, Flash and her R1 dash away"
        ]
      },
      {
        "id": "akali-06",
        "phase": "Passive denial",
        "q": "You have HOB. Will you proc your passive on Akali if she has W or E up?",
        "a": "**No.** You won't proc it if she has **either her W or E up**.",
        "right": "No — not if she has either W or E up",
        "wrong": [
          "Yes — HOB attack speed guarantees the proc",
          "Only if she has W up — E doesn't stop it",
          "Yes — as long as you land Q before the E2"
        ]
      },
      {
        "id": "akali-07",
        "phase": "Passive denial",
        "q": "How do you play around Akali's shroud (W)?",
        "a": "**Bait her W**, and **don't trade while she's in it or has it up**. Usually just **E+Q'ing at her** works, but **don't commit your E2**.",
        "right": "Bait it with E+Q, don't commit E2, and don't trade while it's up",
        "wrong": [
          "E2 into the shroud straight away so she can't reposition inside it",
          "Ignore it and all-in her, since shroud doesn't stop your passive",
          "W the shroud and fight inside it, since she can't leave without stun"
        ]
      },
      {
        "id": "akali-08",
        "phase": "Passive denial",
        "q": "Akali has her E up. How do you bait it?",
        "a": "Do the same: **E+Q at her without committing E2**. With good timing you can **blink through her E with your E2**.",
        "right": "E+Q without committing E2; with good timing, blink through her E with E2",
        "wrong": [
          "E2 onto her instantly so you're already on top of her before she casts E",
          "Stand still behind your W and wait for her to throw the E into the stun",
          "Walk behind your minions so the E hits them first, then go in with E+Q"
        ]
      },
      {
        "id": "akali-09",
        "phase": "Game plan",
        "q": "What's the best way to beat Akali, especially after first base?",
        "a": "**Avoid interacting with her.** Her waveclear is pretty bad, so **constantly push and base**, trading some health, **dodging her Q's with your E** and **W'ing yourself for the shield**.",
        "right": "Avoid her — push and base, dodge her Q's with E and W yourself for shield",
        "wrong": [
          "All-in her every time her ult is down, since she can't escape without it",
          "Freeze the wave near your tower and fight her when she walks up to it",
          "Roam bot every wave and give her mid tower, since you can't match her"
        ]
      },
      {
        "id": "akali-10",
        "phase": "Game plan",
        "q": "You have Dusk and Dawn vs Akali. When should you trade?",
        "a": "**Only if you can actually kill her.** The matchup is more manageable, but her **Gunblade sustain is still insane**, so she just heals back.",
        "right": "Only if you can actually kill her — she heals back with Gunblade",
        "wrong": [
          "Whenever your passive is up — the D&D proc wins any short trade",
          "Every time her shroud is down, since she can't deny your passive",
          "Always — Dusk and Dawn fully outscales her Gunblade healing"
        ]
      },
      {
        "id": "akali-11",
        "phase": "Game plan",
        "q": "When do you outscale Akali?",
        "a": "At **around 2 items**, as long as you **stay even**.",
        "right": "At around 2 items, as long as you stay even",
        "wrong": [
          "At level 6, as soon as your ult comes online",
          "Right after first back with Dring + Dark Seal",
          "Only at full build, around 5 items into the game"
        ]
      },
      {
        "id": "akali-12",
        "phase": "Ult interactions",
        "q": "Akali ults you at max range. What do you do?",
        "a": "**E away instantly** to avoid the **R1 damage**.",
        "right": "E away instantly to avoid the R1 damage",
        "wrong": [
          "E toward her to fight before R2 is ready",
          "Ult immediately to rewind the R1 damage",
          "Flash onto her and Q her while she's slow"
        ]
      },
      {
        "id": "akali-13",
        "phase": "Ult interactions",
        "q": "In general, what should you do when Akali ults onto you?",
        "a": "**Run and get away** as much as possible. **Even ulting away** is a good option, unless you're very sure you can win.",
        "right": "Run away — even ult away unless you're very sure you can win",
        "wrong": [
          "Always stay and fight — her ult leaves her in range of your combo",
          "W yourself for the shield and trade back while her R2 is down",
          "Stand still and wait for her R2, then ult to rewind the damage"
        ]
      },
      {
        "id": "akali-14",
        "phase": "Ult interactions",
        "q": "Akali is in her shroud with no minions or wards around. How do you reach her?",
        "a": "**A-click the ground** to **instantly E2 onto her**.",
        "right": "A-click the ground to instantly E2 onto her",
        "wrong": [
          "W the shroud and wait for her to get stunned",
          "Q through the middle of it to reveal her",
          "Walk out of it and wait for the shroud to end"
        ]
      }
    ]
  },
  {
    "id": "yasuo",
    "name": "Yasuo",
    "ddragon": "Yasuo",
    "threat": "Extreme",
    "cards": [
      {
        "id": "yasuo-01",
        "phase": "Runes & setup",
        "q": "Why do you NEED Scorch vs Yasuo?",
        "a": "Because once you **Q him, his passive shield is gone**, and **Scorch procs his Bone Plating**.",
        "right": "Your Q removes his passive shield and Scorch procs his Bone Plating",
        "wrong": [
          "Scorch's burn lets you out-sustain his Q poke during the early levels",
          "Scorch damage is the only thing that can get through his windwall",
          "Scorch speeds up your waveclear so you can match his push in lane"
        ]
      },
      {
        "id": "yasuo-02",
        "phase": "Level 1 & early",
        "q": "Can you try to win the Yasuo matchup in the first 3 levels?",
        "a": "Only if you're **very confident** and **not playing against a very good Yasuo**. This is probably Ekko's hardest early 1v1 lane.",
        "right": "Only if you're very confident and he isn't a very good Yasuo",
        "wrong": [
          "Yes, always — Ekko comfortably out-trades Yasuo in levels 1 to 3",
          "Never — don't take a single trade with him before you hit level 6",
          "Only if your jungler is camping mid and covering your trades early"
        ]
      },
      {
        "id": "yasuo-03",
        "phase": "Level 1 & early",
        "q": "You take one bad trade with Ignite + Doran's Ring while playing aggressive. What happens?",
        "a": "Your **whole game is basically lost**. He can **constantly push you in**, force you **out of mana under your tower**, and you eventually **drop a whole wave**.",
        "right": "Game basically lost — he pushes you in until you're out of mana and drop a wave",
        "wrong": [
          "Nothing serious — your Q waveclear lets you hold the wave and recover easily under tower",
          "You just back, buy a Dark Seal and come back to an even lane state",
          "He has to recall soon too, so the lane evens out after one more wave"
        ]
      },
      {
        "id": "yasuo-04",
        "phase": "Level 1 & early",
        "q": "Yasuo didn't mess up the early game really hard. What's your plan?",
        "a": "**Stop playing for trades.** Manage your **mana and HP** to get a **good first recall** off.",
        "right": "Stop playing for trades, manage mana and HP for a good first recall",
        "wrong": [
          "Keep trading — he's used cooldowns, so you'll win the next exchange",
          "Shove every wave hard to deny him farm before your first recall",
          "All-in him at level 3 with Ignite before he gets his first item"
        ]
      },
      {
        "id": "yasuo-05",
        "phase": "Level 1 & early",
        "q": "Yasuo has Bone Plating or his passive shield up. Do you trade?",
        "a": "**No.** Don't trade into either. Level 1 you can **poke it off** and then trade again.",
        "right": "No — poke it off first, then look to trade",
        "wrong": [
          "Yes — trade into the shield to burn it off fast",
          "Yes, as long as you have Ignite up to win it",
          "Only once you hit level 2 before he does"
        ]
      },
      {
        "id": "yasuo-06",
        "phase": "Level 1 & early",
        "q": "Level 1, when can you go back in and trade with Yasuo?",
        "a": "When he **goes for CS**, you have **HOB + Q up**, and he **doesn't have his passive shield or Bone Plating**.",
        "right": "He goes for CS, you have HOB + Q up, and his shield and Plating are gone",
        "wrong": [
          "Whenever he uses his Q on the wave, even if his passive shield is still up",
          "As soon as you have Ignite up, regardless of his shield or Plating",
          "Only once he's under 50% HP and you have HOB ready to proc passive"
        ]
      },
      {
        "id": "yasuo-07",
        "phase": "Trading",
        "q": "Should you push into Yasuo?",
        "a": "**Never.** He will **run you down the long lane**. Let him push into you or keep the wave in the middle, and only take **burst trades with your passive**.",
        "right": "Never — let him push or keep it middle, only take burst trades with passive",
        "wrong": [
          "Yes — keep shoving him under tower so he never gets wave dashes to run you down",
          "Yes, but only after level 3 once you can trade with your full combo",
          "Only when your Bone Plating is up so you can tank his run-down trades"
        ]
      },
      {
        "id": "yasuo-08",
        "phase": "Trading",
        "q": "What's the ideal trade pattern vs Yasuo?",
        "a": "He **E's in** → you **Q while he's animation-locked in his E** → **auto** → **E to proc your passive and run**.",
        "right": "He E's in, Q during his E animation, auto, then E to proc passive and run",
        "wrong": [
          "E onto him first, then Q and auto, and stay in to fight it out fully",
          "Q from max range, then walk away before he can E through the wave",
          "W first, then E and Q onto him once he's stunned, then keep auto-ing"
        ]
      },
      {
        "id": "yasuo-09",
        "phase": "Trading",
        "q": "When is the only time you can E+Q in on Yasuo?",
        "a": "When **you have HOB** and **he has no W up** in a **short lane**.",
        "right": "You have HOB, he has no W up, and the lane is short",
        "wrong": [
          "Whenever his Q is down, no matter how long the lane is",
          "When he has 2 Q stacks and you have your W shield up",
          "When you have a wave advantage and his E is on cooldown"
        ]
      },
      {
        "id": "yasuo-10",
        "phase": "Trading",
        "q": "What should you track on Yasuo early game?",
        "a": "His **Q** and especially his **E stacks**.",
        "right": "His Q and especially his E stacks",
        "wrong": [
          "His Flash and especially his Ignite",
          "His W and especially his ult level",
          "His jungler and especially his roams"
        ]
      },
      {
        "id": "yasuo-11",
        "phase": "Trading",
        "q": "Yasuo has his tornado up or has stacked his E. Do you fight?",
        "a": "**No.** Don't fight him in either case.",
        "right": "No — don't fight him with nado up or E stacked",
        "wrong": [
          "Yes — dodge the nado with E2 and then all-in him",
          "Yes, as long as you have Ignite and HOB ready",
          "Only if he has nado up but hasn't stacked E"
        ]
      },
      {
        "id": "yasuo-12",
        "phase": "Fighting tricks",
        "q": "How can you dodge Yasuo's Q3 (tornado)?",
        "a": "**E2 blink over it.**",
        "right": "Blink over it with your E2",
        "wrong": [
          "Shield it with your W bubble",
          "Flash sideways out of its path",
          "Stand behind your own minions"
        ]
      },
      {
        "id": "yasuo-13",
        "phase": "Fighting tricks",
        "q": "Yasuo has his Q up. How do you bait it before jumping on him?",
        "a": "**E+Q**, then **wait a bit before actually E2-ing onto him**. Most Yasuos throw their Q into the animation lock after your E2, so delaying it baits the Q.",
        "right": "E+Q, then wait a bit before E2-ing onto him to bait his Q",
        "wrong": [
          "E2 onto him instantly so he has no time to react with Q",
          "Throw Q first, then wait for him to dash in before you E",
          "W first, then E2 onto him as soon as the W stun lands"
        ]
      },
      {
        "id": "yasuo-14",
        "phase": "Fighting tricks",
        "q": "You're low in lane and see Yasuo E'ing in. What do you watch out for?",
        "a": "His **very fast E-Q-Flash combo onto a minion**. With **stacked E** it does **insane damage with Ignite**.",
        "right": "His fast E-Q-Flash combo onto a minion, with stacked E and Ignite",
        "wrong": [
          "His windwall blocking your E2 escape back toward your tower",
          "Him ulting off a minion knockup and finishing you with Ignite",
          "Him windwalling your Q and then walking you down with autos and Ignite"
        ]
      },
      {
        "id": "yasuo-15",
        "phase": "Fighting tricks",
        "q": "You're slowpushing into Yasuo with a lead, even at level 7 one-shotting waves. Do you jump in?",
        "a": "**No.** Never extend a trade or jump in. He can **windwall and make the wave awkward** for you, so **hold your E and W** for that.",
        "right": "No — he can windwall and make the wave awkward, hold your E and W",
        "wrong": [
          "Yes — your lead means you win the fight even through his windwall",
          "Yes, as long as your Q is up and you can one-shot the wave first",
          "Only after he has used Q3, since then he can't contest the wave"
        ]
      },
      {
        "id": "yasuo-16",
        "phase": "Fighting tricks",
        "q": "Can you rely on your Q2 hitting Yasuo?",
        "a": "**Never** if he has his **windwall up**.",
        "right": "Never if he has his windwall up",
        "wrong": [
          "Yes, Q2 passes through his windwall",
          "Only if you landed your Q1 first",
          "Yes, once you've built Dusk and Dawn"
        ]
      },
      {
        "id": "yasuo-17",
        "phase": "Fighting tricks",
        "q": "You're W'ing Yasuo from fog or playing for a gank. Where do you aim?",
        "a": "Usually at **your own wave**, or at least think about **where he's going to E through**.",
        "right": "At your own wave, or where he's going to E through",
        "wrong": [
          "Directly on top of him, so he can't walk out of it",
          "Behind him toward his tower, to cut off his retreat",
          "Into his own wave, to block the dashes he wants to take"
        ]
      },
      {
        "id": "yasuo-18",
        "phase": "Fighting tricks",
        "q": "Where should you place defensive W's vs Yasuo in lane?",
        "a": "A bit more **on your side of the lane, where your minions are**, because he'll dash through them.",
        "right": "A bit more on your side of the lane, where your minions are",
        "wrong": [
          "A bit more on his side of the lane, where his minions are",
          "Right on top of yourself only, so you always get the shield",
          "Near his tower, so he can't dive back after trading with you"
        ]
      },
      {
        "id": "yasuo-19",
        "phase": "Ult & mid game",
        "q": "You think Yasuo will ult you after landing his knockup. What do you do?",
        "a": "**W yourself preemptively.** He'll **get stunned when he ults onto you**, letting you escape.",
        "right": "W yourself preemptively so he gets stunned when he ults onto you",
        "wrong": [
          "Ult right away, before his knockup can land on you at all",
          "Flash away the moment his Q3 tornado comes out at you",
          "E2 toward him as he ults to cancel his ult and keep the trade going"
        ]
      },
      {
        "id": "yasuo-20",
        "phase": "Ult & mid game",
        "q": "Yasuo gets BOTRK. How does the 1v1 look?",
        "a": "He'll **usually beat you 1v1 even if you have a pretty big lead**. **Don't play Yasuo's game.** Play your own: you're way stronger in **teamfights, 2v2s, 3v3s and skirmishes**.",
        "right": "He usually wins 1v1 even vs your lead — play teamfights and skirmishes instead",
        "wrong": [
          "You still win comfortably 1v1 with a lead, so keep hunting him in sidelane alone",
          "It's roughly even, so take the 1v1 in sidelane whenever he shows up",
          "You win once you have Dusk and Dawn, so keep looking for 1v1s with him"
        ]
      },
      {
        "id": "yasuo-21",
        "phase": "Ult & mid game",
        "q": "Yasuo has a bit of crit. From what HP can he kill you?",
        "a": "From around **40% HP** with **knockup + auto + E-Q-R + auto**. Keep his **team's knockups** in mind too.",
        "right": "Around 40% HP, with knockup + auto + E-Q-R + auto",
        "wrong": [
          "Only from around 20% HP, with Q3 + auto + Ignite",
          "Around 60% HP, but only with a full Q3 plus Ignite",
          "From under 10% HP, with an E-Q and a single auto"
        ]
      },
      {
        "id": "yasuo-22",
        "phase": "Game plan",
        "q": "What's Yasuo's main win condition, and how do you respond?",
        "a": "**Isolating the game and beating you 1v1.** Don't play into it. **Scale until Dusk and Dawn**, when the matchup becomes much more manageable.",
        "right": "Isolate and beat you 1v1 — don't play into it, scale to Dusk and Dawn",
        "wrong": [
          "Teamfighting with knockups — so split-push and never group with your team",
          "Roaming bot — so follow him every time he leaves the lane early",
          "Early dragons — so shove mid and contest every one with your team"
        ]
      },
      {
        "id": "yasuo-23",
        "phase": "Game plan",
        "q": "What's Yasuo's main weakness?",
        "a": "**Getting ganked**, even in sidelane.",
        "right": "Getting ganked, even in sidelane",
        "wrong": [
          "Poor waveclear before his items",
          "Low damage before he gets BOTRK",
          "Getting poked out by skillshots"
        ]
      }
    ]
  },
  {
    "id": "ryze",
    "name": "Ryze",
    "ddragon": "Ryze",
    "threat": "Extreme",
    "cards": [
      {
        "id": "ryze-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Ryze. Should you E onto him?",
        "a": "**No**, especially if he has **Bone Plating**. Poke the plating away instead.",
        "right": "No, especially if he has Bone Plating — poke it away instead",
        "wrong": [
          "Yes, level 1 is your strongest window, so E him right away",
          "Only if he has Bone Plating, so you can pop it with your E",
          "Yes, E onto him the moment he walks up to contest the wave"
        ]
      },
      {
        "id": "ryze-02",
        "phase": "Level 1 & early",
        "q": "You want to poke Ryze's Bone Plating with Q, but he went Celerity + MS shard. How do you throw it?",
        "a": "Be **really careful** how you throw it and ideally **Q him when he goes for CS**.",
        "right": "Carefully, ideally Q him when he goes for CS",
        "wrong": [
          "From max range, every time it comes off cooldown",
          "Only after he has already burned his E on you",
          "Right as he walks up to the wave at lane start"
        ]
      },
      {
        "id": "ryze-03",
        "phase": "Level 1 & early",
        "q": "Ryze has no Bone Plating. Why do you still want him to use a spell before you jump on him?",
        "a": "His **W can deny your passive** and he runs you down with **Phase Rush**. His **E has a very low CD**, so he'd get **2 E's off** and out-trade you. **Bait it out, then jump on him.**",
        "right": "His W denies your passive and his low-CD E outtrades you — bait first",
        "wrong": [
          "You don't need to — with no plating you can jump on him freely",
          "His ult can teleport him away to safety if you go in too early",
          "His Q has a long cooldown, so you only need to bait that one spell out"
        ]
      },
      {
        "id": "ryze-04",
        "phase": "Level 1 & early",
        "q": "Level 2, Ryze has E+W. When can you combo him?",
        "a": "Only **if he uses his E on the wave**, so stay **in position to pounce** when he does.",
        "right": "Only if he uses his E on the wave — be in position to pounce",
        "wrong": [
          "Any time — your level 2 combo beats his E+W if you go first",
          "Only after he uses his W on you, since that's his only real threat",
          "As soon as he walks up to last-hit, before he can react with E"
        ]
      },
      {
        "id": "ryze-05",
        "phase": "Level 1 & early",
        "q": "You hit your combo on Ryze at level 2 but he out-trades you. When is that trade still worth it?",
        "a": "Only if you can **immediately punish and combo again** when it's off CD. You usually have to take this risk to make the matchup **volatile**.",
        "right": "Only if you can punish and combo again as soon as it's off CD",
        "wrong": [
          "Never — losing a trade at level 2 means you should play safe",
          "Always — any trade at level 2 is worth it since you scale better",
          "Only if you took less damage than him, since that means you won it"
        ]
      },
      {
        "id": "ryze-06",
        "phase": "Level 1 & early",
        "q": "Why do you need to make the early game vs Ryze volatile?",
        "a": "You pretty much only win on the **first and second reset**. You want both of you to **base for 400g**: your **Doran's Ring + Dark Seal** spike is still a bit stronger than his **Tear**, and you really don't want him to get **Ruby Crystals**.",
        "right": "You only win around the first two resets — D-Ring + Dark Seal beats his Tear",
        "wrong": [
          "You win once he finishes Tear, since buying it slows down his first items",
          "So he backs early for Ruby Crystals, which actually makes him easier to kill",
          "Your Dark Seal stacks outscale his Tear, so you need fights to stack it fast"
        ]
      },
      {
        "id": "ryze-07",
        "phase": "Trading",
        "q": "Ryze has a Ruby Crystal and is level 5. How should you trade now?",
        "a": "He **statchecks you** for a long time. Only trade for **lane control and denying CS**, and **only if your W is up** or he **wastes his CDs** on the way in.",
        "right": "Only trade for lane control/CS denial, with W up or if he wastes CDs",
        "wrong": [
          "Trade freely — the Ruby Crystal doesn't change much at level 5",
          "Trade aggressively for kills now, since level 5 is your big power spike over him",
          "Only trade to get kills, and only when your ult is up to reset"
        ]
      },
      {
        "id": "ryze-08",
        "phase": "Trading",
        "q": "Ryze has all his spells up in a long lane. Do you jump on him?",
        "a": "**Never.** He resets his **Q with every spell** and runs you down with his **passive MS, root, Phase Rush** and sometimes **Ghost**.",
        "right": "Never — he resets Q with every spell and runs you down",
        "wrong": [
          "Yes — with all his spells up he can't dodge your full combo",
          "Yes, as long as your W is up so you can stun him first",
          "Only if he's below half HP, since his spells won't save him"
        ]
      },
      {
        "id": "ryze-09",
        "phase": "Trading",
        "q": "Why shouldn't you stand in your wave too much vs Ryze?",
        "a": "He can **splash his E on you** and **Q the wave**.",
        "right": "He can splash his E onto you and Q the wave",
        "wrong": [
          "His minions will aggro onto you and deal extra damage",
          "It blocks your Q from reaching him behind the wave",
          "He can root you with W through the minions for free"
        ]
      },
      {
        "id": "ryze-10",
        "phase": "Trading",
        "q": "Ryze has marked you with his E and is lining up with the wave to Q. What do you do?",
        "a": "**Move away from the wave** and try to **E out of the splash range** of his Q, or **time your W** so you avoid his Q damage.",
        "right": "Move away from the wave and E out of the splash range, or time your W",
        "wrong": [
          "Stand inside the wave so the minions soak up his Q's splash damage",
          "Flash onto him right away and fight him before he can line up the wave Q",
          "Walk toward him and E over his Q, then combo him while it's down"
        ]
      },
      {
        "id": "ryze-11",
        "phase": "Trading",
        "q": "Can you buffer Ryze's root with E2?",
        "a": "**Yes**, but it relies much more on **prediction** than other CCs because the root is so **instant**.",
        "right": "Yes, but it relies on prediction because his root is instant",
        "wrong": [
          "No — his root can't be buffered by E2 under any circumstances",
          "Yes, and it's easier than vs other CCs since you can react to it",
          "No, his root cancels your dash, so you have to Flash it instead"
        ]
      },
      {
        "id": "ryze-12",
        "phase": "Trading",
        "q": "You have Dusk and Dawn. How can you trade with Ryze?",
        "a": "Play for **short trades** as long as you have your **W shield** and know **where the enemy jungler is**.",
        "right": "Short trades, with your W shield up and the jungler tracked",
        "wrong": [
          "Long all-ins, since Dusk and Dawn lets you outlast him now",
          "Any time — Dusk and Dawn lets you ignore his W root entirely",
          "Only extended trades where you stack procs while ignoring his jungler"
        ]
      },
      {
        "id": "ryze-13",
        "phase": "Roams & map",
        "q": "Ryze walks into fog. What do you do?",
        "a": "**Ping your team in advance** — his roams are very potent with his ult.",
        "right": "Ping your team in advance — his roams with ult are very potent",
        "wrong": [
          "Shove the wave and follow him, since he can't roam without his ult",
          "Ignore it — Ryze roams are weak, so take the free CS and plates",
          "Wait until he shows up on the map, then ping your team about it"
        ]
      },
      {
        "id": "ryze-14",
        "phase": "Roams & map",
        "q": "How can you keep Ryze from roaming even though you lose the 1v1?",
        "a": "**Trade with him** to keep him in lane and make you both useless to the play — even though you **lose the trade**. Be careful of his **gank setup with W**.",
        "right": "Trade with him to keep him in lane, even though you lose the trade",
        "wrong": [
          "Shove the wave hard so he has to stay and farm it under tower",
          "Ward his roam paths and wait to match his roam after he leaves",
          "Don't trade with him at all, since losing trades only frees him to roam"
        ]
      },
      {
        "id": "ryze-15",
        "phase": "Mid & late game",
        "q": "When is Ryze at his strongest, and can you win sidelane 1v1s then?",
        "a": "At **2 items**. Even with a lead you likely **won't win sidelane 1v1s** through his **Seraph's shield**.",
        "right": "At 2 items — you likely won't win sidelane 1v1s through Seraph's shield",
        "wrong": [
          "At 1 item — but with a lead you can win sidelane 1v1s against him",
          "At level 6 — and you can still beat him in sidelanes after 2 items",
          "At full build — before that you beat him in sidelanes through his shield"
        ]
      },
      {
        "id": "ryze-16",
        "phase": "Mid & late game",
        "q": "How do you catch Ryze in a sidelane?",
        "a": "He's **vulnerable to your W from fog**, but he can always **ult away** unless your team has **strong CC** to lock him down.",
        "right": "W him from fog — but he ults away unless your team has strong CC",
        "wrong": [
          "Flash onto him in the open — he has no way to escape your combo",
          "E onto him first, since your W is too slow to hit him from fog",
          "Hold your W for after his ult, since you can't hit it on him from fog"
        ]
      },
      {
        "id": "ryze-17",
        "phase": "Mid & late game",
        "q": "How do you play teamfights vs Ryze?",
        "a": "Respect his **CC + burst**, especially with his **Actualizer spike**, and **never go in first**. His weakness is being **outranged**, so play with your team if you have the range advantage.",
        "right": "Never go in first; play with your team if you have a range advantage",
        "wrong": [
          "Go in first and burst him before he can use his CC on your team",
          "Flank him alone, since he's weak once he spends his Actualizer burst",
          "Stay in melee range of him, since his real weakness is short trades up close"
        ]
      },
      {
        "id": "ryze-18",
        "phase": "Game plan",
        "q": "Do you win vs Ryze individually, and what decides the game?",
        "a": "**No** — much like Kassadin, you don't win individually; it **depends on team comps**. You **scale fine**, so don't get desperate if you fail to get a lead. Stay in the game with **good farm**.",
        "right": "No — it depends on team comps; scale with good farm and don't panic",
        "wrong": [
          "Yes — you win lane individually, so snowball it and take risks early",
          "No — and you fall off, so you have to force a lead early to win at all",
          "Yes, so the game is decided by how hard you punish him in lane"
        ]
      },
      {
        "id": "ryze-19",
        "phase": "Game plan",
        "q": "Why can you still kill a high-HP Ryze later on?",
        "a": "His **high health** means your **W and Dusk and Dawn** do a lot of damage when he's low.",
        "right": "His high HP makes your W and Dusk and Dawn damage huge when he's low",
        "wrong": [
          "His Seraph's shield breaks fast, so your burst ignores his HP",
          "His high HP means he can't move quickly, so you hit every Q on him",
          "Your ult heals off his HP, so you can outlast him in long fights"
        ]
      }
    ]
  },
  {
    "id": "orianna",
    "name": "Orianna",
    "ddragon": "Orianna",
    "threat": "Major",
    "cards": [
      {
        "id": "orianna-01",
        "phase": "Level 1",
        "q": "Level 1, Orianna has Bone Plating. Why be careful about E'ing in?",
        "a": "Some Orianna players **start E or even W** to **deny your passive proc** and then **run you down with her strong passive autos**.",
        "right": "She may start E or W to deny your passive and run you down with autos",
        "wrong": [
          "Her Q start bursts you down if you take caster aggro early",
          "Bone Plating fully blocks your Q, so you can never win the trade at level 1",
          "Her ball is always on her level 1, so any E in gets you shielded and slowed"
        ]
      },
      {
        "id": "orianna-02",
        "phase": "Level 1",
        "q": "How can you tell what Orianna started?",
        "a": "**Click on her**: bonus armor/MR means she **started E**. Or wait for her to **place the ball down / bait her into Q'ing you**.",
        "right": "Click on her for bonus armor/MR (E start), or bait her Q / watch the ball",
        "wrong": [
          "Check her mana bar — a lower max mana means she started W instead of Q",
          "Watch her movement speed; a faster Orianna has always started with her W",
          "Wait until level 2, since her first skill is hidden until she levels another"
        ]
      },
      {
        "id": "orianna-03",
        "phase": "Level 1",
        "q": "Level 1: when can you jump on Orianna?",
        "a": "When her **Q is on cooldown**. If she **doesn't have Bone Plating**, E'ing on her level 1 can work very well.",
        "right": "When her Q is on cooldown, or freely if she has no Bone Plating",
        "wrong": [
          "Whenever her ball is sitting on top of her, since her W is weaker up close",
          "Only after she has used her E, because the shield is what denies your trade",
          "Never at level 1 — wait for level 3 so W can follow up"
        ]
      },
      {
        "id": "orianna-04",
        "phase": "Level 1",
        "q": "What's your main level 1 goal vs Orianna?",
        "a": "**Preserve HP** and **proc her Bone Plating with Qs** for level 2.",
        "right": "Preserve HP and proc her Bone Plating with Qs for level 2",
        "wrong": [
          "Force an E trade early to get her low before she hits level 2",
          "Shove the wave hard with Qs to take first level 2 and all-in her",
          "Trade autos with her at melee range while she is busy last-hitting"
        ]
      },
      {
        "id": "orianna-05",
        "phase": "Level 2 & trading",
        "q": "Level 2 vs Orianna: what's your trading plan?",
        "a": "Start trading more. Try to **bait out her QW with E**. Even if you can't get a trade, **dodging her QW** is very worth it for the **mana-to-HP ratio**.",
        "right": "Bait out her QW with E — dodging it is worth it even without a trade",
        "wrong": [
          "Stop trading entirely and farm under tower until you reach level 3 with W",
          "Walk up and trade autos, since her passive is weaker early",
          "Hold your E and just tank her QW, then go in while her abilities are down"
        ]
      },
      {
        "id": "orianna-06",
        "phase": "Level 2 & trading",
        "q": "Orianna took E at level 2. Can you still trade?",
        "a": "**Yes**, if her **ball is far away**. You can still EQ her and even **proc your passive before she can shield** most of the damage. You'll get a feel for the distance with HOB.",
        "right": "Yes, if her ball is far away — EQ and proc passive before she shields",
        "wrong": [
          "No — once she has E, her shield blocks your passive no matter where the ball is",
          "Yes, but only when the ball is on her and her W is down",
          "No — wait until she wastes E on a minion before you ever commit to a trade"
        ]
      },
      {
        "id": "orianna-07",
        "phase": "Level 2 & trading",
        "q": "Where should you position relative to Orianna's ball?",
        "a": "**On the opposite side of where her ball is**, so you have more space to dodge it.",
        "right": "On the opposite side from her ball",
        "wrong": [
          "Right next to her ball to bait her W",
          "Directly behind your own minion wave",
          "In line between Orianna and her ball"
        ]
      },
      {
        "id": "orianna-08",
        "phase": "Level 2 & trading",
        "q": "Should you extend trades vs Orianna early?",
        "a": "**No.** She has **very short cooldowns** and **extremely strong autos** early, so don't extend unless you have **extreme kill pressure**.",
        "right": "No — short cooldowns and strong autos, unless you have extreme kill pressure",
        "wrong": [
          "Yes — her cooldowns are long early, so extended fights favor you heavily",
          "Yes — once she uses her shield she has nothing left to fight back with in lane",
          "No — but only because her jungler will always be nearby to collapse on you"
        ]
      },
      {
        "id": "orianna-09",
        "phase": "Level 2 & trading",
        "q": "What are the best openings to trade with Orianna early?",
        "a": "When she **Q's the ground to set up her next Q**, and when she **wastes her QW** trying to poke you. Otherwise she can EW herself and Q you after. Generally, trade with your **W shield**.",
        "right": "When she Q's the ground to set up, or wastes her QW poking you",
        "wrong": [
          "Right after she uses her E shield on herself to block your incoming poke",
          "When she walks up to last hit, since the ball returns then",
          "Whenever her passive autos are on cooldown and her ball is next to her"
        ]
      },
      {
        "id": "orianna-10",
        "phase": "Mid game",
        "q": "After first reset, and especially levels 7–9, how do you play vs Orianna?",
        "a": "**Push and move.** Her **Q becomes so low cooldown** that she's extremely hard to deal with in lane. **W yourself**, avoid her, make plays with your **jungler and side lanes**, and **E to dodge her poke**.",
        "right": "Push and move — W yourself, avoid her, play with jungle and side lanes",
        "wrong": [
          "Trade aggressively, since her Q gets slower as she levels",
          "Freeze the wave near your tower and look to all-in her when she oversteps",
          "Stay in lane and EQ her on cooldown to deny her farm until your first item"
        ]
      },
      {
        "id": "orianna-11",
        "phase": "Ult interactions",
        "q": "How can you deal with Orianna's ult pullback?",
        "a": "**Buffer it with a well-timed E2.**",
        "right": "Buffer it with a well-timed E2",
        "wrong": [
          "Flash sideways as soon as it starts",
          "Use W on yourself to block it",
          "Walk toward the ball to shorten it"
        ]
      },
      {
        "id": "orianna-12",
        "phase": "Ult interactions",
        "q": "Orianna ults you after a trade to pull you back. What do you need to watch?",
        "a": "Make sure your **ult is in a good position**, so you don't get ulted and then can't ult away. Most of the time it's better to **straight up ult her ult**.",
        "right": "Keep your ult in a good spot — usually just ult her ult",
        "wrong": [
          "Save your ult for after the pull so you can chase her down",
          "Flash out of the ult radius before the shockwave goes off",
          "Never ult in response; your E always dodges the shockwave"
        ]
      },
      {
        "id": "orianna-13",
        "phase": "Ult interactions",
        "q": "You can't fully dodge Orianna's R. What can you do?",
        "a": "**Dodge forward with your E into her ball**, so you don't get pulled back.",
        "right": "Dodge forward with E into her ball so you don't get pulled back",
        "wrong": [
          "E backwards away from the ball so you stay out of the shockwave range",
          "Use your W shield on yourself to become immune to the pull",
          "Stand still and take it, then Flash back toward your side of the lane"
        ]
      },
      {
        "id": "orianna-14",
        "phase": "Side lane",
        "q": "Can Orianna beat you 1v1 in a side lane?",
        "a": "**Yes**, if she has **Seraph's/Mercs/Phase Rush**, as long as you don't flank her or she pokes you first. **Flank her** and play to **hit and run**.",
        "right": "Yes, with Seraph's/Mercs/Phase Rush — flank her and hit and run",
        "wrong": [
          "No — her damage falls off, so just fight her head on",
          "No — she can never match you 1v1, so take extended auto battles with her",
          "Yes, but only before her first item, so fight face to face"
        ]
      }
    ]
  },
  {
    "id": "leblanc",
    "name": "LeBlanc",
    "ddragon": "Leblanc",
    "threat": "Major",
    "cards": [
      {
        "id": "leblanc-01",
        "phase": "Level 1 & early",
        "q": "How hard is LeBlanc for Ekko overall?",
        "a": "**Very tricky early game**, but once you get through it, it **isn't as bad** as most Ekko players think.",
        "right": "Very tricky early, but not as bad as most think once you get through it",
        "wrong": [
          "Easy early, but she outscales you badly once she gets her first item done",
          "Unplayable all game — she wins every phase, so dodge or ban her if you can",
          "Even early, but much worse than most think once she hits level 6 and roams"
        ]
      },
      {
        "id": "leblanc-02",
        "phase": "Level 1 & early",
        "q": "What's your level 1 plan vs LeBlanc?",
        "a": "Try to **bait her W**, **E back**, then **E2 onto her** while she's following.",
        "right": "Bait her W, E back, then E2 onto her while she follows",
        "wrong": [
          "E onto her immediately at level 1, before she has the chance to W",
          "Start Q and shove the wave into her, then trade after she W's",
          "Stand behind your wave and avoid trading at all until level 3"
        ]
      },
      {
        "id": "leblanc-03",
        "phase": "Level 1 & early",
        "q": "Level 1, you know LeBlanc started E or Q. Do you go in?",
        "a": "**No.** It's **extremely risky** to go in. Just **respect** her.",
        "right": "No — it's extremely risky, just respect her",
        "wrong": [
          "Yes — without W she has no way to escape you",
          "Yes — she can't trade back without her W yet",
          "Yes, but only if you took Hail of Blades for it"
        ]
      },
      {
        "id": "leblanc-04",
        "phase": "Trading",
        "q": "What's the main goal in every trade vs LeBlanc?",
        "a": "**Never give her a trade** where she can **hit her W damage or proc her Q crit**.",
        "right": "Never let her hit her W damage or proc her Q crit",
        "wrong": [
          "Always trade first so she uses her E before her W",
          "Bait out her chain, then all-in her once it misses",
          "Make every trade long so your passive proc outvalues her"
        ]
      },
      {
        "id": "leblanc-05",
        "phase": "Trading",
        "q": "How should you use your E vs LeBlanc, and why?",
        "a": "**Reactively**, most of the time. Her **W cooldown is a lot longer than your E**, so this buys you time to trade while her W or E is down, or to push the wave without getting killed.",
        "right": "Reactively — her W cooldown is much longer than your E",
        "wrong": [
          "Proactively — your E cooldown is much longer than her W",
          "Proactively — jump in first so she must burn W to escape",
          "Save it for her chain only, since that's her only real threat"
        ]
      },
      {
        "id": "leblanc-06",
        "phase": "Trading",
        "q": "Where should you stand vs LeBlanc in lane?",
        "a": "**Inside your minions**, so she can't **W and then E you** as easily.",
        "right": "Inside your minions, so she can't W then E you as easily",
        "wrong": [
          "Behind your minions, out of range so her Q can't reach you",
          "Outside your wave, so her chain isn't blocked by any minions",
          "In the side brush, so she can't see you to set up W into E"
        ]
      },
      {
        "id": "leblanc-07",
        "phase": "Trading",
        "q": "Her W is down. What's the skillchecky trade?",
        "a": "**EQ at her**, **bait her E**, **proc your passive with HOB**, then **run out**.",
        "right": "EQ at her, bait her E, proc passive with HOB, then run out",
        "wrong": [
          "EQ at her, then stay in and auto her down while her W is down",
          "Wait for her E first, then EQ and run out without a passive proc",
          "Walk up, Q her through the wave, then E away before she can chain"
        ]
      },
      {
        "id": "leblanc-08",
        "phase": "Trading",
        "q": "Should you go for that EQ-bait trade at level 1?",
        "a": "**Usually not.** It's **extremely flip** and usually not worth the risk. If she **hits her E** on you, **your game is over**.",
        "right": "Usually not — it's extremely flip, and if her E hits you the game is over",
        "wrong": [
          "Usually yes — it's your strongest level 1 window and she can't punish it",
          "Yes — her E is too slow to hit you at level 1, so the trade is basically free",
          "Only with Bone Plating, which makes her E damage too small to matter"
        ]
      },
      {
        "id": "leblanc-09",
        "phase": "Trading",
        "q": "You get an HP lead on LeBlanc early. What should you do?",
        "a": "**Abuse her longer cooldowns.** Otherwise her trades are a lot stronger.",
        "right": "Abuse her longer cooldowns",
        "wrong": [
          "Play safe and wait for misplays",
          "Freeze and wait for level 6",
          "Roam to spread the lead early"
        ]
      },
      {
        "id": "leblanc-10",
        "phase": "Trading",
        "q": "LeBlanc W's away from you. Can you still proc your passive?",
        "a": "**Yes, with Hail of Blades**, if you **buffer your autos correctly**.",
        "right": "Yes — with HOB, if you buffer your autos correctly",
        "wrong": [
          "No — the W dash always takes her out of your auto range",
          "No — her W resets your passive stacks as she dashes away",
          "Yes — but only with your Q return, never with HOB autos"
        ]
      },
      {
        "id": "leblanc-11",
        "phase": "Laning plan",
        "q": "What's the best way to play the laning phase vs LeBlanc?",
        "a": "**Q the wave while her cooldowns are down** and **play for recalls** to avoid her strong laning phase.",
        "right": "Q the wave while her cooldowns are down and play for recalls",
        "wrong": [
          "Shove every wave and roam constantly to escape her strong lane",
          "Freeze near your tower and trade with her whenever she walks up",
          "Look for all-ins at every level, since her laning is weak early"
        ]
      },
      {
        "id": "leblanc-12",
        "phase": "Laning plan",
        "q": "Who else do you need to watch vs LeBlanc?",
        "a": "**Her jungler.** Her **gank setup is extremely high**.",
        "right": "Her jungler — her gank setup is extremely high",
        "wrong": [
          "Her support — she roams bot and brings them mid",
          "Nobody — she has no real setup for her jungler",
          "Her ADC — she leaves lane early to roam bot side"
        ]
      },
      {
        "id": "leblanc-13",
        "phase": "Laning plan",
        "q": "After level 7, can you Q the wave by W'ing yourself like vs most champions?",
        "a": "**Be careful.** LeBlanc can take very nasty trades with her **short cooldown ult** to poke you out, or worst case hit her **double chain**, and then your **ult won't take you back or heal you enough** if you're slightly low.",
        "right": "Be careful — her short-cooldown ult or double chain can kill you through your ult",
        "wrong": [
          "Yes — her ult has a long cooldown, so she can't punish you for W'ing yourself",
          "Yes — even if she lands a double chain, your ult will heal you back to safety",
          "Yes — she can't hit her chain through your W shield, so it's completely safe to do"
        ]
      },
      {
        "id": "leblanc-14",
        "phase": "Ult & chain",
        "q": "LeBlanc connects her chain on you. What do you do?",
        "a": "Consider **ulting out immediately**. Her root goes **through your untargetability**, so try to **break the chain with the blink part**.",
        "right": "Ult out immediately and break the chain with the blink part",
        "wrong": [
          "E2 onto her, since your untargetability will break the chain for you",
          "Walk out of the chain range before it roots you, then fight back",
          "Hold your ult until the root lands, then ult to heal the damage back"
        ]
      },
      {
        "id": "leblanc-15",
        "phase": "Ult & chain",
        "q": "LeBlanc W's away and you chase her. Where do you put your W?",
        "a": "On her **return spots**, for **vision** and so you can **ult back on her** if she returns to them.",
        "right": "On her W return spots, for vision and to ult back on her",
        "wrong": [
          "Directly on her, to slow her before she can return with W",
          "Behind yourself, so you can shield when she turns to fight",
          "On her W landing spot, to stun her as soon as the dash lands"
        ]
      },
      {
        "id": "leblanc-16",
        "phase": "Ult & chain",
        "q": "How can you tell which LeBlanc is the real one after her passive?",
        "a": "Pay attention to **how many passive stacks** you had on her, or whether you **already procced your passive** on her.",
        "right": "Track your passive stacks on her, or whether you already procced it",
        "wrong": [
          "Check the health bars — the real one always has a bit less HP than the clone",
          "Watch which one walks away — the clone always runs straight toward you",
          "Look at the name tag — the clone's shows up in a different color than hers"
        ]
      },
      {
        "id": "leblanc-17",
        "phase": "Items",
        "q": "When does the LeBlanc matchup start getting easier?",
        "a": "Once you get some HP with **Kindlegem** and work your way to **Dusk and Dawn**. It gets easier and easier.",
        "right": "Once you get HP from Kindlegem and work toward Dusk and Dawn",
        "wrong": [
          "Once you hit level 6, since your ult can always heal her burst back",
          "Once you finish Zhonya's, since stasis lets you dodge her full combo",
          "It never gets easier — she outscales you more the longer the game goes"
        ]
      },
      {
        "id": "leblanc-18",
        "phase": "Items",
        "q": "You've finished Dusk and Dawn. How do you trade with LeBlanc?",
        "a": "You can **permanently look to trade** with her as long as you know it's a **1v1**. **W for the shield** and **run out with passive**.",
        "right": "Trade with her constantly in a 1v1 — W for the shield, run out with passive",
        "wrong": [
          "Only trade when she misses her chain — save W for chasing her down instead",
          "Avoid trading in lane and just push to roam, since she still outtrades you",
          "Trade constantly, but hold W for engage and run out with your E instead"
        ]
      },
      {
        "id": "leblanc-19",
        "phase": "Items",
        "q": "What's a useful Dusk and Dawn interaction vs a low LeBlanc?",
        "a": "You can **connect it through her passive** when she gets low, which surprises a lot of LeBlanc players who think they're safe.",
        "right": "You can connect it through her passive when she's low",
        "wrong": [
          "Her passive blocks it, so wait until the clone fades first",
          "It only procs on her clone, so use it to find the real one",
          "It resets your E when she's low, so you can chase her W"
        ]
      }
    ]
  },
  {
    "id": "sylas",
    "name": "Sylas",
    "ddragon": "Sylas",
    "threat": "Major",
    "cards": [
      {
        "id": "sylas-01",
        "phase": "Level 1 & early",
        "q": "It's level 1 vs Sylas. Where do you stand, and when do you put your first skill point in?",
        "a": "Walk up **ahead of the wave** and **hold your skill point**. Wait to see what Sylas does before choosing an ability.",
        "right": "Walk up ahead of the wave and hold your skill point",
        "wrong": [
          "Stay behind your wave and level Q first so you can shove",
          "Level W right away and wait behind your minions for him",
          "Walk up ahead of the wave and level E to dash on him first"
        ]
      },
      {
        "id": "sylas-02",
        "phase": "Level 1 & early",
        "q": "Level 1, Sylas uses E on you. What do you level, and how do you win the trade?",
        "a": "Level **E**. Use it to **dodge his E2**, and use your **minions to block it**. That's how you out-trade him.",
        "right": "Level E, dodge his E2 and use minions to block it",
        "wrong": [
          "Level W, stand still and take his E2 for the shield",
          "Level Q, back off out of his range and poke him from there",
          "Level Q and fight him in the open, ignoring your minions"
        ]
      },
      {
        "id": "sylas-03",
        "phase": "Level 1 & early",
        "q": "What's the one thing that loses you the early game vs Sylas?",
        "a": "**Getting hit by his E.** Avoid it at any cost. It's the only way to lose early.",
        "right": "Getting hit by his E",
        "wrong": [
          "Missing your first Q",
          "Letting him hit level 2",
          "Losing your Bone Plating"
        ]
      },
      {
        "id": "sylas-04",
        "phase": "Level 1 & early",
        "q": "Sylas doesn't E into you and has Bone Plating. What do you do?",
        "a": "**Poke the Bone Plating off** while **staying inside your wave**.",
        "right": "Poke the Bone Plating off while staying inside your wave",
        "wrong": [
          "All-in him right away with Ignite before his E comes back",
          "Ignore the Bone Plating and farm safely under your tower",
          "E onto him to force his E out, then trade outside the wave"
        ]
      },
      {
        "id": "sylas-05",
        "phase": "Level 1 & early",
        "q": "Sylas uses E on you. What's your exact combo?",
        "a": "**Q → auto (→ auto) → then E to dodge his E2.**",
        "right": "Q → auto (→ auto) → E to dodge his E2",
        "wrong": [
          "E → Q → auto straight away to beat his E2",
          "W → E → Q to stun him before his E2 lands",
          "Q → auto → auto, then walk back from his E2"
        ]
      },
      {
        "id": "sylas-06",
        "phase": "No E window",
        "q": "How long is Sylas's E cooldown, and why does that matter?",
        "a": "**13 seconds.** Your Q is only **9 seconds**, so you can often fit in a full **auto → Q → auto** trade while his E is down.",
        "right": "13s — your Q is 9s, so you get an auto-Q-auto trade while it's down",
        "wrong": [
          "9s — the same as your Q, so trades always come out even for both",
          "18s — but you should still wait for your W before trading him",
          "6s — shorter than your Q, so you should never trade into him at all"
        ]
      },
      {
        "id": "sylas-07",
        "phase": "No E window",
        "q": "Sylas just used E. How do you punish it?",
        "a": "**Zone him off the minions** by standing on them, and trade with **auto → Q → auto** while it's down.",
        "right": "Zone him off minions by standing on them, look for auto-Q-auto",
        "wrong": [
          "Back off from the minions and wait for your jungler to arrive",
          "Shove the wave under his tower quickly and recall while it's down",
          "Hard all-in him with Ignite every time, ignoring the minions"
        ]
      },
      {
        "id": "sylas-08",
        "phase": "No E window",
        "q": "Is it worth E+Q-ing onto Sylas if that forces him to use E to escape?",
        "a": "**Yes.** Forcing out his **13-second E** opens a punish window.",
        "right": "Yes — burning his 13s E opens a punish window",
        "wrong": [
          "No — it wastes your E and leaves you with no escape",
          "No — only do it once you reach level 6 and have ult",
          "Only if Ignite is up, otherwise his E wins the trade"
        ]
      },
      {
        "id": "sylas-09",
        "phase": "When to E",
        "q": "Sylas has his E up. Should you E onto him?",
        "a": "**Almost never.** He can **dodge your Q and trade back**.",
        "right": "Almost never — he dodges your Q and trades back",
        "wrong": [
          "Yes, always — it's your strongest trade into him",
          "Only at level 1, since he can't trade back then",
          "Yes, as long as your Bone Plating is still up"
        ]
      },
      {
        "id": "sylas-10",
        "phase": "When to E",
        "q": "When is it OK to E+Q onto Sylas? (4 situations)",
        "a": "1. He's **going for CS**.\n2. You have an **HP advantage**.\n3. You can keep it a **short trade with your W shield**.\n4. You hit **level 2 or 3 first**.",
        "right": "He's going for CS, you have an HP lead, a short W-shield trade, or you hit lv2–3 first",
        "wrong": [
          "Your Q is off cooldown, he's below 30% HP, he just hit level 6, or you have Ignite",
          "He has his E up, you're behind on HP, it's a long extended trade, or he hits lv2 first",
          "He's under his tower, your jungler is near, it's a long all-in, or you both hit lv6"
        ]
      },
      {
        "id": "sylas-11",
        "phase": "Kill windows",
        "q": "Levels 1–3: Sylas E's into you while he's a bit chunked and on your side of the lane. What can you do?",
        "a": "**Ignite his W healing** and run him down over **2 rotations** of your abilities.",
        "right": "Ignite his W healing and run him down over 2 rotations",
        "wrong": [
          "Back off — his W heal will always win him the extended trade",
          "Wait until level 6 and then all-in him with your ult instead",
          "Save Ignite for later and just keep poking him with Q"
        ]
      },
      {
        "id": "sylas-12",
        "phase": "Kill windows",
        "q": "Do most Sylas players expect Ekko's early kill pressure?",
        "a": "**No.** Ekko has **insane early kill pressure**, and most Sylas players don't expect it and will trade with you anyway.",
        "right": "No — Ekko has insane early kill pressure most Sylas don't respect",
        "wrong": [
          "Yes — and Sylas out-trades Ekko at levels 1–3 anyway, so it's fine",
          "Only if you take Electrocute, otherwise Ekko has no kill pressure",
          "No — but Ekko has no real kill pressure until his first back"
        ]
      },
      {
        "id": "sylas-13",
        "phase": "Lv5 – mid game",
        "q": "You solo-killed Sylas early and it's now level 5+. Do you keep fighting?",
        "a": "**No.** After level 5 he **always out-stats you**. Respect his trades and **let the wave come to you**.",
        "right": "No — he out-stats you after lv5, respect trades and let the wave come",
        "wrong": [
          "Yes, keep diving him — your early lead snowballs past level 5",
          "Yes, as long as Ignite is up you still out-stat him after lv5",
          "Only fight when your Q is up, then let the wave come to you"
        ]
      },
      {
        "id": "sylas-14",
        "phase": "Lv5 – mid game",
        "q": "What happens if Sylas lands a full trade on you after level 5?",
        "a": "He can **dive you on his next rotation**.",
        "right": "He can dive you on his next rotation",
        "wrong": [
          "Nothing — Ekko out-sustains him",
          "He has to recall to heal it back",
          "He loses priority and has to back off"
        ]
      },
      {
        "id": "sylas-15",
        "phase": "Lv5 – mid game",
        "q": "Why is it fine to just play safe vs Sylas?",
        "a": "He's **very gankable**.",
        "right": "He is very gankable",
        "wrong": [
          "He has poor waveclear",
          "He falls off after six",
          "He can't roam well"
        ]
      },
      {
        "id": "sylas-16",
        "phase": "Lv5 – mid game",
        "q": "How should you treat your Ignite cooldown, even when ahead?",
        "a": "**Play around it**, and use it to **transition to Dusk and Dawn**.",
        "right": "Play around its cooldown and use it to transition to Dusk and Dawn",
        "wrong": [
          "Use it on cooldown for every kill attempt, since you're already ahead",
          "Save it for teamfights only and don't factor its cooldown into lane",
          "Ignore its cooldown and keep fighting him until Dusk and Dawn"
        ]
      },
      {
        "id": "sylas-17",
        "phase": "Lv5 – mid game",
        "q": "At what levels is Sylas strongest, and what should you play for then?",
        "a": "**Levels 9–13**, which is mid game. He'll out-trade you even with Dusk and Dawn. Play for **2v2/3v3/5v5 fights** where he can't take your ult, and **abuse your better waveclear**.",
        "right": "Lv9–13 — play 2v2/3v3/5v5 where he can't take your ult, abuse waveclear",
        "wrong": [
          "Lv1–3 — play safe early, then take 1v1 fights with him mid game",
          "Late game — so end before 25 minutes and force 1v1s in side lanes",
          "Lv6 only — fight him 1v1 once his ult is on cooldown, then farm"
        ]
      },
      {
        "id": "sylas-18",
        "phase": "Lv5 – mid game",
        "q": "Post level 7, what's your general lane plan?",
        "a": "**Push and avoid him.** Ekko has **much better waveclear**.",
        "right": "Push and avoid him — you have better waveclear",
        "wrong": [
          "Freeze the wave near your tower and wait for him",
          "Look for 1v1 trades — you out-trade him in lane",
          "Roam every wave and give up farm to find kills"
        ]
      },
      {
        "id": "sylas-19",
        "phase": "Ult interactions",
        "q": "Sylas randomly steals your ult. How do you feel about it, and what do you do?",
        "a": "**Be happy.** Let the stolen ult **run out**, because it gives him a **really long cooldown**.",
        "right": "Be happy — let it run out, it'll have a really long cooldown",
        "wrong": [
          "Be worried — fight him right away before he can use it on you",
          "Be worried — recall and wait until your own ult comes back up",
          "Be happy — use your own ult right away to cancel out his copy"
        ]
      },
      {
        "id": "sylas-20",
        "phase": "Ult interactions",
        "q": "What's the rule of thumb when Sylas has your ult?",
        "a": "You **NEVER** win against him while he has it.",
        "right": "You never win against Sylas while he has your ult",
        "wrong": [
          "Fight him — your ult is weaker in his hands than yours",
          "You can win as long as you've already bought Zhonya's",
          "You win the fight if you land your E on him first"
        ]
      },
      {
        "id": "sylas-21",
        "phase": "Ult interactions",
        "q": "Your team is about to kill Sylas. Where do you position?",
        "a": "**Move away** so he **can't take your ult**.",
        "right": "Move away so he can't take your ult",
        "wrong": [
          "Stay close to proc passive and finish him",
          "Ult in early to help secure the kill",
          "Flash onto him to block his escape"
        ]
      },
      {
        "id": "sylas-22",
        "phase": "Ult interactions",
        "q": "Sylas is going to steal your ult during a dive. What's the trick to deny it?",
        "a": "**Use your own ult** and time its **untargetable part** to dodge his steal.",
        "right": "Use your ult and time its untargetability to dodge the steal",
        "wrong": [
          "Flash away from him the moment he starts casting his steal",
          "Hold your ult until he uses his, then ult to cancel it out",
          "Stun him with W first so he can't steal your ult at all"
        ]
      },
      {
        "id": "sylas-23",
        "phase": "Ult interactions",
        "q": "When can you start winning 1v1 vs Sylas, and how?",
        "a": "At **3 items**. **Trade your ult for his ult**, then go in again.",
        "right": "At 3 items — trade your ult for his ult, then go again",
        "wrong": [
          "At 1 item — once you have Dusk and Dawn, just all-in him",
          "Never — he always wins 1v1, even when you have 3 items",
          "At level 6 — trade ults early and finish him with Ignite"
        ]
      },
      {
        "id": "sylas-24",
        "phase": "Game plan",
        "q": "What's a consistent way to beat the average Sylas player?",
        "a": "Play for **10 CS per minute and teamfights**. Most Sylas players aren't mains and fight constantly, and the champion is **very hard to play well in teamfights**.",
        "right": "Play for 10 CS/min and teamfights — most Sylas players aren't mains",
        "wrong": [
          "Fight him every single wave — most Sylas players can't trade well",
          "Roam bot every wave — most Sylas players can't follow your roams",
          "Freeze the wave and deny his CS — he can't farm safely against you"
        ]
      },
      {
        "id": "sylas-25",
        "phase": "Game plan",
        "q": "Sylas took Electrocute instead of Conqueror. What changes?",
        "a": "You can **beat him in a side lane once you have Dusk and Dawn**.",
        "right": "You can beat him in a side lane after Dusk and Dawn",
        "wrong": [
          "He's stronger early, so play safe for the whole game",
          "Nothing changes — he still wins side lanes all game",
          "Take Electrocute too and fight him before Dusk and Dawn"
        ]
      }
    ]
  },
  {
    "id": "akshan",
    "name": "Akshan",
    "ddragon": "Akshan",
    "threat": "Major",
    "cards": [
      {
        "id": "akshan-01",
        "phase": "Level 1 & early",
        "q": "Start of the game vs Akshan: you want to walk into the jungle (e.g. to ward the triangle). What should you be worried about?",
        "a": "Don't walk into **risky jungle positions** at level 1. Depending on the angle, his **E can take almost your entire HP bar**.",
        "right": "His E can take almost your entire HP bar from the right angle",
        "wrong": [
          "His Q roots you if it hits you inside a jungle brush or a wall",
          "He can invade with his jungler at 1:00 and take your buff",
          "His passive makes him invisible whenever he enters jungle brush"
        ]
      },
      {
        "id": "akshan-02",
        "phase": "Level 1 & early",
        "q": "Level 1, Akshan has Bone Plating. How do you play?",
        "a": "**Respect him** and never let him auto you, or his E connects for more damage, a passive proc and a shield. **Farm safely with Q** and fish to **proc his Bone Plating**.",
        "right": "Respect him, farm safely with Q and fish to proc his Bone Plating",
        "wrong": [
          "Jump on him right away with HOB before he gets a single auto off",
          "Shove hard with Q and trade on the crash while his E is on cooldown",
          "Ignore the Bone Plating and trade normally, since it only blocks a bit"
        ]
      },
      {
        "id": "akshan-03",
        "phase": "Level 1 & early",
        "q": "Level 1, no Bone Plating. When do you win the level 1 vs Akshan?",
        "a": "Only if he **E's into your casters** and you can **walk out** after. Most Akshans will start Q in that case.",
        "right": "Only if he E's into your casters and you can walk out",
        "wrong": [
          "Always — he's squishy enough without the Bone Plating",
          "Only if you start W and land the stun on him early",
          "Only if he misses his first Q on you or on the wave"
        ]
      },
      {
        "id": "akshan-04",
        "phase": "Trading",
        "q": "Why is your Hail of Blades cooldown so important vs Akshan?",
        "a": "More than in any other matchup, play with your **HOB cooldown**. Otherwise if you jump on him he can **proc his shield or E away**.",
        "right": "Without HOB he can proc his shield or E away",
        "wrong": [
          "Without HOB his Bone Plating blocks your passive",
          "HOB is the only way you can out-damage his Q",
          "Without HOB his passive autos kill you first"
        ]
      },
      {
        "id": "akshan-05",
        "phase": "Trading",
        "q": "Level 2 vs Akshan. When can you look for a trade?",
        "a": "If he has **wasted Q**, has **no Bone Plating**, or **used his E**. An even trade while his Bone Plating is down gives you **insane kill pressure** while his E is down.",
        "right": "When he wasted Q, has no Bone Plating, or used E",
        "wrong": [
          "Only when he has all spells up and walks forward",
          "Only after he hits level 3 and wastes his E dash",
          "Whenever your own Q is up, regardless of his spells"
        ]
      },
      {
        "id": "akshan-06",
        "phase": "Trading",
        "q": "Should you EQ at Akshan?",
        "a": "**Usually not**, unless you're sure you can hit. His **passive MS and E** make Q hard to hit and you're in big trouble if you miss. **E2-Q-auto** or **E2-auto-Q** is safer and more reliable.",
        "right": "Usually not — E2-Q-auto or E2-auto-Q is safer",
        "wrong": [
          "Yes — EQ is always your safest and most reliable trade",
          "Yes, but only from max range so he can't swing away",
          "Usually not — W first, then EQ once he's stunned"
        ]
      },
      {
        "id": "akshan-07",
        "phase": "Trading",
        "q": "Your shorter cooldowns are back. What's the combo that stops Akshan from E-ing out?",
        "a": "**Q → Flash → auto, then E at him.** You **bodyblock his E** so he can't escape.",
        "right": "Q, Flash, auto, then E at him to bodyblock his E",
        "wrong": [
          "E, Flash, then Q to catch him in the middle of his dash",
          "W first, wait for the stun to land, then EQ onto him",
          "Flash, E, then Q to close the gap before he can react"
        ]
      },
      {
        "id": "akshan-08",
        "phase": "Trading",
        "q": "All of Akshan's spells and his passive are up. How do you trade?",
        "a": "**Only trade with your W shield.**",
        "right": "Only with your W shield",
        "wrong": [
          "With EQ from max range",
          "With HOB and an Ignite",
          "Not at all until level 6"
        ]
      },
      {
        "id": "akshan-09",
        "phase": "Mid game",
        "q": "How should you treat Akshan in fights and on the map?",
        "a": "**Always focus him** so he doesn't get **resets and revives**. He can **follow your roams and match your waveclear**, so **ping your team back** if you think he's roaming.",
        "right": "Focus him in fights, and ping hard when he might roam",
        "wrong": [
          "Ignore him in fights, since his damage is low until late",
          "Let him roam freely — he can't match your waveclear mid",
          "Focus his carries first and leave him for the very last"
        ]
      },
      {
        "id": "akshan-10",
        "phase": "Mid game",
        "q": "After Dusk and Dawn, how do you trade with Akshan?",
        "a": "Go for **short trades, then kite him out**. His upfront damage is extremely high once he has **1-2 items**.",
        "right": "Short trades, then kite him out",
        "wrong": [
          "Long extended trades with your W up",
          "All-in him whenever your HOB is up",
          "Avoid trading at all until 3 items"
        ]
      },
      {
        "id": "akshan-11",
        "phase": "Game plan",
        "q": "What's your overall game plan vs Akshan in solo queue?",
        "a": "Most players go for **flippy plays and overroam**. Keep it **consistent** and you'll be fine, unless he's on **Phantasm**.",
        "right": "Stay consistent — he often overroams; be wary if he's on Phantasm",
        "wrong": [
          "Copy his roams every time he leaves, since he usually wins the race there",
          "Force early dives with your jungler, since he is weak before first item",
          "Play for late game — his value falls off hard after twenty minutes"
        ]
      }
    ]
  },
  {
    "id": "zoe",
    "name": "Zoe",
    "ddragon": "Zoe",
    "threat": "Major",
    "cards": [
      {
        "id": "zoe-01",
        "phase": "Level 1 & early",
        "q": "How dangerous is Zoe early?",
        "a": "The **hardest matchup in the early levels**. She has insane kill pressure — **one bubble usually kills you 100-0**. Never underestimate her damage.",
        "right": "Hardest early matchup — one bubble usually kills you 100-0",
        "wrong": [
          "Fairly easy early — her bubble needs Ignite to actually kill you",
          "Even early, since her real kill pressure starts at 6",
          "Weak early, unless she happens to be running Ignite"
        ]
      },
      {
        "id": "zoe-02",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Zoe. Where do you stand and what do you watch?",
        "a": "**Stand next to your wave** and watch **where Zoe comes out of fog** — many Zoes throw a Q from fog level 1 to get push.",
        "right": "Next to your wave, watching where she comes out of fog",
        "wrong": [
          "Far behind your wave, out of Q range, watching her wave",
          "In the side brush, watching for a chance to ambush her",
          "Ahead of your wave, watching her to zone her off CS"
        ]
      },
      {
        "id": "zoe-03",
        "phase": "Level 1 & early",
        "q": "Zoe throws a level 1 Q at the wave and doesn't splash you. What do you do?",
        "a": "**Get into position to punish her Q cooldown.**",
        "right": "Get into position to punish her Q cooldown",
        "wrong": [
          "Back off, she'll land the next Q on you",
          "Shove the wave to match her early push",
          "Wait for her E to come out before moving"
        ]
      },
      {
        "id": "zoe-04",
        "phase": "Level 1 & early",
        "q": "Zoe uses her Q trying to hit you at level 1. Can you E onto her?",
        "a": "**Yes**, but be very careful and **react to it** so **no part of it hits you**. If it does, she procs **Electrocute** and out-trades you hard while you can't farm.",
        "right": "Yes, but react so no part of her Q hits you",
        "wrong": [
          "No, never E onto her at level 1 at all",
          "Yes, even if it hits you, you win the trade",
          "Only after she has also used her E on you"
        ]
      },
      {
        "id": "zoe-05",
        "phase": "Level 1 & early",
        "q": "Zoe doesn't show a spell at level 1. Do you E onto her?",
        "a": "**NEVER** — she will **hard win the trade if she E's you**.",
        "right": "Never — she hard wins the trade if she E's you",
        "wrong": [
          "Yes — she has no spell up to answer your trade",
          "Yes, but only when you also have Ignite ready",
          "Only if she's standing right next to her wave"
        ]
      },
      {
        "id": "zoe-06",
        "phase": "Level 1 & early",
        "q": "What's the usual early plan vs Zoe?",
        "a": "**Start Q** to just farm, get a **good base** and **slowly outscale** her.",
        "right": "Start Q to farm, get a good base and slowly outscale her",
        "wrong": [
          "Start E and fight her hard for level 2 priority in lane",
          "Start W and look for an early kill before her first back",
          "Start Q, then roam at level 3 to get ahead on the map"
        ]
      },
      {
        "id": "zoe-07",
        "phase": "Trading",
        "q": "Should you EQ at Zoe while her E is up?",
        "a": "**Extremely risky** — not even worth baiting it unless you can **guarantee your W stun**. Only do it with **minions in front of you** or if you can **E2 away to a minion** after she uses it.",
        "right": "Very risky — only with minions in front or an E2 escape to a minion",
        "wrong": [
          "Yes — it's the safest way to bait out her E, even in an open lane",
          "Yes, as long as your W is on cooldown so she can't predict it",
          "Only if she's at full HP, since then she won't expect you to go in"
        ]
      },
      {
        "id": "zoe-08",
        "phase": "Trading",
        "q": "When should you usually trade with Zoe?",
        "a": "**Once her E is down** — or use that time to **push and get good bases / fog into the enemy jungle**.",
        "right": "Once her E is down, or use that time to push and fog into jungle",
        "wrong": [
          "When her Q is down, even if her E is still up and ready to use",
          "Right after she hits level 6, since her ult leaves her exposed",
          "Whenever your Q lands on her, no matter which spells she has up"
        ]
      },
      {
        "id": "zoe-09",
        "phase": "Skirmishes",
        "q": "Should you fight early skirmishes vs Zoe?",
        "a": "Only if you have **stronger champs in jungle/support** or **good setup** — she's extremely strong in skirmishes because she picks up your teammates' **summoner spells**.",
        "right": "Only with stronger jungle/support or good setup",
        "wrong": [
          "Always — she's weak in skirmishes without lane",
          "Never — no matter what your jungle and support play",
          "Only once you have your ult available to escape"
        ]
      },
      {
        "id": "zoe-10",
        "phase": "Skirmishes",
        "q": "Zoe picked up a bubble like Ignite, Barrier or even Titanic Hydra. What do you do?",
        "a": "**Respect her W and don't trade** — the MS and W damage she gets is too high.",
        "right": "Respect her W and don't trade with her",
        "wrong": [
          "All-in her before she can use it on you",
          "Ignore it, it only lasts a few seconds",
          "Trade right away to make her waste it"
        ]
      },
      {
        "id": "zoe-11",
        "phase": "Mid & late game",
        "q": "After level 7, how do you play the lane vs Zoe?",
        "a": "**W yourself**, **bait her E** and **hold your E** for when she contests push. **Constantly fog to your strong side**, avoid **walking next to walls**, and think about where she can E you from — one E loses you control of the whole map.",
        "right": "W yourself, bait her E, hold your E for her contest and fog to strong side",
        "wrong": [
          "W her directly, use your E to shove first, and stay hugging walls to stay safe",
          "Use E early to dodge her Q, then shove and stay visible in lane",
          "Stay in lane and farm without fogging, saving W for her bubble"
        ]
      },
      {
        "id": "zoe-12",
        "phase": "Mid & late game",
        "q": "How does Zoe do in sidelane later on?",
        "a": "She can do **almost nothing to match Ekko**, so **going even is extremely good**. She's very vulnerable to **flanks and ganks**.",
        "right": "Almost nothing vs Ekko — going even is great; she's flankable and gankable",
        "wrong": [
          "She dominates sidelane with her range, so going even is a loss for you",
          "She's even in sidelane, decided purely by who has more items built",
          "She's only weak in sidelane until she has Mercs, then she wins it"
        ]
      },
      {
        "id": "zoe-13",
        "phase": "Ult interactions",
        "q": "What's the most important mechanic in this matchup?",
        "a": "Timing **E2 to follow her R**. If she **ults forward**, **W her spot**, **hold your E** for any bubble and **follow her with E2** for a massive trade.",
        "right": "Timing E2 to follow her R — W her spot, hold E for bubble, follow with E2",
        "wrong": [
          "Dodging every Q with E1 — save E2 for after her bubble and never follow her R",
          "Flashing over her bubble — then E onto her as soon as she uses R",
          "Stunning her with W before she ults, then E2 right on top of her"
        ]
      },
      {
        "id": "zoe-14",
        "phase": "Runes & items",
        "q": "When should you consider Mercury's Treads vs Zoe?",
        "a": "If you get a **good opportunity** to get Mercs, you can **almost ignore her E** later in sidelane and **statcheck her with Dusk and Dawn**.",
        "right": "When the chance comes — you can almost ignore her E and statcheck her",
        "wrong": [
          "Never — they do nothing against her E, so build damage instead",
          "Only as your first back rush, before any of your damage items",
          "Only when she builds Titanic Hydra, since that's her main threat"
        ]
      }
    ]
  },
  {
    "id": "qiyana",
    "name": "Qiyana",
    "ddragon": "Qiyana",
    "threat": "Major",
    "cards": [
      {
        "id": "qiyana-01",
        "phase": "Level 1–2",
        "q": "What's your overall plan for levels 1–2 vs Qiyana?",
        "a": "**Abuse her weak level 1–2 at all costs.**",
        "right": "Abuse her weak level 1–2 at all costs",
        "wrong": [
          "Play safe and farm until you hit level 6",
          "Let her push and wait for your jungler",
          "Hold back until she wastes her W cooldown"
        ]
      },
      {
        "id": "qiyana-02",
        "phase": "Level 1–2",
        "q": "Level 1: Qiyana walks up and contests you instead of AFK farming. What do you do?",
        "a": "**Start E into her.** Most Qiyanas AFK level 1, but if she contests you it's very good to E start on her.",
        "right": "Start E into her",
        "wrong": [
          "Start Q to poke her",
          "Back off and just farm",
          "Start W to zone her"
        ]
      },
      {
        "id": "qiyana-03",
        "phase": "Level 1–2",
        "q": "During your Hail of Blades trade, Qiyana W's away. How do you still get your passive?",
        "a": "**Kite forward longer** to proc your passive.",
        "right": "Kite forward longer to proc your passive",
        "wrong": [
          "Kite back right away and reset the trade",
          "Flash after her to land the third hit",
          "Stop the trade and let your passive drop"
        ]
      },
      {
        "id": "qiyana-04",
        "phase": "Level 1–2",
        "q": "During your Hail of Blades trade, Qiyana kites forward and W's into you. What must you do?",
        "a": "On the **last Hail of Blades auto, kite back** and run away with your passive so she **doesn't proc Electrocute**. If she gets it, that's a winning trade for her.",
        "right": "Kite back on the last HOB auto and run so she can't proc Electrocute",
        "wrong": [
          "Keep kiting forward so you finish all HOB autos and proc your passive",
          "Stand and fight it out, since your HOB burst outdamages her Electrocute",
          "Flash away immediately before the first HOB auto so she can't reach you"
        ]
      },
      {
        "id": "qiyana-05",
        "phase": "Level 1–2",
        "q": "You hit level 2 first. What do you do, even if Qiyana stays all the way back?",
        "a": "**Walk up a lot and trade with her again.** Even if she stays back, it's fine to just get an **EQ Sudden Impact + Scorch proc**.",
        "right": "Walk up and trade again, at least for an EQ Sudden Impact + Scorch proc",
        "wrong": [
          "Hold back and farm, since she stays back and there's nothing to gain",
          "Shove the wave and back to buy your first item with the level lead",
          "Walk under her tower and all-in her, since level 2 first guarantees a kill"
        ]
      },
      {
        "id": "qiyana-06",
        "phase": "Level 1–2",
        "q": "You're still full HP and can proc your passive on Qiyana, but it means taking a tower shot. Worth it?",
        "a": "**Yes.** If you're still full HP, it's worth taking **one tower shot** if it means you can proc your passive.",
        "right": "Yes, one tower shot is worth it if you get your passive",
        "wrong": [
          "No, tower shots early are never worth it for just a passive proc",
          "No, only if you can also kill her, otherwise back off",
          "Yes, and you can take three or four shots as long as it procs"
        ]
      },
      {
        "id": "qiyana-07",
        "phase": "Waves & level 3",
        "q": "Why is the second wave so important vs Qiyana, and what do you do with it?",
        "a": "Make sure it **crashes cleanly** so the **third wave is in the middle**. Otherwise she gets **level 3 first**, has a **longer lane to run you down** on, and farms more safely.",
        "right": "Crash it cleanly so wave 3 is in the middle, or she gets lv3 first",
        "wrong": [
          "Freeze it on your side so she has to walk up and you can punish her",
          "Let it slow push to her so you can dive her with the bigger wave at 3",
          "Skip it and roam, since the second wave doesn't affect level 3 timings"
        ]
      },
      {
        "id": "qiyana-08",
        "phase": "Waves & level 3",
        "q": "Qiyana hits level 3. How careful should you be about trading?",
        "a": "**Extremely careful**, unless you have a **high HP advantage**. Her all-in ranges at level 3, especially with **Conqueror**, are extremely high if she gets to **cycle both her Qs**.",
        "right": "Extremely careful unless you have a big HP lead; her lv3 all-in is huge",
        "wrong": [
          "Not very — her level 3 is weak until she gets her ult at level 6",
          "Only careful if she has Electrocute; with Conqueror she's weak at 3",
          "Not very — her level 3 all-in is short range, so you can trade freely at 3"
        ]
      },
      {
        "id": "qiyana-09",
        "phase": "Waves & level 3",
        "q": "Qiyana lines herself up with a minion. What is she likely about to do?",
        "a": "**E through the minion, then Q W Q** you for poke or an all-in. Watch which minion she can dash through, **just like vs Yasuo**.",
        "right": "E through the minion and Q W Q you for poke or an all-in",
        "wrong": [
          "Use the minion to block your Q while she farms the wave safely",
          "Ult you off the minion, since minions count as terrain for her stun",
          "Auto the minion to reset her W and hide behind the wave"
        ]
      },
      {
        "id": "qiyana-10",
        "phase": "Trading after level 3",
        "q": "How do the trading patterns look after level 3, and how do you deal with it?",
        "a": "They become **extremely unfavourable** for you **all the way until Dusk and Dawn**, so you have to **punish her mistakes**.",
        "right": "Unfavourable until Dusk and Dawn, so punish her mistakes",
        "wrong": [
          "Favourable for you, since she runs out of mana after level 3",
          "Even until level 6, so just trade whenever your HOB is up",
          "Unfavourable forever, so give up lane and play for the map"
        ]
      },
      {
        "id": "qiyana-11",
        "phase": "Trading after level 3",
        "q": "Qiyana JUST used her W. What do you do?",
        "a": "**Trade on her** to force out her **grass/ice element** for an even trade. Don't let her pick up W and fist you after, unless you're already in a losing position.",
        "right": "Trade on her to force her grass/ice element for an even trade",
        "wrong": [
          "Back off and wait, since her W makes her untargetable for a while",
          "All-in her right away, since she has no elements left to use",
          "Let her pick up W first, then trade once she's used that element"
        ]
      },
      {
        "id": "qiyana-12",
        "phase": "Trading after level 3",
        "q": "Qiyana EQ's into you. How do you punish it?",
        "a": "**Instantly Q her during her E animation.** It locks her in a straight line for a moment, **just like Fizz Q**.",
        "right": "Instantly Q her during her E animation, it locks her in a line",
        "wrong": [
          "Wait for her to finish the dash, then W where she lands to stun",
          "E away from her during the dash so her Q can't reach you",
          "Flash behind her as she dashes so her Q whiffs past you"
        ]
      },
      {
        "id": "qiyana-13",
        "phase": "Trading after level 3",
        "q": "Qiyana W's away and Q's you for an Electrocute proc. You're already forced to fight back. What do you do?",
        "a": "**Walk forward to fish for an auto**, then **E onto her** for the passive proc and **run**. Only do this if you're already forced to fight back. If you can, don't let her EQ onto you with grass in the first place.",
        "right": "Walk forward for an auto, then E onto her for passive and run",
        "wrong": [
          "Back off right away and wait for her Electrocute to go on cooldown",
          "E onto her right away and stay to fight until one of you dies",
          "W where she lands and hold your E to dodge her next Q"
        ]
      },
      {
        "id": "qiyana-14",
        "phase": "Trading after level 3",
        "q": "Qiyana goes for her EQ auto-aim combo from max range. Can you dodge it?",
        "a": "**Yes.** You can dodge it with **your E and good timing** if she does it at max range.",
        "right": "Yes, with your E and good timing",
        "wrong": [
          "No, it auto-aims so it always hits",
          "Yes, but only with Flash, not E",
          "No, at max range it's even faster"
        ]
      },
      {
        "id": "qiyana-15",
        "phase": "Trading after level 3",
        "q": "Qiyana has bought her dirk. How do you trade now?",
        "a": "**Never jump onto her in a long lane**, even with your W shield. Wait for the **wave to be on your side**, punish her **wasting her grass Q or W cooldown**, and only trade with **your W up** unless she wastes them.",
        "right": "Never jump in a long lane; wait for the wave on your side and punish wasted cds",
        "wrong": [
          "Jump on her freely as long as your W shield is up, even in a long lane",
          "Trade into her whenever HOB is up, since dirk doesn't change her trades",
          "Jump in freely once your W shield is up, even if the lane is long and pushed"
        ]
      },
      {
        "id": "qiyana-16",
        "phase": "Ult interactions",
        "q": "Qiyana ults you from medium–long range. What can you do?",
        "a": "**Ult just before you get stunned into the wall**, even though it says you are knocked up. You can use this to **bait Qiyanas into diving you**, but you need to know the range well.",
        "right": "Ult just before the wall stun lands, even though you're knocked up",
        "wrong": [
          "Nothing — you can't use any abilities while knocked up by her ult",
          "Flash away the instant you're knocked up so you miss the wall",
          "Use your E toward the wall to break the stun before it hits you"
        ]
      },
      {
        "id": "qiyana-17",
        "phase": "Ult interactions",
        "q": "Qiyana tries to ult you away from her. How do you stick to her?",
        "a": "**Buffer through her ult's knockup with your E2** if you time it well.",
        "right": "Buffer through the knockup with your E2",
        "wrong": [
          "Flash forward the instant she casts it",
          "Ult back to her once you've been knocked",
          "Walk around it, since the knockup is slow"
        ]
      },
      {
        "id": "qiyana-18",
        "phase": "Ult interactions",
        "q": "Besides walls, what else can stun you with Qiyana's ult?",
        "a": "**River and bush terrain** also stun you.",
        "right": "River and bush terrain",
        "wrong": [
          "Minions and enemy wards",
          "Allied champions and pets",
          "Jungle camps and minions"
        ]
      },
      {
        "id": "qiyana-19",
        "phase": "Scaling & teamfights",
        "q": "How does Dusk and Dawn change trades vs Qiyana?",
        "a": "You can **trade into her grass Q effortlessly and kite out**, because you can **proc your passive with just EQ**.",
        "right": "You can trade into her grass Q and kite out, passive procs with just EQ",
        "wrong": [
          "It doesn't — she still wins every trade until you hit two items",
          "You can all-in her under tower, since the heal makes you unkillable",
          "You can now fight her in long trades since it removes her grass stealth"
        ]
      },
      {
        "id": "qiyana-20",
        "phase": "Scaling & teamfights",
        "q": "What do you watch out for vs Qiyana in teamfights?",
        "a": "Be **extremely careful of her CC and burst**. If Qiyana is **ahead of you**, she'll **100–0 you through CC** with little counterplay.",
        "right": "Her CC and burst; if she's ahead she 100–0s you through CC",
        "wrong": [
          "Her poke; she slowly whittles you down from range before fights",
          "Her sustain; she heals through the whole fight if left alone",
          "Nothing much — she falls off and has little impact in teamfights"
        ]
      }
    ]
  },
  {
    "id": "aurora",
    "name": "Aurora",
    "ddragon": "Aurora",
    "threat": "Major",
    "cards": [
      {
        "id": "aurora-01",
        "phase": "Level 1 & early",
        "q": "What is the Aurora matchup all about?",
        "a": "**Dodging and baiting her Qs**, from level 1 onwards.",
        "right": "Dodging and baiting her Qs",
        "wrong": [
          "Out-pushing her waves early",
          "Landing your W stun on her",
          "Tracking her ult cooldowns"
        ]
      },
      {
        "id": "aurora-02",
        "phase": "Level 1 & early",
        "q": "Levels 1-2 vs Aurora. When should you trade?",
        "a": "**Let her push** and **only trade if her Q is down**. If she wasted Q and has **no Bone Plating**, you already have a very favorable trade.",
        "right": "Let her push and only trade when her Q is down",
        "wrong": [
          "Shove the wave fast and trade whenever her W is down",
          "Trade on every last hit she takes, regardless of her Q",
          "Jump on her level 1 before she can put her Q points in"
        ]
      },
      {
        "id": "aurora-03",
        "phase": "Level 1 & early",
        "q": "Aurora wins the skillcheck and lands a Q-auto-Q2 Electrocute trade on you early. What now?",
        "a": "**Stop trading.** Play to keep enough HP to **push and base for Doran's Ring / Dark Seal**. Her early burst is high, treat her like a **less extreme LeBlanc**.",
        "right": "Stop trading, keep HP to push and base for Doran's Ring/Dark Seal",
        "wrong": [
          "Keep trading — her burst drops off fast, so she can't follow up a second time",
          "Go all-in now while her Q is down and Ignite is up",
          "Freeze the wave at your tower and wait for your jungler to come and gank her"
        ]
      },
      {
        "id": "aurora-04",
        "phase": "Trading",
        "q": "After level 3, when can you trade with Aurora?",
        "a": "**Only when your W is up.** If you EQ her and she **W's after you connect**, she can deny your passive. **Don't predict her W** too much — just **play for the shield**.",
        "right": "Only when your W is up — play for the shield, don't predict her W",
        "wrong": [
          "Whenever she uses W, since predicting her W is the main way to win trades",
          "Any time her E is down — her W can't deny passive then",
          "Only after level 6, once your ult lets you reset any trade she wins on you"
        ]
      },
      {
        "id": "aurora-05",
        "phase": "Trading",
        "q": "When should you all-in Aurora?",
        "a": "Only if you're **much stronger** and **hit a W on your side of the lane**. Her **Q does more damage the lower you are** and she's strong in extended trades.",
        "right": "Only if you're much stronger and hit a W on your side",
        "wrong": [
          "Whenever her Q is down, since she has no damage without it",
          "Once she is low, because her Q does less damage to low targets",
          "As soon as you hit level 3, since she is weak in long trades"
        ]
      },
      {
        "id": "aurora-06",
        "phase": "Trading",
        "q": "Aurora Ws away. How can you track her?",
        "a": "Use your **Scorch proc** to see where she's going after her W.",
        "right": "Use your Scorch proc to see where she goes",
        "wrong": [
          "Throw Q into fog to reveal where she lands",
          "Place W where she started to catch her exit",
          "Watch her minion aggro to see where she is"
        ]
      },
      {
        "id": "aurora-07",
        "phase": "Mid game",
        "q": "How do you play levels 5-7 vs Aurora?",
        "a": "She's **very strong with her Q points**. **Only trade with your W** to buy space to farm, or **push and base** while baiting her Qs. If you need to **E defensively, do it**, especially if she combos with E.",
        "right": "Only trade with W, push and base, and E defensively if needed",
        "wrong": [
          "Trade on cooldown with EQ, since her Q points are still weak at these levels",
          "Hold E for offense only — never use it defensively or you lose your trades",
          "Freeze under tower and don't trade until level 9"
        ]
      },
      {
        "id": "aurora-08",
        "phase": "Mid game",
        "q": "How does Aurora usually catch you in sidelane, and how do you avoid it?",
        "a": "She **Ws in fog**, then **combos you out of invis**. Be careful approaching a new wave and keep your **fingers ready on E**. Getting chunked like this is the only way you lose sidelane later.",
        "right": "She Ws in fog to combo you — approach waves with E ready",
        "wrong": [
          "She ults from max range — always hold Flash when walking to a wave",
          "She waits under tower for you — never push past the river in sidelane",
          "She roams with her E — ward the raptor pit at all times"
        ]
      },
      {
        "id": "aurora-09",
        "phase": "Ult interactions",
        "q": "Aurora wants to ult out. Where do you put your W?",
        "a": "On the **other end of where her ult will take her**, to cut it off.",
        "right": "On the other end of where her ult takes her",
        "wrong": [
          "Right on top of her before the ult starts",
          "On your own position to secure the shield",
          "Halfway along the path her ult will take"
        ]
      },
      {
        "id": "aurora-10",
        "phase": "Game plan",
        "q": "Who wins early and who scales vs Aurora?",
        "a": "She's **strong early**, so you shouldn't expect to win it, but you **hard outscale her once you have Dusk and Dawn**.",
        "right": "She's stronger early, you hard outscale with Dusk and Dawn",
        "wrong": [
          "You win early, but she outscales you once she finishes her items",
          "You're both even early, and she scales better into the late game",
          "You win early and stay ahead, she never outscales you"
        ]
      }
    ]
  },
  {
    "id": "diana",
    "name": "Diana",
    "ddragon": "Diana",
    "threat": "Major",
    "cards": [
      {
        "id": "diana-01",
        "phase": "Level 1 & early",
        "q": "Diana took Phase Rush. What does that mean for trades?",
        "a": "She can go for **short trades you can't trade back on**, and she **still has her W shield**.",
        "right": "She takes short trades you can't trade back on, and keeps her W shield",
        "wrong": [
          "She has to give up her W shield, so long trades favor you instead now",
          "She can't take short trades, so you can freely trade back every time",
          "She gets much more burst but loses her W shield, so you win long trades"
        ]
      },
      {
        "id": "diana-02",
        "phase": "Level 1 & early",
        "q": "Diana took Electrocute. What does that mean?",
        "a": "She has **a lot more damage than you**.",
        "right": "She has a lot more damage than you",
        "wrong": [
          "She has a lot less damage than you",
          "You out-damage her in every trade",
          "Her damage is even with yours early"
        ]
      },
      {
        "id": "diana-03",
        "phase": "Level 1 & early",
        "q": "Level 1: Diana doesn't show any spell for you to punish. What do you do?",
        "a": "**Poke her Bone Plating away.**",
        "right": "Poke her Bone Plating away",
        "wrong": [
          "E onto her and all-in her",
          "Stay back and just farm it",
          "Freeze and wait for level 2"
        ]
      },
      {
        "id": "diana-04",
        "phase": "Level 1 & early",
        "q": "Diana tries to Q you and the wave at the same time. How do you dodge it?",
        "a": "**Stand next to your minions** and **dodge her Q inwards**. Its hitbox is much larger at **max range**, especially if she **curves** it.",
        "right": "Stand next to your minions and dodge inwards",
        "wrong": [
          "Stand behind your minions and dodge outwards",
          "Stand far from your minions and dodge to the side",
          "Stay at her max Q range, where the hitbox is smallest"
        ]
      },
      {
        "id": "diana-05",
        "phase": "Level 1 & early",
        "q": "You're sure you can dodge Diana's Q with your E. Should you?",
        "a": "**Yes.** You'll take a **very good trade** like this.",
        "right": "Yes — you'll take a very good trade like this",
        "wrong": [
          "No — save E to escape her follow-up combo",
          "No — she just W shields it and wins the trade",
          "Only if she has already used her W shield first"
        ]
      },
      {
        "id": "diana-06",
        "phase": "Level 1 & early",
        "q": "Level 1: Diana started Q. Who wins trades?",
        "a": "**You do**, with **either E or Q start**.",
        "right": "You do, with either E or Q start",
        "wrong": [
          "She does, no matter what you start",
          "You do, but only if you start E",
          "She does, unless you start E first"
        ]
      },
      {
        "id": "diana-07",
        "phase": "Trading",
        "q": "Diana has every spell up. Should you jump into her?",
        "a": "**No**, she massively wins every trade. **Capitalize when she uses W**, otherwise never give her range to **QE onto you**, and later only trade with your **W shield** up.",
        "right": "No — wait for her W, and later only trade with your W shield",
        "wrong": [
          "Yes — jump in before she has time to QE onto you and trade",
          "No — wait for her Q to go down, then all-in her through the shield",
          "Yes — your E outranges her QE, so you win if you go first"
        ]
      },
      {
        "id": "diana-08",
        "phase": "Trading",
        "q": "What should you know about Diana's W shield?",
        "a": "It **refreshes every time she hits an orb**.",
        "right": "It refreshes every time she hits an orb",
        "wrong": [
          "It refreshes each time she lands her Q",
          "It doesn't refresh — it lasts one hit only",
          "It refreshes every time she uses her E"
        ]
      },
      {
        "id": "diana-09",
        "phase": "Kill windows",
        "q": "What is Diana's main weakness, and how do you exploit it?",
        "a": "She's **very committal** and **immobile defensively**, so it's easy to **hit W's on her from fog**, in lane and in teamfights.",
        "right": "Committal and immobile — easy to hit W's on her from fog",
        "wrong": [
          "Very squishy — easy to burst her before she reaches level 6",
          "Weak waveclear — easy to freeze the wave and zone her from CS",
          "Low range — easy to out-poke her with your Q before every trade"
        ]
      },
      {
        "id": "diana-10",
        "phase": "Kill windows",
        "q": "Diana has messed up her wave. What does that mean?",
        "a": "She's a **very easy kill for your jungler**. The same is true in **side lane**.",
        "right": "She's a very easy kill for your jungler — in lane and side lane",
        "wrong": [
          "She'll back immediately, so shove and take her plates before she returns",
          "She's an easy kill for you 1v1, but only while the wave is in mid lane",
          "Nothing much — she can just W shield and clear the next wave anyway"
        ]
      },
      {
        "id": "diana-11",
        "phase": "Game plan",
        "q": "How does the Diana matchup scale?",
        "a": "She'll **statcheck you 1v1 up to 2–3 items**, but you're **a lot more useful and safe** in both side lane and teamfights.",
        "right": "She statchecks you 1v1 to 2–3 items, but you're more useful and safe",
        "wrong": [
          "You statcheck her 1v1 to 2–3 items, but she's more useful in fights",
          "She statchecks you all game, and she's also more useful in teamfights",
          "You beat her 1v1 early, but she outscales and is safer in side lane"
        ]
      }
    ]
  },
  {
    "id": "jayce",
    "name": "Jayce",
    "ddragon": "Jayce",
    "threat": "Major",
    "cards": [
      {
        "id": "jayce-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Jayce. What must you never do?",
        "a": "**Never Q the whole wave.** He'll **proxy you** and beat you up: jump in with hammer, auto, swap to ranged, auto, and eventually Q.",
        "right": "Never Q the whole wave, or he'll proxy you",
        "wrong": [
          "Never E onto a minion, or he'll punish you",
          "Never level W first, or he'll out-trade you",
          "Never walk past your casters, or he'll poke you"
        ]
      },
      {
        "id": "jayce-02",
        "phase": "Level 1 & early",
        "q": "Why does Jayce's rune matter so much?",
        "a": "He plays around his keystones very well. **Grasp**: very tanky and hard to kill. **Phase Rush / First Strike**: more scaling. **Conqueror**: good in extended trades. **Electrocute**: full burst mode.",
        "right": "Grasp is tanky, Phase Rush/First Strike scale, Conq extends, Electrocute bursts",
        "wrong": [
          "Grasp bursts, Electrocute is tanky, Conqueror scales, Phase Rush extends trades",
          "Every keystone plays the same on Jayce, so you can safely ignore his rune page",
          "Phase Rush is tanky, Grasp bursts, Electrocute extends, Conqueror scales late"
        ]
      },
      {
        "id": "jayce-03",
        "phase": "Trading",
        "q": "What's the most important thing to know about Jayce's hammer Q?",
        "a": "Its **splash damage is very big next to minions**, but it has **extremely low range** alone. **Bait the hammer Q, then E to the side** to dodge it.",
        "right": "Big splash near minions but low range — bait it and E to the side",
        "wrong": [
          "Long range but tiny splash — so stand directly behind your minions",
          "It can't hit you while you're next to minions, so hug the wave",
          "Low splash but huge range — so never bait it, just walk back out"
        ]
      },
      {
        "id": "jayce-04",
        "phase": "Trading",
        "q": "Jayce is in hammer form with all spells up. Can you jump on him?",
        "a": "**Never.** He's **very tanky**, can **hammer E you away** (denying passive), then chase you down with **MS and auto reset from cannon W**.",
        "right": "Never — he knocks you away and chases you down",
        "wrong": [
          "Yes — hammer form has no range, so you win",
          "Yes, as long as you dodge his hammer Q first",
          "Only if you have Bone Plating up to absorb it"
        ]
      },
      {
        "id": "jayce-05",
        "phase": "Trading",
        "q": "When is Jayce at his weakest?",
        "a": "**Right when he transforms to cannon.** He can't switch back to hammer to E you away, and he's very squishy.",
        "right": "Right when he transforms to cannon form",
        "wrong": [
          "Right when he transforms to hammer form",
          "Right after he uses his cannon W boost",
          "When he's standing next to his minions"
        ]
      },
      {
        "id": "jayce-06",
        "phase": "Trading",
        "q": "How do Jayce's cooldowns shape your trading early?",
        "a": "His **hammer Q and E have very long cooldowns** early. **Trade again after baiting them out** with your E, or with a good W trade later. If you jump on him while he has **everything up**, he outtrades you heavily.",
        "right": "Hammer Q and E are long — trade again after baiting them out",
        "wrong": [
          "They're short, so only ever trade with him once per wave",
          "Trade while he has everything up, before he can use them",
          "They don't matter — just trade on your own HOB cooldown"
        ]
      },
      {
        "id": "jayce-07",
        "phase": "Trading",
        "q": "Level 2 vs Jayce. When can he deny your passive, and when should you trade?",
        "a": "He can only deny your passive with **hammer E**. **Trade if he can't switch forms.**",
        "right": "Only with hammer E — trade when he can't switch forms",
        "wrong": [
          "With cannon Q — trade only when it's on cooldown",
          "He can't at level 2, so trade whenever you want to",
          "With hammer Q — trade right after he uses it on the wave"
        ]
      },
      {
        "id": "jayce-08",
        "phase": "Trading",
        "q": "Jayce Qs into you and you dodge it. What can you do?",
        "a": "Try **baiting his E** by walking into his **melee range** and reacting with **E2 to buffer the knockback**. Trading on his Q cooldown is also completely fine.",
        "right": "Bait his E in melee and buffer the knockback with E2",
        "wrong": [
          "Back off and wait — trading on his Q cooldown always loses",
          "Flash in immediately before he can swap forms",
          "W yourself and wait for him to come in to you"
        ]
      },
      {
        "id": "jayce-09",
        "phase": "Mid game",
        "q": "How does the lane look after your first base vs Jayce?",
        "a": "You're **weaker in lane**, but **much stronger in skirmishes** with your jungler. He's very **gankable/squishy without Phase Rush or Grasp**, and he **can't match your waveclear** to follow roams if you get tempo.",
        "right": "Weaker in lane, but stronger in skirmishes and he can't follow roams",
        "wrong": [
          "Stronger in lane, but weaker in skirmishes, so avoid roaming with him",
          "Weaker everywhere until three items, so just farm and wait",
          "Even in lane, so ignore skirmishes and wait for teamfights"
        ]
      },
      {
        "id": "jayce-10",
        "phase": "Mid game",
        "q": "Which form should you deal your damage into, and which should you respect?",
        "a": "**Damage him in cannon form**, **respect him in hammer form**. His **bonus MR** in hammer makes your damage very low.",
        "right": "Hit him in cannon form, respect hammer form's bonus MR",
        "wrong": [
          "Hit him in hammer form, respect cannon form's bonus MR",
          "Form doesn't matter — only his cooldowns change your damage",
          "Hit him right after he swaps to hammer, before his MR kicks in"
        ]
      },
      {
        "id": "jayce-11",
        "phase": "Mid game",
        "q": "How should you play vs Jayce in a sidelane?",
        "a": "**Never facecheck him** — he has enough burst to **force your R** before you can retaliate. Don't underestimate his damage; **ult early if you have to**, because his **E is an execute and CC**, so ulting late is very hard.",
        "right": "Never facecheck, and ult early if needed — his E executes and CCs",
        "wrong": [
          "Facecheck freely — he has no burst in a sidelane without minions",
          "Hold your R until the last moment to bait his E execute out first",
          "Dive him under tower whenever he's in hammer form for a quick kill"
        ]
      }
    ]
  },
  {
    "id": "kennen",
    "name": "Kennen",
    "ddragon": "Kennen",
    "threat": "Major",
    "cards": [
      {
        "id": "kennen-01",
        "phase": "Early game",
        "q": "How strong is Kennen early, and what do you respect?",
        "a": "**Extremely strong** early with **Doran's Blade + Electrocute**. Respect his **insane kill ranges**.",
        "right": "Extremely strong with Doran's Blade + Electrocute; respect his kill range",
        "wrong": [
          "Weak early with Doran's Ring; you can trade on him freely before level 6",
          "Only strong after level 6 — before that his kill range is very short",
          "Strong only on Phase Rush; with Electrocute you can trade on him freely"
        ]
      },
      {
        "id": "kennen-02",
        "phase": "Early game",
        "q": "What are Kennen's two main ways to deny your passive?",
        "a": "**Stunning you** and **E'ing away**.",
        "right": "Stunning you and E'ing away",
        "wrong": [
          "Shielding and healing himself",
          "Blinding you and slowing you",
          "Ulting you and walking away"
        ]
      },
      {
        "id": "kennen-03",
        "phase": "Early game",
        "q": "Kennen has his Q up. Should you E into him?",
        "a": "**Never.** He'll **AA Q and then W** you for the stun.",
        "right": "Never, he'll AA Q then W you for the stun",
        "wrong": [
          "Yes, his Q can't hit you while you're dashing",
          "Yes, if you have HOB the proc beats his stun",
          "Only at level 1, before he has W for the stun"
        ]
      },
      {
        "id": "kennen-04",
        "phase": "Trading",
        "q": "When can you EQ at Kennen and proc your passive?",
        "a": "When he's **going for a last hit without Q up**, or **early levels before he has all his spells**.",
        "right": "When he last hits without Q up, or early before he has all spells",
        "wrong": [
          "Whenever he uses his E, since he can't stun you while he's in it",
          "Whenever your own W is down, so he doesn't expect the trade",
          "Only after you hit level 6 and can ult out if the trade goes wrong"
        ]
      },
      {
        "id": "kennen-05",
        "phase": "Trading",
        "q": "Kennen has his spells up and you EQ at him. What happens?",
        "a": "He'll **E away**, and even without stunning you he can **space you** with it. You **lose the trade if you miss Q**, which is very hard to hit into his high MS.",
        "right": "He E's away and spaces you; you lose if you miss Q",
        "wrong": [
          "You win — he can't escape once your Q has slowed him",
          "He stuns you, but your passive still wins you the trade",
          "He has to burn Flash to survive, so you win the trade"
        ]
      },
      {
        "id": "kennen-06",
        "phase": "Trading",
        "q": "When is it OK to trade with Kennen?",
        "a": "If he **wastes his Q**, or his **auto animation isn't on you** while you have your **W shield**. That way a missed EQ doesn't get you punished too much.",
        "right": "If he wastes Q, or his auto isn't on you while you have W shield",
        "wrong": [
          "Whenever your E is up, since a missed EQ doesn't really get punished",
          "Whenever he has his E up, so he wastes it dodging your Q and stays",
          "Only when he's below half HP and his Electrocute is on cooldown"
        ]
      },
      {
        "id": "kennen-07",
        "phase": "Game plan",
        "q": "What's your pre-6 plan vs Kennen?",
        "a": "Play for your **waveclear**, your **stronger skirmishes** and **roaming**.",
        "right": "Play for waveclear, stronger skirmishes and roaming",
        "wrong": [
          "Look for solo kills on him every time you come back",
          "Freeze the wave near your tower and zone him off it",
          "Trade on him every time his Q goes on cooldown"
        ]
      },
      {
        "id": "kennen-08",
        "phase": "Game plan",
        "q": "Where's your main advantage over Kennen later?",
        "a": "Your **better waveclear** and that you **massively outscale him in sidelane**: **Dusk and Dawn** lets you proc your passive through his stun and E.",
        "right": "Waveclear and outscaling in sidelane; Dusk and Dawn beats his denial",
        "wrong": [
          "Teamfights, where his ult is weak and your ult rewinds all of his damage",
          "Early skirmishes before level 3, since he hasn't got his stun yet",
          "Your ult — it fully counters his ult in every fight later on"
        ]
      },
      {
        "id": "kennen-09",
        "phase": "Game plan",
        "q": "What do most people not know about Kennen's ult?",
        "a": "He gets **bonus resistances while ulting**, so **don't overestimate your damage**.",
        "right": "He gets bonus resistances while ulting; don't overestimate your damage",
        "wrong": [
          "It can't hit you while you're dashing, so E through it to avoid the stun",
          "It doesn't stun you if you have your W shield up when it hits",
          "It deals no damage to shielded targets, so W yourself before engaging"
        ]
      }
    ]
  },
  {
    "id": "viktor",
    "name": "Viktor",
    "ddragon": "Viktor",
    "threat": "Even",
    "cards": [
      {
        "id": "viktor-01",
        "phase": "Level 1 & early",
        "q": "What's the most important thing in the Viktor matchup?",
        "a": "**Don't trade into his Q shield.** He's the strongest 1v1 laning mage and often takes **Bone Plating** too.",
        "right": "Never trade into his Q shield",
        "wrong": [
          "Always dodge his E laser first",
          "Never let him hit level 2 first",
          "Always save Flash for his ult"
        ]
      },
      {
        "id": "viktor-02",
        "phase": "Level 1 & early",
        "q": "You're going for CS vs Viktor. What do you avoid?",
        "a": "Don't give him **Q + auto**. Taking **only the Q part is completely fine**.",
        "right": "Giving him Q + auto — taking just the Q is fine",
        "wrong": [
          "Taking any Q damage — even the Q alone is bad",
          "Letting him E the wave — his laser zones you",
          "Standing behind minions — his autos hit harder"
        ]
      },
      {
        "id": "viktor-03",
        "phase": "Level 1 & early",
        "q": "When should you E onto Viktor early?",
        "a": "Only if he **stands past your wave** and will **take caster aggro**.",
        "right": "Only if he stands past your wave and takes caster aggro",
        "wrong": [
          "Whenever his Q is on cooldown at level 1, wherever he stands",
          "As soon as the wave arrives at level 1, before he can Q you",
          "Only when he walks up to last hit a cannon minion in his wave"
        ]
      },
      {
        "id": "viktor-04",
        "phase": "Level 1 & early",
        "q": "What's your primary early goal vs Viktor?",
        "a": "**Play for the first reset** without getting zoned off too much CS — with chances to trade if you **poke his Bone Plating** and trade **when his Q shield runs out**.",
        "right": "Play for first reset without losing too much CS",
        "wrong": [
          "Kill him before level 3, while his Q shield is weak",
          "Roam at level 2 to get ahead before he can scale",
          "Freeze the wave and deny his XP until first item"
        ]
      },
      {
        "id": "viktor-05",
        "phase": "Trading",
        "q": "Should you trade a lot early vs Viktor?",
        "a": "**Yes**, it's fine to make it **volatile** to **desync his Q shield** with your combo. But if you get **poked too much** before you can trade, **adapt and play for your first base**.",
        "right": "Yes, to desync his Q shield — unless poked, then play for first base",
        "wrong": [
          "No — never trade before first item, just farm safely until base",
          "Yes, always — keep trading even when he's poked you down low",
          "Only after he's used his ult, since that's when his shield is down"
        ]
      },
      {
        "id": "viktor-06",
        "phase": "Trading",
        "q": "How do you bait Viktor's Q shield?",
        "a": "Let him **Q you when you're forced to CS**, **space his auto range**, then **combo him immediately when the shield runs out**.",
        "right": "Take his Q while CSing, space his auto, combo when the shield ends",
        "wrong": [
          "E onto him right as he Qs you, so you trade before the shield is up",
          "Wait for him to Q the wave first, then go in while his shield is up",
          "Use W first to stun him, then combo through the shield right away"
        ]
      },
      {
        "id": "viktor-07",
        "phase": "Trading",
        "q": "Can you trade with Viktor without Hail of Blades up?",
        "a": "**Yes**, as long as he **doesn't have his Q up** for the shield.",
        "right": "Yes, as long as his Q isn't up for the shield",
        "wrong": [
          "No, you need Hail of Blades for every trade",
          "Only if your W is also up to shield you first",
          "Only once he's dropped under half of his HP"
        ]
      },
      {
        "id": "viktor-08",
        "phase": "Trading",
        "q": "Can Viktor's W deny your passive?",
        "a": "**Never**, as long as you have **Hail of Blades**.",
        "right": "Never, as long as you have Hail of Blades",
        "wrong": [
          "Yes, always — so avoid his W area entirely",
          "Only if you stay in it for the full duration",
          "Only after he has upgraded it with Hexcore"
        ]
      },
      {
        "id": "viktor-09",
        "phase": "Trading",
        "q": "Viktor goes for an ROA build with Ruby Crystals. What do you do?",
        "a": "**Stop trying to play your lane** pretty early. **E his E** if you can and **trade HP for push** while **W'ing yourself**.",
        "right": "Stop playing lane early — E his E, trade HP for push and W yourself",
        "wrong": [
          "All-in him early before his ROA stacks up and he scales out of reach",
          "Keep trading hard every wave, since he's squishy with ROA and Rubies",
          "Rush Mercury's Treads and keep fighting him 1v1 in lane for push"
        ]
      },
      {
        "id": "viktor-10",
        "phase": "Map & skirmishes",
        "q": "How do you beat Viktor around the map?",
        "a": "His **waveclear is bad until E upgrade**, and he's **much weaker in skirmishes** — look for **2v2s and 3v3s with your jungler** ASAP. Trading blindly only helps him **keep you in lane**.",
        "right": "Look for 2v2s and 3v3s with your jungler — he's weak in skirmishes",
        "wrong": [
          "Keep trading 1v1 to keep him stuck in lane — he can't skirmish then",
          "Wait for him to roam and match it, since his waveclear is strong",
          "Farm until you have two items, then fight him 1v1 in the mid lane"
        ]
      },
      {
        "id": "viktor-11",
        "phase": "Mid & late game",
        "q": "Viktor ults you when you're low. What matters?",
        "a": "Be careful of his **R burst when low** — otherwise you can **always run out of it** if you can **proc your passive**.",
        "right": "Respect his R burst when low — otherwise run out once you proc passive",
        "wrong": [
          "Stay in it and fight — his R barely deals damage, even when you're low on HP",
          "You can never escape his ult, so Flash out the moment he casts it",
          "Stand inside it and ult back, since your ult heals more than R deals"
        ]
      },
      {
        "id": "viktor-12",
        "phase": "Mid & late game",
        "q": "How do you deal with a tanky Viktor in sidelane?",
        "a": "He's strong in sidelane if he can **kite you with Qs** and his shield is still strong, but he's **extremely immobile** — **playing to gank him** is safer if you can't beat him 1v1.",
        "right": "Play to gank him — he's very immobile",
        "wrong": [
          "1v1 him — he's always weak in sidelane",
          "Ignore him and group mid with your team",
          "Wait for his ult to go down, then dive"
        ]
      }
    ]
  },
  {
    "id": "lissandra",
    "name": "Lissandra",
    "ddragon": "Lissandra",
    "threat": "Even",
    "cards": [
      {
        "id": "lissandra-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Lissandra. What do you start?",
        "a": "If she **starts Q**, **E start** and get a good trade. If not, **start Q** and aim to hit **the minions and her**.",
        "right": "If she starts Q, start E and trade; otherwise start Q and hit her and minions",
        "wrong": [
          "Always start E and jump on her, regardless of what she levels first",
          "If she starts Q, start Q too and trade poke; otherwise start E to jump",
          "If she starts Q, start W to zone her; otherwise start E and jump her for passive"
        ]
      },
      {
        "id": "lissandra-02",
        "phase": "Trading",
        "q": "Can you do anything early vs a good Lissandra?",
        "a": "**No.** Against a good Lissandra you **can't do anything early game**. This matchup is pretty boring.",
        "right": "No — against a good Lissandra you can't do anything early",
        "wrong": [
          "Yes — you win level 1–3 easily, so look to kill her before 6",
          "Yes, as long as you dodge her Q you can trade freely early",
          "Yes — once you hit level 2 first you can all-in her for a kill"
        ]
      },
      {
        "id": "lissandra-03",
        "phase": "Mid game",
        "q": "When can you one-shot her backline, and what do you do then?",
        "a": "At **level 7**. Go **make plays on the map** instead of trading with Lissandra.",
        "right": "At level 7 — go play the map instead of trading with her",
        "wrong": [
          "At level 6 — keep trading with her to build a lead first",
          "At level 11 — until then stay in lane and farm safely",
          "At level 9 — and you should kill Lissandra first to free up the map"
        ]
      },
      {
        "id": "lissandra-04",
        "phase": "Runes & items",
        "q": "When should you consider buying Mercs?",
        "a": "When they have **+2**.",
        "right": "If they have +2",
        "wrong": [
          "Always, every game",
          "Only after 2 items",
          "Only if you're behind"
        ]
      }
    ]
  },
  {
    "id": "ahri",
    "name": "Ahri",
    "ddragon": "Ahri",
    "threat": "Even",
    "cards": [
      {
        "id": "ahri-01",
        "phase": "Level 1",
        "q": "Level 1, should you just E straight onto Ahri?",
        "a": "**Be careful.** She can use **both her W and E** to **deny your passive**.",
        "right": "Be careful — her W and E can both deny your passive",
        "wrong": [
          "Yes — she has no way to stop your passive at level 1",
          "Yes — her charm can't be cast while she is in melee",
          "No — her Q is strong enough to kill you if you E in"
        ]
      },
      {
        "id": "ahri-02",
        "phase": "Level 1",
        "q": "What's the skillcheck way to win a level 1 trade vs Ahri?",
        "a": "**E**, then **wait for her W to run out**, and then **proc your passive** on her. It works even against the best Ahris.",
        "right": "E, wait for her W to run out, then proc your passive",
        "wrong": [
          "E instantly into Q so she has no time to react with W",
          "Wait for her to charm a minion, then E and auto her",
          "Q first to bait her W, then E onto her as it starts"
        ]
      },
      {
        "id": "ahri-03",
        "phase": "Level 1",
        "q": "Is starting Q okay vs Ahri?",
        "a": "**Completely fine**, especially if she has **Bone Plating**. Just **don't let her auto → W → auto** you level 1, and adapt.",
        "right": "Completely fine, especially vs Bone Plating — just don't let her auto-W-auto you",
        "wrong": [
          "No — Q start loses the wave, so you must always start E vs Ahri at level 1 to be safe",
          "Fine only without Bone Plating — otherwise start W for the shield",
          "No — she can charm you level 1, so starting anything but E leaves you defenseless"
        ]
      },
      {
        "id": "ahri-04",
        "phase": "Level 2 & trading",
        "q": "Level 2: Ahri took E. When can you still proc your passive?",
        "a": "If you see she has **W and Q**, you can easily **proc your passive through her W speed** as long as you **hit your Q**.",
        "right": "If she has W and Q, you can proc through her W speed as long as Q hits",
        "wrong": [
          "Only once she has used W, since its speed outruns your passive",
          "Only if your E2 lands before her charm, even if you end up missing your Q",
          "Never — with E she can always charm you before your third hit lands on her"
        ]
      },
      {
        "id": "ahri-05",
        "phase": "Level 2 & trading",
        "q": "How do you mindgame Ahri's charm?",
        "a": "**Change up the timing** of when you **E2 onto her**.",
        "right": "Change up the timing of your E2 onto her",
        "wrong": [
          "Always E2 right after her charm misses",
          "Use E2 instantly every time you dash",
          "Stand behind minions so it gets blocked"
        ]
      },
      {
        "id": "ahri-06",
        "phase": "Level 2 & trading",
        "q": "How do you approach your first trade vs Ahri?",
        "a": "**Figure her out**: **EQ**, then **wait to see how she reacts**.",
        "right": "EQ, then wait to see how she reacts",
        "wrong": [
          "W first, then E in once slowed",
          "Wait for her to charm the wave, then EQ",
          "E onto her instantly and auto for passive"
        ]
      },
      {
        "id": "ahri-07",
        "phase": "Level 2 & trading",
        "q": "You EQ'd and Ahri throws her charm. What now?",
        "a": "**Great.** **Dodge it with E2 onto her** and **run out with your passive**.",
        "right": "Dodge it with E2 onto her and run out with your passive",
        "wrong": [
          "Back off right away, since her W will now deny your passive",
          "Use W on yourself to block the charm and then walk out of it",
          "Hold E2 and wait for her Q to return before you go back in"
        ]
      },
      {
        "id": "ahri-08",
        "phase": "Level 2 & trading",
        "q": "You EQ'd and Ahri holds her charm. Can you still go in?",
        "a": "**Yes**, you can still **commit onto her** as long as you **hit both Qs**.",
        "right": "Yes, as long as you hit both Qs",
        "wrong": [
          "No, she will always charm your E2",
          "Yes, but only once your W is ready",
          "No, wait for her to waste it"
        ]
      },
      {
        "id": "ahri-09",
        "phase": "Level 2 & trading",
        "q": "How does having W change the charm mindgame?",
        "a": "It becomes **more favourable** for you. If your **W can connect**, you don't need to fear her charm, since she **can't deny your passive if you hit the stun**.",
        "right": "If your W stun connects, she can't deny your passive, so the charm matters less",
        "wrong": [
          "Your W shield blocks her charm completely, so you can always ignore it when W is up",
          "It doesn't change much — her charm still decides every trade",
          "W makes it worse, since she can charm you during the W delay before the stun lands"
        ]
      },
      {
        "id": "ahri-10",
        "phase": "After level 6",
        "q": "Later in lane, should you use E to dodge Ahri's spells?",
        "a": "**Yes.** It's always worth dodging her **E or Qs with your E** if it means she could hit you.",
        "right": "Yes — always worth dodging her E or Qs with your E",
        "wrong": [
          "No — save E for engaging, since dodging wastes your trade",
          "Only her charm — her Qs aren't worth wasting your E on",
          "No — your W shield handles her poke better than E does"
        ]
      },
      {
        "id": "ahri-11",
        "phase": "After level 6",
        "q": "After level 6, what's the only way Ahri can kill you?",
        "a": "If she can **ult forward and ignite you** while your **clone is in a bad spot**.",
        "right": "She ults forward and ignites you while your clone is in a bad spot",
        "wrong": [
          "She charms you under her tower after you have already used your W shield",
          "She roams to your lane and collapses with her jungler",
          "She out-trades you with Qs when your E is on cooldown and the wave is pushed"
        ]
      },
      {
        "id": "ahri-12",
        "phase": "After level 6",
        "q": "You trade with Ahri and she's forced to use her ult. What do you do?",
        "a": "**Be very happy and take the win.** It's usually **not wise to overcommit** into her after.",
        "right": "Take the win — don't overcommit into her after",
        "wrong": [
          "All-in her right away while her ult is down",
          "Flash forward to finish her before she escapes",
          "Roam immediately, since she can't follow you"
        ]
      },
      {
        "id": "ahri-13",
        "phase": "Game plan",
        "q": "What's the main problem in the Ahri matchup after level 7, and how do you handle it?",
        "a": "She's one of the few champions that can **match or even out-tempo you with her roams**. **Don't give her free access to the wave** unless you have to be scared of the enemy jungler.",
        "right": "She can match your roams — don't give her free access to the wave",
        "wrong": [
          "Her poke gets too strong — stay under tower and let her shove the wave in",
          "She outscales you hard — always fight her early before she gets her items",
          "Her charm range grows — never walk up without W shield"
        ]
      }
    ]
  },
  {
    "id": "yone",
    "name": "Yone",
    "ddragon": "Yone",
    "threat": "Even",
    "cards": [
      {
        "id": "yone-01",
        "phase": "Level 1 & early",
        "q": "It's level 1 vs Yone. What should you check before deciding how to play?",
        "a": "**Click on him** to see if he took **Second Wind or Bone Plating**. Some Yones default to Second Wind even in very high elo.",
        "right": "Click on him to see if he took Second Wind or Bone Plating",
        "wrong": [
          "Check whether he started Doran's Blade or Doran's Shield first",
          "Check whether he took Conqueror or Lethal Tempo as his keystone",
          "Check if he has Flash on D or F to read his early trading style"
        ]
      },
      {
        "id": "yone-02",
        "phase": "Level 1 & early",
        "q": "Level 1, Yone has no Bone Plating. How do you start?",
        "a": "Wait for him to **Q the wave**, then **start E** and trade with him.",
        "right": "Wait for him to Q the wave, then start E and trade",
        "wrong": [
          "Start Q and poke him before he can Q the wave at all",
          "E onto him right away, before he can last hit with Q",
          "Wait for his Q on the wave, then start Q and poke from range"
        ]
      },
      {
        "id": "yone-03",
        "phase": "Level 1 & early",
        "q": "Level 1, Yone has Bone Plating. How do you start?",
        "a": "**Start Q** and try to **poke the Bone Plating off**, while **focusing on CS** and **letting the wave come to you**.",
        "right": "Start Q, poke the plating off, focus CS and let the wave come to you",
        "wrong": [
          "Start E and jump on him right away, since plating is weak to burst",
          "Start W, slowpush the wave and look for a level 2 all-in instead",
          "Start Q and shove the wave into him hard so he can't trade back"
        ]
      },
      {
        "id": "yone-04",
        "phase": "Level 1 & early",
        "q": "Why can you start trading with Yone at level 2?",
        "a": "His **W cooldown is a lot longer than your EQ combo cooldown**, and most Yones **can't even react in time to W your passive**.",
        "right": "His W cooldown is much longer than your EQ combo, and he can't W your passive in time",
        "wrong": [
          "His Q cooldown is much longer than your EQ, and he can't Q you back in time",
          "Your E cooldown is shorter than his E, so he can never escape your trades",
          "His W shield is weaker than your passive damage at level 2, so it can't block it"
        ]
      },
      {
        "id": "yone-05",
        "phase": "Level 1 & early",
        "q": "Where do you want the wave early vs Yone?",
        "a": "**On your side.** Keep the wave there.",
        "right": "On your side of the lane",
        "wrong": [
          "Shoved under his tower",
          "Even in the middle of lane",
          "Frozen under his own tower"
        ]
      },
      {
        "id": "yone-06",
        "phase": "Trading",
        "q": "Yone has his Q3 and E up. Should you trade with him?",
        "a": "**No**, unless you're in a **short lane and can proc your W shield**. A good Yone will **dodge your combo with his E and run you down** after.",
        "right": "No — unless it's a short lane and you can proc your W shield",
        "wrong": [
          "Yes — his E can't dodge your combo once you're already on top of him",
          "Yes — Q3 is his only threat, so just dodge it and trade back",
          "No — never trade into him while he has Q3 up, even with W"
        ]
      },
      {
        "id": "yone-07",
        "phase": "Trading",
        "q": "What's your first-back plan vs Yone, and why?",
        "a": "**Trade heavily and base on components.** Your **Doran's Ring + Dark Seal spike** is much better than him getting 1–2 daggers. This is the **best part of the matchup** for you 1v1, so abuse it as much as possible.",
        "right": "Trade heavily and base on components — your Ring + Dark Seal beats his daggers",
        "wrong": [
          "Play safe and stack farm until you can buy a full item — his daggers outscale you",
          "Trade lightly and base for a full Lost Chapter, since components spike too little",
          "Roam and play for your team, because his 1–2 daggers win him every 1v1 trade"
        ]
      },
      {
        "id": "yone-08",
        "phase": "Trading",
        "q": "The wave is on your side. How can you sequence your trades with W?",
        "a": "Trade with **HOB and without W**, since he **can't E to run you down**. Then use your **W on the next trade** for more kill pressure.",
        "right": "Trade with HOB and no W first, then use W on the next trade for kill pressure",
        "wrong": [
          "Open with W for the shield, then trade with HOB later once he's been chunked",
          "Always trade with W first, since without it he can E in and run you down",
          "Skip W entirely and save it for escaping when he tries to E onto you later"
        ]
      },
      {
        "id": "yone-09",
        "phase": "Trading",
        "q": "Yone has Q3 ready. Where do you stand?",
        "a": "Space it at **his max range**.",
        "right": "Space at the max range of his Q3",
        "wrong": [
          "Hug him in melee range to bait it",
          "Stand just outside his E range",
          "Stand behind your own casters"
        ]
      },
      {
        "id": "yone-10",
        "phase": "Trading",
        "q": "Yone uses his Q3. What do you do, and what do good Yones do instead?",
        "a": "**Punish it by immediately comboing him.** Bad Yones use it, but most good Yones **hold Q3** to buy time and space so they can start stacking Q again.",
        "right": "Combo him immediately — good Yones hold Q3 instead to buy space",
        "wrong": [
          "Back off and wait — good Yones use Q3 right away to start the trade",
          "Dodge with E and reset — good Yones use Q3 only to clear the wave",
          "Hold your combo for his E — good Yones always chain Q3 into an E"
        ]
      },
      {
        "id": "yone-11",
        "phase": "Trading",
        "q": "How can you deal with his Q3 itself?",
        "a": "**Predict its direction with your W**, and if he ever hits you with it, **buffer through it with a well-timed E2**.",
        "right": "Predict its direction with W, and buffer through it with a timed E2",
        "wrong": [
          "Shield it with W, and dash away from it with your E1 as soon as he casts",
          "Stay in melee range so it can't hit, and E away only after it's fired",
          "Flash sideways the moment he casts it, then trade back with E1 and Q"
        ]
      },
      {
        "id": "yone-12",
        "phase": "Trading",
        "q": "You're about to jump onto Yone. What trick baits his Qs?",
        "a": "**Press S** before jumping on him. Most Yones **Q the air** and get baited.",
        "right": "Press S before jumping so he Qs the air",
        "wrong": [
          "Walk forward first so he wastes his E",
          "Throw Q first so he uses W to block it",
          "Wait in brush so he loses track of you"
        ]
      },
      {
        "id": "yone-13",
        "phase": "E & R interactions",
        "q": "Where can you put your Q to hit Yone when he uses E?",
        "a": "**In the path of his E return.** If you time it well, you can even **connect both parts**.",
        "right": "In the path of his E return — timed well it can hit both parts",
        "wrong": [
          "Where his E dash lands — timed well it can hit his spirit too",
          "On his body before he E's — it cancels the dash if you're early",
          "Behind yourself — he'll walk into it chasing you during his E"
        ]
      },
      {
        "id": "yone-14",
        "phase": "E & R interactions",
        "q": "Yone is snapping back to his E and you're in his E path. What can you do?",
        "a": "**Buffer your autos (and your E2!)** and attack him while he's snapping back. You can also often **time your R** as he snaps back.",
        "right": "Buffer your autos and E2 to hit him as he snaps back, or time your R",
        "wrong": [
          "Step out of his E path, since he'll run you down once he snaps back",
          "Walk away and save your E2, since you can't hit him while he snaps",
          "Use your W on yourself to shield, since he's untargetable while returning"
        ]
      },
      {
        "id": "yone-15",
        "phase": "E & R interactions",
        "q": "You don't need your W shield and Yone used E. Where do you place W?",
        "a": "Where his **body returns, towards the end of the E duration**. If he has **Q3 up** after snapping back, put it **a bit deeper**.",
        "right": "Where his body returns near the end of E — a bit deeper if he has Q3",
        "wrong": [
          "On his spirit at the start of E — a bit shorter if he has Q3 up",
          "On top of yourself near the end of E — to bait his Q3 into it",
          "Where his spirit dashes at the start — a bit deeper if he has Q3"
        ]
      },
      {
        "id": "yone-16",
        "phase": "E & R interactions",
        "q": "Yone is clearing a wave with Q3 up. How do you time your W?",
        "a": "Time it so he's **stuck in his Q3 animation** as your W **comes out of vision**, which makes it much easier to hit. Most Yones **Q3 through your whole wave**.",
        "right": "So he's stuck in his Q3 animation as your W comes out of vision",
        "wrong": [
          "Before he casts Q3, so W lands while he's still walking up to the wave",
          "After his Q3 ends, so he can't dodge it with a fresh Q stack",
          "Right as he walks into vision, before he starts clearing the wave"
        ]
      },
      {
        "id": "yone-17",
        "phase": "E & R interactions",
        "q": "Yone tries to escape with his R. What do you do?",
        "a": "**Body block it** as long as you're healthy enough, so he can't dash away.",
        "right": "Body block it if you're healthy enough",
        "wrong": [
          "Let him go and just push the wave",
          "E away so his R can't knock you up",
          "Back off — his R knocks you up hard"
        ]
      },
      {
        "id": "yone-18",
        "phase": "E & R interactions",
        "q": "Can you follow Yone's R and E with your E2?",
        "a": "You can **follow his R with E2**, and a bit of his E, but you **can't completely follow to where he snaps back**.",
        "right": "You can follow his R, and partly his E, but not all the way to his snap back",
        "wrong": [
          "You can follow his E all the way to his snap back, but not his R dash",
          "You can follow both fully — E2 reaches anywhere his R or E snap ends",
          "You can't follow either one, since E2 is too short to reach his R or E"
        ]
      },
      {
        "id": "yone-19",
        "phase": "Mid game",
        "q": "After first base, Yone tries to keep you in lane. Should you keep trading with him?",
        "a": "Generally **no**. Unless there's nothing to do on the map or you have a very significant lead, it's not worth permanently trading. Beat him with your **better skirmishing and waveclear**.",
        "right": "No — beat him with better skirmishing and waveclear unless you're far ahead",
        "wrong": [
          "Yes — keep trading every wave, since your components spike still wins lane",
          "Yes — trade nonstop unless he's ahead, since he can't match your burst yet",
          "No — just freeze under your tower and farm until you finish two items"
        ]
      },
      {
        "id": "yone-20",
        "phase": "Mid game",
        "q": "How good is Yone in skirmishes?",
        "a": "**Extremely useless**, even after level 6, especially once he gets to his **Vampiric Scepter**.",
        "right": "Extremely useless, even after 6 — especially once he has Vampiric Scepter",
        "wrong": [
          "Extremely strong after 6 — his R makes him a top-tier skirmisher early",
          "Useless until 6, then very strong once he picks up his Vampiric Scepter",
          "Strong early, but he falls off in skirmishes once he gets Vampiric Scepter"
        ]
      },
      {
        "id": "yone-21",
        "phase": "Scaling",
        "q": "Yone has BotRK. Who wins the 1v1, and where are you still stronger?",
        "a": "He usually **wins the 1v1 even if you're ahead** due to his insane sustain, but he's still **weak in 2v2s, 3v3s and teamfights** compared to you until he gets **Shieldbow**.",
        "right": "He wins 1v1 even if you're ahead, but you're stronger in 2v2s, 3v3s and teamfights",
        "wrong": [
          "You win 1v1 if you're ahead, but he's stronger in 2v2s, 3v3s and teamfights",
          "He wins 1v1 and every 2v2 or 3v3, but you're stronger only in full teamfights",
          "You still win 1v1 if you're even, and he's only stronger in big teamfights"
        ]
      },
      {
        "id": "yone-22",
        "phase": "Scaling",
        "q": "Why do you need to build a very significant lead vs Yone early?",
        "a": "Because he **scales extremely well**.",
        "right": "Because he scales extremely well",
        "wrong": [
          "Because he falls off very hard late",
          "Because he roams faster than you early",
          "Because his gank setup is very strong"
        ]
      }
    ]
  },
  {
    "id": "fizz",
    "name": "Fizz",
    "ddragon": "Fizz",
    "threat": "Even",
    "cards": [
      {
        "id": "fizz-01",
        "phase": "Level 1",
        "q": "How do you tell if Fizz started W or E?",
        "a": "If his **autos do bleed damage on your minions**, he has **W start**. If they don't, **don't be sure he skilled E**, he might just have **skilled nothing**.",
        "right": "Bleed on minions means W start; no bleed doesn't prove E — he may have nothing",
        "wrong": [
          "No bleed on minions means he started E for sure, so play around E",
          "Bleed on minions means E start; no bleed proves W, so play around the bleed",
          "Watch whether he walks up to the wave — W starts never walk up early"
        ]
      },
      {
        "id": "fizz-02",
        "phase": "Level 1",
        "q": "Fizz started W. What can you do?",
        "a": "**E start on him** if he's in an **auto animation**.",
        "right": "E start on him while he's in an auto animation",
        "wrong": [
          "Back off — a W start beats you at level 1",
          "Q start and poke him from max range instead",
          "Wait for level 2 before trading with him at all"
        ]
      },
      {
        "id": "fizz-03",
        "phase": "Level 1",
        "q": "Fizz started E. How do you respect it?",
        "a": "**Space the big explosion part** of his E.",
        "right": "Space the big explosion part of his E",
        "wrong": [
          "Stand inside your wave to block it",
          "E onto him right as he starts casting it",
          "Ignore it — the explosion does little"
        ]
      },
      {
        "id": "fizz-04",
        "phase": "Level 1",
        "q": "Fizz E's onto you with the small part. Can you trade?",
        "a": "**Yes**, it's completely fine if you can **auto-Q-auto** or **auto-E-auto** him.",
        "right": "Yes — auto-Q-auto or auto-E-auto him",
        "wrong": [
          "No — back off immediately, it's a trap",
          "Only if you have Ignite to follow up",
          "Only once you've hit level 2 first"
        ]
      },
      {
        "id": "fizz-05",
        "phase": "Level 1",
        "q": "Otherwise, how careful should you be trading level 1 vs Fizz?",
        "a": "**Very careful.** His **auto-W-auto + Electrocute proc** outtrades your **auto-Q-auto**.",
        "right": "Very careful — his auto-W-auto + Electrocute outtrades your auto-Q-auto",
        "wrong": [
          "Not at all — your auto-Q-auto outtrades his auto-W-auto at level 1",
          "Only careful if he has Bone Plating, otherwise your auto-Q-auto wins",
          "Only careful once he hits level 3 and his Electrocute starts to matter"
        ]
      },
      {
        "id": "fizz-06",
        "phase": "Trading",
        "q": "What's the most important rule of the Fizz matchup?",
        "a": "**Don't E into him aggressively when he has E up.** He can **auto-W-Q and E to dodge your passive**, and you'll hard-lose the trade.",
        "right": "Don't E into him aggressively while he has E — he dodges your passive",
        "wrong": [
          "Always E into him first, before he gets the chance to use his own E",
          "Never use your Q in lane — he dodges it with E and punishes you",
          "Only trade with your W, since he can't E out of the stun in time"
        ]
      },
      {
        "id": "fizz-07",
        "phase": "Trading",
        "q": "How do you play around Fizz's E?",
        "a": "**Space his big E splash** and **E reactively** without getting hit by it. If he **holds his E to full duration**, you can **follow it**, since your **E2 outlasts it**.",
        "right": "Space the big splash, E reactively, and follow it if he holds full duration",
        "wrong": [
          "Stand still in the splash and W yourself so the shield absorbs it all",
          "E in before he can use it, then never follow it if he holds it long",
          "Back off whenever it's up, since your E2 can't outlast his E duration"
        ]
      },
      {
        "id": "fizz-08",
        "phase": "Trading",
        "q": "You think Fizz is about to Q into you. What do you do?",
        "a": "**Q as he's dashing into you** and **buffer an auto**, forcing him to **E**, then **dodge his E with your E**.",
        "right": "Q as he dashes and buffer an auto, forcing his E, then dodge it with your E",
        "wrong": [
          "E away before he dashes, then Q him from range as he lands on you",
          "W on yourself and wait for him to land, then auto-Q-auto him back",
          "Flash backward immediately and Q him as he follows you through it"
        ]
      },
      {
        "id": "fizz-09",
        "phase": "Tricks & ult",
        "q": "What Fizz trick should you watch out for?",
        "a": "His **Q-R combo through a minion**, which **hides his ult animation**.",
        "right": "His Q-R combo through a minion that hides his ult animation",
        "wrong": [
          "His Flash-E over your tower wall that hides where he lands",
          "W-cancelling his autos to reset his bleed damage instantly",
          "E-Flash out of fog of war to land his ult from max range"
        ]
      },
      {
        "id": "fizz-10",
        "phase": "Tricks & ult",
        "q": "You get hit by Fizz's ult. What do you do?",
        "a": "**Don't panic** and try to **ult the knockup part** of it.",
        "right": "Don't panic — try to ult the knockup part",
        "wrong": [
          "Ult instantly, as soon as the fish attaches",
          "Flash away immediately before the knockup hits",
          "W yourself and stand still for the shield"
        ]
      }
    ]
  },
  {
    "id": "galio",
    "name": "Galio",
    "ddragon": "Galio",
    "threat": "Even",
    "cards": [
      {
        "id": "galio-01",
        "phase": "Level 1 & early",
        "q": "Who wins the early levels of Ekko vs Galio?",
        "a": "**You hard win lane early levels.** Galio is a **fake counter** to you individually.",
        "right": "You hard win the early levels — he's a fake counter",
        "wrong": [
          "Galio wins early — you only outscale him later",
          "It's an even lane until both of you hit level 6",
          "Galio wins hard until first base, then it's even"
        ]
      },
      {
        "id": "galio-02",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Galio. What should you check first?",
        "a": "**Click on him to see if he has Bone Plating.** A lot of Galio players use preset runes.",
        "right": "Click on him to see if he has Bone Plating",
        "wrong": [
          "Check whether he took Ignite or Teleport",
          "Check his starting item for Doran's Shield",
          "Check which ability he levels on the first wave"
        ]
      },
      {
        "id": "galio-03",
        "phase": "Level 1 & early",
        "q": "Level 1, Galio has no Bone Plating. Where do you stand and what do you do?",
        "a": "Stand **outside the wave**, ready to **skill E**. You can **bait out his E, sidestep it, then proc HOB**, and you're in position to punish him if he **Qs the wave**. Don't stand right behind your minions (his **passive auto AOE**).",
        "right": "Outside the wave, ready to skill E to bait and sidestep his E",
        "wrong": [
          "Right behind your minions, so they block his E if he goes for it",
          "Under your tower, letting him push in so you can farm safely there",
          "In front of the wave with Q leveled, ready to shove it into him"
        ]
      },
      {
        "id": "galio-04",
        "phase": "Level 1 & early",
        "q": "Galio has Bone Plating and shows no ability, or has a magic shield. What do you do?",
        "a": "The magic shield means he **skilled W**. **Poke his Bone Plating** and **let him push you in** unless you can get a very good trade. You want the wave on your side.",
        "right": "Poke his Bone Plating and let him push you in",
        "wrong": [
          "Jump on him right away before his W comes up",
          "Shove the wave into his tower, then go back",
          "Back off and wait until level 3 to start trading"
        ]
      },
      {
        "id": "galio-05",
        "phase": "Trading",
        "q": "Why is an even trade early good for you vs Galio?",
        "a": "His **W and E cooldowns are a lot longer** than yours. You have **higher kill pressure** and your **cooldowns are up before his**. Take space aggressively to punish.",
        "right": "His W and E cooldowns are much longer, so yours come back first",
        "wrong": [
          "He runs out of mana after one trade, so he can't trade back at all",
          "You get more gold from an even trade, since you shove harder",
          "His passive goes on cooldown for the rest of the wave after a trade"
        ]
      },
      {
        "id": "galio-06",
        "phase": "Trading",
        "q": "You EQ onto Galio. How do you avoid him denying your passive with E?",
        "a": "**Step to the side or S-step before connecting your E2**, so he can't knock you up.",
        "right": "Step to the side or S-step before connecting your E2",
        "wrong": [
          "E2 instantly the moment your Q lands so he can't react",
          "Use W first, so he can't use E while you're in the zone",
          "Wait for him to use E on the wave first, then EQ onto him"
        ]
      },
      {
        "id": "galio-07",
        "phase": "Trading",
        "q": "Galio hits you with his E mid-combo. Is the trade over?",
        "a": "**No.** You can **buffer the knockup** to get your **E2 through** and **proc passive** after.",
        "right": "No — buffer the knockup, get E2 through and proc passive after",
        "wrong": [
          "Yes — back off right away, your passive is denied by the knockup",
          "Yes — W yourself to shield the damage and walk out of his range",
          "No — Flash forward after the knockup to finish the auto for the proc"
        ]
      },
      {
        "id": "galio-08",
        "phase": "Trading",
        "q": "How do you trade without eating his W?",
        "a": "Trade when he goes for a **last hit or is animation-locked**: **EQ and run out instantly** with your passive before he can W you.",
        "right": "EQ when he's last hitting or locked, then run out instantly",
        "wrong": [
          "EQ right after he uses W on the wave, then stay and fight him",
          "EQ him, then stay on top of him and auto until his W ends",
          "Wait under your tower for him to use W first, then go in on him"
        ]
      },
      {
        "id": "galio-09",
        "phase": "Mid game",
        "q": "After first base, how do trades go vs Galio?",
        "a": "**You lose them** unless you trade with your **W shield** or outplay him with the trading patterns. He **statchecks you with Ruby Crystals and Null-Magic Mantle**.",
        "right": "You lose them unless you trade with W shield or outplay him",
        "wrong": [
          "You win them easily, since your AP outscales his early resists",
          "They're even, so trade whenever your cooldowns are up again",
          "You win them as long as you have Ignite up to cut his healing"
        ]
      },
      {
        "id": "galio-10",
        "phase": "Mid game",
        "q": "You're losing trades after first base. When is it still worth trading?",
        "a": "If you have a **heavy-ganking jungler** or **can't do anything on the map**. His trades **cost a lot more mana**, and he's easy to gank once your **Q slow connects** (almost guarantees W stun). Also worth it purely to **stop him moving** if their mid-jungle 2v2 is stronger.",
        "right": "With a ganking jungler, or to stop him moving if their 2v2 is stronger",
        "wrong": [
          "Only when you're ahead in levels, since he out-sustains you otherwise",
          "Never — once you lose trades, always just farm after the first base",
          "Only when his ult is on cooldown, since he can't punish your side lanes"
        ]
      },
      {
        "id": "galio-11",
        "phase": "Mid game",
        "q": "Galio is low on mana and HP. Should you go for extended trades?",
        "a": "**Yes, don't be afraid to.** Your **cooldowns are still a lot lower** and your **W % autos** do a lot of damage to Galio.",
        "right": "Yes — your cooldowns are lower and your W % autos hurt him",
        "wrong": [
          "No — his passive shield wins any extended trade for him",
          "No — only short trades are ever safe once he's on mana",
          "Only if your jungler is nearby to finish him off for you"
        ]
      },
      {
        "id": "galio-12",
        "phase": "Mid game",
        "q": "What's your lane plan vs Galio after level 7?",
        "a": "**Completely avoid him** and **outfarm him**.",
        "right": "Completely avoid him and outfarm him",
        "wrong": [
          "Force all-ins whenever his W is down",
          "Roam every time he shoves the wave",
          "Freeze the wave and zone him off it"
        ]
      },
      {
        "id": "galio-13",
        "phase": "Mid game",
        "q": "How do you play around Galio's R when roaming?",
        "a": "**Be careful of his R** when you roam, but if he **overcommits with R**, punish him by **taking mid plates**.",
        "right": "Be careful of it, but take mid plates if he overcommits it",
        "wrong": [
          "Ignore it — his R can't stop your roams from succeeding",
          "Always follow him with your own roam when he uses it",
          "Stay mid all game and never roam while his R is up"
        ]
      },
      {
        "id": "galio-14",
        "phase": "Teamfights",
        "q": "When should you not go in on Galio's team in teamfights?",
        "a": "**Don't go in when he has W up**, and **don't dive his backline when he has R up**, unless you can quickly **proc passive and run out**.",
        "right": "When he has W up, or diving his backline while his R is up",
        "wrong": [
          "Only when he has already used Flash, since he can't follow you in",
          "When his E is down, since you can't bait it out of him anymore",
          "Only when his passive shield is up, since it blocks your combo"
        ]
      },
      {
        "id": "galio-15",
        "phase": "Teamfights",
        "q": "Galio is channeling his W. What do you do?",
        "a": "**Instantly use your W on him** and play to stun with your team, as he can't really dodge it.",
        "right": "Instantly W on him and play for the stun with your team",
        "wrong": [
          "Back off until the channel ends, then go in on him",
          "EQ into him to cancel the channel before it taunts",
          "Walk around him to reach and hit his backline instead"
        ]
      }
    ]
  },
  {
    "id": "irelia",
    "name": "Irelia",
    "ddragon": "Irelia",
    "threat": "Even",
    "cards": [
      {
        "id": "irelia-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Irelia: what are you trying to do to the wave?",
        "a": "**Desync the minions** so she **can't Q all 3 at the same time** and then jump on you.",
        "right": "Desync the minions so she can't Q all 3 and jump on you",
        "wrong": [
          "Freeze it near your tower so she can't farm it safely",
          "Push it as fast as possible to hit level 2 before her",
          "Let her shove it in so you can farm safely under tower"
        ]
      },
      {
        "id": "irelia-02",
        "phase": "Level 1 & early",
        "q": "How exactly do you desync the minions vs Irelia?",
        "a": "Take an **aggressive position** and **auto the middle caster minion** to reaggro the minions, or **auto one melee twice and another melee once**.",
        "right": "Auto the middle caster to reaggro, or one melee twice and another once",
        "wrong": [
          "Auto every melee minion once evenly so they all drop at the same time together",
          "Q the whole wave as soon as it arrives to even out minion health",
          "Only last hit and never auto the wave, so the minions stay even"
        ]
      },
      {
        "id": "irelia-03",
        "phase": "Level 1 & early",
        "q": "Level 1: Irelia contests you and gives you range to auto. What's your combo, and what do you watch for?",
        "a": "**AA Q AA** or **AA AA Q**. Be careful she doesn't **Q behind you to dodge your Q**, so holding Q can be wise sometimes.",
        "right": "AA Q AA or AA AA Q; watch for her Q'ing behind you to dodge",
        "wrong": [
          "E Q AA, dashing in first; watch for her W blocking your passive",
          "Q first from max range then back off; watch for her E stun",
          "W first to stun, then auto; watch for her minion Q resets"
        ]
      },
      {
        "id": "irelia-04",
        "phase": "Level 1 & early",
        "q": "Level 1: Irelia doesn't give you range. Can you still trade?",
        "a": "**Yes, E start on her**, but **set up your CS beforehand**. Irelia is very weak without her passive at level 1, so abuse it.",
        "right": "Yes, E start on her, but set up your CS first",
        "wrong": [
          "No, wait until level 3 before you trade at all",
          "Only if she has just used her Q on a minion",
          "No, she is at her very strongest at level 1"
        ]
      },
      {
        "id": "irelia-05",
        "phase": "Trading",
        "q": "Level 2: how do you trade with Irelia?",
        "a": "With **HOB: EQ, proc passive and run out** before she can hit her E. Be careful if she can **jump to minions and run you down** with passive: ideally trade when she's **in a last-hit animation**, or wait for the **wave to be on your side**.",
        "right": "HOB EQ, proc passive and run before her E; trade on her last hits",
        "wrong": [
          "All-in her with Ignite and stay in before she stacks passive up",
          "Trade long in the middle of her wave so you get more autos off",
          "Wait for her to use E first, then dash in and trade with HOB"
        ]
      },
      {
        "id": "irelia-06",
        "phase": "Trading",
        "q": "Irelia has her W up. When can you trade?",
        "a": "**Only when your W is up as well.** She can block all your passive damage and trade back after, but she can't do that if you W first because of the **shield**.",
        "right": "Only when your W is up too, the shield stops her trading back",
        "wrong": [
          "Any time — her W can't block your passive damage in the first place",
          "Only after level 6, since your ult lets you undo her trade back",
          "Never — wait for her to waste her W on a minion wave first"
        ]
      },
      {
        "id": "irelia-07",
        "phase": "Trading",
        "q": "You're cheesing Irelia in fog or diving her. Where do you place W?",
        "a": "**Where your minions are**, to prevent her from **Q'ing onto them**.",
        "right": "Where your minions are, so she can't Q onto them",
        "wrong": [
          "Directly on her, so the stun lands before she moves",
          "Under the tower, so she can't dive in after you",
          "Behind yourself, so you only get the shield from it"
        ]
      },
      {
        "id": "irelia-08",
        "phase": "Trading",
        "q": "You have a lead, but the wave is on Irelia's side. Do you jump on her?",
        "a": "**No.** She'll **almost always beat you with her passive** if she gets to run you down with autos.",
        "right": "No, she'll beat you with passive if she runs you down with autos",
        "wrong": [
          "Yes, your lead is big enough to win any trade wherever the wave is",
          "Yes, as long as your E is up to escape once you've proced passive",
          "Only if her W is on cooldown, since then she can't block your passive"
        ]
      },
      {
        "id": "irelia-09",
        "phase": "Game plan",
        "q": "What's Irelia's main weakness, and how do you use it?",
        "a": "She's **extremely gankable** when the **wave bounces to you** or when you **slowpush into her**, since she lacks mobility and has to fight you. **Play around your jungler + support**; she's also fairly weak in skirmishes compared to you.",
        "right": "Very gankable when the wave bounces to you; play with jungle + support",
        "wrong": [
          "No waveclear at all, so freeze the wave on her and starve her of CS",
          "She can't trade before level 6, so fight her every wave until then",
          "Weak once she has her first item, so scale and 1v1 her after that"
        ]
      },
      {
        "id": "irelia-10",
        "phase": "Game plan",
        "q": "You already won the early lane vs Irelia. Should you keep fighting her 1v1?",
        "a": "**No.** Avoid fighting her 1v1 so you don't throw; it's her **only strength**. Use your **superior waveclear, roaming and skirmishing**. Same in sidelane later.",
        "right": "No, avoid 1v1s and win with waveclear, roams and skirmishes",
        "wrong": [
          "Yes, keep diving her while you're ahead so she can't come back",
          "Yes, hunt her in sidelane all game since she can't fight you",
          "Only fight her 1v1 after level 6, when your ult covers mistakes"
        ]
      },
      {
        "id": "irelia-11",
        "phase": "Game plan",
        "q": "When does Irelia become an extreme threat to you 1v1, and what counters her?",
        "a": "After she gets **Blade of the Ruined King**, even if you're several items up. You don't need to play her game: **patience and scaling** are the biggest Irelia counter.",
        "right": "After Blade of the Ruined King; patience and scaling counter her",
        "wrong": [
          "At level 6; all-in her before she unlocks her ult to stop her",
          "After three items; end the game early before she gets there",
          "Only when she's fed; any lead of yours is enough to keep her down"
        ]
      }
    ]
  },
  {
    "id": "talon",
    "name": "Talon",
    "ddragon": "Talon",
    "threat": "Even",
    "cards": [
      {
        "id": "talon-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Talon. What do you level, and when can you E on him?",
        "a": "**Don't level E or Q yet.** If he **W's the wave**, you can **E on him** for a good trade.",
        "right": "Hold your level — if he W's the wave, E on him",
        "wrong": [
          "Level Q right away and poke him off the wave",
          "Level E first and jump on him right away",
          "Hold your level — if he W's you, back off"
        ]
      },
      {
        "id": "talon-02",
        "phase": "Level 1 & early",
        "q": "Level 1, you don't see Talon start W. What does it mean?",
        "a": "He usually **leveled Q**, so **jumping on him isn't worth it**.",
        "right": "He likely leveled Q — jumping on him isn't worth it",
        "wrong": [
          "He has nothing leveled, so jump on him right away",
          "He likely leveled E and will run off over walls",
          "He likely leveled Q, so jump him before he can use it"
        ]
      },
      {
        "id": "talon-03",
        "phase": "Trading",
        "q": "After level 2, what's your main focus vs Talon?",
        "a": "**Dodge his W** so he can't **proc his passive** on you. Dodging his **second W** is pretty easy — then **jump on him** for a good trade.",
        "right": "Dodge his W so he can't proc passive, then jump on him",
        "wrong": [
          "Shove the wave so he can't roam over walls with his E",
          "Tank his W and jump on him while it's on cooldown",
          "Stay back and farm until you have your ult at level 6"
        ]
      },
      {
        "id": "talon-04",
        "phase": "Kill windows",
        "q": "You're going for an all-in on Talon. When do you Ignite?",
        "a": "**Before he presses his ult**, so you can **track him down**.",
        "right": "Before he presses his ult, so you can track him",
        "wrong": [
          "After he presses his ult, once he reappears",
          "Only once he drops below a third of his HP",
          "Hold it until he uses his E over a wall"
        ]
      }
    ]
  },
  {
    "id": "vladimir",
    "name": "Vladimir",
    "ddragon": "Vladimir",
    "threat": "Even",
    "cards": [
      {
        "id": "vladimir-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Vladimir. Why is E-ing onto him usually a bad idea?",
        "a": "You don't have enough damage to break him, and you **take caster aggro**, which **pushes the wave into him** so he heals up — the trade isn't worth it.",
        "right": "You lack damage, take caster aggro and push the wave so he heals up",
        "wrong": [
          "His pool blocks your E dash, so you can't reach him level 1",
          "He outranges you with Q, so you always get poked before your E can land",
          "Bone Plating is guaranteed on him, which negates all your level 1 damage"
        ]
      },
      {
        "id": "vladimir-02",
        "phase": "Level 1 & early",
        "q": "When should you start E vs Vladimir?",
        "a": "Only if he **starts zoning you**, **pushes the wave**, or **already wasted Q on the wave**.",
        "right": "Only if he zones you, pushes the wave or wastes Q on the wave",
        "wrong": [
          "Always — E start is the default and safest choice versus Vladimir",
          "Only once he has pooled the wave, since his W is the main threat",
          "Never — you should start W level 1 for the shield against his Q"
        ]
      },
      {
        "id": "vladimir-03",
        "phase": "Level 1 & early",
        "q": "What's the usually safer, superior level 1 plan vs Vladimir?",
        "a": "**Start Q** and **let him push** while **trimming the wave**. Keep the wave **on your side** so you can keep jumping on him.",
        "right": "Start Q, let him push while you trim the wave",
        "wrong": [
          "Start E and shove hard so he can't heal off minions",
          "Start W and wait for him to waste pool",
          "Start Q and push the wave into him as fast as possible"
        ]
      },
      {
        "id": "vladimir-04",
        "phase": "Trading",
        "q": "What's the most common mistake vs Vladimir?",
        "a": "**Spacing his Q badly** — being **too far away to punish** when he goes to Q a CS to heal. Imagine a circle around his Q range and **instantly jump on him** once he uses it.",
        "right": "Standing too far away to punish when he Qs a minion",
        "wrong": [
          "Jumping on him while his pool is still on cooldown",
          "Using your Q on the wave instead of on Vladimir himself",
          "Trading with him right after he uses Q on a minion"
        ]
      },
      {
        "id": "vladimir-05",
        "phase": "Trading",
        "q": "You EQ into Vladimir. Where must you not be?",
        "a": "Not in range for him to **pool in a way where he damages you and heals off it**. Trading your EQ for his pool is **always worth it**.",
        "right": "Not in range for his pool to damage you and heal him",
        "wrong": [
          "Not in his minion wave, since the minions block your Q",
          "Not behind him, because his E charges faster that way",
          "Not near your tower, or he can dive you with his pool"
        ]
      },
      {
        "id": "vladimir-06",
        "phase": "Trading",
        "q": "Vladimir pools your EQ. How do you abuse it?",
        "a": "**Keep walking forward** — your **E2 outlasts his W**, so you can jump on him after it expires.",
        "right": "Keep walking forward — your E2 outlasts his W, jump after it ends",
        "wrong": [
          "Back off immediately, because his pool will always heal more than you dealt",
          "Throw W onto the pool so the stun lands when he steps out",
          "Auto the pool directly to pop it early and proc your passive right away"
        ]
      },
      {
        "id": "vladimir-07",
        "phase": "Trading",
        "q": "How can Vladimir out-trade you in the early game?",
        "a": "Only if you **tank his charged-up E** — it slows you a lot and does big damage. Stand **inside your minions** and trade on his last hits when **Q is down**; ignore this rule only with your **W shield**.",
        "right": "Only if you tank his charged E — stand in minions, trade when his Q is down",
        "wrong": [
          "Only if you trade while his Q is up — stand outside minions so his E can't reach you",
          "Only after level 6 — his ult is the only way he wins early trades",
          "Only if he lands his empowered Q — stand behind him and trade when his E is down"
        ]
      },
      {
        "id": "vladimir-08",
        "phase": "Trading",
        "q": "You think Vladimir will pool your combo. What do you do?",
        "a": "**EQ W.** If he gets hit by your Q while in his W he is **extremely slowed**, so your **W stun is very easy to hit**.",
        "right": "EQ W — your Q slows him in pool, so the W stun lands easily",
        "wrong": [
          "W first — it stops his pool from being cast so your EQ connects",
          "EQ then back off, since nothing you have can hit him in his pool",
          "Skip Q and just E auto, since your Q passes through his pool"
        ]
      },
      {
        "id": "vladimir-09",
        "phase": "Ult interactions",
        "q": "Vladimir just hit level 6. What do you watch out for?",
        "a": "Most Vlads **instantly ult you and the wave**, so **don't trade too much**.",
        "right": "Most Vlads ult you and the wave instantly — don't trade too much",
        "wrong": [
          "Most Vlads hold ult for the jungler — trade freely in the meantime",
          "Most Vlads pool you instantly — trade only after his W is down",
          "Most Vlads roam right away — push the wave and follow them top"
        ]
      },
      {
        "id": "vladimir-10",
        "phase": "Ult interactions",
        "q": "You jump on Vladimir in a long lane, he has both summoners and ults you with red Q up. What do you do?",
        "a": "**Don't try to statcheck and kite him — just ult out.** He outspaces you, denies your passive and can ult out if you're near lethal. Your ult is **much lower CD** anyway.",
        "right": "Don't kite him — just ult out, your ult has a lower CD anyway",
        "wrong": [
          "Kite him back — your passive procs outdamage his ult healing",
          "Flash on top of him and stun with W so his ult damage never gets to go off",
          "Stay and trade ults, since his ult has the lower cooldown"
        ]
      },
      {
        "id": "vladimir-11",
        "phase": "Mid game",
        "q": "When does permanently trading with Vladimir stop being worth it?",
        "a": "Around his **second base and level 7 in Q points** — you won't break him unless you're **extremely ahead**, have **Ignite up** and the wave is **on your side**.",
        "right": "Around his second base and level 7 — you won't break him anymore",
        "wrong": [
          "Around level 3 — once he has E you can never break him",
          "Never — he can't heal enough to win as long as you keep trading with him",
          "After your Dusk and Dawn — that's when his healing starts to outpace you"
        ]
      },
      {
        "id": "vladimir-12",
        "phase": "Mid game",
        "q": "Vladimir beats you until Dusk and Dawn. How do you win in the meantime?",
        "a": "**Play the map** — Vlad has **no waveclear** and **no useful abilities in skirmishes**.",
        "right": "Play the map — he has no waveclear and is useless in skirmishes",
        "wrong": [
          "Freeze under tower — he can't all-in you there early",
          "Trade on cooldown — he is weak until his first back and can't heal",
          "Split push top — he can't leave mid lane because of his slow wave"
        ]
      },
      {
        "id": "vladimir-13",
        "phase": "Runes & items",
        "q": "How does lane vs Vladimir change once you have Dusk and Dawn?",
        "a": "It becomes **manageable**. Use your **W shield** and **don't jump into his fully charged E**, and you should win for a long time.",
        "right": "It's manageable — use W shield and avoid jumping into his charged E",
        "wrong": [
          "It's still unplayable — just keep roaming and never trade with him in lane",
          "It's free — jump into him even when his E is fully charged",
          "It's manageable — but only if you hold W for the stun and never the shield"
        ]
      },
      {
        "id": "vladimir-14",
        "phase": "Runes & items",
        "q": "With Dusk and Dawn, what happens when your E meets Vladimir's W?",
        "a": "Your **E goes through his W** once you **start the animation**.",
        "right": "Your E goes through his W once you start the animation",
        "wrong": [
          "Your E gets cancelled and refunds once he pools",
          "Your E pops his pool early and ends it instantly",
          "Your E is blocked, but Dusk and Dawn still procs"
        ]
      },
      {
        "id": "vladimir-15",
        "phase": "Runes & items",
        "q": "Why does your damage spike vs a low-HP Vladimir?",
        "a": "He builds **a lot of HP**, so your **W % damage + Dusk and Dawn double proc** hits hard when he's low.",
        "right": "He builds lots of HP, so W % damage + D&D double proc hits hard",
        "wrong": [
          "He builds no MR, so your Q and passive deal true damage to him",
          "His pool has a long cooldown, so your E2 can't be dodged at all",
          "His ult amplifies damage on himself too, so your burst doubles"
        ]
      }
    ]
  },
  {
    "id": "cassiopeia",
    "name": "Cassiopeia",
    "ddragon": "Cassiopeia",
    "threat": "Even",
    "cards": [
      {
        "id": "cassiopeia-01",
        "phase": "Level 1 & early",
        "q": "Level 1, Cassio walks up with no Bone Plating. What do you do?",
        "a": "**E onto her**, don't hesitate. It's **much safer if she autos a minion first**, since she'll hit you a lot with **auto-E-auto-E** and Conqueror stacks. Still worth it: you have **more burst and kill pressure**.",
        "right": "E onto her — ideally right after she autos a minion",
        "wrong": [
          "Wait for her — she autos and E's you down if you go in",
          "Start Q and poke her, since her Conqueror trade beats yours",
          "E onto her — but only before she's autoed a minion"
        ]
      },
      {
        "id": "cassiopeia-02",
        "phase": "Level 1 & early",
        "q": "Where do you want the wave early vs Cassio, and why?",
        "a": "**Let her push you in.** Getting hit by a Cassio Q in a **long lane** usually means you lost your lane.",
        "right": "Let her push you in — a Q in a long lane loses your lane",
        "wrong": [
          "Push her in — her Q is too short to hurt you in a long lane",
          "Keep it in the middle so you can E her from either side",
          "Freeze it near her tower so she has to walk up to farm"
        ]
      },
      {
        "id": "cassiopeia-03",
        "phase": "Trading",
        "q": "Cassio already hit you with a Q. Should you jump on her?",
        "a": "**Never.** Let it **run out** and try again.",
        "right": "Never — let it run out, then try again",
        "wrong": [
          "Yes — jump on her before it fully ticks",
          "Yes — but only if you have HOB stacks up",
          "Only if she has already used her E on CS"
        ]
      },
      {
        "id": "cassiopeia-04",
        "phase": "Trading",
        "q": "Level 2 vs a bad Cassio. What's the simplest trade?",
        "a": "**Jump in instantly, EQ, proc HOB and run out.** Dodge her Q with your **passive MS** on the way out.",
        "right": "Jump in instantly, EQ, proc HOB, run out dodging Q with passive MS",
        "wrong": [
          "Wait for her Q to go down first, then EQ and stay to auto her down",
          "Q the wave first, then E onto her and fight through her Q and autos",
          "Jump in instantly, EQ, then stay in and out-sustain her Conqueror"
        ]
      },
      {
        "id": "cassiopeia-05",
        "phase": "Trading",
        "q": "How can you mindgame Cassio's Q when you land with EQ?",
        "a": "**EQ, wait a bit** to predict her Qing you once you land, **then E2 onto her**.",
        "right": "EQ, wait for her Q, then E2 onto her",
        "wrong": [
          "E2 onto her instantly, then Q her",
          "EQ, then E2 away from her Q",
          "Q first, then E2 when she Qs you"
        ]
      },
      {
        "id": "cassiopeia-06",
        "phase": "Trading",
        "q": "What's another trade pattern that dodges her Q before you proc passive?",
        "a": "**EQ, don't auto for HOB, keep running forward**, then **proc your passive once you've dodged her Q**.",
        "right": "EQ, skip the auto, keep moving, proc passive after dodging Q",
        "wrong": [
          "EQ, auto right away for HOB, then dodge her Q while running out",
          "E, wait in place for her Q, then Q and proc passive with HOB",
          "EQ, auto for HOB, then stand still to bait her Q into a miss"
        ]
      },
      {
        "id": "cassiopeia-07",
        "phase": "Trading",
        "q": "What's the safest way to play this matchup?",
        "a": "**React to her Q**, then **EQ forward to dodge it** for a good trade.",
        "right": "React to her Q, then EQ forward to dodge it",
        "wrong": [
          "EQ in first, then dodge her Q with E2 back",
          "Bait her Q, then EQ backward to dodge it",
          "Wait for her E, then EQ forward into her"
        ]
      },
      {
        "id": "cassiopeia-08",
        "phase": "Ult interactions",
        "q": "After level 6, how do you deal with Cassio's R?",
        "a": "Apply the **same mindgames** you use to dodge her Q.",
        "right": "Apply the same mindgames you use to dodge her Q",
        "wrong": [
          "Save your R to undo the stun once she lands it",
          "Stay far back until she wastes it on the wave",
          "Flash forward through it as soon as she casts it"
        ]
      },
      {
        "id": "cassiopeia-09",
        "phase": "Game plan",
        "q": "What's your overall game plan vs Cassio?",
        "a": "**Play aggressive and know your limits.** She's **extremely squishy early** but becomes **extremely unkillable** if you don't get a lead.",
        "right": "Play aggressive early — she's unkillable later without a lead",
        "wrong": [
          "Play safe early — she's very tanky early and falls off late",
          "Play passive and scale — you outscale her into the late game",
          "Play aggressive late — she's too strong early to trade into"
        ]
      }
    ]
  },
  {
    "id": "azir",
    "name": "Azir",
    "ddragon": "Azir",
    "threat": "Even",
    "cards": [
      {
        "id": "azir-01",
        "phase": "Level 1 & early",
        "q": "Level 1: Azir has Bone Plating and stands at the max range of his W soldiers. Should you start E and jump on him?",
        "a": "**No.** He has lots of space to **outrange you**, deny your passive and still hit you back, while you **miss CS** and push the wave into him.",
        "right": "No — he outranges you, denies passive and you miss CS and push the wave",
        "wrong": [
          "Yes — E start always wins level 1 vs Azir, even with Bone Plating up",
          "Yes — jump him now, his soldiers can't reach you at max range",
          "Only if you start Q and E together so you can push the wave first"
        ]
      },
      {
        "id": "azir-02",
        "phase": "Level 1 & early",
        "q": "Where do you want the wave at level 1 vs Azir, and how do you get it there?",
        "a": "On **your side**. Ideally **let him push** while you **proc his Bone Plating off**.",
        "right": "On your side — let him push while you proc his Bone Plating off",
        "wrong": [
          "On his side — shove hard with Q to deny him CS and plates",
          "In the middle — hold it there and trade freely with him",
          "Under his tower — crash it quickly and roam while he farms"
        ]
      },
      {
        "id": "azir-03",
        "phase": "Level 1 & early",
        "q": "Level 1: Azir just stands back and the wave is neutral. What do you do?",
        "a": "**Crash the second wave** so it will **push back to you** eventually.",
        "right": "Crash the second wave so it pushes back to you",
        "wrong": [
          "Freeze the wave in the middle and wait for him",
          "Let him push the first three waves into you",
          "Walk up and E onto him to force a trade early"
        ]
      },
      {
        "id": "azir-04",
        "phase": "Trading",
        "q": "Level 2: you jump in and a good Azir levels E to shield your damage. Was the trade worth it?",
        "a": "**Yes.** His **E cooldown is extremely long**, so you need to **punish him while it's down**.",
        "right": "Yes — his E has an extremely long cooldown, so punish while it's down",
        "wrong": [
          "No — his E shield wins him the trade and you lose your passive",
          "No — back off and don't trade again until you hit level 3",
          "Yes, but only because you used Ignite — without it you lose the trade"
        ]
      },
      {
        "id": "azir-05",
        "phase": "Trading",
        "q": "When are the best moments to punish Azir in lane?",
        "a": "On his **last hits**, or when he's in the **animation to place a soldier**.",
        "right": "On his last hits, or while he's in the animation to place a soldier",
        "wrong": [
          "Only right after he uses his ult, while it's on a long cooldown",
          "When his soldiers are standing right next to him to protect him",
          "Whenever he walks out of tower range, no matter what he's doing"
        ]
      },
      {
        "id": "azir-06",
        "phase": "Cooldown tracking",
        "q": "What's the most important thing to track vs Azir early game?",
        "a": "His **soldier recharge cooldown**. It's very long early. Rule of thumb: if he uses **2 soldiers**, he **won't have another one for a while**.",
        "right": "His soldier recharge — after 2 soldiers he won't have another for a while",
        "wrong": [
          "His Flash — he can't escape from you at all without it, so track it",
          "His ult — it's his only real damage early, so track it every time",
          "His mana — he runs out after three spells, so trade once he's spent"
        ]
      },
      {
        "id": "azir-07",
        "phase": "Cooldown tracking",
        "q": "Azir uses his Q. What does that tell you?",
        "a": "He **can't extend his dash**, so he is **very vulnerable** to you and your **W setup**.",
        "right": "He can't extend his dash, so he's very vulnerable to your W setup",
        "wrong": [
          "He's about to E onto you, so back off and wait for him to come in",
          "His soldiers are gone for the rest of the trade, so all-in him now",
          "Nothing — his Q is on a very short cooldown, so keep respecting it"
        ]
      },
      {
        "id": "azir-08",
        "phase": "Cooldown tracking",
        "q": "Azir has used 2 W's and his Q. What about his E?",
        "a": "He **won't have a good E**. Make sure you're **tracking his cooldowns** to catch this.",
        "right": "He won't have a good E — track his cooldowns to catch it",
        "wrong": [
          "His E is stronger now, so play safe until it's used",
          "His E cooldown has just reset, so expect a dash onto you any second",
          "His E becomes a long-range dash, so stay out of range"
        ]
      },
      {
        "id": "azir-09",
        "phase": "Trading",
        "q": "Should you trade heavily before your first base vs Azir?",
        "a": "**Yes**, heavy trading pre first base is very good for you. If he **doesn't let you**, it's fine to use your **stronger waveclear** to secure a better first recall.",
        "right": "Yes — and if he won't let you, use your waveclear for a better first recall",
        "wrong": [
          "No — wait until you have your first item, then start trading heavily",
          "No — farm safely and let him scale, your waveclear wins you the game",
          "Only if your jungler is nearby, otherwise he wins the heavy trades"
        ]
      },
      {
        "id": "azir-10",
        "phase": "Trading",
        "q": "Why is trading heavily and basing often so good for you vs Azir?",
        "a": "Your **component bases** (Dark Seal, Doran's Ring, boots, etc.) are **way better than his**. Ideally **prevent him from getting Blasting Wand for free**.",
        "right": "Your component bases are way better — deny him a free Blasting Wand",
        "wrong": [
          "He has no sustain, so he must recall first — let him get his Wand",
          "Your completed items spike earlier than his, so rush a full item",
          "He falls off hard after his first item, so let him buy Blasting Wand"
        ]
      },
      {
        "id": "azir-11",
        "phase": "Trading",
        "q": "At level 5 Azir's W starts to hurt a lot. How should you trade now?",
        "a": "Trade with your **W shield** and around his **Bone Plating / E cooldown**.",
        "right": "With your W shield and around his Bone Plating / E cooldown",
        "wrong": [
          "Whenever your Q is up, on any wave, regardless of his cooldowns",
          "Only with Ignite ready to finish him, ignoring your W shield",
          "Long trades on a big wave to out-sustain him through his W damage"
        ]
      },
      {
        "id": "azir-12",
        "phase": "Trading",
        "q": "You jump into Azir on a long wave without your W shield, and his E and Bone Plating are up. What happens?",
        "a": "He **shields your combo**, then **Qs behind you** to slow you and **runs you down** with Lethal Tempo autos, and gets another W charge if he hits you with E.",
        "right": "He shields your combo, Qs behind you to slow and runs you down with autos",
        "wrong": [
          "You win the trade because his soldiers are on cooldown after the jump",
          "He has to Flash away to survive, since his E shield is too small",
          "Nothing much — the long wave's minions block his soldiers' damage"
        ]
      },
      {
        "id": "azir-13",
        "phase": "Kill windows",
        "q": "You're getting ganked, or trying to run Azir down. Where do you position?",
        "a": "**Between him and where he wants to dash** to block his E. This is really easy with **Hail of Blades**.",
        "right": "Between him and where he wants to dash, to block his E",
        "wrong": [
          "Behind him, so his dash takes him toward your tower",
          "Far away, staying safely outside of his soldier range",
          "On top of his soldiers so you can cancel them out"
        ]
      },
      {
        "id": "azir-14",
        "phase": "Ult interactions",
        "q": "Azir has his ult up. How do you go in on him?",
        "a": "Don't directly E2 onto him, he can **ult you away or into his tower**, forcing you to ult. **E1, then press S** and pretend you'll E2. This works even vs very good Azirs.",
        "right": "E1, then press S and pretend to E2 — don't E2 straight onto him",
        "wrong": [
          "E2 straight onto him right away before he can react with his ult",
          "Flash in first to bait out his ult, then E2 straight onto him",
          "Ult first to reset, then E2 straight onto him through his soldiers"
        ]
      },
      {
        "id": "azir-15",
        "phase": "Ult interactions",
        "q": "When should you trade ults with Azir?",
        "a": "**Only if you can dive him after.** Keep your ult to **impact the map**, since Azir's goal is just to **keep you in lane**.",
        "right": "Only if you can dive him after — keep your ult to impact the map",
        "wrong": [
          "Every time his ult is up, so you can cancel it before he uses it",
          "Never — keep your ult for lane trades, since he wants to roam",
          "At level 6 straight away, since that's how you win the lane early"
        ]
      },
      {
        "id": "azir-16",
        "phase": "Mid game",
        "q": "After Blasting Wand and level 7, Azir starts beating you 1v1. What's your plan?",
        "a": "**Abuse your waveclear** and **wreak havoc on the map**. His champion is severely lacking **waveclear and skirmishing power**.",
        "right": "Abuse your waveclear and wreak havoc on the map",
        "wrong": [
          "Keep trading — he's still weaker than you 1v1",
          "Freeze the wave near your tower and play for your jungler",
          "Stay mid and match his farm until three items"
        ]
      },
      {
        "id": "azir-17",
        "phase": "Mid game",
        "q": "You have vision of one of Azir's soldiers. Why is that useful?",
        "a": "You **also have vision of Azir**. Use it to **stop his bases** and land **very good W's** on him, since some Azirs won't expect you to see them.",
        "right": "You also see Azir — stop his bases and land good W's",
        "wrong": [
          "You can kill the soldier for gold, so walk to it",
          "It shows you exactly where his next E will dash to, so dodge it",
          "It means his ult is on cooldown, so go in now"
        ]
      },
      {
        "id": "azir-18",
        "phase": "Mid game",
        "q": "Later in the lane, Azir Qs you and starts stacking Lethal Tempo. What do you do?",
        "a": "**Let his stacks run out.** His **extended trades** are very strong.",
        "right": "Let his Lethal Tempo stacks run out — his extended trades are strong",
        "wrong": [
          "Fight back immediately, before he can stack up any more Lethal Tempo",
          "E onto him to reset his stacks, since his extended trades are weak",
          "Ignite him right away — Ignite cancels his Lethal Tempo stacks"
        ]
      },
      {
        "id": "azir-19",
        "phase": "Mid game",
        "q": "What's Azir's big item spike?",
        "a": "**Nashor's Tooth.** He becomes extremely broken there, so **respect the spike**. With some HP too, he's very hard to beat 1v1 unless you have a **good W angle**.",
        "right": "Nashor's Tooth — respect it; with HP he's hard to beat without a good W",
        "wrong": [
          "Blasting Wand — but after that he falls off, so fight him at Nashor's",
          "Rabadon's — he's weak until 4 items, so Nashor's is a free fight",
          "Zhonya's — only his ult matters before that, so ignore Nashor's"
        ]
      },
      {
        "id": "azir-20",
        "phase": "Ult interactions",
        "q": "Azir ults and knocks you up. What should you keep in mind about your own ult?",
        "a": "His R burst isn't to be underestimated, he can **auto you 1–2 times** while you're knocked up. Be careful **how long you hold your ult**, especially vs high-damage builds (Sorcs / Shadowflame).",
        "right": "He can auto you 1–2 times while knocked up — don't hold your ult too long",
        "wrong": [
          "His ult does no damage, so hold your ult as long as you like",
          "Always ult instantly the moment his ult comes out, before the knockup",
          "Your ult can't be cast while you're knocked up, so wait it out fully"
        ]
      },
      {
        "id": "azir-21",
        "phase": "Game plan",
        "q": "How do you beat Azir overall?",
        "a": "**Early game** and through **number advantages**. He's **extremely stationary** and needs **time to scale**.",
        "right": "Early game and number advantages — he's stationary and needs time",
        "wrong": [
          "Late game 1v1s once you have three items and he can't keep up",
          "By farming safely and outscaling him, since he falls off later",
          "By splitpushing in a side lane and avoiding him until late game"
        ]
      },
      {
        "id": "azir-22",
        "phase": "Game plan",
        "q": "Is Azir still a good matchup for Ekko now that he goes W max with a Nashor's rush?",
        "a": "It's **not as free as before**, but unless you're against a **Challenger Azir or a pro player** you should **still be favoured**.",
        "right": "Not as free as before, but you're still favoured unless he's Challenger/pro",
        "wrong": [
          "Yes — it's still completely free, even against Challenger or pro Azirs",
          "No — Azir is now heavily favoured unless you're Challenger yourself",
          "It's even now — neither side is favoured until you both hit level 11"
        ]
      }
    ]
  },
  {
    "id": "mel",
    "name": "Mel",
    "ddragon": "Mel",
    "threat": "Even",
    "cards": [
      {
        "id": "mel-01",
        "phase": "Level 1 & early",
        "q": "It's level 1 vs Mel. What do you level and what's your plan?",
        "a": "**Don't skill anything** and **bait her spells**. She can skill **E** to deny you jumping on her with E + Hail of Blades.",
        "right": "Hold your skill point and bait her spells — she may have skilled E",
        "wrong": [
          "Level E and jump on her immediately — HOB wins before she can E",
          "Level Q and shove the first wave so she can't trade on you early",
          "Level W and wait in the brush so she walks into the stun zone"
        ]
      },
      {
        "id": "mel-02",
        "phase": "Level 1 & early",
        "q": "Level 1: Mel starts Q. How do you punish it?",
        "a": "Punish her on **last hits** with **E + Hail of Blades**.",
        "right": "Punish her on last hits with E + Hail of Blades",
        "wrong": [
          "Freeze the wave and wait until you hit level 2",
          "Back off — her Q start wins the level 1 for her",
          "Ignite her the moment she walks up for a last hit"
        ]
      },
      {
        "id": "mel-03",
        "phase": "Trading",
        "q": "Level 2: how do you deal with Mel's E when you go in?",
        "a": "You can do the classic **EQ, then wait / press S** to bait out her E, but it's not really needed: you can **proc your passive through her E** as long as you **EQ + E2**.",
        "right": "EQ + E2 procs your passive through her E (or EQ and press S to bait it)",
        "wrong": [
          "You can't proc through it — wait until her E is down before going in at all",
          "W first so she can't use E while you're inside the zone, then EQ onto her",
          "Flash over her E every time so the root can't stop your passive proc"
        ]
      },
      {
        "id": "mel-04",
        "phase": "Trading",
        "q": "When should you avoid trading with Mel?",
        "a": "When she has **both W and E up**, unless you have your **W shield**.",
        "right": "When she has both W and E up, unless you have your W shield",
        "wrong": [
          "Whenever her Q is off cooldown, even if you have your W shield",
          "Only when she has her ult up, since her other spells don't matter",
          "Never — you always win trades on her as long as you have E up"
        ]
      },
      {
        "id": "mel-05",
        "phase": "Trading",
        "q": "Mel has her W up. How do you trade?",
        "a": "**E + auto auto** instead of EQ. She'll **reflect your Q** but won't be able to **deny your passive**.",
        "right": "E + auto auto instead of EQ — she reflects Q but can't deny passive",
        "wrong": [
          "EQ as normal and hope she misses the W timing, since it's a short window",
          "Q her from max range to bait the W, then E in once the reflect is down",
          "Don't trade at all until level 6, since her W shuts down every combo"
        ]
      },
      {
        "id": "mel-06",
        "phase": "Mid game",
        "q": "After level 5, Mel's Q hurts a lot. How do most Ekko players lose this matchup?",
        "a": "By **trading way too much after first base**. If she holds E + W you have very limited ways to beat her 1v1, so **neutralise her** with your **superior waveclear, roams and skirmishes**.",
        "right": "Trading too much after first base — neutralise her with waveclear and roams",
        "wrong": [
          "Roaming too much and losing farm — you need to stay mid and trade on her",
          "Not trading enough before level 6 — you have to force fights on every wave",
          "Building Dusk and Dawn too early — you should rush pure burst instead"
        ]
      },
      {
        "id": "mel-07",
        "phase": "Mid game",
        "q": "After level 7 on a cannon wave, why do you need to be careful about Q-ing the wave?",
        "a": "She can **stand in front of it, reflect your Q** and trade on you; your Q slows, so **her Q is easier to land**. You usually won't crash the cannon wave, since your Q's come back too late and you'll be chunked.",
        "right": "She stands in front, reflects your Q, and your slow makes her Q easier",
        "wrong": [
          "Her ult executes the cannon minion, so you lose the gold if you Q it",
          "Her W heals her from the cannon if your Q hits it while reflecting",
          "Your Q doesn't kill cannons until 2 items, so she gets free poke"
        ]
      },
      {
        "id": "mel-08",
        "phase": "Mid game",
        "q": "How should you handle a cannon wave vs Mel after level 7?",
        "a": "**Trade once with your W up** to **bait her W**, then **push**. Normal waves aren't a problem since you can delete them right away.",
        "right": "Trade once with W up to bait her W, then push",
        "wrong": [
          "Q the wave immediately before she gets there",
          "Skip the cannon wave entirely and roam instead",
          "Let it push in and freeze it near your tower"
        ]
      },
      {
        "id": "mel-09",
        "phase": "Trading",
        "q": "How do you avoid Mel's poke, including her reflected Q?",
        "a": "**E the reflected Q and her Q.** Do the same if you see her **E might connect** on you.",
        "right": "E the reflected Q and her Q, and her E if it might connect",
        "wrong": [
          "Stand behind your minions — they block all of her poke spells",
          "Use your W shield to soak every Q, and only E her E root",
          "Walk sideways out of it — her Q is too slow to land on you"
        ]
      },
      {
        "id": "mel-10",
        "phase": "Ult interactions",
        "q": "How do you judge whether Mel's Q + ult will kill you?",
        "a": "Her Q + ult does a lot, especially the **more passive stacks you have**. There is an execute animation, but it's best to **limit test the damage yourself**, since the indicator is very hard to react to and **shows up late**.",
        "right": "Limit test it yourself — the execute indicator shows up too late to react",
        "wrong": [
          "Wait for the execute indicator to appear, then ult away to rewind the damage",
          "Don't worry about it — her ult can never execute you, only hit for damage",
          "Count her autos on you — after three of them you're always in execute range"
        ]
      },
      {
        "id": "mel-11",
        "phase": "Runes & items",
        "q": "How does Dusk and Dawn change the Mel matchup?",
        "a": "Her **E can no longer stop your passive proc**, and you can **outrun her Q** with your passive proc right after. She usually isn't even fast enough to cast E after D&D if you **move away instantly**.",
        "right": "Her E can't stop your passive proc, and you outrun her Q afterwards",
        "wrong": [
          "It lets you reflect her Q back at her the same way her W reflects yours",
          "It does nothing in this matchup, since her W blocks the D&D proc",
          "It makes her ult unable to execute you, so you can all-in her freely"
        ]
      }
    ]
  },
  {
    "id": "anivia",
    "name": "Anivia",
    "ddragon": "Anivia",
    "threat": "Even",
    "cards": [
      {
        "id": "anivia-01",
        "phase": "Runes & items",
        "q": "What do you take vs Anivia instead of Doran's Ring, Ignite and Scorch, and why?",
        "a": "**Dark Seal, Gathering Storm and TP**, because it's **really hard to kill her** unless she's really bad.",
        "right": "Dark Seal, Gathering Storm and TP, because she's very hard to kill",
        "wrong": [
          "Doran's Shield, Second Wind and Ignite, to survive her poke in lane",
          "Dark Seal, Scorch and Ignite, because she's easy to kill early on",
          "Doran's Ring, Electrocute and TP, because you want kill pressure"
        ]
      },
      {
        "id": "anivia-02",
        "phase": "Laning",
        "q": "Anivia's auto range is really long. How do you farm?",
        "a": "**Q minions at max range** so you don't get poked and die, especially vs an **Ignite Anivia**.",
        "right": "Q minions at max range so you don't get poked",
        "wrong": [
          "Stand in melee range and last hit with autos",
          "Stand behind her wave so you can dodge her Q",
          "Shove with E autos every wave to stay safe"
        ]
      },
      {
        "id": "anivia-03",
        "phase": "Laning",
        "q": "When and how do you recall first vs Anivia?",
        "a": "Ideally **base on 400 gold**, buy **Doran's Ring** and **TP back to lane** if needed (most of the time it is).",
        "right": "Base on 400g, buy Doran's Ring and TP back if needed",
        "wrong": [
          "Base on 1300g so you can buy your first component",
          "Never base before level 6, stay in lane to farm",
          "Base on 800g, buy a Lost Chapter and TP back to lane"
        ]
      },
      {
        "id": "anivia-04",
        "phase": "Trading",
        "q": "Anivia has Q up and you want to trade. How do you do it?",
        "a": "**E Q her but don't use your E auto**: **bait out her Q**, then use your **E2**. Ideally do this with your **W shield up**.",
        "right": "E Q but hold the E auto, bait her Q, then E2, ideally with W up",
        "wrong": [
          "E onto her right away and auto her, then Q before her stun lands",
          "Wait under your tower until her Q is down, then E2 straight in",
          "W on her first, then E2 straight onto her before she can react with Q"
        ]
      },
      {
        "id": "anivia-05",
        "phase": "Game plan",
        "q": "How do you get kills on Anivia?",
        "a": "Killing her **solo is really hard**, but you can **set her up for your jungler**. Hitting **W on her is generally easy** because she has **no dash**.",
        "right": "Set her up for your jungler; W is easy because she has no dash",
        "wrong": [
          "Solo kill her at level 3 with Ignite; she can't escape your E",
          "Dive her while her passive is up; the egg is easy to break",
          "Wait for her ult to run out, then all-in her solo with Ignite"
        ]
      }
    ]
  },
  {
    "id": "vex",
    "name": "Vex",
    "ddragon": "Vex",
    "threat": "Even",
    "cards": [
      {
        "id": "vex-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Vex. When can you trade back with E start?",
        "a": "As long as she **doesn't proc Electrocute with E-auto-auto**. **Space her E** to make that happen.",
        "right": "As long as she doesn't proc Electrocute with E-auto-auto",
        "wrong": [
          "Only once she has used her fear on a minion first",
          "Any time — her level 1 damage can't punish an E start",
          "Only after she procs Electrocute, since it's on cooldown"
        ]
      },
      {
        "id": "vex-02",
        "phase": "Level 1 & early",
        "q": "How can you play her E aggressively?",
        "a": "**Space her E aggressively** and **react to it by Eing sideways or forward** to dodge and retaliate.",
        "right": "React by Eing sideways or forward to dodge and retaliate",
        "wrong": [
          "Walk straight back out of it and trade once it has expired",
          "Stand in it and tank it, then combo her while it's down",
          "Flash forward through it to reach her before it lands"
        ]
      },
      {
        "id": "vex-03",
        "phase": "Trading",
        "q": "What's the general trading approach vs Vex?",
        "a": "**Respect her fear**, bait and dodge spells with your E, then **punish her cooldowns** while playing around your **HOB cooldown**.",
        "right": "Respect fear, bait and dodge with E, punish her cooldowns with HOB",
        "wrong": [
          "Ignore her fear and all-in her whenever your HOB is off cooldown",
          "Play passive and farm until Dusk and Dawn, never trading before it",
          "Poke her with Q from range and avoid using E so you dodge her fear"
        ]
      },
      {
        "id": "vex-04",
        "phase": "Trading",
        "q": "Vex has her fear up. Should you jump into her?",
        "a": "**Never.** But you can **bait it**: EQ, pretend to E2 onto her, then **jump on a minion or let it expire**.",
        "right": "Never — bait it with a fake E2, then hop a minion or let it expire",
        "wrong": [
          "Yes — your E2 is fast enough to land before she can cast her fear",
          "Yes, as long as your W shield is up the fear won't stop your passive",
          "Never — wait for her to use it on a minion before you even EQ"
        ]
      },
      {
        "id": "vex-05",
        "phase": "Trading",
        "q": "How can you dodge Vex's Q?",
        "a": "**E over it** with good timing.",
        "right": "E over it with good timing",
        "wrong": [
          "Walk behind your minions",
          "Flash sideways once it's cast",
          "W it to block the missile"
        ]
      },
      {
        "id": "vex-06",
        "phase": "Trading",
        "q": "You get hit by her fear while holding E2. What do you do?",
        "a": "**Buffer the CC** by timing your **E2 onto something**.",
        "right": "Buffer the CC by timing your E2 onto something",
        "wrong": [
          "Nothing — the fear cancels your E2 completely",
          "Flash out as soon as the fear starts to tick",
          "Hold E2 until the fear ends and then jump her"
        ]
      },
      {
        "id": "vex-07",
        "phase": "Trading",
        "q": "Once you have W, can you trade when her passive is up?",
        "a": "**Yes**, but you must **hit your stun** or you won't be able to proc your passive.",
        "right": "Yes, but only if you hit your W stun",
        "wrong": [
          "No, never trade while her passive is up",
          "Yes, any time, the passive doesn't matter",
          "Yes, but only if you dodge her Q first"
        ]
      },
      {
        "id": "vex-08",
        "phase": "Trading",
        "q": "What W pattern works well vs Vex's short range?",
        "a": "**W first, then EQ** to slow her with W and Q. Once she's **stunned, commit** even if her passive is up. Otherwise just **E onto a minion or walk back**.",
        "right": "W first, then EQ; commit once she's stunned, otherwise disengage",
        "wrong": [
          "EQ first, then W onto yourself so the shield absorbs her fear",
          "W first, but never commit while her passive is up, even if stunned",
          "EQ and E2 straight onto her, then W behind her to cut off her escape"
        ]
      },
      {
        "id": "vex-09",
        "phase": "Mid game",
        "q": "How does Dusk and Dawn change the matchup?",
        "a": "Her **fear won't stop you from proccing passive**. If you get **Mercs value** vs her team, you can almost **completely ignore her** and run through it.",
        "right": "Her fear no longer stops your passive — with Mercs you can ignore her",
        "wrong": [
          "It doesn't — her fear still cancels your passive, so play for the map",
          "It lets you heal through her poke, so you can win extended lane trades",
          "Her fear no longer stops you, but Mercs are useless vs her team comp"
        ]
      }
    ]
  },
  {
    "id": "syndra",
    "name": "Syndra",
    "ddragon": "Syndra",
    "threat": "Even",
    "cards": [
      {
        "id": "syndra-01",
        "phase": "Level 1 & early",
        "q": "Syndra took First Strike and no Bone Plating. What's your level 1 plan?",
        "a": "**Force an E start** and make her game very hard from level 1.",
        "right": "Force an E start and make her game very hard from level 1",
        "wrong": [
          "Start Q and farm safely, since First Strike wins her every trade",
          "Start W for the shield and wait to trade until you reach level 3",
          "Let her push and only look to trade at level 6"
        ]
      },
      {
        "id": "syndra-02",
        "phase": "Level 1 & early",
        "q": "What's the level 1 gank trick vs a First Strike, no Bone Plating Syndra?",
        "a": "**Wrap around the raptor wall** and **gank your own lane** level 1 to take **half her HP**.",
        "right": "Wrap around the raptor wall and gank your own lane for half her HP",
        "wrong": [
          "Walk straight down river and hide in the lane brush until she walks up",
          "Ask your jungler to invade her buff while you ward her raptor entrance",
          "Leave lane level 1 to gank bot, since she can't punish it"
        ]
      },
      {
        "id": "syndra-03",
        "phase": "Level 1 & early",
        "q": "Syndra has Bone Plating. Should you start E?",
        "a": "**No**, unless she **walks past your wave**. You'd lose too much **control over the wave** for no real benefit. **Space her Q's** instead.",
        "right": "No, unless she walks past your wave — space her Q's instead",
        "wrong": [
          "Yes — Bone Plating doesn't block passive, so E start wins",
          "Yes, but only if you go in with Q first to pop Bone Plating early",
          "No — you should start W instead and just shield her Q's all lane"
        ]
      },
      {
        "id": "syndra-05",
        "phase": "QE interaction",
        "q": "Most Syndras E you away as soon as you jump on them. What's the key interaction?",
        "a": "**Buffer her QE with your E2**: get hit by her E, then **E2 onto her** so it **cancels the knockback**, and you proc your passive.",
        "right": "Get hit by her E, then E2 onto her to cancel the knockback",
        "wrong": [
          "Use E1 before her E lands, so you dash past it and dodge the stun",
          "Flash over her sphere as she casts E, then follow up",
          "Back off until her E is down, since you can never buffer through it"
        ]
      },
      {
        "id": "syndra-06",
        "phase": "QE interaction",
        "q": "Syndra just used her E. What timing should you play around?",
        "a": "Her **E cooldown is very long** compared to yours, so you have a **timer to jump in right after your E comes back up**.",
        "right": "Her E is much longer than yours — jump in right as your E comes back",
        "wrong": [
          "Her Q is much shorter than yours — wait for it to be down before you jump in",
          "Her E is shorter than yours — always jump in before she gets it back up again",
          "Her W cooldown is long — jump only after she uses it"
        ]
      },
      {
        "id": "syndra-07",
        "phase": "QE interaction",
        "q": "You think Syndra is about to land QE on you. What should you do?",
        "a": "**E her combo.** It's very worth it, because her **E cooldown is much longer** than yours.",
        "right": "E her combo — her E cooldown is much longer than yours",
        "wrong": [
          "Save E — your W shield blocks the whole QE stun anyway",
          "Walk into it — the stun is short enough to be ignored",
          "Flash it — your E cooldown is far longer than hers"
        ]
      },
      {
        "id": "syndra-08",
        "phase": "Mid game",
        "q": "Syndra gets her Q upgrade and the lane becomes hard. What now?",
        "a": "By then you're **level 7**, so **look to roam**. Don't EQ onto her directly if she has **a lot of space in the lane**, since she easily outranges your combo.",
        "right": "You're lv7 — roam, and don't EQ her directly when she has space",
        "wrong": [
          "You're lv5 — all-in her now before her Q upgrade fully kicks in",
          "You're lv7 — stay in lane and EQ her on cooldown to deny her farm",
          "You're lv9 — freeze at tower and wait for Dusk and Dawn to fight"
        ]
      },
      {
        "id": "syndra-09",
        "phase": "Mid game",
        "q": "You're playing aggressive on Syndra in a side lane. Which way should you come at her, and why?",
        "a": "Come from **multiple angles** so her **E doesn't get value**, and **flank her from fog of war**.",
        "right": "From multiple angles and out of fog, so her E gets no value",
        "wrong": [
          "Straight down the lane, so her E only knocks you back",
          "From behind her wave, so her spheres hit the minions first",
          "From max range with Q poke, so she burns her E early"
        ]
      },
      {
        "id": "syndra-10",
        "phase": "Runes & items",
        "q": "Why are Mercury's Treads valuable into Syndra?",
        "a": "She has a lot of **burst**, and you can **ignore most of her stun**. If they're good against the rest of her team too, think about picking them up.",
        "right": "She has lots of burst and you can ignore most of her stun",
        "wrong": [
          "They cancel her ult completely, so she can't kill you at all",
          "Her damage is mostly physical, so the armor counters her",
          "They make you immune to her E, so you can always walk through"
        ]
      }
    ]
  },
  {
    "id": "tristana",
    "name": "Tristana",
    "ddragon": "Tristana",
    "threat": "Even",
    "cards": [
      {
        "id": "tristana-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Tristana. When should you E onto her?",
        "a": "Only if she **steps inside your wave**, **takes caster aggro** and **autos you before E'ing** — then she can't stack her bomb much before you run out with HOB. Otherwise **don't E her thoughtlessly**, especially with **Bone Plating**.",
        "right": "Only if she steps into your wave, takes aggro and autos you before E",
        "wrong": [
          "Right away, whenever she walks up — especially if she has Bone Plating",
          "Only after she has used her W, since she can't jump out of your combo",
          "Whenever she autos the wave, even if she's standing outside your minions"
        ]
      },
      {
        "id": "tristana-02",
        "phase": "Trading",
        "q": "What's the most important thing in the Tristana matchup?",
        "a": "**Always hold your E for her W.**",
        "right": "Always hold your E for her W",
        "wrong": [
          "Always use your E to engage first",
          "Always hold your W for her E",
          "Always dodge her E with your E"
        ]
      },
      {
        "id": "tristana-03",
        "phase": "Trading",
        "q": "You EQ onto Tristana while her W is up. What happens?",
        "a": "She **E's, W's to slow you**, stacks her whole bomb and **out-trades you hard** — unless you have your **W shield**, which makes it fine.",
        "right": "She E's, W slows you, stacks her bomb and outtrades you — unless W shield",
        "wrong": [
          "She W's away instantly, so you get a free trade as long as you proc passive",
          "She can't stack her bomb in time, so you win unless she has Bone Plating",
          "She E's and W's away to safety, so the trade ends with no damage either way"
        ]
      },
      {
        "id": "tristana-04",
        "phase": "Trading",
        "q": "So how do you trade with Tristana?",
        "a": "**Time your EQ with a last hit and HOB** (a bit skillchecky), or **only trade with your W up**.",
        "right": "Time EQ with a last hit and HOB, or only trade with W up",
        "wrong": [
          "EQ her the moment she W's in, before she can stack her bomb",
          "Trade first with W down, then save your W for her all-in",
          "Wait for her E on the wave, then all-in her without HOB"
        ]
      },
      {
        "id": "tristana-05",
        "phase": "Map & roams",
        "q": "When should you roam vs Tristana?",
        "a": "**Right after one-shotting the wave.** She takes plates extremely fast, and if you leave on a **cannon wave** she'll **destroy your tower**.",
        "right": "Right after one-shotting the wave — never leave on a cannon wave",
        "wrong": [
          "Right after a cannon wave — she won't take plates fast on her own",
          "Whenever she backs — she can't push the wave quickly without you",
          "After a slow push — she struggles to clear a big wave before plates"
        ]
      },
      {
        "id": "tristana-06",
        "phase": "Mid & late game",
        "q": "You're winning and want to W Tristana after lane. What do you think about?",
        "a": "Her **W'ing away**. Many won't expect you to put the W **extremely deep to cut off their W path**.",
        "right": "Her W escape — put your W deep to cut off her W path",
        "wrong": [
          "Her R — put your W short so she can't knock you away",
          "Her bomb — put your W on yourself to shield it fast",
          "Her E — put your W on her to stop the bomb stacking"
        ]
      },
      {
        "id": "tristana-07",
        "phase": "Ult interactions",
        "q": "Tristana might R you away. What do you do?",
        "a": "**Hold your E2** — you can **buffer her R with E2** and follow her.",
        "right": "Hold your E2 to buffer her R and follow her",
        "wrong": [
          "Use E2 early so you're already on top of her",
          "Flash in first so her R pushes you shorter",
          "Walk away, since you can't follow her R at all"
        ]
      },
      {
        "id": "tristana-08",
        "phase": "Ult interactions",
        "q": "Tristana jumps away while still stunned in the air. What happened?",
        "a": "She **W-buffered your stun** — don't be confused by it.",
        "right": "She buffered your stun with her W",
        "wrong": [
          "She used QSS to cleanse it mid-air",
          "Your W expired just before it landed",
          "Her R knockback cancelled your stun"
        ]
      }
    ]
  },
  {
    "id": "singed",
    "name": "Singed",
    "ddragon": "Singed",
    "threat": "Even",
    "cards": [
      {
        "id": "singed-01",
        "phase": "Level 1",
        "q": "How does Singed beat you level 1?",
        "a": "He **hard beats you** if you go for an **extended trade** or **skill E into him**, with **Conqueror**, perma-tapping his **Q** and getting a lot of **movespeed from his passive**.",
        "right": "Extended trades or E-ing into him — his Conqueror, Q and passive MS win it",
        "wrong": [
          "He doesn't — Ekko wins level 1 easily, even in extended trades",
          "Only if he flips you under your tower, since his Q is weak at level 1",
          "Short trades — his Ignite and flip win, but extended trades favour you"
        ]
      },
      {
        "id": "singed-02",
        "phase": "Level 1",
        "q": "When should you trade with Singed early?",
        "a": "**Only if you know what he started level 1.** Singeds are usually OTPs with very different setups, and **him flipping you into his wave** is also bad for you.",
        "right": "Only if you know what he started — getting flipped into his wave is bad too",
        "wrong": [
          "Whenever he's proxy farming, no matter what he started level 1",
          "Any time he uses his Q, since his setup is the same every game",
          "Only after level 6, once you know his whole rune and skill setup"
        ]
      },
      {
        "id": "singed-03",
        "phase": "Trading",
        "q": "When should you never jump on Singed?",
        "a": "When he can **flip you into his tower**, especially if he has his **W up to ground you**.",
        "right": "When he can flip you into his tower, especially with W up",
        "wrong": [
          "When his Q is on cooldown, since that's when he's most dangerous",
          "When he's on your side of the lane, near your own tower",
          "When he's below half HP and about to back off anyway"
        ]
      },
      {
        "id": "singed-04",
        "phase": "Trading",
        "q": "How can you deal with Singed's E (flip)?",
        "a": "**Buffer it with your E2.**",
        "right": "Buffer it with your E2",
        "wrong": [
          "W yourself to block it",
          "Flash before it lands",
          "Q him to cancel the flip"
        ]
      },
      {
        "id": "singed-05",
        "phase": "Ult",
        "q": "Singed ults. What do you do?",
        "a": "**Don't fight him.** He gains a lot of stats and is completely OP. **Kite him and ignore him** — **never chase Singed**.",
        "right": "Don't fight — kite and ignore him, never chase Singed",
        "wrong": [
          "Fight him — his ult makes him much easier to stun and hit",
          "Chase him down with E2 and finish him before it ends",
          "W-stun him and all-in before he can kite you"
        ]
      }
    ]
  },
  {
    "id": "annie",
    "name": "Annie",
    "ddragon": "Annie",
    "threat": "Even",
    "cards": [
      {
        "id": "annie-01",
        "phase": "Level 1",
        "q": "Level 1 vs Annie. What should you avoid?",
        "a": "Giving her **free poke**. Her **auto attack range is extremely long**.",
        "right": "Giving her free poke — her auto range is extremely long",
        "wrong": [
          "Using Q on the casters — it pushes the wave into her",
          "Standing behind your wave — her stun goes through it",
          "Hitting level 2 before her — she punishes the shove hard"
        ]
      },
      {
        "id": "annie-02",
        "phase": "Level 1",
        "q": "Should you E on top of Annie level 1?",
        "a": "**No.** She can **deny your passive with both E and Q start**, unless she **wastes her spell** somehow.",
        "right": "No — she denies your passive with E or Q, unless she wastes her spell",
        "wrong": [
          "Yes — it's your strongest level 1 trade, since she can't deny the proc",
          "Yes, but only if she started Q, since her E can't deny the passive",
          "Only if she has Bone Plating, since you need to poke it off right away"
        ]
      },
      {
        "id": "annie-03",
        "phase": "Level 1",
        "q": "What's your level 1 wave plan vs Annie?",
        "a": "**Q the casters from an angle**, then **Q the whole wave** to avoid laning vs her level 1, and play to get **level 2 first on the next wave in the middle**. She'll burn passive stacks or E-shield the wave but can't match your waveclear, so you can **base on the third wave**.",
        "right": "Q casters from an angle, then the wave, get lv2 first and base on the third wave",
        "wrong": [
          "Freeze the wave on your side and fight her at level 1 while her E is down",
          "Hold your Q and trade with autos, then let her push you in for level 2",
          "Let her shove the first wave, then E on her as soon as you hit level 2"
        ]
      },
      {
        "id": "annie-04",
        "phase": "Trading",
        "q": "Why is Annie's E such a problem for your trades?",
        "a": "Its **cooldown is very short**. She can **shield your damage**, but more importantly she can **dodge your E+Q with the movespeed**.",
        "right": "Short cooldown — it shields your damage and its MS dodges your E+Q",
        "wrong": [
          "It reflects your Q damage back at you and stops your passive procs",
          "It stuns you if you E onto her while the shield is still up on her",
          "It gives her a long-range dash, so she can always escape your EQ"
        ]
      },
      {
        "id": "annie-05",
        "phase": "Trading",
        "q": "The wave is on your side and Annie walks into it. What's your trade?",
        "a": "**E → auto → Q at the end.** Space her W with your E+Q so you don't get insta-stunned (this only works if she stuns you with Q).",
        "right": "E → auto → Q at the end, spacing her W",
        "wrong": [
          "Q → E → auto right on top of her",
          "W → E → Q straight into her stun",
          "Q from max range and walk back out"
        ]
      },
      {
        "id": "annie-06",
        "phase": "Trading",
        "q": "Why does the normal E+Q combo struggle vs Annie?",
        "a": "It's very easy for her to **dodge it with her E movespeed**, and you'll likely **not proc your passive through the stun** even if you land it.",
        "right": "She dodges it with E MS, and you won't proc passive through her stun",
        "wrong": [
          "Her E shield blocks all your Q damage, so the passive never procs on her",
          "She can Flash out of it every time, since her Flash is always up early",
          "Her Tibbers body-blocks your E, so you can't reach her with E2 anymore"
        ]
      },
      {
        "id": "annie-07",
        "phase": "Trading",
        "q": "You notice you'll get stunned by Annie's Q while you E. What do you do?",
        "a": "**Wait until the very last moment to E2** onto her. You'll be stunned while connecting, giving you **more time to proc your passive** after.",
        "right": "Wait until the last moment to E2, so you have time to proc passive after",
        "wrong": [
          "E2 instantly so you're on top of her and connect before the stun lands",
          "Cancel the trade and walk away, since a stun means your passive is denied",
          "Flash forward right after the stun so you proc the passive a bit faster"
        ]
      },
      {
        "id": "annie-08",
        "phase": "Trading",
        "q": "What's the alternative combo once you have W vs Annie?",
        "a": "**E+Q, W**, wait to see how your Q connects, then **E2 onto her** if your **W stun hits** or she gets **hit by both Q's**.",
        "right": "E+Q, W, then E2 if your W stun hits or both Q's hit her",
        "wrong": [
          "W first, then E2 straight onto her before she can use her E",
          "E2 onto her right away, then W on top of yourself for the stun",
          "Q first, E2 onto her, then throw W behind her to cut off escape"
        ]
      },
      {
        "id": "annie-09",
        "phase": "Trading",
        "q": "When is poking Annie with E+Q fine?",
        "a": "When it **forces her E**.",
        "right": "When it forces her E",
        "wrong": [
          "Only under her tower",
          "Only when Tibbers is up",
          "Never — it always loses"
        ]
      },
      {
        "id": "annie-10",
        "phase": "Trading",
        "q": "How should you use your W vs Annie?",
        "a": "**Only for the shield.** Hitting her with the W stun is **nearly impossible due to her E movespeed**.",
        "right": "Only for the shield — her E MS makes the stun nearly impossible to land",
        "wrong": [
          "To stun her from fog every time, since she can't see the W cast coming",
          "To zone her off the wave so she can't farm or poke you with her autos",
          "To block her Q stun, since the W shield makes you immune to her stun"
        ]
      },
      {
        "id": "annie-11",
        "phase": "Ult & map",
        "q": "Annie uses her R in lane. What do you do?",
        "a": "**Be happy** and **let it run out**. Don't fight her while it's still there. Try to **kill it for +50 gold**; it's very easy to last hit with Ekko passive.",
        "right": "Let it run out, don't fight while it's up, and try to kill it for +50 gold",
        "wrong": [
          "Fight her right away while her R is on cooldown, and ignore Tibbers",
          "Recall right away, since Tibbers zones you off the wave for its full duration",
          "Ult to dodge Tibbers' damage, then all-in her while she's out of spells"
        ]
      },
      {
        "id": "annie-12",
        "phase": "Ult & map",
        "q": "What's Annie's biggest weakness, and how do you exploit it?",
        "a": "Her **waveclear is severely limited**. **Ignore her and impact the map** as early as possible, unless you see her misplaying the trading patterns.",
        "right": "Limited waveclear — ignore her and impact the map early",
        "wrong": [
          "Low damage — fight her in every 1v1 when your passive is up",
          "No mobility — dive her under her tower with your jungler",
          "Weak late game — just farm safely and outscale her later"
        ]
      },
      {
        "id": "annie-13",
        "phase": "Mid & late game",
        "q": "How long is Annie's stun at each level?",
        "a": "**1.25s** at levels 1–5, **1.5s** at 6–10, and **1.75s** at 11+. Don't get caught off guard by it lasting longer than expected.",
        "right": "1.25s at lv1–5, 1.5s at lv6–10, 1.75s at lv11+",
        "wrong": [
          "1s at lv1–5, 1.25s at lv6–10, 1.5s at lv11+",
          "1.5s at lv1–5, 1.75s at lv6–10, 2s at lv11+",
          "1.25s at every level, no matter what level she is"
        ]
      },
      {
        "id": "annie-14",
        "phase": "Mid & late game",
        "q": "When should you get Mercs vs Annie?",
        "a": "If the enemy team has **additional burst + CC threats**.",
        "right": "When the enemy team has additional burst + CC threats",
        "wrong": [
          "Always, as your first item before any of your AP",
          "Only if Annie herself gets fed early in the lane",
          "Never — her stun is too short to ever be worth it"
        ]
      },
      {
        "id": "annie-15",
        "phase": "Mid & late game",
        "q": "How does sidelane look vs Annie once you have Dusk and Dawn?",
        "a": "**Extremely forgiving.** She can't kite you out anymore **as long as you play with your W shield**.",
        "right": "Extremely forgiving — she can't kite you as long as you play with W shield",
        "wrong": [
          "Very hard — she kites you out forever, even when you play with your W shield",
          "Even — only fight her there when your jungler is close enough to help you",
          "Avoid her entirely — her stun still wins her every 1v1 there until 3 items"
        ]
      }
    ]
  },
  {
    "id": "quinn",
    "name": "Quinn",
    "ddragon": "Quinn",
    "threat": "Even",
    "cards": [
      {
        "id": "quinn-01",
        "phase": "Game plan",
        "q": "How should you generally play the Quinn lane?",
        "a": "**Extremely slow**, unless she makes a lot of mistakes. Quinn is very strong early game and has **a lot of ways to deny your passive**.",
        "right": "Extremely slow, unless she makes a lot of mistakes",
        "wrong": [
          "Very aggressively, since she is weak in the early game",
          "All-in her at level 2 every time you get the chance",
          "Roam as soon as you hit level 3 and ignore her lane"
        ]
      },
      {
        "id": "quinn-02",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Quinn: should you jump on her?",
        "a": "**No.** She can easily **E to deny your passive** and proc her **Electrocute** for a disastrous trade.",
        "right": "No, she E's to deny your passive and procs Electrocute",
        "wrong": [
          "Yes, she has no escape at level 1 so your passive procs",
          "Yes, as long as you took Hail of Blades for the trade",
          "Only if she has used her Q, then her E can't deny you"
        ]
      },
      {
        "id": "quinn-03",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Quinn: what spacing mistake do you avoid?",
        "a": "**Don't give her range to auto you.** She'll follow up with **E to knock you up** for another auto and an **Electrocute proc**.",
        "right": "Don't give her range to auto you, she follows with E and Electrocute",
        "wrong": [
          "Don't stand inside your own wave, she'll splash you with Q and Electrocute",
          "Don't stand behind your casters, she'll Q them and splash you",
          "Don't stand in the side bushes, she'll get a free Q onto you there"
        ]
      },
      {
        "id": "quinn-04",
        "phase": "Level 1 & early",
        "q": "Can you buffer Quinn's E with your E2 and still get your passive?",
        "a": "**In theory, yes, but it needs Quinn to misplay in multiple ways.** If she E's you **after you connect**, you lose hard, and if she **input-buffers it at max range** you can't buffer her E at all.",
        "right": "Only if she misplays several ways; it fails if she E's late or at max range",
        "wrong": [
          "Yes, it works reliably every time as long as you time your E2 properly",
          "No, E2 can never buffer her E in any situation, even if she misplays",
          "Yes, as long as your W shield is up before she casts her E on you"
        ]
      },
      {
        "id": "quinn-05",
        "phase": "Level 1 & early",
        "q": "What do you need to know about Quinn's passive mark?",
        "a": "It does **a lot of damage**, and **after level 3** (when she skills W) she gains **a lot of MS and attack speed** for proccing it. She randomly gets marks on minions too.",
        "right": "Big damage, and from lv3 (W) she gains MS and attack speed for proccing it",
        "wrong": [
          "Low damage, and it only starts to matter once she has hit level 6 and ult",
          "Big damage, and from lv3 (W) it also slows you whenever she procs it",
          "Big damage, but it only ever appears on champions, never minions"
        ]
      },
      {
        "id": "quinn-06",
        "phase": "Trading",
        "q": "Level 2: when can you theoretically trade with Quinn?",
        "a": "**If she has used her Q.** Don't jump on her with Q up: you **can't buffer her E** or reliably **hit your Q while blinded**.",
        "right": "If she has used her Q",
        "wrong": [
          "Whenever your E is up",
          "If she has used her E",
          "If her mark is on a minion"
        ]
      },
      {
        "id": "quinn-07",
        "phase": "Trading",
        "q": "How do you treat Quinn's Q around minions?",
        "a": "It has a **pretty big AOE around minions**, so treat it like **Karma Q** or similar abilities to avoid being splashed.",
        "right": "Like Karma Q: it has a big AOE, avoid getting splashed",
        "wrong": [
          "Like a skillshot that minions block, so hide behind them",
          "Like a point-and-click spell you can't dodge, so ignore it",
          "Like a single-target poke with no splash around minions"
        ]
      },
      {
        "id": "quinn-08",
        "phase": "Trading",
        "q": "What's the full recipe for a good trade on Quinn early?",
        "a": "**Bait her Q**, then **EQ on a last hit AND buffer her E**. The window is very thin, so you must be very confident in the interactions.",
        "right": "Bait her Q, then EQ on a last hit and buffer her E",
        "wrong": [
          "E on her at level 1 before she gets the chance to E",
          "Wait for her E first, then EQ her in the open lane",
          "Walk up and auto her first, then Q as she backs off"
        ]
      },
      {
        "id": "quinn-09",
        "phase": "Trading",
        "q": "After level 3, you hit your Q on Quinn but she procs her mark with E. What happens?",
        "a": "She gets **a lot of MS**, so she'll **run you down** and **likely win the trade**.",
        "right": "She gets a lot of MS, runs you down and likely wins the trade",
        "wrong": [
          "You win it, because your Q slow stops her from running you down",
          "She has to back off after, so she loses the wave and the trade",
          "It ends up an even trade, since the mark proc only does damage"
        ]
      },
      {
        "id": "quinn-10",
        "phase": "Trading",
        "q": "What's the best way to play the early game vs Quinn?",
        "a": "**Only punish her on last hits when you have W up**, and **avoid trades** otherwise. You're much weaker unless she makes serious blunders (wasting her Q, you buffering her E with W up, etc.).",
        "right": "Only punish her last hits with W up; avoid trades otherwise",
        "wrong": [
          "Trade every time your E comes up, even if your W is down",
          "All-in her at level 3 with Ignite while her W is still weak",
          "Take long trades whenever the wave is sitting on her side"
        ]
      },
      {
        "id": "quinn-11",
        "phase": "Trading",
        "q": "You just got a good trade on Quinn. Can you go in again?",
        "a": "**Consider it right when your EQ is back up**: her **Q and E are both 11s at level 1**, giving you a **2-second window** if you're winning. You must jump in **before HOB is up**, so if you miss Q she runs you down. Only do it if you're confident you'll hit Q. **You don't need these risks** to beat Quinn.",
        "right": "Maybe, when EQ is up: her Q and E are 11s, so there's a 2s window",
        "wrong": [
          "Yes, but always wait until Hail of Blades is back up before going in",
          "No, her Q and E always come back before your EQ does at level 1",
          "Yes, but only once your W is back up to cover the second trade"
        ]
      },
      {
        "id": "quinn-12",
        "phase": "Trading",
        "q": "How do you place your W in trades vs Quinn?",
        "a": "**Get the shield first and foremost.** To hit the stun, abuse her **animation lock during E**: time W so she's **stuck inside it after she E's**, and **place it behind her**.",
        "right": "Shield first; for the stun, place it behind her to catch her after E",
        "wrong": [
          "Stun first; place it in front of her so she walks into it as she E's",
          "Shield first; place it on your wave so it blocks her Q splash",
          "Stun first; hold it until she ults so she can't escape the area"
        ]
      },
      {
        "id": "quinn-13",
        "phase": "Mid game",
        "q": "How do you handle Quinn's roaming?",
        "a": "**Ping your team** whenever you think she's roaming, and be aware of **when you can take sidelane waves** in mid game. She's **very fast at roaming** the map.",
        "right": "Ping your team and know when to take sidelane waves",
        "wrong": [
          "Follow her every time she leaves lane to match her",
          "Ignore it, since she's slow and has weak roams overall",
          "Always shove and take her plates whenever she leaves"
        ]
      },
      {
        "id": "quinn-14",
        "phase": "Mid game",
        "q": "How does the Quinn matchup change as the game goes on?",
        "a": "With **every item**, and especially your **Dusk and Dawn spike**, you beat her harder and harder 1v1 and have **much more value** as the game progresses.",
        "right": "You beat her harder with every item, especially Dusk and Dawn",
        "wrong": [
          "She outscales you once she has two items, so end it early",
          "It stays even all game, decided by who gets the first kill",
          "You peak at level 6 and fall off as she completes her items"
        ]
      }
    ]
  },
  {
    "id": "heimerdinger",
    "name": "Heimerdinger",
    "ddragon": "Heimerdinger",
    "threat": "Even",
    "cards": [
      {
        "id": "heimerdinger-01",
        "phase": "Level 1 & early",
        "q": "What are the early levels of Heimerdinger like 1v1?",
        "a": "**Hell.** You'll be **under tower all the time**, trying to get CS.",
        "right": "Hell — you'll be under tower all the time trying to CS",
        "wrong": [
          "Easy — you can E on him and kill turrets whenever you want",
          "Even — you can trade evenly as long as you dodge his E",
          "Fine — he can't hold the wave until he gets his ult"
        ]
      },
      {
        "id": "heimerdinger-02",
        "phase": "Level 1 & early",
        "q": "Should you E onto Heimerdinger at level 1?",
        "a": "**Don't even think about it.** He'll **out-kite you through his turrets** and **push you in**, so even if you proc passive you won't get to farm under tower.",
        "right": "Never — he out-kites you with turrets and pushes you in",
        "wrong": [
          "Yes — level 1 is the only window where he lacks enough turrets",
          "Yes, as long as you E onto him before he places his first turret",
          "Only if you can proc passive, since that wins you the trade"
        ]
      },
      {
        "id": "heimerdinger-03",
        "phase": "Level 1 & early",
        "q": "How many of your Q's kill a Heimerdinger turret, and what's your level 1 plan?",
        "a": "**2 Q's** kill a turret. Level 1, get position to **Q the casters**, setting up your **second Q** as you farm under tower.",
        "right": "2 Q's — Q the casters to set up your second Q under tower",
        "wrong": [
          "1 Q — so shove the wave fast and Q the turrets as they're placed",
          "3 Q's — so ignore the turrets and E onto Heimerdinger instead",
          "2 Q's — but hold your Qs for him rather than wasting them on casters"
        ]
      },
      {
        "id": "heimerdinger-04",
        "phase": "Under tower",
        "q": "You're under tower vs Heimerdinger. What do you save your E for?",
        "a": "**His E.** It's the **only way** he can actually do a lot of damage to you.",
        "right": "His E — it's the only way he does a lot of damage to you",
        "wrong": [
          "His turrets — dodging their beams is what keeps you healthy",
          "His W — the rockets are where most of his damage comes from",
          "Farming — E the wave whenever you need to get last hits"
        ]
      },
      {
        "id": "heimerdinger-05",
        "phase": "Under tower",
        "q": "How do you use your W vs Heimerdinger?",
        "a": "**Off cooldown for CS** and to **buy space to Q the wave**. Don't use it to stun him: he's very fast next to his turrets, so you'll never hit it.",
        "right": "Off cooldown for CS and space to Q the wave, not to stun him",
        "wrong": [
          "Save it to stun him when he walks up to place a new turret",
          "Hold it to stun him the moment he walks up to use his E",
          "Only on his turrets so the stun disables them for your Q"
        ]
      },
      {
        "id": "heimerdinger-06",
        "phase": "Trading",
        "q": "What's your only opening to trade on Heimerdinger in lane?",
        "a": "When he **wastes his E**. **E forward to dodge, EQ and run.** Care for his turrets, which with his W get a lot of damage on you.",
        "right": "When he wastes his E — E forward, EQ and run",
        "wrong": [
          "When his turrets are down — E on him and all-in",
          "When he wastes his W — dash in, then stay and fight",
          "When he's out of mana — E back, then Q him"
        ]
      },
      {
        "id": "heimerdinger-07",
        "phase": "After level 6",
        "q": "After level 6, what's the biggest danger vs Heimerdinger?",
        "a": "Getting **stunned by his E**: his **RW** will completely **one-shot you** in CC.",
        "right": "Getting stunned by his E — RW one-shots you in CC",
        "wrong": [
          "His RQ turret — it out-damages you in any trade",
          "His roams — he shoves and moves to skirmish fast",
          "Getting hit by his W — RE stuns your whole team"
        ]
      },
      {
        "id": "heimerdinger-08",
        "phase": "After level 6",
        "q": "Heimerdinger places his RQ (the big turret). What do you do?",
        "a": "**Never extend trades. Just run.**",
        "right": "Never extend trades — just run",
        "wrong": [
          "Destroy it quickly with your Q",
          "Fight inside it since it's slow",
          "Dive him before it charges up"
        ]
      },
      {
        "id": "heimerdinger-09",
        "phase": "Ganks",
        "q": "Your jungler wants to gank Heimerdinger. What do you usually do?",
        "a": "**Ping them back.** Heimer is very good at **1v2-ing melee champs**, especially with **Conqueror + Barrier** setups. He **WANTS to get ganked**.",
        "right": "Ping them back — Heimer wants to be ganked and 1v2s melee champs",
        "wrong": [
          "Set it up — Heimer is immobile and dies to almost any gank you set up",
          "Ping them in — ganks always work since he can't escape his own zone",
          "Push the wave first so your jungler can dive him under his tower"
        ]
      },
      {
        "id": "heimerdinger-10",
        "phase": "Ganks",
        "q": "When does ganking Heimerdinger actually work?",
        "a": "If your jungler is **fed** or has **very guaranteed lockdown** for your W setup (e.g. **Vi**).",
        "right": "If your jungler is fed or has guaranteed lockdown (e.g. Vi)",
        "wrong": [
          "Any time his E is down, no matter who your jungler is",
          "If your jungler is a melee bruiser with lots of sustain",
          "Only after level 6, once your ult lets you dive him safely"
        ]
      },
      {
        "id": "heimerdinger-11",
        "phase": "Game plan",
        "q": "How should you think about Heimerdinger overall?",
        "a": "Like a **ranged AP Illaoi**. He's very **stationary**, so get your items, **push and move away** from him, and you'll almost always be **more useful** than him.",
        "right": "Like a ranged AP Illaoi — push, move away, and be more useful",
        "wrong": [
          "Like an AP Zed — kill him in lane, since his roams are deadly",
          "Like a ranged AP Illaoi — fight him in his zone to prove a point",
          "Like a scaling mage — stay in lane and match his farm all game"
        ]
      },
      {
        "id": "heimerdinger-12",
        "phase": "Game plan",
        "q": "When can you dive Heimerdinger in teamfights?",
        "a": "Only with **multiple flank angles**.",
        "right": "Only with multiple flank angles",
        "wrong": [
          "Only after he places his ult turret",
          "Any time your ult is off cooldown",
          "Only head-on through his turrets"
        ]
      }
    ]
  },
  {
    "id": "naafiri",
    "name": "Naafiri",
    "ddragon": "Naafiri",
    "threat": "Minor",
    "cards": [
      {
        "id": "naafiri-01",
        "phase": "Level 1 & early",
        "q": "Level 1: Naafiri hasn't shown any spells. Do you jump on her?",
        "a": "**NO.** A good Naafiri starts **W** and can **100–0 you** level 1 with HOB + Ignite + her dogs. Even with **Q start** she **hard out-trades you**.",
        "right": "No — W start 100–0s you, and even Q start hard out-trades you",
        "wrong": [
          "Yes — she hasn't shown a spell, so she has nothing to fight back with",
          "Yes — her dogs are weak level 1, your Q clears them first",
          "No — but only because she always has Bone Plating, which beats your E"
        ]
      },
      {
        "id": "naafiri-02",
        "phase": "Level 1 & early",
        "q": "What's the only way you can E onto Naafiri at level 1?",
        "a": "If you **bait and dodge both her Q's**, ideally while she's in an **auto attack animation on a minion**.",
        "right": "Bait and dodge both her Q's, ideally while she autos a minion",
        "wrong": [
          "Wait for her dogs to die to the wave, then E on her instantly",
          "Use E right after her W ends, since she has no more damage left",
          "Jump in while she casts her first Q, since it can't hit you mid-dash"
        ]
      },
      {
        "id": "naafiri-03",
        "phase": "Trading",
        "q": "How do you deal with Naafiri's dogs early?",
        "a": "Your **Q1 + Q2 kill her dogs** at most stages, even level 1. Whenever she disengages, **auto her dogs** or **redirect your Q2 onto them** if it's free.",
        "right": "Q1 + Q2 kills them — auto them or redirect Q2 onto them when she disengages",
        "wrong": [
          "Ignore them entirely — the dogs do no real damage until level 6",
          "Walk away from them — they can't be killed early, so just wait for them to leave",
          "Use your W on them every time, since only the stun is able to stop the dogs early"
        ]
      },
      {
        "id": "naafiri-04",
        "phase": "Trading",
        "q": "Why is dodging Naafiri's Q's so important early?",
        "a": "They're **all her damage**, and hitting the **second part amplifies** it. Since the nerfs it's very easy to **drive her OOM** like this.",
        "right": "They're all her damage — and dodging them drives her out of mana",
        "wrong": [
          "They reset her W cooldown, letting her dash at you again",
          "They spawn more dogs, so getting hit makes her pack stronger every time",
          "They heal her dogs, so dodging means she loses her pack during trades"
        ]
      },
      {
        "id": "naafiri-05",
        "phase": "Level 1 & early",
        "q": "How do you want the wave early vs Naafiri?",
        "a": "**Let her push** early levels.",
        "right": "Let her push in the early levels",
        "wrong": [
          "Shove hard to get level 2 first",
          "Freeze it right at her tower",
          "Slow push it into her for a dive"
        ]
      },
      {
        "id": "naafiri-06",
        "phase": "Trading",
        "q": "Level 2+: when can you trade with Naafiri?",
        "a": "When she's **locked in a last-hit animation**: she can't **Q1 and Q2** you before you proc passive, or run you down with W.",
        "right": "When she's locked in a last-hit animation",
        "wrong": [
          "Right after she sends her dogs at the wave",
          "As soon as she uses her W to engage you",
          "Whenever her passive dogs are all dead"
        ]
      },
      {
        "id": "naafiri-07",
        "phase": "Kill windows",
        "q": "Naafiri uses her W. When should you jump on her?",
        "a": "**After it expires**, like vs Vlad. Don't jump on her while she has her W active with every spell up.",
        "right": "After her W expires, like vs Vlad",
        "wrong": [
          "Right as she casts it to interrupt",
          "Instantly, before she reaches you",
          "Only once all her dogs are dead"
        ]
      },
      {
        "id": "naafiri-08",
        "phase": "Trading",
        "q": "Naafiri has every spell up. When is it OK to EQ onto her?",
        "a": "Only if you have your **W**: she can **dodge your combo with E** and **deny your passive with W**. The exception is a **last-hit animation**, where she can't really E your (E)Q.",
        "right": "Only with your W up — unless she's in a last-hit animation",
        "wrong": [
          "Anytime she is near her dogs, since they block her E dash",
          "Only after she E's onto a minion — W doesn't matter here",
          "Never — not even when she's locked in a last-hit animation"
        ]
      },
      {
        "id": "naafiri-09",
        "phase": "Ult interactions",
        "q": "Naafiri ults onto you and you ult. What do you need to know?",
        "a": "Her ult **follows you all the way**, so **don't panic**. Sometimes to escape it's better to **let her connect onto you first** to gain more distance, depending on where your clone is.",
        "right": "It follows you all the way — sometimes let her connect first for distance",
        "wrong": [
          "It only lasts a short distance — just E away from her and it can't reach you",
          "It can be dodged with Flash — always flash sideways the moment she casts it",
          "It cancels your ult — never use R while she is mid-dash onto your position"
        ]
      },
      {
        "id": "naafiri-10",
        "phase": "Ult interactions",
        "q": "Naafiri ults on you in melee range, right on top of your R. What can you do?",
        "a": "**Time your ult** so she gets **hit by it**: she's very **animation-locked** and can't dodge it.",
        "right": "Time your ult so it hits her while she's animation-locked",
        "wrong": [
          "Ult right away before she lands, so you escape her dash entirely",
          "Flash away first, then ult once she used her spells",
          "Hold your ult, since she can always dodge it with her W reset"
        ]
      }
    ]
  },
  {
    "id": "kassadin",
    "name": "Kassadin",
    "ddragon": "Kassadin",
    "threat": "Minor",
    "cards": [
      {
        "id": "kassadin-01",
        "phase": "Level 1",
        "q": "What's your level 1 plan vs Kassadin?",
        "a": "**Jump on him.** Even if he has **Bone Plating** it's very worth it, since you'll proc it. You need to **win the early game hard** vs Kassadin, so make it spicy.",
        "right": "Jump on him, even if he has Bone Plating — you need to win early hard",
        "wrong": [
          "Play safe and farm — he can't hurt you early, so trading isn't needed",
          "Only jump on him if he has no Bone Plating, otherwise just farm safely",
          "Start Q and poke from range, then save your E for his level 2 spike"
        ]
      },
      {
        "id": "kassadin-02",
        "phase": "Level 1",
        "q": "Can Kassadin auto-W-auto you level 1?",
        "a": "**Not if you have good auto spacing.**",
        "right": "Not if you have good auto spacing",
        "wrong": [
          "Yes, there's no way to avoid it",
          "Only if he took Bone Plating",
          "Yes, unless you start E first"
        ]
      },
      {
        "id": "kassadin-03",
        "phase": "Level 1",
        "q": "Most Kassadins start Q. How do you play around it level 1?",
        "a": "**Delay your E or your passive** so he can't **block the damage with his magic shield**.",
        "right": "Delay your E or passive so his magic shield can't block the damage",
        "wrong": [
          "E onto him instantly so he has no time to cast his Q shield at all",
          "Proc your passive first so his shield breaks before you use your E",
          "Start W instead so your shield blocks his Q damage before trading"
        ]
      },
      {
        "id": "kassadin-04",
        "phase": "Level 1",
        "q": "You E2 and auto Kassadin, and he Q's you. What now?",
        "a": "**Wait out the shield**, then **auto after**.",
        "right": "Wait out his shield, then auto after",
        "wrong": [
          "Auto right away to break his shield",
          "E away instantly and reset the trade",
          "Q him first to pop the magic shield"
        ]
      },
      {
        "id": "kassadin-05",
        "phase": "Early wave",
        "q": "How should you play the first wave vs Kassadin, and why?",
        "a": "**Slowpush it.** That makes it hard for him to **walk up for last hits** after you E onto him.",
        "right": "Slowpush it so he can't walk up for last hits after you E on him",
        "wrong": [
          "Fastpush it so you can crash and roam before his jungler arrives",
          "Freeze it on your side so he has to walk up far to last hit it",
          "Let him push it in so you can farm safely under your own tower"
        ]
      },
      {
        "id": "kassadin-06",
        "phase": "Early wave",
        "q": "Early on, how do you punish Kassadin?",
        "a": "You can punish him or his jungler, but **early focus on punishing him 1v1**. Either **dive him** or **let the wave bounce to you**, depending on how hard you won the trades before.",
        "right": "Punish him 1v1 — dive or let the wave bounce, depending on your trades",
        "wrong": [
          "Punish his jungler first — roam to his side and invade whenever he backs",
          "Punish him 1v1, but only by freezing the wave until he's forced to back",
          "Don't punish early — farm safely and look to fight once you hit level 6"
        ]
      },
      {
        "id": "kassadin-07",
        "phase": "Early wave",
        "q": "You're full HP and Kassadin hasn't taken any trades. Can you trade under his tower?",
        "a": "**Yes**, with **E+Q+HOB**. You'll **only take 1 tower shot**.",
        "right": "Yes, with E+Q+HOB — you only take 1 tower shot",
        "wrong": [
          "No — you'll take too many tower shots to win",
          "Yes, but only with your W shield up to tank it",
          "No — wait until he takes a trade first instead"
        ]
      },
      {
        "id": "kassadin-08",
        "phase": "Early wave",
        "q": "What are your wave options after winning trades vs Kassadin?",
        "a": "Depending on **minion aggro** and **how low he is**:\n1. **Crash 2 waves** cleanly and make the **third reset**.\n2. **Crash 2 waves** and let it **bounce to you slowly**.\n3. **Crash 3 waves** and **roam/dive/cheater recall** (rare nowadays due to minion changes).",
        "right": "Crash 2 and reset the 3rd, crash 2 and let it bounce, or crash 3 and roam/dive",
        "wrong": [
          "Freeze it on your side, or slowpush 3 waves and then fight him in the brush",
          "Crash every wave and stay in lane, since leaving is too risky against him",
          "Crash 1 and reset, freeze the next, or let him push in and fight at tower"
        ]
      },
      {
        "id": "kassadin-09",
        "phase": "Early wave",
        "q": "Whatever wave option you choose, what must you avoid vs Kassadin?",
        "a": "The **wave getting stuck on his side for a long time**. It buys him a lot of time to **farm for free** without you being able to jump on him.",
        "right": "The wave being stuck on his side for long — he farms for free",
        "wrong": [
          "The wave being stuck on your side — he gets zoned and roams away",
          "Crashing waves too fast — he'll get a free reset and buy items",
          "Letting him back early — he returns with a Ruby and outtrades you"
        ]
      },
      {
        "id": "kassadin-10",
        "phase": "Early wave",
        "q": "You have a raptor ward at level 2. What option do you have vs Kassadin?",
        "a": "**Kill his jungler at raptors** or at his **buff**. Kassadin has **no waveclear or useful abilities** to stop you.",
        "right": "Kill his jungler at raptors or his buff — Kassadin can't stop you",
        "wrong": [
          "Ward his jungle and track his jungler so you can dodge his gank",
          "Dive Kassadin with your jungler, since the ward shows he's alone",
          "Kill his jungler at raptors — but only if Kassadin has backed first"
        ]
      },
      {
        "id": "kassadin-11",
        "phase": "First reset & lv6",
        "q": "It's your first reset vs Kassadin. How do you play?",
        "a": "It's **another chance to trade and beat him 1v1**. If he buys even **1 Ruby Crystal**, start thinking about getting your **jungler and team ahead**, but still trade if he wants to farm, especially when the **wave is on your side**.",
        "right": "Another trade window; if he buys a Ruby, start playing for your team, but still trade",
        "wrong": [
          "Stop trading entirely and roam, since he outscales you from first back onward",
          "Keep trading 1v1 no matter what he buys, and ignore your jungler and team",
          "Freeze the wave and only trade once he buys his first Ruby Crystal item"
        ]
      },
      {
        "id": "kassadin-12",
        "phase": "First reset & lv6",
        "q": "You have no lead before level 6 and Kassadin buys Ruby Crystals. How does trading look?",
        "a": "It becomes **very hard to trade** with him already.",
        "right": "Very hard to trade with him already",
        "wrong": [
          "Still easy — Ruby barely changes it",
          "Easier, since Ruby slows his roams",
          "Even, until he finishes his Catalyst"
        ]
      },
      {
        "id": "kassadin-13",
        "phase": "First reset & lv6",
        "q": "After level 6, should you E onto Kassadin?",
        "a": "**No.** He can **tank it**, **jump away with R**, and **proc his Electrocute** before you can proc your passive.",
        "right": "No — he tanks it, R's away and procs Electrocute before your passive",
        "wrong": [
          "Yes — he can't R away in time before your passive proc lands on him",
          "Yes — your E2 outranges his R, so he can't escape your passive proc",
          "No — he'll Q shield your combo, but you still win the extended trade"
        ]
      },
      {
        "id": "kassadin-14",
        "phase": "First reset & lv6",
        "q": "Before level 11, Kassadin R's into you. How do you set up the trade so you win it?",
        "a": "**Stand still** and let him come to you. If he **jumps onto your R shadow** and you **extend the trade a bit**, you **still win** it before he hits level 11.",
        "right": "Stand still, extend the trade a bit and bait him onto your R shadow",
        "wrong": [
          "Back off right away, since he wins every trade once his R is up",
          "Trade short and E away before he can R onto you a second time",
          "All-in him with E first so he can't R onto you in the first place"
        ]
      },
      {
        "id": "kassadin-15",
        "phase": "First reset & lv6",
        "q": "Kassadin wants to R onto you. How do you dodge it?",
        "a": "**Use your E to dodge his R** as he jumps in on you.",
        "right": "Use your E to dodge his R as he jumps in",
        "wrong": [
          "Put W on yourself to shield the R damage",
          "Flash away as soon as he starts his R",
          "Q him first so the slow stops his jump"
        ]
      },
      {
        "id": "kassadin-16",
        "phase": "First reset & lv6",
        "q": "Kassadin tries to escape with his R. How do you follow?",
        "a": "**Follow his R with your E2** and try to **cut off his ult with your W**.",
        "right": "Follow his R with your E2 and cut off his ult with W",
        "wrong": [
          "Let him go — you can't follow his R at all after 6",
          "Follow with Q, and put your W on yourself to shield",
          "Follow his R with your R, then E2 to cut him off"
        ]
      },
      {
        "id": "kassadin-17",
        "phase": "Mid & late game",
        "q": "Kassadin gets his Catalyst. What's your focus?",
        "a": "**Push and roam**, play with your **jungler**, and **make the map explode** to get your team a lead. If you got a **1v1 lead before**, you can still play for lane and **deny him gold and XP**.",
        "right": "Push, roam and play with your jungler — or deny him if you already have a lead",
        "wrong": [
          "Stay in lane and keep trading him 1v1, since his Catalyst doesn't change anything",
          "Play safe and farm under tower, since you can't push against Catalyst",
          "Freeze and zone him, even without a lead, so he can't stack up for Rod"
        ]
      },
      {
        "id": "kassadin-18",
        "phase": "Mid & late game",
        "q": "You're not getting much vs Kassadin. Should you force plays?",
        "a": "**Don't get too desperate.** Your champion **also scales very well**.",
        "right": "No — don't get desperate, Ekko also scales very well",
        "wrong": [
          "Yes — force fights, since he outscales Ekko by a lot",
          "Yes — dive him now before he reaches level 11 items",
          "No — Ekko falls off, so concede lane and help your team"
        ]
      },
      {
        "id": "kassadin-19",
        "phase": "Mid & late game",
        "q": "When do you pretty much always lose 1v1 to Kassadin?",
        "a": "After **level 11 and 2+ items**, even if you're slightly ahead.",
        "right": "After level 11 and 2+ items, even if you're slightly ahead",
        "wrong": [
          "After level 6 and 1 item, unless you're far ahead of him",
          "Before level 6, whenever he has Bone Plating and Doran's",
          "As soon as he buys his first Ruby Crystal, at any level"
        ]
      }
    ]
  },
  {
    "id": "taliyah",
    "name": "Taliyah",
    "ddragon": "Taliyah",
    "threat": "Minor",
    "cards": [
      {
        "id": "taliyah-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Taliyah. Should you jump on her in the open?",
        "a": "**No.** Her **Q does a lot of damage** and most Taliyahs run **Phase Rush + Bone Plating** or **Electrocute**. Only jump if she has **no Bone Plating** and the waves are meeting.",
        "right": "No — only if she has no Bone Plating and the waves are meeting",
        "wrong": [
          "Yes — her Q is weak at level 1, so jump on her whenever you can",
          "Yes, but only if she has Bone Plating up to soak your E",
          "No — never trade with her at all before you hit level 6"
        ]
      },
      {
        "id": "taliyah-02",
        "phase": "Level 1 & early",
        "q": "Level 1, she has no Bone Plating. What's the ideal moment to jump on her?",
        "a": "Wait for her to **Q the wave** (most Taliyahs do), wait for her to **auto the wave**, then **jump from the side**.",
        "right": "After she Qs and autos the wave, jumping in from the side",
        "wrong": [
          "Right as the waves first meet, before she uses anything",
          "While her Q is still up, so you can dodge it in melee",
          "Only after she backs off to the far edge of her own wave"
        ]
      },
      {
        "id": "taliyah-03",
        "phase": "Level 1 & early",
        "q": "Level 1 and the conditions for a jump aren't met. What do you do?",
        "a": "**Poke her Bone Plating off** and **hold the first 1-2 waves on your side**.",
        "right": "Poke her Bone Plating off and hold the first 1-2 waves on your side",
        "wrong": [
          "Shove the first waves into her tower as fast as you possibly can",
          "Back off and let her freeze the first waves on her side of lane",
          "Jump on her anyway and take the trade underneath her own wave"
        ]
      },
      {
        "id": "taliyah-04",
        "phase": "Level 1 & early",
        "q": "Why don't you want Taliyah to perma-crash waves early?",
        "a": "Because she can just **reset and TP back**. As long as the wave **stays on your side**, that's all you need. Hitting level 2 around the same time as her is a bonus.",
        "right": "She can just reset and TP back to lane",
        "wrong": [
          "It gives her a free level 2 all-in on you",
          "It lets her jungler invade your side",
          "It denies you your Dark Seal stacks"
        ]
      },
      {
        "id": "taliyah-05",
        "phase": "Trading",
        "q": "Taliyah is level 2. Can you EQ onto her?",
        "a": "**Yes, for free.** Her **E can't do anything vs your E2**. She can only stun you if she **predicts** you, and if you EQ from the **max range of her E** you won't get stunned in time.",
        "right": "Yes, for free — her E can't stop your E2 unless she predicts it",
        "wrong": [
          "No — her E will always stun you as you land, no matter the range",
          "Only once you have your W shield up to absorb her E stun",
          "Only if she's already used her Q on the wave, since her E is weak"
        ]
      },
      {
        "id": "taliyah-06",
        "phase": "Trading",
        "q": "Your first trade on Taliyah goes well. Do you extend it?",
        "a": "**No.** Her **Q cooldown is short** early. **Proc your passive and run.**",
        "right": "No — her Q cooldown is short, so proc passive and run",
        "wrong": [
          "Yes — her Q cooldown is long early, so keep hitting her",
          "Yes, as long as you still have your W shield ready",
          "Only if she used her E before you landed on her"
        ]
      },
      {
        "id": "taliyah-07",
        "phase": "Trading",
        "q": "How do you dodge Taliyah's Q?",
        "a": "Move **to the side first**, then go behind your minions. Her Q has a big **AOE when it hits your minions**, especially her **worked-ground Q**, so don't stand directly behind them. You can use this to **bait her Q** too.",
        "right": "Move to the side first, never stand directly behind your minions",
        "wrong": [
          "Stand directly behind your minions so they block it for you",
          "Walk straight back out of its range every time she casts it",
          "E toward her as soon as she starts casting, to get under it"
        ]
      },
      {
        "id": "taliyah-08",
        "phase": "Trading",
        "q": "Taliyah has her W and she's a good player. How do you EQ onto her?",
        "a": "Good Taliyahs put their **W where you'll appear**. In higher elo, **hold your E2 a bit** before connecting and **dodge forward/to the side** right after you connect. Mix this pattern up, especially when she goes for a last hit.",
        "right": "Hold E2 a bit, then dodge forward or sideways right after connecting",
        "wrong": [
          "EQ instantly every time, connecting the same way in each trade",
          "Stop trading with her entirely until you have Dusk and Dawn",
          "Connect E2 instantly, then dodge straight backward away from her W"
        ]
      },
      {
        "id": "taliyah-09",
        "phase": "Trading",
        "q": "How do you make the W mindgame unwinnable for Taliyah?",
        "a": "**EQ, then W.** She's stuck in your **Q slow** while your **W stun** lands on her, and you **E2 reactively to her W**. Even if she Ws herself, you get the **shield** and still **proc passive** since she's stunned.",
        "right": "EQ then W, and E2 reactively to her W",
        "wrong": [
          "W first from max range, then walk in",
          "Wait for her W first, then Q from range",
          "Flash onto her before she can cast W"
        ]
      },
      {
        "id": "taliyah-10",
        "phase": "Trading",
        "q": "Taliyah throws her W at you while you're mid-trade. What can you do?",
        "a": "**Buffer her W with your E2.**",
        "right": "Buffer her W with your E2",
        "wrong": [
          "Flash away to dodge it",
          "W yourself to cancel it",
          "Ult back to avoid the knockup"
        ]
      },
      {
        "id": "taliyah-11",
        "phase": "Trading",
        "q": "Can you trade under tower vs Taliyah?",
        "a": "**Yes, the whole game**, as long as you have your **W shield**, and especially once you have **Dusk and Dawn**.",
        "right": "Yes, the whole game, as long as you have your W shield",
        "wrong": [
          "No — even with your W shield, her tower and Q are too much",
          "Only before she reaches level 6 and gets her ult",
          "Only if your jungler is already there to help dive"
        ]
      },
      {
        "id": "taliyah-12",
        "phase": "Trading",
        "q": "What's the only way to lose this matchup?",
        "a": "Trading when she has a **big bounce** and you **don't get your W shield** while taking her whole combo plus a lot of minions. With the W shield you can even trade in a big wave. Always be thinking about **her Q**.",
        "right": "Trading into her full combo and a big wave without your W shield",
        "wrong": [
          "Letting her hit level 2 first and losing the early trades",
          "Missing your first EQ on her and falling behind in CS early",
          "Trading into a big wave with your W shield up — the minions still win it"
        ]
      },
      {
        "id": "taliyah-13",
        "phase": "Kill windows",
        "q": "After around level 5, you hit a combo/stun on Taliyah on your side of the lane. What can you do?",
        "a": "You generally have the damage to **run her down the whole lane** and **kill her with 2 combos**.",
        "right": "Run her down the whole lane and kill her with 2 combos",
        "wrong": [
          "Take the free chunk and back off right away to reset",
          "Wait for your jungler to arrive before you commit to it",
          "Only follow up if she's already below half HP, otherwise back off"
        ]
      },
      {
        "id": "taliyah-14",
        "phase": "Kill windows",
        "q": "Taliyah hugs the walls for her passive MS. How does that affect you?",
        "a": "It makes it **harder to get range to EQ** her or land W, but if you **clip her with your Q** she's in a **choke for your W**.",
        "right": "Harder to EQ, but if your Q clips her she's in a choke for your W",
        "wrong": [
          "It makes her easier to EQ, since her pathing is predictable",
          "It means you should only ever fight her near the walls she hugs",
          "Easier to EQ, but your W can't land on her while she's on a wall"
        ]
      },
      {
        "id": "taliyah-15",
        "phase": "Mid game",
        "q": "When is Taliyah at her strongest in lane, and how do you play it?",
        "a": "Around **level 7-8** with lots of CDR from **CDR boots and Chapter**. **Avoid her**: W yourself, Q the wave, and **hold your E for her combo**.",
        "right": "Levels 7-8 with CDR — avoid her, W yourself, Q wave, hold E",
        "wrong": [
          "Level 1 — farm safely and avoid her until you hit level 3",
          "Level 6 with her ult — all-in her before she can roam to bot",
          "Levels 7-8 — force fights since she's spent all her mana"
        ]
      },
      {
        "id": "taliyah-16",
        "phase": "Mid game",
        "q": "When should you react to Taliyah's E?",
        "a": "React to her **E animation before the mines are on the field**, so you can get out if you're being ganked or she's going to combo you.",
        "right": "On her E animation, before the mines are on the field",
        "wrong": [
          "After the mines land, by dashing over them with your E",
          "Only once she has followed up her E with her W combo",
          "Never react — just walk straight through all the mines"
        ]
      },
      {
        "id": "taliyah-17",
        "phase": "Game plan",
        "q": "The lane is even. What decides the rest of the game vs Taliyah?",
        "a": "**Map play.** Stay **at least even tempo** so you can punish her **roams with ult**, and **ping it way in advance**.",
        "right": "Map play — stay even on tempo and ping her ult roams early",
        "wrong": [
          "Pure 1v1 — keep forcing trades in mid and ignore her ult roams",
          "Farming — ignore her roams with ult and outscale her late",
          "Splitpushing bot lane by yourself while she roams the map"
        ]
      },
      {
        "id": "taliyah-18",
        "phase": "Game plan",
        "q": "How does the matchup change once you have Dusk and Dawn, and how do you fight her in a sidelane?",
        "a": "She's **very vulnerable** after Dusk and Dawn and you can go for **crazy dives** with your W shield. In sidelane, **run behind her** so she can't hit her Qs on you.",
        "right": "She's very vulnerable — dive with W shield, run behind her in sidelane",
        "wrong": [
          "She outscales you — so avoid her and just farm your side waves",
          "Dive only with your jungler, and fight her head-on in sidelane",
          "She becomes unkillable after it, so never dive her and just farm sides"
        ]
      }
    ]
  },
  {
    "id": "malzahar",
    "name": "Malzahar",
    "ddragon": "Malzahar",
    "threat": "Minor",
    "cards": [
      {
        "id": "malzahar-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Malzahar: what do you do with the wave?",
        "a": "**Let him push you in** and **hold the wave on your side**.",
        "right": "Let him push you in and hold the wave on your side",
        "wrong": [
          "Shove it into his tower so he can't stack his voidlings",
          "Freeze it in the middle and trade on him as he walks up",
          "Push it fast and roam to bot before he hits level 2"
        ]
      },
      {
        "id": "malzahar-02",
        "phase": "Level 1 & early",
        "q": "You haven't popped Malzahar's passive with Q yet. What's your combo?",
        "a": "**E2 onto him → auto → then Q**, so your **Q doesn't get blocked by his passive**.",
        "right": "E2 onto him → auto → Q, so his passive doesn't block your Q",
        "wrong": [
          "Q → E → E2, the normal combo, so the Q pops his passive shield",
          "W first to stun him, then Q while the shield is still on him",
          "Q from max range to pop his passive, then walk away from him"
        ]
      },
      {
        "id": "malzahar-03",
        "phase": "Level 1 & early",
        "q": "How squishy is Malzahar, and what should you focus on?",
        "a": "So squishy you can **kill him on your third combo**, so all your attention goes on **early wavestate**.",
        "right": "You can kill him on your third combo — focus on early wavestate",
        "wrong": [
          "Very tanky early — you should just farm and scale past him",
          "You need Ignite plus a gank from your jungler to kill him",
          "Only killable after level 6, once your ult adds burst"
        ]
      },
      {
        "id": "malzahar-04",
        "phase": "Level 1 & early",
        "q": "Malzahar has his W. How do you Q the wave?",
        "a": "**Wait a bit before Q'ing the wave** so you **kill his voidlings**.",
        "right": "Wait a bit before Q'ing so you kill his voidlings",
        "wrong": [
          "Q the wave right away, before he can cast his W",
          "Never Q the wave while he still has his W up",
          "Q him instead of the wave and let his voidlings push"
        ]
      },
      {
        "id": "malzahar-05",
        "phase": "After level 6",
        "q": "After level 6, what changes vs Malzahar?",
        "a": "Be **a bit more careful**, depending on **how much damage the enemy jungler** has.",
        "right": "Be a bit more careful, depending on the enemy jungler's damage",
        "wrong": [
          "Nothing changes — keep trading exactly the same way as before",
          "Back off completely and farm until you have three items",
          "Rush QSS right away so his ult can never lock you down"
        ]
      },
      {
        "id": "malzahar-06",
        "phase": "After level 6",
        "q": "You think Malzahar is about to ult you. How do you use W?",
        "a": "Always **W in a way that stuns him as you jump in**, to **cancel his ult** as he's ulting you.",
        "right": "Place W so it stuns him as you jump in, cancelling his ult",
        "wrong": [
          "Shield yourself with W so you can tank the full ult damage",
          "Save your W until his ult ends, then stun him after it",
          "Throw W behind you as an escape so you can run from him"
        ]
      },
      {
        "id": "malzahar-07",
        "phase": "After level 6",
        "q": "When is QSS acceptable vs Malzahar?",
        "a": "**Only after 3 items.**",
        "right": "Only after 3 items",
        "wrong": [
          "Rush it first item",
          "As your second item",
          "Never — skip it"
        ]
      }
    ]
  },
  {
    "id": "zed",
    "name": "Zed",
    "ddragon": "Zed",
    "threat": "Minor",
    "cards": [
      {
        "id": "zed-01",
        "phase": "Setup & level 1",
        "q": "Rank Zed's setups from hardest to easiest for you.",
        "a": "**Conqueror/Resolve > Conqueror Sorcery > Electrocute Sorcery > First Strike Sorcery.**",
        "right": "Conq/Resolve > Conq Sorcery > Electrocute Sorcery > First Strike Sorcery",
        "wrong": [
          "First Strike Sorcery > Electrocute Sorcery > Conq Sorcery > Conq/Resolve",
          "Electrocute Sorcery > Conq/Resolve > First Strike Sorcery > Conq Sorcery",
          "Conq Sorcery > First Strike Sorcery > Conq/Resolve > Electrocute Sorcery"
        ]
      },
      {
        "id": "zed-02",
        "phase": "Setup & level 1",
        "q": "Zed has Electrocute or Resolve (Bone Plating). Should you jump on him level 1?",
        "a": "**No**, especially if he has his **Q up**. He can **auto-Q-auto** you for a favourable trade.",
        "right": "No, especially with his Q up — he auto-Q-autos you for a good trade",
        "wrong": [
          "Yes, always — Ekko wins level 1 even if he has his Q up to poke",
          "Yes, as long as you start E so you can dodge his Q and trade",
          "Only if he has Bone Plating, since that makes his trade back weak"
        ]
      },
      {
        "id": "zed-03",
        "phase": "Setup & level 1",
        "q": "Level 1, Zed walks up into melee range for CS. What do you do?",
        "a": "**Auto-Q-auto him.** Zed is much weaker in complete melee range level 1 and has to farm with Q.",
        "right": "Auto-Q-auto him — he's much weaker in melee range level 1",
        "wrong": [
          "Back off — he wins melee trades level 1 with his auto-Q",
          "E away from him and wait for level 2 to start trading",
          "Just last hit and ignore him, he out-trades you up close"
        ]
      },
      {
        "id": "zed-04",
        "phase": "Setup & level 1",
        "q": "Level 1, Zed stays back and farms with Q. How do you position?",
        "a": "**Angle yourself** so you can **jump on him while he's in his Q animation** to last hit, while **staying inside your wave** so he can't fish to isolate his Q onto you.",
        "right": "Angle to jump on him during his Q animation while staying inside your wave",
        "wrong": [
          "Stand far behind your wave, out of Q range, until he walks up to you",
          "Stand in front of your wave, isolated, to zone him off CS as he throws Q",
          "Walk to his side of the lane and body-block him so he can't last hit"
        ]
      },
      {
        "id": "zed-05",
        "phase": "Setup & level 1",
        "q": "How often should you punish Zed's Q's with E+Q?",
        "a": "**For every Q he throws when he gives you space** like this. It's very easy as long as you **don't go too far back**.",
        "right": "On every Q he throws when he gives space, without going too far back",
        "wrong": [
          "Only when his W is also down, otherwise stay back and just farm",
          "Only once you hit level 2, since level 1 you lack the damage",
          "Never — it's far too risky vs Zed, even when he gives you lots of space"
        ]
      },
      {
        "id": "zed-06",
        "phase": "W cooldown",
        "q": "Zed hits level 2. Why be careful about jumping on him?",
        "a": "He could skill **W** and either make you **follow him into tower** or **W away to deny your passive**.",
        "right": "He can W to pull you into tower or W away to deny your passive",
        "wrong": [
          "He gets his ult early, so he can burst you before passive procs",
          "His Q becomes a slow at level 2, so you can't get back out",
          "He gains W sustain, so he out-heals any trade you take there"
        ]
      },
      {
        "id": "zed-07",
        "phase": "W cooldown",
        "q": "What is the Zed matchup all about?",
        "a": "**Punishing his W cooldown**: either **hard trading when it's down** or **pushing and resetting**.",
        "right": "Punishing his W cooldown — hard trade when it's down or push and reset",
        "wrong": [
          "Dodging his ult — save every cooldown for it and farm until then",
          "Out-sustaining his Q poke — take Second Wind and farm it out",
          "Roaming whenever he roams — match his map moves and never trade"
        ]
      },
      {
        "id": "zed-08",
        "phase": "W cooldown",
        "q": "Zed tries to W-E-Q you. How do you avoid it?",
        "a": "Since his cooldown is longer, **E to dodge his shurikens**.",
        "right": "E to dodge his shurikens",
        "wrong": [
          "W yourself to tank them",
          "Walk behind your minions",
          "Q him through the shurikens"
        ]
      },
      {
        "id": "zed-09",
        "phase": "W cooldown",
        "q": "How can Zed reduce his W cooldown, and how do you react?",
        "a": "He reduces it by **3 seconds if he hits his E**. **E away as soon as you see his W come out.**",
        "right": "By 3s if he hits his E — E away as soon as you see his W",
        "wrong": [
          "By 3s if he hits his Q — stay inside your wave to block it",
          "By 5s on every kill — so avoid fighting near his last hits",
          "By auto attacking you — so keep well out of his auto range"
        ]
      },
      {
        "id": "zed-10",
        "phase": "W cooldown",
        "q": "What do you need to trade through Zed's W cooldown?",
        "a": "**Your own W shield.**",
        "right": "Your own W shield",
        "wrong": [
          "Your Ignite up",
          "Your level 6 ult",
          "A one level lead"
        ]
      },
      {
        "id": "zed-11",
        "phase": "Ult interactions",
        "q": "After level 6, how does your ult interact with Zed's ult?",
        "a": "You **hard counter** it. **Ulting his ult** makes it **not apply the mark**.",
        "right": "You hard counter it — ulting his ult stops the mark applying",
        "wrong": [
          "He hard counters yours — so never use your ult when he ults",
          "Neither — his mark always applies regardless of your ult",
          "Your ult only works on it after his mark has already popped"
        ]
      },
      {
        "id": "zed-12",
        "phase": "Ult interactions",
        "q": "What's the most broken interaction vs Zed's ult?",
        "a": "**INSTANTLY ult as soon as he ults you.** You'll **hit your own ult on him** as he pops out.",
        "right": "Ult instantly when he ults you — you hit your ult on him as he pops out",
        "wrong": [
          "Wait for his mark to pop, then ult so you heal all the damage back",
          "Flash away the moment he ults, so his mark can't follow you anywhere",
          "W yourself instantly when he ults and hold your ult until the mark pops"
        ]
      },
      {
        "id": "zed-13",
        "phase": "Ult interactions",
        "q": "When should you ult the damage portion of Zed's combo instead of his mark?",
        "a": "**Only if you're sure you can dodge his spells or kill him.** Most Zeds **Ignite** you so you heal less, so it's **far safer to just ult his mark**.",
        "right": "Only if you're sure to dodge his spells or kill him; otherwise ult the mark",
        "wrong": [
          "Always — ulting the damage heals you back far more than ulting his mark",
          "Whenever he has Ignite on you, since the mark matters less then",
          "Never ult his mark at all; always wait and ult only the damage portion"
        ]
      },
      {
        "id": "zed-14",
        "phase": "Ult interactions",
        "q": "Zed ults your E2 damage. What's going on?",
        "a": "**That's normal** — Zed can ult your E2 damage, so don't be confused by it.",
        "right": "Normal — Zed can ult your E2 damage",
        "wrong": [
          "A bug — report it after the game",
          "He must have used Zhonya's on it",
          "Your passive just wasn't stacked"
        ]
      },
      {
        "id": "zed-15",
        "phase": "Ult interactions",
        "q": "Zed ults you. How can you use where he appears?",
        "a": "He **always appears behind you**, so use that to **hit your Q**. Most Zeds will **W before** to try and dodge it.",
        "right": "He always appears behind you — aim your Q there (most W first to dodge)",
        "wrong": [
          "He always appears at his last shadow — so W that shadow before he even ults",
          "He always appears in front of you — aim your Q forward to hit him",
          "He appears in a random spot — so don't commit your Q when he ults"
        ]
      },
      {
        "id": "zed-16",
        "phase": "Shadows & tracking",
        "q": "How do you play around Zed's shadows?",
        "a": "**Track them**, so you can **W them** and **place your Q's inside them** when you think he snaps back.",
        "right": "Track them, W them and Q into them when you think he'll swap back",
        "wrong": [
          "Ignore them and keep focusing Zed himself, since swaps don't matter",
          "Walk into them to body-block his swap so he can't snap back to them",
          "Only E away from them, never commit your W or Q to his shadows"
        ]
      },
      {
        "id": "zed-17",
        "phase": "Shadows & tracking",
        "q": "Can you follow Zed's W with your E2?",
        "a": "**Yes, with good timing**, but it's more about **prediction and game sense**.",
        "right": "Yes, with good timing — it's mostly prediction and game sense",
        "wrong": [
          "No, his W swap is far too fast for you to ever follow with E2",
          "Only if you ult first, since your ult resets your E2 cooldown",
          "Only when his shadow is placed under his tower, never in the open"
        ]
      }
    ]
  },
  {
    "id": "veigar",
    "name": "Veigar",
    "ddragon": "Veigar",
    "threat": "Minor",
    "cards": [
      {
        "id": "veigar-01",
        "phase": "Level 1",
        "q": "Level 1 vs Veigar: what two things should you avoid?",
        "a": "**Don't give him free Q stacks** in the open, and **don't jump on him** if he has **Bone Plating**.",
        "right": "Giving him free Q stacks in the open, and jumping on him if he has Bone Plating",
        "wrong": [
          "Standing near his cage edges, and trading at all before you reach level 2",
          "Letting him W the wave, and jumping on him if he did NOT take Bone Plating",
          "Last-hitting with Q in the open, and roaming before he gets his Bone Plating"
        ]
      },
      {
        "id": "veigar-02",
        "phase": "Level 1",
        "q": "Level 1, Veigar has no Bone Plating. What's a strong play?",
        "a": "**Wrap around the raptors and gank your own lane** level 1. You can still jump on him even if he **Q's the wave from max range**, as long as you have good **auto spacing with HOB**.",
        "right": "Wrap around the raptors and gank your own lane",
        "wrong": [
          "Hold the wave by your tower and wait for him to come",
          "Invade his raptors to steal the camp from his jungler",
          "Start Q and push the wave hard into his tower"
        ]
      },
      {
        "id": "veigar-03",
        "phase": "Laning",
        "q": "Where should you be when Veigar goes for CS?",
        "a": "**Always in a position to EQ him**, even if he **W's the CS at max range**. A **second wave crash** is a good way to set this up, as long as it **resets or bounces** to you.",
        "right": "Always in position to EQ him, even when he W's it at max range",
        "wrong": [
          "Back by your tower, letting him have the CS to avoid his cage",
          "In position to EQ him, but only when he Q's it at close range",
          "Behind your casters, so his W has to hit the minions first"
        ]
      },
      {
        "id": "veigar-04",
        "phase": "Laning",
        "q": "Can Veigar deny your passive when your HOB is up?",
        "a": "**No.** He has no defensive ability for it, since you **proc it before the cage even goes up**. You only need to watch **minion damage on the way out** and whether you're **gankable**.",
        "right": "No — you proc it before the cage goes up; just watch minion damage and ganks",
        "wrong": [
          "Yes — his cage stun blocks your third hit if he casts it in time",
          "Yes — if he cages himself as you jump in, the edge stops your third hit from landing",
          "No — but you have to wait for his cage to go on cooldown first"
        ]
      },
      {
        "id": "veigar-05",
        "phase": "Cage interactions",
        "q": "Can you E2 through Veigar's cage to follow him?",
        "a": "**Vs most Veigars, yes.** Good Veigars put the **edge of the E on top of themselves** so you can't E2 onto them without getting stunned, buying space to farm.",
        "right": "Vs most, yes — good Veigars put the cage edge on themselves to stop it",
        "wrong": [
          "No — the cage always stuns you the moment your E2 crosses the edge",
          "Yes, always — no Veigar can stop E2 because it passes through walls",
          "Vs most, no — only good Veigars leave a gap you can E2 through"
        ]
      },
      {
        "id": "veigar-06",
        "phase": "Cage interactions",
        "q": "Veigar's cage stuns you. What can you do?",
        "a": "**Buffer the stun with your E2** to potentially escape and **avoid his WQ follow-up**.",
        "right": "Buffer the stun with E2 to escape and avoid his WQ follow-up",
        "wrong": [
          "Nothing — the cage stun can't be buffered, so just Flash out",
          "Ult right away, since the cage stun doesn't block your ult",
          "Hold E2 until the stun ends, then jump on him for his follow-up"
        ]
      },
      {
        "id": "veigar-07",
        "phase": "Cage interactions",
        "q": "Why shouldn't you tank Veigar's E or W for free?",
        "a": "**Every ability that hits you gives him stacks.** If you struggle to dodge his W inside the cage or run into it, **practise using the S key**.",
        "right": "Every ability that hits you gives him stacks",
        "wrong": [
          "His E and W reset his ult cooldown on hit",
          "They deal true damage that ignores your W shield",
          "Getting hit by them slows your E cooldown"
        ]
      },
      {
        "id": "veigar-08",
        "phase": "Mid game",
        "q": "Veigar gets Catalyst. What should you focus on?",
        "a": "**Impacting the map.** He can't follow your roams since he's **very immobile, slow and weak early**. His only useful skirmish ability is **E**, which you can easily avoid.",
        "right": "Impacting the map — he's immobile, slow and can't follow your roams",
        "wrong": [
          "Trading in lane — Catalyst does nothing to his early lane strength",
          "Farming safely — he out-scales you, so match his CS and wait for items",
          "Killing him in lane — you can now ignore his E and all-in freely"
        ]
      },
      {
        "id": "veigar-09",
        "phase": "Runes & items",
        "q": "When are Mercs or tenacity runes valuable vs Veigar?",
        "a": "When he has **other CC threats on his team**. You'll be able to **tank his cage and go on him** after.",
        "right": "When his team has other CC threats — you can tank the cage and go on him",
        "wrong": [
          "Never — his cage is a stun, so tenacity does nothing against it",
          "Only in lane, since tenacity lets you trade through his cage solo",
          "Only when you're behind, so you can survive his burst rather than go on him"
        ]
      },
      {
        "id": "veigar-10",
        "phase": "Runes & items",
        "q": "How does Dusk and Dawn change the Veigar matchup?",
        "a": "He has **no counterplay** if you jump on him, since you can **dodge the cage with your passive move speed**.",
        "right": "He has no counterplay — you dodge his cage with passive move speed",
        "wrong": [
          "It doesn't — his cage still stops you, so keep playing for the map",
          "It lets you tank his combo, but he can still cage you out of passive",
          "He gains counterplay, since your healing gets cut by his ult"
        ]
      },
      {
        "id": "veigar-11",
        "phase": "Ult",
        "q": "What should you watch for with Veigar's ult, and how do you dodge it?",
        "a": "His **execute damage**, especially in **teamfights and dives**. You can **dodge it with your ult**.",
        "right": "His execute damage in teamfights and dives — dodge it with your ult",
        "wrong": [
          "His slow in teamfights and dives — dodge it with your E over it",
          "His execute damage in lane only — dodge it by walking out of range",
          "His ult stun in fights — Mercs are the only way to dodge it"
        ]
      }
    ]
  },
  {
    "id": "twistedfate",
    "name": "Twisted Fate",
    "ddragon": "TwistedFate",
    "threat": "Minor",
    "cards": [
      {
        "id": "twistedfate-01",
        "phase": "Level 1 & early",
        "q": "Level 1, TF has Bone Plating and hasn't used a spell. What do you do?",
        "a": "**Don't jump on him.** Try to **poke his Bone Plating off with Q**.",
        "right": "Don't jump on him — poke his Bone Plating off with Q",
        "wrong": [
          "Jump on him right away — he has no spell to stop you yet",
          "Start W and wait for him to waste a card before trading",
          "Ignore Bone Plating and E on him whenever he last-hits"
        ]
      },
      {
        "id": "twistedfate-02",
        "phase": "Level 1 & early",
        "q": "Where do you stand vs TF early?",
        "a": "**Not directly next to your wave**, so he **can't splash red card** onto you with it.",
        "right": "Not directly next to your wave, so red card can't splash you",
        "wrong": [
          "Right inside your wave, so his gold card gets blocked by the minions",
          "Far back behind the wave, so his Q can never reach you from lane",
          "Directly in front of the wave, so you can E onto him faster"
        ]
      },
      {
        "id": "twistedfate-03",
        "phase": "Trading",
        "q": "What's TF's W cooldown and how do you trade around it?",
        "a": "**6 seconds** — be careful about extending trades. Ideally trade **only when his W is down**; with **Hail of Blades** you can proc passive while he's **cycling to blue card**.",
        "right": "6s — trade when W is down, or with HOB while he cycles to blue",
        "wrong": [
          "12s — trade freely after he picks a card, as it's down for a long time",
          "3s — never trade, his W is always back up before yours",
          "6s — trade only while he holds gold card, since he can't use it in melee"
        ]
      },
      {
        "id": "twistedfate-04",
        "phase": "Trading",
        "q": "TF uses W on the wave. How do you make sure you can punish it?",
        "a": "**Space his auto range** so you're actually **in range to punish his W cooldown**.",
        "right": "Space his auto range so you're in range to punish",
        "wrong": [
          "Stand at max Q range so you can poke him safely",
          "Back off fully and wait until he uses his Q too",
          "Walk into the wave to bait him into a red card"
        ]
      },
      {
        "id": "twistedfate-05",
        "phase": "Trading",
        "q": "TF has gold card. Can you trade?",
        "a": "Only if you **hit W** and **buffer your E2 through his stun** to avoid some of the stun. You need to be in range to hit **him or a minion**, since his W **outranges your E2**.",
        "right": "Only if you hit W and buffer E2 through his stun",
        "wrong": [
          "Only if you stand behind minions so the card is blocked",
          "Yes, freely — your E2 outranges his W",
          "Only after he uses Q, since gold card needs it to land"
        ]
      },
      {
        "id": "twistedfate-06",
        "phase": "Trading",
        "q": "TF gets a Ruby Crystal. Is the 1v1 trade still worth it?",
        "a": "**No** — even one Ruby Crystal makes him **way too tanky**.",
        "right": "No — even one Ruby Crystal makes him too tanky",
        "wrong": [
          "Yes — he still has no way to stop your passive",
          "Yes — but only if you have Ignite ready for it",
          "No — the Ruby Crystal doubles his W damage"
        ]
      },
      {
        "id": "twistedfate-07",
        "phase": "Map & roams",
        "q": "TF is level 6. How do you play the map?",
        "a": "Keep his **ult in mind** before making plays and **punish his ult cooldown** once he uses it. His **gank setup is good**, so track his jungler more than usual, especially a **high-damage jungler**.",
        "right": "Respect his ult, punish its cooldown and track his jungler",
        "wrong": [
          "Ignore his ult, your clone always lets you escape",
          "Roam freely, since he will always ult bot and leave mid open",
          "Track only his ult and don't worry about where his jungler is"
        ]
      },
      {
        "id": "twistedfate-08",
        "phase": "Runes & items",
        "q": "How does Dusk and Dawn change the TF matchup?",
        "a": "You can **completely ignore his W** — you can **always proc passive**.",
        "right": "You can completely ignore his W and always proc passive",
        "wrong": [
          "You can finally dodge his Q, since your E range is longer",
          "He can no longer gold card you, since your W blocks his W",
          "Nothing changes — his W still denies your passive the same"
        ]
      },
      {
        "id": "twistedfate-09",
        "phase": "Runes & items",
        "q": "When should you buy Mercs vs TF?",
        "a": "**Mercs hard counter TF**, so consider them — **unless he's the only CC on his team**.",
        "right": "Consider them — unless he's the only CC on his team",
        "wrong": [
          "Always buy them, even when he is the only CC on his team",
          "Never — Mercs don't reduce gold card stun duration at all",
          "Only if he builds AP, as gold card scales with AP"
        ]
      },
      {
        "id": "twistedfate-10",
        "phase": "Ult interactions",
        "q": "Why shouldn't you get careless holding your ult vs TF?",
        "a": "His **W can be used as an auto attack reset** for a burst you might not expect — and keep **Stacked Deck** in mind too.",
        "right": "His W is an auto reset for surprise burst — plus Stacked Deck",
        "wrong": [
          "His ult reveals you, so holding it means he always finds your clone",
          "His Q gains range at level 6 and reaches you from fog",
          "His gold card lasts longer after level 6, so you can't ult out in time"
        ]
      }
    ]
  },
  {
    "id": "katarina",
    "name": "Katarina",
    "ddragon": "Katarina",
    "threat": "Minor",
    "cards": [
      {
        "id": "katarina-01",
        "phase": "Level 1 & early",
        "q": "Katarina has no Bone Plating. What's your level 1 plan?",
        "a": "**E start** and **zone her from the first 3 minions**.",
        "right": "E start and zone her from the first 3 minions",
        "wrong": [
          "Q start and poke her from range as she farms",
          "W start and save E for her level 2 all-in",
          "E start, but let her farm the first 3 minions"
        ]
      },
      {
        "id": "katarina-02",
        "phase": "Level 1 & early",
        "q": "Katarina starts Doran's Blade, Conqueror and Bone Plating. Should you E start?",
        "a": "**No**, E starting is **not worth it**.",
        "right": "No — E starting isn't worth it",
        "wrong": [
          "Yes — she can't trade back at 1",
          "Yes — Bone Plating is easy to pop",
          "Yes, if you take Bone Plating too"
        ]
      },
      {
        "id": "katarina-03",
        "phase": "Trading",
        "q": "Katarina has E up and her E is in tower range. Should you E on top of her?",
        "a": "**No.** She can bait you to jump on her, then **E to a minion or her dagger** to make you **aggro tower**.",
        "right": "No — she'll E to a minion or dagger and make you aggro tower",
        "wrong": [
          "Yes — she can't escape, since her E is already in tower range",
          "Yes — the tower protects you if she tries to E back onto you",
          "No — wait until she E's first, then jump on her under tower"
        ]
      },
      {
        "id": "katarina-04",
        "phase": "Game plan",
        "q": "Where do you usually want the wave vs Katarina, and why?",
        "a": "**Close to you**, to **zone her from gold and XP**.",
        "right": "Close to you, to zone her from gold and XP",
        "wrong": [
          "Close to her, so you can dive her tower",
          "In the middle, so you can roam either side",
          "Frozen under her tower, to stop her roams"
        ]
      },
      {
        "id": "katarina-05",
        "phase": "Kill windows",
        "q": "Katarina is low. What do you do?",
        "a": "**Push** and **look for a dive**.",
        "right": "Push and look for a dive",
        "wrong": [
          "Freeze and zone her off it",
          "Back off and farm it safely",
          "Roam bot while she's low"
        ]
      }
    ]
  },
  {
    "id": "velkoz",
    "name": "Vel'Koz",
    "ddragon": "Velkoz",
    "threat": "Minor",
    "cards": [
      {
        "id": "velkoz-01",
        "phase": "Level 1 & early",
        "q": "What's the only way Vel'Koz beats you?",
        "a": "If you **overtrade too much early, mindlessly**.",
        "right": "If you mindlessly overtrade too much early",
        "wrong": [
          "If he reaches level 6 before you do in lane",
          "If he out-farms you with his waveclear",
          "If he gets his first item before you do"
        ]
      },
      {
        "id": "velkoz-02",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Vel'Koz. Should you E onto him?",
        "a": "**No.** His **Q slow** is significant at level 1 — he can hit it to **kite away** and **deny your passive**.",
        "right": "No — his Q slow lets him kite you and deny your passive",
        "wrong": [
          "Yes — he has no way to escape you at level 1 without E",
          "Yes, if he walks up to last hit a minion in range",
          "No — his E knock-up is too strong, but his Q slow does nothing"
        ]
      },
      {
        "id": "velkoz-03",
        "phase": "Level 1 & early",
        "q": "Where do you stand to avoid Vel'Koz's Q?",
        "a": "**Inside your wave**, to avoid Qs from weird angles — but remember his Q has a **little hitbox right behind it when it splits**.",
        "right": "Inside your wave — but watch the hitbox behind the split",
        "wrong": [
          "Far behind your wave, out of his Q range entirely",
          "In the side brush, away from minions he can split off",
          "Ahead of the wave, pressuring him so he can't aim Q"
        ]
      },
      {
        "id": "velkoz-04",
        "phase": "Level 1 & early",
        "q": "How do you last hit safely vs Vel'Koz?",
        "a": "**Don't make it obvious** when you're going for last hits and **constantly change your movement patterns** to avoid his Q.",
        "right": "Don't make last hits obvious and keep changing your movement",
        "wrong": [
          "Walk in a straight line so you last hit quickly and leave",
          "Only last hit under your tower so his Q can't reach you",
          "Make last hits fast and predictable so you spend less time in his range"
        ]
      },
      {
        "id": "velkoz-05",
        "phase": "Trading",
        "q": "Level 2 vs Vel'Koz. Can you start trading?",
        "a": "**Yes**, but his early damage and waveclear are still strong, so only trade **for last hits** and ideally **bait his Q first**.",
        "right": "Yes, but only for last hits and ideally after baiting his Q",
        "wrong": [
          "No — wait until level 6 before you trade with him at all",
          "Yes — all-in him with Ignite, his early damage is weak",
          "Only after he uses his ult, since his early waveclear is weak"
        ]
      },
      {
        "id": "velkoz-06",
        "phase": "Trading",
        "q": "Level 3+. How do you bait Vel'Koz's E?",
        "a": "**EQ**, wait for him to **E you**, then **jump over it**. His E is **faster the closer it is to him** and many Vel'Koz players predict your E, so **don't make it obvious**.",
        "right": "EQ, wait for his E, then jump over it — don't make it obvious",
        "wrong": [
          "E straight onto him and connect before he can cast his E",
          "Walk at him and Flash over his E as soon as he casts it",
          "EQ and connect E2 right away, before his E can come out at all"
        ]
      },
      {
        "id": "velkoz-07",
        "phase": "Trading",
        "q": "You think Vel'Koz's E will hit you while you E at him. What are your options?",
        "a": "**Jump to a minion** or **buffer his E with your E2**.",
        "right": "Jump to a minion or buffer his E with your E2",
        "wrong": [
          "Ult instantly to dodge it before it knocks you up",
          "Flash out before it lands and keep the E going",
          "Stand still and take it with your W shield up"
        ]
      },
      {
        "id": "velkoz-08",
        "phase": "Trading",
        "q": "What's the safest way to trade vs Vel'Koz?",
        "a": "**Bait his Q** and trade when your **W is up** — he can mess you up badly if he hits Q when you jump on him.",
        "right": "Bait his Q and trade when your W is up",
        "wrong": [
          "Trade the moment his E is on cooldown",
          "Trade whenever he last hits a cannon",
          "Trade right away, before he can bait your W"
        ]
      },
      {
        "id": "velkoz-09",
        "phase": "Trading",
        "q": "You want to trade while Vel'Koz still has Q up. How do you win the E mindgame?",
        "a": "**EQ W**: he's stuck in your Q slow while the W stun lands on him, and you **E2 reactively to his E**. Even if he E's himself you get the shield and **still proc passive** since he's stunned. Hard vs good players due to his Q range — **don't blindly EQ**.",
        "right": "EQ W, hold E2 and use it reactively to his E",
        "wrong": [
          "EQ and connect E2 instantly, then W once he's slowed",
          "W first from max range, then walk in to auto",
          "Q from max range and never use your E at all"
        ]
      },
      {
        "id": "velkoz-10",
        "phase": "Mid game",
        "q": "Is handshaking the lane with Vel'Koz before level 7 fine?",
        "a": "**Completely fine.** He **can't follow your roams**, is **very vulnerable in river**, and you beat him harder with **every item**.",
        "right": "Completely fine — he can't follow roams and you scale harder",
        "wrong": [
          "No — you must get an early lead in lane or you lose the game",
          "No — he outscales you after two items, so you need to snowball",
          "Only if your jungler is far ahead and can protect your roams"
        ]
      },
      {
        "id": "velkoz-11",
        "phase": "Mid game",
        "q": "Why is taking mid T1 valuable vs Vel'Koz?",
        "a": "It **severely limits his safety and push** in the mid game.",
        "right": "It severely limits his safety and push in the mid game",
        "wrong": [
          "It stops him from being able to roam bot in the mid game",
          "It gives you permanent vision of his side of the jungle",
          "It lets you freeze the wave safely for the rest of the game"
        ]
      },
      {
        "id": "velkoz-12",
        "phase": "Ult interactions",
        "q": "What do you keep in mind about Vel'Koz's burst before ulting?",
        "a": "The **burst of his passive** — and he can **refresh his passive stacks by autoing you**.",
        "right": "His passive burst — and he refreshes passive stacks by autoing",
        "wrong": [
          "His E knock-up, which stops your ult from being cast at all",
          "His passive burst — but autoing you can't refresh his passive stacks",
          "His ult, since its beam damage can't be dodged by your ult"
        ]
      },
      {
        "id": "velkoz-13",
        "phase": "Ult interactions",
        "q": "Vel'Koz ults you. How do you use your R?",
        "a": "**Edge his R damage** and wait until the **last second** to ult for **maximum healing**. His ult also **slows you**, so keep that in mind when escaping.",
        "right": "Edge his R damage, ult at the last second for max healing",
        "wrong": [
          "Ult instantly the moment his beam hits you to avoid damage",
          "Never ult — just walk out of the beam, it doesn't slow you",
          "Flash forward and fight through it, then ult right away"
        ]
      }
    ]
  },
  {
    "id": "aurelionsol",
    "name": "Aurelion Sol",
    "ddragon": "AurelionSol",
    "threat": "Minor",
    "cards": [
      {
        "id": "aurelionsol-01",
        "phase": "Level 1 & early",
        "q": "What's the only way to lose the Aurelion Sol matchup early?",
        "a": "**Taking too much damage at level 1.**",
        "right": "Taking too much damage at level 1",
        "wrong": [
          "Letting him hit level 2 before you",
          "Missing your first W stun on him",
          "Letting him roam bot at level 3"
        ]
      },
      {
        "id": "aurelionsol-02",
        "phase": "Level 1 & early",
        "q": "Level 1: Aurelion Sol has Bone Plating. Should you E on him?",
        "a": "**No**, unless he's **facechecking you in a bush**, and even then **run out instantly**.",
        "right": "No, unless he facechecks you in a bush, and then run out instantly",
        "wrong": [
          "Yes, poke the Bone Plating off right away and keep fighting after",
          "Yes, as long as your Q is up, since the slow lets you stay on him",
          "Only after he uses his W, since he can't fly away from you then"
        ]
      },
      {
        "id": "aurelionsol-03",
        "phase": "Level 1 & early",
        "q": "Level 1: how do you play around Aurelion Sol's Q?",
        "a": "**Walk into his Q range, wait for him to use it, walk out** to avoid the passive stack, then **jump on him** after, since it goes on a **3-second cooldown**.",
        "right": "Bait the Q, walk out to avoid the stack, jump on him during its 3s cd",
        "wrong": [
          "Stay out of his Q range all of level 1 and only farm with your own Q",
          "Jump on him while he's channeling Q, since he's locked in place",
          "Tank the Q and auto him through it, since the beam does little damage"
        ]
      },
      {
        "id": "aurelionsol-04",
        "phase": "Level 1 & early",
        "q": "Level 1: Aurelion Sol has no Bone Plating. What are your options?",
        "a": "You can **freely E on him**. This pushes the wave into him though, so it's also fine to **let him push and start Q** to farm and have a better lane state later.",
        "right": "E on him freely, or let him push and start Q for a better lane state",
        "wrong": [
          "Never E on him until level 3, since his Q still beats you level 1",
          "Start W and wait for him to walk into the stun zone near your wave",
          "Freeze the wave under your tower and trade only when he comes in"
        ]
      },
      {
        "id": "aurelionsol-05",
        "phase": "Level 1 & early",
        "q": "Where do you want the wave early vs Aurelion Sol, and when is E'ing on him worth it?",
        "a": "Get the wave **on your side as early as possible**. E'ing on him is **only worth it if you can chunk him a lot**.",
        "right": "On your side early; only E on him if you can chunk him a lot",
        "wrong": [
          "On his side early; E on him whenever it's up to keep him low",
          "In the middle early; only E on him after you hit level 6",
          "Under his tower early; only E on him when Ignite is up"
        ]
      },
      {
        "id": "aurelionsol-06",
        "phase": "Trading",
        "q": "You hit level 2. How do you trade with Aurelion Sol?",
        "a": "**Trade with HOB and run out after your passive.** Even if he **W's away** you still proc your passive, so you can start **trading very aggressively** from here.",
        "right": "Trade with HOB, run out after passive; trade very aggressively",
        "wrong": [
          "Wait until level 3 before trading at all, since his W escapes",
          "Only trade if his W is down, since it denies your passive proc",
          "Trade long and fight inside his Q, since you out-damage it now"
        ]
      },
      {
        "id": "aurelionsol-07",
        "phase": "Trading",
        "q": "What spacing makes this matchup so favourable for Ekko?",
        "a": "Space so you can **instantly hit the EQ slow while he's locked in his Q animation**. You avoid his Q range but stay in range to combo him. If you hit the slow, he's stuck inside your Q and you get in **range to E2 him**.",
        "right": "Hit the EQ slow while he's locked in his Q animation, then E2 him",
        "wrong": [
          "Stand in melee range so you can auto him before he starts his Q",
          "Hide behind your minions so his Q can't reach you, then EQ him",
          "Wait for him to use E first, then engage while he's out of it"
        ]
      },
      {
        "id": "aurelionsol-08",
        "phase": "Trading",
        "q": "Aurelion Sol Q's you. Where do you put your W?",
        "a": "**Slightly behind him** to account for his W. Then **EQ to hit the slow**, and you'll usually hit the W stun because of it. He can only go in one line, but you need to get used to predicting it.",
        "right": "Slightly behind him to account for his W, then EQ for the slow",
        "wrong": [
          "Directly on top of him right away, before he can fly anywhere",
          "In front of him, toward your wave, so he flies into the stun",
          "Under yourself just for the shield, since he will dodge the stun"
        ]
      },
      {
        "id": "aurelionsol-09",
        "phase": "Trading",
        "q": "Later in lane, why shouldn't you trade without W vs Aurelion Sol?",
        "a": "He can **Q, reset his Q with his W and fly you down the long lane**. With W up, the **shield** stops him from doing that.",
        "right": "He can Q, reset Q with W and fly you down; your W shield stops it",
        "wrong": [
          "His E will pull you under his tower, and your W shield can't break it",
          "He'll out-push you and take plates, and only W lets you clear fast",
          "His ult will always land on you, unless your W stun interrupts it"
        ]
      },
      {
        "id": "aurelionsol-10",
        "phase": "Trading",
        "q": "You trade with the wave on Aurelion Sol's side. How do you use W and minions?",
        "a": "**W to zone him from flying after you** while also getting the **shield**, and **walk behind your minions** to break his **Q laser**.",
        "right": "W to zone his chase and get the shield; walk behind minions to break Q",
        "wrong": [
          "W on yourself for the shield and walk straight back, ignoring minions",
          "Save W for later and E away through his minions to break his chase",
          "W on his minions to clear the wave, then trade back on him with Q"
        ]
      },
      {
        "id": "aurelionsol-11",
        "phase": "Trading",
        "q": "How do you play around Aurelion Sol's E?",
        "a": "**Stand outside the wave** when you think he'll use it so you don't get sucked in and can still combo him. His E gives him **more stacks if you're in it**.",
        "right": "Stand outside the wave so you don't get sucked in; it stacks him",
        "wrong": [
          "Stand inside the wave so the minions block it from pulling you in",
          "Walk into it on purpose to bait out his Q, then jump on him",
          "Ignore it, since it doesn't slow you or give him any stacks"
        ]
      },
      {
        "id": "aurelionsol-12",
        "phase": "Mid game",
        "q": "When do you stop looking for 1v1s on Aurelion Sol?",
        "a": "Abuse him **as long as you have realistic kill threat**, but once he gets a **Giant's Belt**, start thinking about **impacting the map** while he's still weak.",
        "right": "Once he gets a Giant's Belt; switch to impacting the map",
        "wrong": [
          "Never — you always win the 1v1 as long as you have W up",
          "Once you hit level 6; from then on just roam the map",
          "Once he gets his first Dark Seal stack; then farm safely"
        ]
      },
      {
        "id": "aurelionsol-13",
        "phase": "Mid game",
        "q": "When does Aurelion Sol spike, and how does that change your trades?",
        "a": "He spikes very hard on **1 item with Rylai's**. Don't mindlessly jump on him, **especially without W**, as he can **slow you and run you down**.",
        "right": "1 item with Rylai's; don't jump on him, especially without W",
        "wrong": [
          "Level 6; fight him freely before then, only avoid him after",
          "3 items; trade freely and jump on him whenever until then",
          "Level 11; play normally and only play safe after that point"
        ]
      },
      {
        "id": "aurelionsol-14",
        "phase": "Mid game",
        "q": "What kind of game do you avoid vs Aurelion Sol later on?",
        "a": "**Avoid ARAMs**, especially when he has his **big R**. He **can't match you in sidelane** once you have Dusk and Dawn.",
        "right": "Avoid ARAMs, especially with his big R; beat him in sidelane",
        "wrong": [
          "Avoid sidelane, since he outscales you there; group mid instead",
          "Avoid skirmishes, since his R wins them; only farm sidelane",
          "Avoid objectives, since his R zones them; only take towers"
        ]
      }
    ]
  },
  {
    "id": "kogmaw",
    "name": "Kog'Maw",
    "ddragon": "KogMaw",
    "threat": "Minor",
    "cards": [
      {
        "id": "kogmaw-01",
        "phase": "Level 1",
        "q": "What setup do most Kog'Maws go nowadays?",
        "a": "**PTA** with the **Dusk and Dawn build**.",
        "right": "PTA with the Dusk and Dawn build",
        "wrong": [
          "Electrocute with a full AP burst",
          "Conqueror with a bruiser build",
          "Lethal Tempo with an on-hit build"
        ]
      },
      {
        "id": "kogmaw-02",
        "phase": "Level 1",
        "q": "Kog'Maw has no Bone Plating. How do you get your first trade off?",
        "a": "**Space his W** and **wait for him to hit the wave**. As soon as he's in an **auto animation**, **E on him and proc your passive with HOB**.",
        "right": "Space his W, wait for his auto animation on the wave, then E and proc HOB",
        "wrong": [
          "E on him instantly when the wave arrives, before he can start his W",
          "Wait until level 6, then trade with your full combo including ult",
          "Walk up inside his W range so he autos you, then E back and proc HOB"
        ]
      },
      {
        "id": "kogmaw-03",
        "phase": "Level 1",
        "q": "What happens if you don't wait for Kog'Maw's auto animation before E'ing?",
        "a": "He'll **run you down with W start and a PTA proc**. Not that bad for you, but **very easily avoidable**. His **W gives him a lot of bonus range**.",
        "right": "He runs you down with W start and PTA — his W gives him a lot of range",
        "wrong": [
          "Nothing — he can't fight back level 1, so the trade is still free",
          "He Flashes away and you lose the wave, but you take no damage",
          "His E roots you and he drags you back toward his tower for a kill"
        ]
      },
      {
        "id": "kogmaw-04",
        "phase": "Trading",
        "q": "After the first trade, how often can you combo Kog'Maw?",
        "a": "**E+Q at him off cooldown, even without HOB.** He has **no way to deny your passive proc**. Keep the **wave on your side** for multiple opportunities.",
        "right": "E+Q him off cooldown, even without HOB — keep the wave on your side",
        "wrong": [
          "Only when HOB is up — keep the wave on his side for safe trades",
          "Only once every wave — keep the wave in the middle to stay safe",
          "Only after he uses his E — keep the wave near his tower to dive"
        ]
      },
      {
        "id": "kogmaw-05",
        "phase": "Trading",
        "q": "How do you reliably land your W on Kog'Maw?",
        "a": "**Clip him with your Q slow**, then go **E+Q, W, E2** or **E+Q, E2, W**. He has **no mobility**, is **forced to auto** and has **very low base movespeed**.",
        "right": "Clip him with Q slow, then EQ-W-E2 or EQ-E2-W",
        "wrong": [
          "W him from fog first, then E-Q without the slow",
          "W first, then E onto him and Q while he's stunned",
          "Wait for him to use E, then W where he walks"
        ]
      },
      {
        "id": "kogmaw-06",
        "phase": "Trading",
        "q": "Where should you position relative to the wave vs Kog'Maw?",
        "a": "**Don't stay inside the wave**, so he gets no value hitting his **E on you and the wave**. Ideally be in position to **hit your E+Q while he's in his E cast** for a free hit.",
        "right": "Out of the wave, ready to E+Q him during his E cast",
        "wrong": [
          "Inside the wave, so your minions block his autos on you",
          "Behind your tower, safely out of his range until level 6",
          "On top of him at all times, so he can never auto"
        ]
      },
      {
        "id": "kogmaw-07",
        "phase": "Mid levels",
        "q": "Around level 5, Kog'Maw has points in his E. How does your trading change?",
        "a": "**W first before trading.** His **E slow scales with levels** and he can run you down with **PTA + E+Q + W range** for a nasty trade.",
        "right": "W first before trading — his E slow scales and he can run you down",
        "wrong": [
          "Stop trading entirely — his E slow makes every trade a loss now",
          "E onto him first, then W, so the stun lands before he can slow you",
          "Only trade with Ignite up — it's the only way to outdamage his E"
        ]
      },
      {
        "id": "kogmaw-08",
        "phase": "Game plan",
        "q": "You have a lead vs Kog'Maw. What's your focus?",
        "a": "**Impact the map.** He **can't follow your roams** since he's immobile and slow, he can farm waves with **E+R**, and **perma trading** with him makes the game a **4v4**, which benefits him more than you.",
        "right": "Impact the map — he can't follow roams, and perma trading makes it a 4v4",
        "wrong": [
          "Perma trade him every wave — making it a 4v4 benefits you, since he can't roam",
          "Freeze the wave and starve him — he can't clear without his E",
          "Dive him under tower every reset — he can't escape with no dash"
        ]
      },
      {
        "id": "kogmaw-09",
        "phase": "Mid & late game",
        "q": "When deciding whether you need to ult vs Kog'Maw, what damage should you keep in mind?",
        "a": "His **Q shreds your resistances**, his **R does a lot of missing health damage**, and his **W applies 2 PTA and W stacks**.",
        "right": "Q shreds resistances, R deals missing health damage, W applies 2 PTA stacks",
        "wrong": [
          "E executes low targets, R slows you heavily, and W heals him on every hit",
          "Q heals him on hit, R deals flat damage, and W only works on minions",
          "Passive heals him, R shreds resistances, and W applies Electrocute"
        ]
      },
      {
        "id": "kogmaw-10",
        "phase": "Mid & late game",
        "q": "How strong is Kog'Maw's Dusk and Dawn spike?",
        "a": "**Very strong.**",
        "right": "Very strong",
        "wrong": [
          "Fairly weak",
          "Only average",
          "Not noticeable"
        ]
      },
      {
        "id": "kogmaw-11",
        "phase": "Mid & late game",
        "q": "In sidelane vs Kog'Maw, how do you fight him?",
        "a": "You can still **run him down**, but go for **E+Q's and space him** until your **passive is back up**, so he doesn't get **free W autos**.",
        "right": "Go for E+Q's and space him until passive is back, denying free W autos",
        "wrong": [
          "Run straight at him and auto, since he can't escape you in sidelane",
          "Wait for him to waste his ult first, then all-in him with your passive",
          "Avoid him completely in sidelane, as he always outtrades you there"
        ]
      }
    ]
  },
  {
    "id": "swain",
    "name": "Swain",
    "ddragon": "Swain",
    "threat": "Minor",
    "cards": [
      {
        "id": "swain-01",
        "phase": "Level 1 & early",
        "q": "Swain usually beats melee champions. Does that apply to Ekko?",
        "a": "**No.** It's true especially when you need to **dive him**, but **Ekko hard beats Swain**, especially early game.",
        "right": "No — Ekko hard beats Swain, especially early",
        "wrong": [
          "Yes — he beats you early, so farm until items",
          "Yes, especially early when you can't dive him",
          "No — but he still beats you before level 6"
        ]
      },
      {
        "id": "swain-02",
        "phase": "Level 1 & early",
        "q": "When can you start E into Swain level 1?",
        "a": "If he has **no Bone Plating** and you know he **started E**. He'll outtrade you pretty hard if he has **Q start and Bone Plating**.",
        "right": "When he has no Bone Plating and you know he started E",
        "wrong": [
          "When he has Bone Plating and you know he started Q",
          "Any time, since his E can't hit you if you E first",
          "When he starts Q, since that leaves him no way to slow you"
        ]
      },
      {
        "id": "swain-03",
        "phase": "Level 1 & early",
        "q": "Swain has his E up. Can you still trade?",
        "a": "**Yes.** Proc your passive and **run out as long as there are minions behind you**. Even if there aren't, you can usually **dodge it with your passive move speed**.",
        "right": "Yes — proc passive and run out, using minions or passive MS to dodge E",
        "wrong": [
          "No — wait for his E to go on cooldown before you go in at all",
          "Yes, but only if you W yourself first so the shield blocks his E",
          "No — with E up he can pull you every time, so you should only farm and wait it out"
        ]
      },
      {
        "id": "swain-04",
        "phase": "Level 1 & early",
        "q": "Why can you trade with Swain so often?",
        "a": "His **E cooldown is pretty long**, so you can perma trade. And he **isn't actually tanky** without his passive stacks or items, so **don't be scared to get scrappy**.",
        "right": "His E cooldown is long and he isn't tanky without stacks or items",
        "wrong": [
          "His W cooldown is long and he has no escape without his ult",
          "His Q costs so much mana that he can't trade back for very long",
          "His passive heals him less early, so he's weak before level 6"
        ]
      },
      {
        "id": "swain-05",
        "phase": "Dodging E",
        "q": "What's the most important thing in the Swain matchup?",
        "a": "**Don't get randomly hit by his E.** It has a **big hitbox behind the minions**, so stand **in front of your casters, or way behind them**.",
        "right": "Don't get hit by his E — stand in front of your casters or way behind",
        "wrong": [
          "Don't let him stack passive — never stand near dying minions",
          "Dodge his W — always move as soon as you see the eye appear",
          "Don't get hit by his E — stand right behind your casters to block it"
        ]
      },
      {
        "id": "swain-06",
        "phase": "Dodging E",
        "q": "Swain E's you with no minions around. What do you do?",
        "a": "If you have **HOB up**, **EQ him before it returns**.",
        "right": "With HOB up, EQ him before the E returns",
        "wrong": [
          "Flash sideways before the E comes back",
          "W on yourself so the shield blocks it",
          "Walk at him and auto until it returns"
        ]
      },
      {
        "id": "swain-07",
        "phase": "After level 6",
        "q": "After level 6, how do you trade with Swain?",
        "a": "Only go for **short trades**, and be happy if he's **forced to ult**. **Don't overextend into his ult**; let it run out, since you can kite it extremely easily.",
        "right": "Short trades — don't overextend into his ult, kite it until it runs out",
        "wrong": [
          "Long trades — force his ult early, then stand in it and fight him",
          "Avoid trading completely — his ult makes every fight after 6 lost",
          "Short trades, but stay close to him once he ults so you can burst him"
        ]
      },
      {
        "id": "swain-08",
        "phase": "After level 6",
        "q": "Can you kill Swain while he's in his ult?",
        "a": "**Only if he's very low** and you **ignited him** with your **W% damage and HOB**.",
        "right": "Only if he's very low and you ignite him with W% damage and HOB",
        "wrong": [
          "Yes, any time — his ult healing is weak against your burst",
          "No, never — the healing from his ult always outpaces your damage",
          "Only if your team is with you, since solo you never out-damage it"
        ]
      },
      {
        "id": "swain-09",
        "phase": "Mid & late game",
        "q": "How does Dusk and Dawn change the Swain matchup?",
        "a": "It becomes **even more unfavourable for him**: you can **EQ and kite him all the time**.",
        "right": "Even worse for him — you can EQ and kite him all the time",
        "wrong": [
          "Better for him — his healing outscales your item now",
          "No real change — you still have to wait for his E cooldown",
          "Worse for him, but only once you've also built Zhonya's"
        ]
      },
      {
        "id": "swain-10",
        "phase": "Mid & late game",
        "q": "What's free for you vs Swain in a side lane?",
        "a": "**Hitting your Ws from fog**, since he's **very immobile**.",
        "right": "Hitting your Ws from fog, since he's very immobile",
        "wrong": [
          "Diving him under tower, since he has no escapes",
          "Winning extended trades, since his healing is low",
          "Catching him with E2 from fog, since he can't react"
        ]
      },
      {
        "id": "swain-11",
        "phase": "Mid & late game",
        "q": "Swain builds a lot of HP. Why does that matter?",
        "a": "When he gets low, your **W% damage with autos** does a lot of damage, if your team can get him low.",
        "right": "Once he's low, your W% damage with autos hits him very hard",
        "wrong": [
          "It means you should ignore him and focus his backline instead",
          "It makes your ult heal much more when he's caught inside it",
          "His HP stacks reduce your Q damage, so build Void Staff first"
        ]
      }
    ]
  },
  {
    "id": "kayle",
    "name": "Kayle",
    "ddragon": "Kayle",
    "threat": "Minor",
    "cards": [
      {
        "id": "kayle-01",
        "phase": "Level 1 & early",
        "q": "What's the level 1 mistake vs Kayle?",
        "a": "**Just jumping on her with E.** She can **auto, auto, E** you to **proc PTA** and win the trade.",
        "right": "Jumping on her with E — she autos, autos, E's you, procs PTA and wins",
        "wrong": [
          "Starting Q — she just walks up and outranges you from level 1 with her E",
          "Not trading at all — she's at her weakest level 1, so you must fight her",
          "Freezing the wave — her Q slow runs you down at your tower"
        ]
      },
      {
        "id": "kayle-02",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Kayle: when should you jump on her?",
        "a": "Wait for her to **poke you with E and let the PTA run out**, then jump on her, or wait for her to **hit a CS** and then jump on her.",
        "right": "After she E-pokes you and PTA runs out, or when she goes for a CS",
        "wrong": [
          "Right after she autos you once, before her second auto can proc her PTA",
          "As soon as the wave arrives, before she stacks her passive",
          "Only after level 2, once her Q is on cooldown and can no longer slow you"
        ]
      },
      {
        "id": "kayle-03",
        "phase": "Level 1 & early",
        "q": "You've pushed into Kayle. Why be careful about comboing her?",
        "a": "If she has her **passive and Q slow**, together with her minions she can **run you down if you ever miss your Q**.",
        "right": "With her passive and Q slow plus minions, she runs you down if you miss Q",
        "wrong": [
          "Her W heals her for a lot, so any combo you land just gets fully healed back",
          "Her ult makes her invulnerable at level 1, so any combo is wasted",
          "Her E executes low HP targets, so she wins any trade where you are low"
        ]
      },
      {
        "id": "kayle-04",
        "phase": "Trading",
        "q": "Kayle has her passive stacked for move speed. What's the safer combo?",
        "a": "**E2 → auto → then Q**, or just **E2 → auto → auto** to guarantee your passive proc and make her try to dodge your Q. Her **thin hitbox and Celerity speed** make Q very hard to hit, especially with **Swifties or her W up**.",
        "right": "E2 → auto → Q, or E2 → auto → auto, to guarantee your passive",
        "wrong": [
          "Q → E2 → auto, so the Q slow lets your E2 land on her",
          "E2 → Q → auto, since Q is easy to hit right after the dash",
          "W → E2 → Q, because the stun is easy to land on her"
        ]
      },
      {
        "id": "kayle-05",
        "phase": "Trading",
        "q": "How should you use your combos across the lane vs Kayle?",
        "a": "**Mix up your combo usage** so it's hard for her to **anticipate when you Q**.",
        "right": "Mix up your combos so she can't anticipate when you Q",
        "wrong": [
          "Always use the same combo so you can time it perfectly",
          "Only use EQ so she's forced to take full Q damage",
          "Save all combos for level 6 so she can't react to them"
        ]
      },
      {
        "id": "kayle-06",
        "phase": "Trading",
        "q": "When can you EQ Kayle normally?",
        "a": "When she's in her **last-hit animation**, especially if you have your **W ready**.",
        "right": "When she's in her last-hit animation, especially with W ready",
        "wrong": [
          "When her W speed boost is up, since she can't auto while running",
          "Whenever her passive is fully stacked, she's slowed then",
          "Right after she uses Q, especially while your W is on cooldown"
        ]
      },
      {
        "id": "kayle-07",
        "phase": "Trading",
        "q": "Why should you keep jumping on Kayle, and where do you want the wave?",
        "a": "Her **very low base MR** means she can't deal with you permanently jumping on her, so make the wave **be on your side**. **Don't let her crash** without losing a lot of HP/CS, and **thin the wave with your Qs** as you trade.",
        "right": "Low base MR — keep the wave on your side and thin it with Qs as you trade",
        "wrong": [
          "Low base armor — let her crash the wave so you can trade under your own tower",
          "Low base HP — push the wave into her tower so she has to farm under it",
          "Low base MR — let her shove freely and only trade once she has crashed it"
        ]
      },
      {
        "id": "kayle-08",
        "phase": "Trading",
        "q": "How do you use your W vs Kayle?",
        "a": "It's **very hard to hit the stun** on her, so **W in a way where you always get the shield**.",
        "right": "Always place it so you get the shield — the stun is very hard to hit",
        "wrong": [
          "Always aim for the stun — the shield isn't worth much here",
          "Save it purely for escaping — never use W during trades with Kayle at all",
          "Throw it on the wave — it clears minions so she can't stack her passive"
        ]
      },
      {
        "id": "kayle-09",
        "phase": "Map & roams",
        "q": "Should you push and roam vs Kayle?",
        "a": "**Only if you already have a very big lead** and there's **actually something to do on the map**. Punish her in the 1v1 as much as possible; you don't want her getting **even a single CS for free**.",
        "right": "Only with a very big lead and something to do — otherwise punish her 1v1",
        "wrong": [
          "Always — she can't punish you for leaving, so push and roam every wave",
          "Never — she will always follow your roams and win the fight in river",
          "Only before level 6 — after that you must stay in lane and freeze it"
        ]
      },
      {
        "id": "kayle-10",
        "phase": "Map & roams",
        "q": "You find it hard to punish Kayle 1v1, especially after Swifties. What's the alternative?",
        "a": "**Roam.** Kayle is **very weak in skirmishes** and **can never follow your roams**, so this is also a very viable way to beat her.",
        "right": "Roam — she's weak in skirmishes and can never follow",
        "wrong": [
          "Freeze — she can't farm under her tower without help",
          "Dive her — her ult is too slow to save her at tower",
          "Split push — she has no waveclear to stop you at all"
        ]
      },
      {
        "id": "kayle-11",
        "phase": "Ult interactions",
        "q": "Is it worth trading ults with Kayle?",
        "a": "**Absolutely, at every point in the game.** She's **much more vulnerable without it** than you are, and your ult has a **significantly lower cooldown**.",
        "right": "Yes, always — she's more vulnerable without it and your ult has a lower cooldown",
        "wrong": [
          "No, never — her ult has a lower cooldown than yours, so she wins every ult trade",
          "Only late game — early on her ult is far more valuable than your own ult",
          "Only early — after level 11 her ult cooldown drops below yours for good"
        ]
      },
      {
        "id": "kayle-12",
        "phase": "Ult interactions",
        "q": "Kayle starts channeling her ult. What do you usually do?",
        "a": "**Ult out instantly**, so you don't get **run down with your ult in a bad position**, especially in teamfights.",
        "right": "Ult out instantly so you don't get run down with your ult badly placed",
        "wrong": [
          "Stay and trade, since she can't attack while her ult is being channeled",
          "Flash on top of her and stun her with W to cancel the ult channel",
          "Hold your ult until hers ends, so you can rewind after it does damage"
        ]
      },
      {
        "id": "kayle-13",
        "phase": "Ult interactions",
        "q": "Can you stack your passive on Kayle while she's in her ult?",
        "a": "**Yes.** You can still **stack and proc your passive** on her during her ult.",
        "right": "Yes — you can still stack and proc it",
        "wrong": [
          "No — her ult makes her untargetable",
          "Only stack it — the proc gets blocked",
          "No — it only works on her allies"
        ]
      },
      {
        "id": "kayle-14",
        "phase": "Late game",
        "q": "Who wins the side lane 1v1 vs Kayle when you're even?",
        "a": "**You do**, thanks to your **lower R cooldown**, even and especially when you're both **level 16 with 3 items**.",
        "right": "You do — even at level 16 with 3 items, thanks to your lower R cooldown",
        "wrong": [
          "She does — at level 16 with 3 items she outscales you, despite your lower R cooldown",
          "She does — her ult cooldown is lower than yours by the time you both hit 3 items",
          "It's even — it comes down to who lands their combo first at level 16"
        ]
      },
      {
        "id": "kayle-15",
        "phase": "Late game",
        "q": "How do you fight Kayle in a side lane?",
        "a": "Go for **small trades**: **EQ, then run away with your W shield**, and repeat. **Don't go for an auto-attack battle** unless you're very sure you'll win, since you have no way of escaping her if you can't run away with your passive.",
        "right": "Small trades — EQ, run away with W shield, repeat; avoid auto battles",
        "wrong": [
          "Long trades — EQ, then stay and auto her down; you win auto battles late",
          "All-ins only — wait for your ult, then commit to a full auto battle",
          "Poke only — Q her from max range and never use E to get close to her"
        ]
      }
    ]
  },
  {
    "id": "lux",
    "name": "Lux",
    "ddragon": "Lux",
    "threat": "Minor",
    "cards": [
      {
        "id": "lux-01",
        "phase": "Level 1 & early",
        "q": "Level 1 vs Lux. What do you do?",
        "a": "**Hold your level up** and **space aggressively**. If she makes the mistake of E-ing you, **react with E and dodge over it** for a good trade. Otherwise just **start Q**.",
        "right": "Hold your level, space aggressively; E over her E if she uses it, else Q",
        "wrong": [
          "Level E right away and jump on her before she can cast any of her spells",
          "Hold your level and play passive; only start W once she uses her E first",
          "Start Q right away, and save E to dash away from her Q root at level 1"
        ]
      },
      {
        "id": "lux-02",
        "phase": "Level 1 & early",
        "q": "Why is trading with Lux so hard early?",
        "a": "She's **extremely broken early**, especially if she can **auto you to proc her passive**.",
        "right": "She's broken early, especially when she autos to proc passive",
        "wrong": [
          "She's weak early, but her Q root outranges your whole combo",
          "Her shield blocks your whole combo, so your passive never procs",
          "She outscales you, so every early trade only delays the problem"
        ]
      },
      {
        "id": "lux-03",
        "phase": "Trading",
        "q": "Level 2 vs Lux. How do you bait her Q?",
        "a": "**EQ without committing to E2** to see if she roots you. But she can still trade decently by landing **E on the ground**, slowing you and running you down with autos — so usually only trade with your **W up**.",
        "right": "EQ without committing E2 — but usually only trade with W up",
        "wrong": [
          "EQ and commit E2 instantly — she can't trade back if you're on her",
          "Walk up without E so she wastes Q, then trade with W down",
          "Throw Q first to bait her Q, then E2 onto her with no W"
        ]
      },
      {
        "id": "lux-04",
        "phase": "Trading",
        "q": "Lux tries to E you. What do you do?",
        "a": "**Dodge it with E reactively** — it does a lot of damage. And **avoid her passive autos** at all costs.",
        "right": "Dodge it reactively with your E",
        "wrong": [
          "Walk out of it and save your E",
          "Shield it with W and keep trading",
          "Ignore it — it barely does damage"
        ]
      },
      {
        "id": "lux-05",
        "phase": "Trading",
        "q": "What is this matchup all about?",
        "a": "**Good movement** and **avoiding her poke** until you can **push and roam**. She's very hard to punish **before your first item**, even if she's bad.",
        "right": "Good movement and avoiding poke until you can push and roam",
        "wrong": [
          "Early aggression and punishing her hard before your first item",
          "Freezing the wave and diving her as soon as you hit level 6",
          "Trading on cooldown so she can't scale into her powerspike"
        ]
      },
      {
        "id": "lux-06",
        "phase": "Trading",
        "q": "Many Lux players try to predict your E. How do you play around that?",
        "a": "**React to her spells** and **watch her animations** instead of using E first.",
        "right": "React to her spells and watch her animations",
        "wrong": [
          "Use E first so she wastes her prediction",
          "Fake an E with movement, then Q her first",
          "Stand still so she can't predict your path"
        ]
      },
      {
        "id": "lux-07",
        "phase": "Ult interactions",
        "q": "You get hit by Lux's Q and have E2 up. What can you do?",
        "a": "**Buffer the root** with good timing — sometimes that's enough to **avoid her R follow-up**.",
        "right": "Buffer the root with E2 — sometimes avoids her R follow-up",
        "wrong": [
          "E2 instantly onto her, since the root can't stop a dash",
          "Hold E2 until after her R lands, then dash out of the root",
          "Use your W shield first, since E2 can't buffer the root"
        ]
      },
      {
        "id": "lux-08",
        "phase": "Mid & late game",
        "q": "How do you plan recalls vs Lux?",
        "a": "Don't get **stuck in lane** — she can easily **ult the wave**, so plan your recalls accordingly.",
        "right": "Plan them so you don't get stuck in lane — she ults the wave easily",
        "wrong": [
          "Back whenever you like — Lux can't push the wave fast enough to hurt",
          "Only back on cannon waves, so she can't ult the wave and take plates",
          "Back after shoving every wave, since she struggles to clear without R"
        ]
      },
      {
        "id": "lux-09",
        "phase": "Mid & late game",
        "q": "Who scales better, and how do you do in sidelane?",
        "a": "**You** — the longer the game goes the more you outscale her, and you **completely demolish her in sidelane**.",
        "right": "You outscale her and demolish her in sidelane",
        "wrong": [
          "She outscales you, but you win sidelane",
          "She does — she demolishes you in sidelane",
          "Even scaling, and she wins sidelane 1v1"
        ]
      },
      {
        "id": "lux-10",
        "phase": "Mid & late game",
        "q": "How do you play teamfights vs Lux?",
        "a": "**Come from flanks** to avoid her **Q CC** — getting hit by it with her teammates around is usually a **death sentence**.",
        "right": "Come from flanks to avoid her Q CC",
        "wrong": [
          "Engage first, before she can Q you",
          "Stay back and wait for her ult",
          "Go front line to tank her E poke"
        ]
      }
    ]
  },
  {
    "id": "zac",
    "name": "Zac",
    "ddragon": "Zac",
    "threat": "Minor",
    "cards": [
      {
        "id": "zac-01",
        "phase": "Early game",
        "q": "Who is stronger early vs Zac, and until when?",
        "a": "**You are**, a lot stronger, **pre first base** before he gets **HP and MR**. He still has a lot of sustain.",
        "right": "You are, until his first base when he gets HP and MR",
        "wrong": [
          "Zac is, until you hit level 6 and can all-in him",
          "You are, but only after your first base once you have items",
          "Zac is, because his sustain wins every early trade"
        ]
      },
      {
        "id": "zac-02",
        "phase": "Early game",
        "q": "Level 1: you want to E onto Zac. What do you check first?",
        "a": "That he's **not in range to Q you and then auto a minion to pull you in**. Only do it if it's very free. It's scarier once he has **E**, as he can combo it for an insane trade.",
        "right": "That he can't Q you and auto a minion to pull you in",
        "wrong": [
          "That his blobs are on the ground for you to step on",
          "That your W is ready to cast as soon as you land",
          "That he has already used his E, since that's all that matters"
        ]
      },
      {
        "id": "zac-03",
        "phase": "Early game",
        "q": "How do you trade around Zac's E?",
        "a": "It has a **very long cast time**, so if you **EQ him on a last hit** you'll get your passive off with **HOB**, and it's **easily dodgeable with your passive MS**.",
        "right": "EQ him on a last hit; HOB procs first and passive MS dodges E",
        "wrong": [
          "Wait under your tower and let him commit his E onto you first",
          "Use W on yourself the moment he starts charging E",
          "EQ him while his E is ready, since its cast time is very short"
        ]
      },
      {
        "id": "zac-04",
        "phase": "Early game",
        "q": "How do you deny Zac's W healing?",
        "a": "**Step on his blobs** so he can't heal. If you can't deny it and he's in **lethal range**, **Ignite** him.",
        "right": "Step on his blobs; Ignite him if you can't and he's in lethal",
        "wrong": [
          "Kill him before he lands any skill so no blobs ever drop",
          "Push the wave so he has no room to drop his blobs nearby",
          "Let him pick up his blobs, then Ignite him once he's healed up"
        ]
      },
      {
        "id": "zac-05",
        "phase": "Early game",
        "q": "Zac has some HP and is level 6. Do you still fight him?",
        "a": "**No.** He's **way too tanky**, **one-shots you with his ult**, and has way too much sustain for you to get through.",
        "right": "No, he's too tanky, one-shots you with ult and out-sustains you",
        "wrong": [
          "Yes — you still out-damage him even once he has HP and ult",
          "Yes, as long as you have Ignite up to cut through his sustain",
          "Only if he has no blobs nearby to heal him back up mid fight"
        ]
      },
      {
        "id": "zac-06",
        "phase": "Interactions",
        "q": "Which of Zac's abilities can you buffer with your E2?",
        "a": "His **Q knockup**, his **E** and his **ult**. Useful for sticking to him, escaping, and so on.",
        "right": "His Q knockup, his E and his ult",
        "wrong": [
          "Only his E, not his Q or his ult",
          "Only his Q knockup, not E or ult",
          "None of them, they all hit you"
        ]
      },
      {
        "id": "zac-07",
        "phase": "Interactions",
        "q": "Zac is in his passive (blob form). How do you finish him?",
        "a": "**Q him inside it**: time your Q so the **first and second part snap back when all the blobs come together**. Since his buff, Q alone doesn't kill if he has bonus HP, but it still gets kills.",
        "right": "Time Q so both parts hit as the blobs come together",
        "wrong": [
          "W on his blobs to stun them all before he revives",
          "Q early so both parts hit before the blobs come together",
          "Back off — you can't damage him while he's in it"
        ]
      }
    ]
  },
  {
    "id": "nasus",
    "name": "Nasus",
    "ddragon": "Nasus",
    "threat": "Minor",
    "cards": [
      {
        "id": "nasus-01",
        "phase": "Level 1 & early",
        "q": "Nasus goes to Q a CS. How do you punish it?",
        "a": "**AA Q AA** him for a very big trade.",
        "right": "AA Q AA for a very big trade",
        "wrong": [
          "E onto him, then run away",
          "W his position, then back off",
          "Ignore it and shove the wave"
        ]
      },
      {
        "id": "nasus-02",
        "phase": "Level 1 & early",
        "q": "Level 1: Nasus has Bone Plating. Should you E on him?",
        "a": "**No.** Taking an **AA Q trade** from him is not ideal.",
        "right": "No, taking an AA Q trade from him isn't ideal",
        "wrong": [
          "Yes, poke the Bone Plating off with E first",
          "Yes, with Ignite up you win that trade easily",
          "Only if your W is up for the shield after"
        ]
      },
      {
        "id": "nasus-03",
        "phase": "Level 1 & early",
        "q": "How do you manage the wave early vs Nasus?",
        "a": "**Slowpush as much as you can** to deny him CS, then make the **wave bounce**, just like in a **Kassadin lane**.",
        "right": "Slowpush to deny CS, then make it bounce like vs Kassadin",
        "wrong": [
          "Freeze it on your side for the whole lane so he can't farm",
          "Fast push and roam every single wave so he has to follow",
          "Let him push into you so he can't stack Q on your side"
        ]
      },
      {
        "id": "nasus-04",
        "phase": "Trading",
        "q": "Why is Nasus W such a big counter to Ekko?",
        "a": "**Wither** makes it very hard to **proc your passive**, even with Hail of Blades.",
        "right": "Wither makes it very hard to proc your passive, even with HOB",
        "wrong": [
          "It silences you, so you can't use E to get out of his range",
          "It gives him a shield that blocks your Q damage on the trade",
          "It roots you in place, so you can't walk out after your combo"
        ]
      },
      {
        "id": "nasus-05",
        "phase": "Trading",
        "q": "How do you still trade on Nasus in lane despite his W?",
        "a": "**Space outside his W range (700)** and **EQ in range when he's going for CS**. With HOB your passive procs so fast he can't W you first; you'll run away slower than usual but fast enough not to get run down.",
        "right": "Space outside his 700 W range, EQ in when he goes for CS",
        "wrong": [
          "Stand in melee range to bait out his W, then EQ after it",
          "Wait for him to use his W, then trade through the slow",
          "Only trade under your tower, where his W can't run you down"
        ]
      },
      {
        "id": "nasus-06",
        "phase": "Trading",
        "q": "When should you NOT do the EQ-on-CS trade vs Nasus?",
        "a": "**In a long lane when he has R.** At **level 6 + Sheen** he's extremely strong and can run you down with **Ghost**.",
        "right": "In a long lane when he has R; lv6 + Sheen + Ghost runs you down",
        "wrong": [
          "When your own W is on cooldown, since you have no shield to run out",
          "Before he gets Bone Plating, since your trade does nothing to him",
          "When he's below half HP, since his passive heals him back anyway"
        ]
      },
      {
        "id": "nasus-07",
        "phase": "Mid game",
        "q": "Nasus gets health or a Null-Magic Mantle. How does your plan change?",
        "a": "**Play more to punish his team.** He's way too tanky with lots of sustain (passive + Fleet), but has **no waveclear or skirmish value** compared to you.",
        "right": "Punish his team; he's too tanky but useless in skirmishes",
        "wrong": [
          "All-in him before he finishes the item, then keep trading",
          "Freeze the wave on your side and zone him off his stacks",
          "Keep trading on him, since his sustain is weak in lane"
        ]
      },
      {
        "id": "nasus-08",
        "phase": "Mid game",
        "q": "You think you can kill Nasus, but his W is up. What should you remember?",
        "a": "You **won't be able to proc your passive or auto him**, even with Hail of Blades, so **be very careful**.",
        "right": "You can't proc passive or auto him even with HOB, so be careful",
        "wrong": [
          "Your passive goes through Wither, so HOB still gets the proc off",
          "HOB ignores his slow, so you can auto him freely during Wither",
          "You can still kill him if your Q hits, since Wither only slows"
        ]
      },
      {
        "id": "nasus-09",
        "phase": "Mid game",
        "q": "Nasus ults and tries to run you down. What do you do?",
        "a": "**Don't get baited** by it: his ult gives him a lot of HP. **Kite it out** or **ult away**.",
        "right": "Don't get baited; kite it out or ult away",
        "wrong": [
          "Fight him — his ult makes him squishier",
          "All-in him with Ignite to cut the heal",
          "Stand still and W stun him, then fight"
        ]
      },
      {
        "id": "nasus-10",
        "phase": "Mid game",
        "q": "How do you approach Nasus in sidelane?",
        "a": "It's easy to **land W on him**, so with a high-damage jungler he's easy to kill, but ideally **avoid Nasus**: use laning to **get as strong as possible** and **kill his team** instead.",
        "right": "Avoid him; use laning to get strong and kill his team",
        "wrong": [
          "Hunt him in sidelane every time, since your W lands easily",
          "Duel him once you have Dusk and Dawn, since it beats Wither",
          "Freeze his wave in sidelane so he can't stack his Q there"
        ]
      },
      {
        "id": "nasus-11",
        "phase": "Mid game",
        "q": "Nasus is far behind in gold. Can you beat him in sidelane?",
        "a": "**No, not for long.** Even far behind, he'll **beat you in sidelane** once he has **Triforce, a bit of stacks and MR**.",
        "right": "No; once he has Triforce, some stacks and MR, he beats you",
        "wrong": [
          "Yes, a big enough gold lead means you always win the sidelane",
          "Yes, at least until he finishes his six-item full build",
          "Only if he doesn't have Ghost up when you fight him there"
        ]
      }
    ]
  },
  {
    "id": "chogath",
    "name": "Cho'Gath",
    "ddragon": "Chogath",
    "threat": "Minor",
    "cards": [
      {
        "id": "chogath-01",
        "phase": "Level 1 & early",
        "q": "Level 1: should you E on Cho'Gath out of nowhere?",
        "a": "**No.** He'll **out-trade you really hard** with HOB + his E. Wait for him to **auto a minion** so he's in an animation, or **react with E to dodge his Q** for a good trade.",
        "right": "No; wait for his minion auto animation or E to dodge his Q",
        "wrong": [
          "Yes; he has no way to trade back at level 1 against your E",
          "Yes, as long as your W shield is up to absorb his E autos",
          "Only once he has used his E, then you can trade freely"
        ]
      },
      {
        "id": "chogath-02",
        "phase": "Level 1 & early",
        "q": "What makes Cho'Gath so vulnerable to you in lane?",
        "a": "His **Q animation is extremely slow**, so you have a lot of room to **EQ and mindgame it**.",
        "right": "His Q animation is extremely slow, so you can EQ and mindgame it",
        "wrong": [
          "His E has a long cooldown, so you can trade every time it's down",
          "He has no sustain at all, so every bit of poke stays on him",
          "His ult only works on minions early, so he has no kill threat"
        ]
      },
      {
        "id": "chogath-03",
        "phase": "Trading",
        "q": "You hit level 2. When do you start jumping on Cho'Gath?",
        "a": "**As long as you're fighting on his last hits**, so it's harder for him to Q you once you land on him.",
        "right": "When he's going for last hits, so he can't Q you when you land",
        "wrong": [
          "Only after he wastes his ult on the wave, so he has no burst",
          "Whenever your E comes off cooldown, no matter what he's doing",
          "Only when the wave is under his tower, so he can't Q the wave"
        ]
      },
      {
        "id": "chogath-04",
        "phase": "Trading",
        "q": "How do you avoid getting hit by Cho'Gath's Q when you E2 onto him?",
        "a": "His Q is slow, so you can **hold your E2** for an **E1 E2 AA AA Q** trade, or **walk forward right after your E2** to dodge it semi-reliably. If you want to be sure you can't mess it up, **trade with your W** as well.",
        "right": "Hold E2, or walk forward after E2; trade with W to be safe",
        "wrong": [
          "Stand still after E2 and tank it with your W shield instead",
          "Back off immediately after E2, before his Q can land on you",
          "Flash sideways as soon as he casts Q, then go back in with E2"
        ]
      },
      {
        "id": "chogath-05",
        "phase": "Trading",
        "q": "What's the guaranteed way to hit W on Cho'Gath, and which combos do you use?",
        "a": "**Hit him with your Q slow first.** He's big with no mobility, so it's easy. Especially useful when **your jungler ganks**. Use **EQ W E2** or **EQ E2 AA W** depending on the situation.",
        "right": "Hit your Q slow first; then EQ W E2 or EQ E2 AA W",
        "wrong": [
          "Cast W first, then E onto him; then Q E2 AA AA",
          "W while he's busy casting his ult; then EQ E2 AA",
          "W behind yourself as he chases; then E2 AA Q"
        ]
      },
      {
        "id": "chogath-06",
        "phase": "Trading",
        "q": "How do you play around Cho'Gath's waveclear?",
        "a": "It's **very committal**, especially early. Make him **choose between Q'ing you or the wave**, and stand in a **very aggressive position** to punish him casting Q.",
        "right": "Make him choose between Q'ing you or the wave; punish his Q cast",
        "wrong": [
          "Let him clear the wave freely and farm safely under your tower",
          "Freeze the wave near your tower so he can never clear it safely",
          "Roam every time he clears the wave, since he can't follow you"
        ]
      },
      {
        "id": "chogath-07",
        "phase": "Trading",
        "q": "Cho'Gath fights you in melee range. What's your combo?",
        "a": "**Q AA AA and hold your E.**",
        "right": "Q AA AA and hold your E",
        "wrong": [
          "E1 E2 straight away, then Q",
          "W on yourself, then back off",
          "AA Q E1 and run immediately"
        ]
      },
      {
        "id": "chogath-08",
        "phase": "Trading",
        "q": "How can you lose the Cho'Gath lane?",
        "a": "Only by making it **too obvious when you're going to E2** on him. **Change up your trading patterns.**",
        "right": "By making your E2 too obvious; change up your trading patterns",
        "wrong": [
          "By letting him reach level 6; kill him before his ult comes up",
          "By letting him stack his ult; deny every minion with your Q",
          "By missing a single W stun; always land it before trading"
        ]
      },
      {
        "id": "chogath-09",
        "phase": "Mid game",
        "q": "How does Dusk and Dawn affect the Cho'Gath matchup, and when do you stop fighting him?",
        "a": "It's even **more uninteractable** for him, and he's **squishy for a long time**, especially with **Protobelt**. Once he's **too tanky to kill**, impact the map like every matchup.",
        "right": "Even more uninteractable; once he's too tanky, impact the map",
        "wrong": [
          "He outscales you after it; so stop fighting him once you have it",
          "Barely changes anything; keep fighting him until he has 3 items",
          "Even more uninteractable; so stay in lane and farm him forever"
        ]
      },
      {
        "id": "chogath-10",
        "phase": "Teamfights",
        "q": "What's the real danger with Cho'Gath once teamfights start?",
        "a": "He has **a lot of burst plus CC**, so you can **die in CC from full HP** with his teammates around. **Never jump in when he can silence you**, and be careful **facechecking bushes**, as he has surprising burst even when not fed.",
        "right": "Burst + CC; never jump in when he can silence you, careful in bushes",
        "wrong": [
          "Harmless once tanky; jump in freely since his damage falls off",
          "Only his ult matters; dodge it and you can fight him anytime",
          "Only dangerous when fed; otherwise jump in and facecheck bushes freely"
        ]
      }
    ]
  },
  {
    "id": "ziggs",
    "name": "Ziggs",
    "ddragon": "Ziggs",
    "threat": "Minor",
    "cards": [
      {
        "id": "ziggs-01",
        "phase": "Level 1 & early",
        "q": "What's the only way you lose vs Ziggs?",
        "a": "Getting **hit by too much poke early**.",
        "right": "Getting hit by too much poke early",
        "wrong": [
          "Letting him scale into late game",
          "Getting ganked by his jungler early",
          "Losing the level 2 all-in race"
        ]
      },
      {
        "id": "ziggs-02",
        "phase": "Level 1 & early",
        "q": "Ziggs has a very strong level 1. When do you jump in on him?",
        "a": "Wait for him to **use his passive auto on the wave** first.",
        "right": "Wait until he uses his passive auto on the wave",
        "wrong": [
          "Right away, before he can use his passive auto",
          "As soon as he walks up to farm his first caster",
          "Wait until he uses his Q on the wave first"
        ]
      },
      {
        "id": "ziggs-03",
        "phase": "Level 1 & early",
        "q": "What should you level first vs Ziggs, and why?",
        "a": "Starting **Q** is completely fine. His Q has a **very short cooldown**, so you **won't be able to hold the wave** anyway, unless he **wastes his Q on the wave**.",
        "right": "Q is fine — his short Q cooldown means you can't hold the wave anyway",
        "wrong": [
          "E first — you need to jump on him at level 1 before his poke builds up",
          "W first — the slow zone lets you hold the wave against his Q",
          "Q is bad — it pushes the wave, which you need to hold against him"
        ]
      },
      {
        "id": "ziggs-04",
        "phase": "Level 1 & early",
        "q": "Where should you stand to avoid Ziggs's Q?",
        "a": "**Not next to your minions.** His Q is hard to hit unless he **splashes the wave** and clips you with the AOE.",
        "right": "Not next to your minions — he hits you with the splash off the wave",
        "wrong": [
          "Right next to your minions — they body-block his Q bounces for you",
          "Far back by your tower — his bounced Q reaches almost any distance",
          "Directly in front of him — his Q can't hit targets at close range"
        ]
      },
      {
        "id": "ziggs-05",
        "phase": "Trading",
        "q": "You think a Ziggs Q or W is going to hit you. What do you do?",
        "a": "**Dodge it with your E.** It costs you **much less mana** than him, and you want to stay healthy to **threaten jumping on him**.",
        "right": "Dodge it with your E — it costs you less mana than him",
        "wrong": [
          "Tank it — saving E is worth more than the HP you lose",
          "Flash it — dodging his poke is worth the summoner",
          "W yourself — the shield absorbs it for less mana"
        ]
      },
      {
        "id": "ziggs-06",
        "phase": "Trading",
        "q": "After level 2, when can you start trading on Ziggs?",
        "a": "When he **wastes his Q on the wave**.",
        "right": "When he wastes his Q on the wave",
        "wrong": [
          "When he wastes his W on the wave",
          "When he walks up for a cannon",
          "As soon as you reach level three"
        ]
      },
      {
        "id": "ziggs-07",
        "phase": "W mindgame",
        "q": "Most good Ziggs players take W at level 2. How do you go in?",
        "a": "**EQ** and **hold your E2** a bit before jumping on him.",
        "right": "EQ and hold your E2 a bit before jumping on him",
        "wrong": [
          "E2 onto him instantly so his W can't react",
          "W first, then wait for his W before you E",
          "Flash onto him first so he can't W you away in time"
        ]
      },
      {
        "id": "ziggs-08",
        "phase": "W mindgame",
        "q": "Ziggs uses his W on you instead of himself. What do you do?",
        "a": "**Buffer the knockup with your E2** to connect to him. This is useful **throughout the whole game** vs Ziggs.",
        "right": "Buffer the knockup with your E2 to connect to him",
        "wrong": [
          "Flash forward through the knockup to reach him",
          "Back off — once he W's you, the trade is lost",
          "Ult right away to cancel the knockback on you"
        ]
      },
      {
        "id": "ziggs-09",
        "phase": "W mindgame",
        "q": "You trade into Ziggs's W but don't manage to connect. Was it still worth it?",
        "a": "**Yes.** His W has a **20 second cooldown** and is his **only way of stopping you** from going in.",
        "right": "Yes — his W is a 20s cooldown and his only way of stopping you",
        "wrong": [
          "No — his W is a short cooldown, so you wasted your E for nothing",
          "No — he can still stop you with his Q slow, so it gains you nothing",
          "Yes, but only because it pushes the wave into his tower for you"
        ]
      },
      {
        "id": "ziggs-10",
        "phase": "W mindgame",
        "q": "What's the danger when going in on Ziggs with his W up?",
        "a": "**Going too deep.** He can push you into **tower** with W and run you down with his **short Q cooldown** if you don't proc your passive.",
        "right": "Going too deep — he W's you into tower and runs you down with Q",
        "wrong": [
          "Going in too early — he ults you before you can reach him at all",
          "Going too deep — his minions do enough damage to kill you there",
          "Not going deep enough — he walks out of your W before it stuns"
        ]
      },
      {
        "id": "ziggs-11",
        "phase": "W mindgame",
        "q": "What combo makes the W mindgame unwinnable for Ziggs?",
        "a": "**EQ, then W**: he's stuck in your Q slow while your W stun comes on top of him, and you **E2 reactively to his W**. Even if he W's himself, you get the **shield** and still **proc passive** since he's stunned.",
        "right": "EQ then W, and E2 reactively to his W",
        "wrong": [
          "W first then EQ, and E2 before he can W",
          "EQ then E2 instantly, and W behind him",
          "Flash W, then EQ while he is stunned"
        ]
      },
      {
        "id": "ziggs-12",
        "phase": "W mindgame",
        "q": "Ziggs instantly W's you as soon as you E. What are your options?",
        "a": "Either **E2 to a minion** to buffer it and avoid his combo, or just be **happy he wasted his W** and **trade on your next rotation**.",
        "right": "E2 to a minion to buffer it, or trade next rotation now his W is down",
        "wrong": [
          "E2 onto him anyway, since his W can't stop you once you've dashed",
          "Back off for good, since the trade is lost once he W's that early",
          "Ult instantly to cancel the knockback, then trade the moment you land on him"
        ]
      },
      {
        "id": "ziggs-13",
        "phase": "W mindgame",
        "q": "How does Dusk and Dawn change the W mindgame?",
        "a": "You can **ignore it**: you'll **always proc your passive** through his W with **EQ**.",
        "right": "You can ignore it — EQ always procs passive through his W",
        "wrong": [
          "It doesn't — you still need to bait his W before you go in",
          "It makes it harder, since your heal pulls you into his W range",
          "You can ignore it, but only if you also built Mercs or tenacity"
        ]
      },
      {
        "id": "ziggs-14",
        "phase": "Roaming & map",
        "q": "Ziggs starts just Q-ing CS from max range. What do you do?",
        "a": "**Roam the map.** He's very slow and can only realistically impact it with his **slow ult**.",
        "right": "Roam the map — he can only impact it with his slow ult",
        "wrong": [
          "Match his farm — he outscales you if you leave lane",
          "Dive him under tower before he gets his ult at six",
          "Stay and shove so he can't roam with his W satchel"
        ]
      },
      {
        "id": "ziggs-15",
        "phase": "Roaming & map",
        "q": "What should you watch out for when roaming vs Ziggs?",
        "a": "Don't **overcommit**: he does **immense damage to your tower** with his W and passive. Treat him like an **AP Tristana**.",
        "right": "Don't overcommit — he destroys your tower; treat him like AP Tristana",
        "wrong": [
          "Don't go far — he follows your roams quickly with his W satchel jumps",
          "Don't stay long — his ult hits you anywhere on the map instantly",
          "Nothing — he has no tower damage, so roam as long as you want"
        ]
      },
      {
        "id": "ziggs-16",
        "phase": "Roaming & map",
        "q": "What's important to do with Ziggs around the map, especially in a side lane?",
        "a": "**Pull him around the map** and **split him up from his team**.",
        "right": "Pull him around the map and split him up from his team",
        "wrong": [
          "Group with your team and fight him head-on in mid",
          "Stay in mid and match his wave clear for the whole game",
          "Dive him under his tower whenever your jungler is near"
        ]
      },
      {
        "id": "ziggs-17",
        "phase": "Mid & late game",
        "q": "Later in the game Ziggs's E slows you a lot. How do you deal with it?",
        "a": "**Avoid chokepoints**, and **E away through it** instead of walking if you have to.",
        "right": "Avoid chokepoints and E through it instead of walking",
        "wrong": [
          "Fight inside chokepoints so his E has less room",
          "Walk through it slowly and save your E for jumping him",
          "Buy Mercs, since tenacity removes the slow fully"
        ]
      },
      {
        "id": "ziggs-18",
        "phase": "Mid & late game",
        "q": "What should you know about Ziggs's ult and his W late game?",
        "a": "His ult does **more damage in the center**, and with good angles he can **W you into his Q's**, so don't get caught off guard.",
        "right": "Ult hurts most in the center, and he can W you into his Q's",
        "wrong": [
          "Ult hurts most at the edges, and he can W you into his E mines",
          "Ult deals the same damage everywhere, and W can't move you late",
          "Ult hurts most in the center, but his W only knocks back himself"
        ]
      },
      {
        "id": "ziggs-19",
        "phase": "Mid & late game",
        "q": "Why is taking mid tier 1 tower valuable vs Ziggs?",
        "a": "It **severely limits his safety and push** in the mid game.",
        "right": "It severely limits his safety and push in the mid game",
        "wrong": [
          "It gives you enough gold to outscale his late game",
          "It stops him from landing his ult on side lane fights",
          "It lets your jungler invade his side without risk"
        ]
      }
    ]
  },
  {
    "id": "xerath",
    "name": "Xerath",
    "ddragon": "Xerath",
    "threat": "Minor",
    "cards": [
      {
        "id": "xerath-01",
        "phase": "Level 1 & early",
        "q": "Should you E onto Xerath at level 1?",
        "a": "**Only if you see him use a spell.** Otherwise there's a chance he **skilled E**.",
        "right": "Only if you see him use a spell — he might have skilled E",
        "wrong": [
          "Always — he has no defensive spells at level 1 to stop you",
          "Never — his Q outranges you and wins every level 1 trade",
          "Only after he walks up to last-hit, even if he has spells up"
        ]
      },
      {
        "id": "xerath-02",
        "phase": "Level 1 & early",
        "q": "How can you bait Xerath into wasting spells early?",
        "a": "**Stand inside the wave** to bait him to push you in, then **react to his W/Q with your E** if you space aggressively.",
        "right": "Stand in the wave to bait his push, then E his W/Q with aggressive spacing",
        "wrong": [
          "Stand far behind the wave to bait his poke, then W yourself to block his Q",
          "Hide in the brush so he can't see you, then jump on him once he pushes",
          "Stand next to the wave edge so his W hits minions, then just walk forward"
        ]
      },
      {
        "id": "xerath-03",
        "phase": "Level 1 & early",
        "q": "Until when is Xerath especially vulnerable to you?",
        "a": "Until around **level 7 + Lost Chapter**. Before that he has **relatively long cooldowns**, limited mana and limited **waveclear**.",
        "right": "Until around level 7 plus Lost Chapter",
        "wrong": [
          "Until he reaches level 3 and gets his E",
          "Until he finishes his first full item",
          "Only until he hits level 6 and his ult"
        ]
      },
      {
        "id": "xerath-04",
        "phase": "Trading",
        "q": "You're going for a push and can't jump on Xerath. What do you do with his poke?",
        "a": "Always **E his W or Q poke**. He'll try to poke you from **fog of war**, since his full-channel Q range exceeds it.",
        "right": "Always E his W or Q poke",
        "wrong": [
          "Use your W shield on his poke",
          "Take the poke and base early",
          "Hide in brush so he can't aim"
        ]
      },
      {
        "id": "xerath-05",
        "phase": "Kill windows",
        "q": "Xerath is channeling his Q, even from fog. What do you do?",
        "a": "**W directly on top of him**, gapclose with the **W slow** to get in range for **EQ**, slowing him again and landing an easy stun. He slows himself massively while channeling.",
        "right": "W on top of him, gapclose with the slow, then EQ for an easy stun",
        "wrong": [
          "Back off out of range, since his channel will always outrange your combo",
          "E toward him first, then W behind him to cut off his escape route",
          "Flash forward instantly and auto him before his Q is released"
        ]
      },
      {
        "id": "xerath-06",
        "phase": "Kill windows",
        "q": "You're comboing in on Xerath. Do you need to worry about his E?",
        "a": "**No.** In melee range his stun is only **0.5 seconds**, so as long as you **hit your Q** you'll proc passive even without Hail of Blades. (You can blink over it or buffer with E2, but it's not needed.)",
        "right": "No — it's only a 0.5s stun in melee, so hitting Q still procs passive",
        "wrong": [
          "Yes — his E stuns for 2 seconds in melee, long enough to deny your passive",
          "Yes — you must always buffer it with E2, or the stun stops your passive",
          "No — his E can't hit you at all in melee range, so it never matters"
        ]
      },
      {
        "id": "xerath-07",
        "phase": "Trading",
        "q": "What's pretty much the only way to lose vs Xerath, and why is it unlikely?",
        "a": "**Getting poked too much.** It's nearly impossible given how **long his cooldowns** are vs your E, and even if you take damage you can **push and base** without him contesting.",
        "right": "Getting poked too much — unlikely given his long cooldowns vs your E",
        "wrong": [
          "Getting all-inned at 6 — unlikely as his ult can't reach you",
          "Losing the wave — unlikely since his waveclear is the weakest of all mids",
          "Getting ganked too often — unlikely given how far his jungler pathing goes"
        ]
      },
      {
        "id": "xerath-08",
        "phase": "Trading",
        "q": "You feel like you're getting hit by too many of Xerath's abilities. What are you doing wrong?",
        "a": "You're probably making it **too obvious when you're going for CS**.",
        "right": "You're making it too obvious when you're going for CS",
        "wrong": [
          "You're standing too far from the wave, outside his range",
          "You're using W too early instead of saving it for E",
          "You're E'ing too much, which leaves you nothing to dodge"
        ]
      },
      {
        "id": "xerath-09",
        "phase": "Kill windows",
        "q": "Can you trade with Xerath under his tower?",
        "a": "**Yes**, as long as you have your **W shield** to absorb a tower shot.",
        "right": "Yes, as long as your W shield absorbs a tower shot",
        "wrong": [
          "No — tower shots always outweigh any damage you deal",
          "Yes, but only after he has used his E on the wave",
          "No — his E stun keeps you under tower for too long"
        ]
      },
      {
        "id": "xerath-10",
        "phase": "Kill windows",
        "q": "When is Xerath a free dive?",
        "a": "**After level 6**, if you got **one good trade off before that**, as long as you **know where his jungler is**.",
        "right": "After lv6, if you got a good trade before — and you know where his jungler is",
        "wrong": [
          "Before level 3, as long as he hasn't skilled E and your wave is crashing into his tower",
          "After lv6, even with no prior trade — just make sure your W shield is up",
          "Only after level 11, once your ult cooldown is short enough to bail out"
        ]
      },
      {
        "id": "xerath-11",
        "phase": "Roaming & map",
        "q": "Xerath plays too safe. What's your alternative?",
        "a": "**Roam the whole map.** He's way too **slow and vulnerable** to follow you into river without dying.",
        "right": "Roam the whole map — he's too slow to follow you into river",
        "wrong": [
          "Freeze the wave — he can't farm safely without his poke",
          "Dive him — he can't escape your E with his slow movement",
          "Stay in lane and poke him with Q until he finally walks up"
        ]
      },
      {
        "id": "xerath-12",
        "phase": "Mid game",
        "q": "What happens once Xerath is forced to match you in a side lane?",
        "a": "It becomes **unplayable for him**. You can **constantly ambush** him, and he's **dead to dive** with any jungler that has real threat.",
        "right": "It's unplayable for him — ambush him and dive him with your jungler",
        "wrong": [
          "It's easy for him — his range lets him clear safely from fog all game",
          "It's even — side lanes give him enough room to poke you off the wave",
          "It's better for him — his ult covers the side lane from mid anyway"
        ]
      },
      {
        "id": "xerath-13",
        "phase": "Mid game",
        "q": "Why is taking mid tier 1 tower valuable vs Xerath?",
        "a": "It **severely limits his safety and push** in the mid game.",
        "right": "It severely limits his safety and push in the mid game",
        "wrong": [
          "It gives you vision of his jungler for the whole game",
          "It lets you freeze mid and deny him his farm for the whole game",
          "It removes his ult range, as he has to stand further back"
        ]
      }
    ]
  },
  {
    "id": "zilean",
    "name": "Zilean",
    "ddragon": "Zilean",
    "threat": "Minor",
    "cards": [
      {
        "id": "zilean-01",
        "phase": "Level 1 & early",
        "q": "Level 1, should you start E vs. Zilean?",
        "a": "It's **hard unless he severely misspaces**. You can play for lane and solokill early by **baiting him to push you in**.",
        "right": "Hard unless he misspaces — bait him into pushing you in",
        "wrong": [
          "Yes — his bombs can't stop your E dash, so just go in",
          "Easy — jump on him and freeze to zone him from the wave",
          "Hard — so just farm safely and wait until you get level 6"
        ]
      },
      {
        "id": "zilean-02",
        "phase": "Level 1 & early",
        "q": "Zilean Qs the wave early. Why is that your window?",
        "a": "His **Q cooldown is extremely long** early, so he's a **sitting duck** after he Qs the wave.",
        "right": "His Q cooldown is very long, so he's a sitting duck",
        "wrong": [
          "His E is on cooldown, so he can't slow you anymore",
          "His mana is too low after Q, so he can't trade back",
          "His bomb stuns the wave, so he can't escape your E"
        ]
      },
      {
        "id": "zilean-03",
        "phase": "Level 1 & early",
        "q": "What's the bomb trick you can use vs Zilean?",
        "a": "**Step on the bomb intentionally** and move it **away from CS** or into **your casters**, ruining his CS and making the wave **push into you**.",
        "right": "Step on the bomb to drag it away from CS or into your casters",
        "wrong": [
          "Dodge the bomb fully so it lands on the wave and pushes it out",
          "Step on the bomb and run into him so it blows up in his face",
          "Q the bomb before it lands so the explosion is cancelled early"
        ]
      },
      {
        "id": "zilean-04",
        "phase": "Trading",
        "q": "When is it risky to trade with Zilean?",
        "a": "When the **wave isn't on your side**. His **gank setup is strong**: E slow, then double bomb to stun, and with CDR he can even slow you twice.",
        "right": "When the wave isn't on your side — his gank setup is strong",
        "wrong": [
          "When the wave is on your side — his tower can punish you",
          "When his ult is up — he can revive and trade back for free",
          "When he has Bone Plating — he can trade back with autos"
        ]
      },
      {
        "id": "zilean-05",
        "phase": "Trading",
        "q": "Zilean slows you with E and goes for the double bomb. How do you react?",
        "a": "**Don't panic E too early.** Dodge the **second bomb**, the one that actually stuns you.",
        "right": "Don't panic E early — dodge the second bomb that stuns",
        "wrong": [
          "E right away — dodge the first bomb so it can't stun you",
          "Use W on yourself — the shield blocks the double bomb stun",
          "Flash immediately — the first bomb is the one that stuns"
        ]
      },
      {
        "id": "zilean-06",
        "phase": "Mid game",
        "q": "After around level 5, how do you play the Zilean lane?",
        "a": "It's usually **not worth punishing him 1v1**. Play with your jungler and **punish his team**: take plates, invade, roam and dive. Use the lane to **become as strong as possible** yourself — Zilean is useful no matter his gold, but **useless without a team**.",
        "right": "Don't bother 1v1 — take plates, invade, roam and punish his team",
        "wrong": [
          "Keep punishing him 1v1, since he's useless without a gold lead",
          "Freeze and zone him off XP, since he needs gold to be useful",
          "Play safe and farm — he's stronger than you after level 5 anyway"
        ]
      },
      {
        "id": "zilean-07",
        "phase": "Ult interactions",
        "q": "Zilean ults one of his teammates in a teamfight. What do you usually do?",
        "a": "Usually **R out instantly without proccing it**.",
        "right": "R out instantly without proccing it",
        "wrong": [
          "Proc it first, then kill them again",
          "Wait for it to proc, then R back in",
          "Hit them hard so the ult is wasted"
        ]
      },
      {
        "id": "zilean-08",
        "phase": "Ult interactions",
        "q": "Zilean ults himself in a 1v1. What are your options?",
        "a": "**Keep him alive** if you have time and he can't get away, **or kill it** if you have enough damage and he's getting away. After he revives, **time your W and Q1+Q2 to connect at the same time** to kill him again. The same trick works on **GA, Zhonya's, Bard R or TPs**.",
        "right": "Keep him alive or kill it, then time W and Q1+Q2 on the revive",
        "wrong": [
          "Always kill it, then hit W and Q right away as he starts reviving",
          "Back off until it ends, since you can't stop the revive in any way",
          "Keep him alive, then stack your passive on him before he revives"
        ]
      },
      {
        "id": "zilean-09",
        "phase": "Game plan",
        "q": "When should you be careful about sidelaning vs Zilean?",
        "a": "If he has a **high-threat jungler or a fed carry**. He's **very fast around the map** and his **E slow** later makes it hard for you to escape.",
        "right": "If he has a high-threat jungler or a fed carry",
        "wrong": [
          "If he has Flash up and his E is off cooldown",
          "If he is behind and needs to farm safely",
          "Only after he finishes his first full item"
        ]
      }
    ]
  },
  {
    "id": "morgana",
    "name": "Morgana",
    "ddragon": "Morgana",
    "threat": "Minor",
    "cards": [
      {
        "id": "morgana-01",
        "phase": "Level 1 & early",
        "q": "What kind of matchup is Morgana?",
        "a": "Another **free-scaling supportive mid** matchup.",
        "right": "A free-scaling supportive mid matchup",
        "wrong": [
          "A hard early-game counter to Ekko",
          "A skill matchup that's even all game",
          "A lane you should dodge in champ select"
        ]
      },
      {
        "id": "morgana-02",
        "phase": "Level 1 & early",
        "q": "Most Morganas start W to farm. Where do you stand level 1?",
        "a": "**Outside the wave**, ready to **punish with E**, but still able to **move inside it** in case she tries to Q.",
        "right": "Outside the wave, ready to E, but able to step inside it if she Qs",
        "wrong": [
          "Deep inside your wave the whole time so she can never Q you",
          "Behind your tower until you hit level 2 and can trade back",
          "Directly in front of her pool so you can E her instantly"
        ]
      },
      {
        "id": "morgana-03",
        "phase": "Level 1 & early",
        "q": "Where do you want the wave early vs Morgana?",
        "a": "**In the middle or on your side**, since she's **extremely weak early**.",
        "right": "In the middle or on your side — she's extremely weak early",
        "wrong": [
          "Pushed under her tower — she's extremely strong early",
          "Frozen under your tower — she out-trades you early",
          "Slow pushing into her so you can roam before level 3"
        ]
      },
      {
        "id": "morgana-04",
        "phase": "Level 1 & early",
        "q": "You EQ at Morgana. How do you deal with her Q?",
        "a": "**Hold your E2** and **dash over the Q** to bait it. If she still holds it, **W before**, just like in the Taliyah and Vel'Koz matchups.",
        "right": "Hold E2 to dash over her Q; if she still holds it, W first",
        "wrong": [
          "E2 instantly before she can Q, and W only afterward",
          "Hold E2 until she Qs; if she still holds it, just walk away",
          "Flash over her Q every time, then E2 straight in"
        ]
      },
      {
        "id": "morgana-05",
        "phase": "Level 1 & early",
        "q": "Morgana can now W the wave and Black Shield herself. What changes?",
        "a": "**Push and roam.** You're **faster on the map** and **stronger in skirmishes pre-6**.",
        "right": "Push and roam — you're faster and stronger in skirmishes pre-6",
        "wrong": [
          "Keep trading in lane — her shield won't block your damage",
          "Push and stay mid — she's faster on the map and wins skirmishes",
          "Play under your tower, she's stronger in skirmishes pre-6"
        ]
      },
      {
        "id": "morgana-06",
        "phase": "After level 6",
        "q": "After level 6, Morgana ults near you. What do you do?",
        "a": "Be careful of her **Q while she's ulting** (very long chain CC). Usually **ult out** when she ults if you can't avoid it, but if you can **proc your passive** you can easily **run out of her R**.",
        "right": "Usually ult out, but if you can proc your passive, run out of her R",
        "wrong": [
          "Stay and fight her in it — her ult and Q do little to you",
          "Always ult out instantly, even when you could proc passive and walk out",
          "Stun her with W to cancel her ult, then all-in her right away"
        ]
      },
      {
        "id": "morgana-07",
        "phase": "After level 6",
        "q": "What's the best way to play the Morgana matchup overall?",
        "a": "Play to have **high resources** and **side lane**.",
        "right": "Play for high resources and side lane",
        "wrong": [
          "Fight her every wave early in lane",
          "Play for constant mid lane trades",
          "Play for early kills and grouping mid"
        ]
      },
      {
        "id": "morgana-08",
        "phase": "After level 6",
        "q": "How does Dusk and Dawn help vs Morgana's Q?",
        "a": "She **can't really react with Q**, since you **proc your passive instantly** and then **dodge her Q with your passive move speed**.",
        "right": "You proc passive instantly and dodge her Q with your passive speed",
        "wrong": [
          "It gives you enough bulk to just tank her Q root and keep fighting",
          "It lets your stun break her Black Shield before she can react",
          "It lets you ignore her ult tether and her Q root entirely"
        ]
      },
      {
        "id": "morgana-09",
        "phase": "After level 6",
        "q": "What does Morgana's Black Shield do against you?",
        "a": "It can **deny your stun** and **a lot of your burst**, on herself and her teammates.",
        "right": "It denies your stun and a lot of your burst, on her or her teammates",
        "wrong": [
          "It reflects your Q damage back onto you, but only on herself",
          "It heals her and her teammates for your passive proc damage",
          "It only blocks magic damage from autos, not your stun or burst"
        ]
      }
    ]
  },
  {
    "id": "brand",
    "name": "Brand",
    "ddragon": "Brand",
    "threat": "Minor",
    "cards": [
      {
        "id": "brand-01",
        "phase": "Level 1",
        "q": "How do you deal with Brand's W level 1?",
        "a": "**Contest his range early** (similar to Lux), **skill E when you see his W animation**, jump over it and **proc your passive with HOB** on him.",
        "right": "Contest his range, skill E on his W animation and jump over it to proc HOB",
        "wrong": [
          "Skill Q and poke him from max range, staying out of his W the whole time",
          "Stand behind your wave and farm, since his W can't reach you through it",
          "Skill W and wait for him to walk into it as he goes for his first last hit"
        ]
      },
      {
        "id": "brand-02",
        "phase": "Level 1",
        "q": "When can Brand proc his stun on you early?",
        "a": "**Only if he hits you with his W or E.** As long as you avoid those, he can't.",
        "right": "Only if you get hit by his W or E",
        "wrong": [
          "Any time he lands his Q on you",
          "Whenever he autos you twice in a row",
          "Only after he has hit level 6"
        ]
      },
      {
        "id": "brand-03",
        "phase": "Trading",
        "q": "Brand is in his W animation. What can you do?",
        "a": "**Jump over it** and **proc your passive with E+Q + HOB** on him, because his **W cast time is relatively long**.",
        "right": "Jump over it and proc passive with E+Q + HOB — his W cast is long",
        "wrong": [
          "Back off until it lands, since his W cast is too fast to jump over",
          "W yourself to tank it, then trade back once his W is on cooldown",
          "Flash forward and auto him, since E can't reach him before it lands"
        ]
      },
      {
        "id": "brand-04",
        "phase": "Trading",
        "q": "Where does Brand's main damage come from, and how do you avoid it?",
        "a": "From **spreading his E from minions onto you**. Stand **outside the wave**, and **jump on him when he sets up the E spread with W**, so you never get damaged.",
        "right": "His E spread from minions — stand outside the wave and jump on him then",
        "wrong": [
          "His Q stun — stand behind your minions so the Q can never reach you",
          "His ult bounces — stay far away from your wave so it can't bounce",
          "His autos — trade only at max range, since his passive stacks on hit"
        ]
      },
      {
        "id": "brand-05",
        "phase": "Trading",
        "q": "Besides jumping on him, how else can you dodge Brand's E spread?",
        "a": "**E away from the spread range**, similar to the Ryze matchup, but he has **a lot more range**.",
        "right": "E away from its range, like vs Ryze, but he has a lot more range",
        "wrong": [
          "W yourself so the shield blocks the full spread damage on you",
          "Walk into your wave so the spread hits your minions first",
          "Flash through it, since E alone can't get out of his range"
        ]
      },
      {
        "id": "brand-06",
        "phase": "Trading",
        "q": "Brand W's you and you're not in range to E on him. What do you do?",
        "a": "It's completely fine to just **E his W to avoid the poke**.",
        "right": "Just E his W to avoid the poke",
        "wrong": [
          "Stand still and take the poke",
          "Walk forward to get into range",
          "Flash over it and then go in"
        ]
      },
      {
        "id": "brand-07",
        "phase": "Trading",
        "q": "Brand has every ability up. How should you trade?",
        "a": "**Only trade with your W**, to avoid taking damage.",
        "right": "Only trade with your W to avoid taking damage",
        "wrong": [
          "All-in him with Ignite before he can combo you",
          "E onto him straight away before his W is cast",
          "Don't trade at all until you reach level 6"
        ]
      },
      {
        "id": "brand-08",
        "phase": "Trading",
        "q": "How do you play around Brand's Q?",
        "a": "You can **E2 over his Q**, and also **buffer the stun from it with your E2**.",
        "right": "E2 over it, and buffer its stun with your E2",
        "wrong": [
          "Hide behind minions so it can never hit you",
          "W yourself, since the shield breaks the stun",
          "Flash sideways every time he casts his Q"
        ]
      },
      {
        "id": "brand-09",
        "phase": "Mid game",
        "q": "You can't punish Brand in lane anymore (he goes health, or you hit your lv7 waveclear breakpoint). What now?",
        "a": "**Roam and influence the map** while he's stuck mid with **much worse waveclear**. He **can't follow your roams** because you can easily ambush him.",
        "right": "Roam and influence the map — he has worse waveclear and can't follow",
        "wrong": [
          "Keep forcing trades in lane — he still can't beat you in a 1v1 there",
          "Freeze the wave on your side and farm until he makes a mistake",
          "Back off and play safe until 3 items, since he outscales you mid"
        ]
      },
      {
        "id": "brand-10",
        "phase": "Mid game",
        "q": "Why is hitting W's from fog on Brand very realistic?",
        "a": "He's **very immobile and slow** and **animation-locks himself when waveclearing**.",
        "right": "He's immobile, slow and animation-locks himself when waveclearing",
        "wrong": [
          "He never wards his lane, so he can't see you coming from fog",
          "His E reveals you anyway, so he can't dodge it once he sees you",
          "He always stands still at level 1 while waiting for the wave"
        ]
      },
      {
        "id": "brand-11",
        "phase": "Mid game",
        "q": "How does Dusk and Dawn change the Brand matchup?",
        "a": "You can **completely ignore his stun**, since you'll **proc your passive beforehand**.",
        "right": "You can ignore his stun — you proc your passive first",
        "wrong": [
          "It doesn't change it — keep avoiding his stun",
          "You can out-sustain his E spread damage in lane",
          "You can tank his ult and win every fight after"
        ]
      }
    ]
  }
];

// Every matchup in the guide, grouped by its threat level. "General" holds cards that apply to every lane.
window.ROSTER = {
  General: ["General"],
  Extreme: ["Akali", "Yasuo", "Ryze"],
  Major: ["Orianna", "LeBlanc", "Sylas", "Akshan", "Zoe", "Qiyana", "Aurora", "Diana", "Jayce", "Kennen"],
  Even: ["Viktor", "Lissandra", "Ahri", "Yone", "Fizz", "Galio", "Irelia", "Talon", "Vladimir", "Cassiopeia",
         "Azir", "Mel", "Anivia", "Vex", "Syndra", "Tristana", "Singed", "Annie", "Quinn", "Heimerdinger"],
  Minor: ["Naafiri", "Kassadin", "Taliyah", "Malzahar", "Zed", "Veigar", "Twisted Fate", "Katarina", "Vel'Koz",
          "Aurelion Sol", "Kog'Maw", "Swain", "Kayle", "Lux", "Zac", "Nasus", "Cho'Gath", "Ziggs", "Xerath",
          "Zilean", "Morgana", "Brand"]
};

// Ids of notes (from matchup-changes.json) that have been applied to the cards above.
// The page removes these notes from the browser and the changes file automatically.
window.RESOLVED_NOTES = [
  "mxzn0xysmbvr", // syndra-04 moved to general-01
  "mxzn8z4gdv9b", // syndra-09 question reworded
  "mxznw1kr518l", // syndra-06 asks about her E being used, not buffered
  "mxzocvglmf9i", // akshan-01 framed as early jungle/warding
  "mxzofkxe4ans", // kassadin-14 asks how to set up the trade
  "mxzon4uwqmq6"  // kassadin-15 asks how to dodge his R
];
