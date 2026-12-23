// Quiz content. Source: "[ALL MATCHUPS] [26.14] Ekko Guide 2000LP+ EUW Challenger" (Mobafire).
// To add a champion, append an object to CHAMPIONS with the same shape.
// Card ids must stay stable once published — progress is saved per id.
// In q/a text, **double asterisks** render as bold.

window.CHAMPIONS = [
  {
    id: "sylas",
    name: "Sylas",
    ddragon: "Sylas",
    threat: "Major",
    cards: [
      // Level 1 & early laning
      {
        id: "sylas-01", phase: "Level 1 & early",
        q: "It's level 1 vs Sylas. Where do you stand, and when do you put your first skill point in?",
        a: "Walk up **ahead of the wave** and **hold your skill point**. Wait to see what Sylas does before choosing an ability.",
        right: "Walk up ahead of the wave and hold your skill point",
        wrong: ["Stay behind your wave and level Q first to shove", "Level W and wait behind your minions for him", "Level E right away and dash onto him for a trade"]
      },
      {
        id: "sylas-02", phase: "Level 1 & early",
        q: "Level 1, Sylas uses E on you. What do you level, and how do you win the trade?",
        a: "Level **E**. Use it to **dodge his E2**, and use your **minions to block it**. That's how you out-trade him.",
        right: "Level E, dodge his E2 and use minions to block it",
        wrong: ["Level W and stand still to get the shield", "Level Q and back off out of his range", "Level Q and fight him in the open with Ignite"]
      },
      {
        id: "sylas-03", phase: "Level 1 & early",
        q: "What's the one thing that loses you the early game vs Sylas?",
        a: "**Getting hit by his E.** Avoid it at any cost. It's the only way to lose early.",
        right: "Getting hit by his E",
        wrong: ["Letting him hit level 2 first", "Missing your first Q on him", "Letting him take your Bone Plating"]
      },
      {
        id: "sylas-04", phase: "Level 1 & early",
        q: "Sylas doesn't E into you and has Bone Plating. What do you do?",
        a: "**Poke the Bone Plating off** while **staying inside your wave**.",
        right: "Poke the Bone Plating off while staying inside your wave",
        wrong: ["All-in him right away with Ignite", "Ignore it and farm safely under tower", "E onto him to force his E out"]
      },
      {
        id: "sylas-05", phase: "Level 1 & early",
        q: "Sylas uses E on you. What's your exact combo?",
        a: "**Q → auto (→ auto) → then E to dodge his E2.**",
        right: "Q → auto (→ auto) → E to dodge his E2",
        wrong: ["E → Q → auto straight away", "W → E → Q to stun him first", "Walk back and Q him from max range"]
      },

      // When Sylas has no E
      {
        id: "sylas-06", phase: "No E window",
        q: "How long is Sylas's E cooldown, and why does that matter?",
        a: "**13 seconds.** Your Q is only **9 seconds**, so you can often fit in a full **auto → Q → auto** trade while his E is down.",
        right: "13s — your Q is 9s, so you get an auto-Q-auto trade while it's down",
        wrong: ["9s — the same as your Q, so trades are even", "18s — but you should still wait for your W", "6s — shorter than your Q, so never trade"]
      },
      {
        id: "sylas-07", phase: "No E window",
        q: "Sylas just used E. How do you punish it?",
        a: "**Zone him off the minions** by standing on them, and trade with **auto → Q → auto** while it's down.",
        right: "Zone him off minions by standing on them, look for auto-Q-auto",
        wrong: ["Back off and wait for your jungler to arrive", "Shove the wave under his tower and recall", "Hard all-in him with Ignite every time"]
      },
      {
        id: "sylas-08", phase: "No E window",
        q: "Is it worth E+Q-ing onto Sylas if that forces him to use E to escape?",
        a: "**Yes.** Forcing out his **13-second E** opens a punish window.",
        right: "Yes — burning his 13s E opens a punish window",
        wrong: ["No — never use E while he has E", "Only once you reach level 6", "Only if you have Ignite available"]
      },

      // When to E onto Sylas
      {
        id: "sylas-09", phase: "When to E",
        q: "Sylas has his E up. Should you E onto him?",
        a: "**Almost never.** He can **dodge your Q and trade back**.",
        right: "Almost never — he dodges your Q and trades back",
        wrong: ["Yes, always — it's your strongest trade", "Only at level 1, never after", "Yes, as long as you have Bone Plating"]
      },
      {
        id: "sylas-10", phase: "When to E",
        q: "When is it OK to E+Q onto Sylas? (4 situations)",
        a: "1. He's **going for CS**.\n2. You have an **HP advantage**.\n3. You can keep it a **short trade with your W shield**.\n4. You hit **level 2 or 3 first**.",
        right: "He's going for CS, you have an HP lead, it's a short W-shield trade, or you hit lv2–3 first",
        wrong: ["Whenever your Q is off cooldown", "Only when he's below 30% HP", "Only after he hits level 6"]
      },

      // Kill windows
      {
        id: "sylas-11", phase: "Kill windows",
        q: "Levels 1–3: Sylas E's into you while he's a bit chunked and on your side of the lane. What can you do?",
        a: "**Ignite his W healing** and run him down over **2 rotations** of your abilities.",
        right: "Ignite his W healing and run him down over 2 rotations",
        wrong: ["Back off — his W heal will win him the trade", "Wait until level 6 to all-in", "Save Ignite and just keep poking"]
      },
      {
        id: "sylas-12", phase: "Kill windows",
        q: "Do most Sylas players expect Ekko's early kill pressure?",
        a: "**No.** Ekko has **insane early kill pressure**, and most Sylas players don't expect it and will trade with you anyway.",
        right: "No — Ekko has insane early kill pressure most Sylas don't respect",
        wrong: ["Yes — Sylas out-trades Ekko at levels 1–3", "Only if you take Electrocute", "Ekko has no real pressure until first back"]
      },

      // Level 5 to mid game
      {
        id: "sylas-13", phase: "Lv5 – mid game",
        q: "You solo-killed Sylas early and it's now level 5+. Do you keep fighting?",
        a: "**No.** After level 5 he **always out-stats you**. Respect his trades and **let the wave come to you**.",
        right: "No — he out-stats you after lv5, respect trades and let the wave come",
        wrong: ["Yes, keep diving — your lead snowballs", "Yes, as long as Ignite is up", "Only fight when your Q is up"]
      },
      {
        id: "sylas-14", phase: "Lv5 – mid game",
        q: "What happens if Sylas lands a full trade on you after level 5?",
        a: "He can **dive you on his next rotation**.",
        right: "He can dive you on his next rotation",
        wrong: ["Nothing — Ekko out-sustains him", "He has to recall to heal", "He loses wave priority"]
      },
      {
        id: "sylas-15", phase: "Lv5 – mid game",
        q: "Why is it fine to just play safe vs Sylas?",
        a: "He's **very gankable**.",
        right: "He is very gankable",
        wrong: ["He has poor waveclear", "He falls off right after level 6", "He can't roam effectively"]
      },
      {
        id: "sylas-16", phase: "Lv5 – mid game",
        q: "How should you treat your Ignite cooldown, even when ahead?",
        a: "**Play around it**, and use it to **transition to Dusk and Dawn**.",
        right: "Play around its cooldown and use it to transition to Dusk and Dawn",
        wrong: ["Use it on cooldown for every kill attempt", "Save it for teamfights only", "Swap it for Teleport next game"]
      },
      {
        id: "sylas-17", phase: "Lv5 – mid game",
        q: "At what levels is Sylas strongest, and what should you play for then?",
        a: "**Levels 9–13**, which is mid game. He'll out-trade you even with Dusk and Dawn. Play for **2v2/3v3/5v5 fights** where he can't take your ult, and **abuse your better waveclear**.",
        right: "Lv9–13 — play 2v2/3v3/5v5 where he can't take your ult, abuse waveclear",
        wrong: ["Lv1–3 — play safe early then fight him mid game", "Late game — end before 25 minutes", "Lv6 only — fight once his ult is on cooldown"]
      },
      {
        id: "sylas-18", phase: "Lv5 – mid game",
        q: "Post level 7, what's your general lane plan?",
        a: "**Push and avoid him.** Ekko has **much better waveclear**.",
        right: "Push and avoid him — you have better waveclear",
        wrong: ["Freeze the wave near your tower", "Look for 1v1 trades in lane", "Roam every wave and give up farm"]
      },

      // Ult interactions
      {
        id: "sylas-19", phase: "Ult interactions",
        q: "Sylas randomly steals your ult. How do you feel about it, and what do you do?",
        a: "**Be happy.** Let the stolen ult **run out**, because it gives him a **really long cooldown**.",
        right: "Be happy — let it run out, it'll have a really long cooldown",
        wrong: ["Fight him immediately before he uses it", "Recall and wait for your own ult", "Use your own ult to cancel his"]
      },
      {
        id: "sylas-20", phase: "Ult interactions",
        q: "What's the rule of thumb when Sylas has your ult?",
        a: "You **NEVER** win against him while he has it.",
        right: "You never win against Sylas while he has your ult",
        wrong: ["Fight him — your ult is weaker in his hands", "You win if you have Zhonya's", "You win if you land your E first"]
      },
      {
        id: "sylas-21", phase: "Ult interactions",
        q: "Your team is about to kill Sylas. Where do you position?",
        a: "**Move away** so he **can't take your ult**.",
        right: "Move away so he can't take your ult",
        wrong: ["Stay close to finish him with your passive", "Ult in early to secure the kill", "Flash onto him to block his escape"]
      },
      {
        id: "sylas-22", phase: "Ult interactions",
        q: "Sylas is going to steal your ult during a dive. What's the trick to deny it?",
        a: "**Use your own ult** and time its **untargetable part** to dodge his steal.",
        right: "Use your ult and time its untargetability to dodge the steal",
        wrong: ["Flash away from him", "Hold your ult until he uses his", "Stun him with W first"]
      },
      {
        id: "sylas-23", phase: "Ult interactions",
        q: "When can you start winning 1v1 vs Sylas, and how?",
        a: "At **3 items**. **Trade your ult for his ult**, then go in again.",
        right: "At 3 items — trade your ult for his ult, then go again",
        wrong: ["At 1 item, once you have Dusk and Dawn", "Never — he always wins 1v1", "At level 6, if you have Ignite"]
      },

      // Overall game plan
      {
        id: "sylas-24", phase: "Game plan",
        q: "What's a consistent way to beat the average Sylas player?",
        a: "Play for **10 CS per minute and teamfights**. Most Sylas players aren't mains and fight constantly, and the champion is **very hard to play well in teamfights**.",
        right: "Play for 10 CS/min and teamfights — most Sylas players aren't mains",
        wrong: ["Fight him every wave to punish him", "Roam bot lane every wave", "Freeze the wave and deny his CS"]
      },
      {
        id: "sylas-25", phase: "Game plan",
        q: "Sylas took Electrocute instead of Conqueror. What changes?",
        a: "You can **beat him in a side lane once you have Dusk and Dawn**.",
        right: "You can beat him in a side lane after Dusk and Dawn",
        wrong: ["He's stronger early, so play safe all game", "Nothing changes in the matchup", "You should take Electrocute too"]
      }
    ]
  }
];

// Every matchup in the guide, grouped by its threat level.
// Champions without cards yet still show in the picker, greyed out.
window.ROSTER = {
  Extreme: ["Akali", "Yasuo", "Ryze"],
  Major: ["Orianna", "LeBlanc", "Sylas", "Akshan", "Zoe", "Qiyana", "Aurora", "Diana", "Jayce", "Kennen"],
  Even: ["Viktor", "Lissandra", "Ahri", "Yone", "Fizz", "Galio", "Irelia", "Talon", "Vladimir", "Cassiopeia",
         "Azir", "Mel", "Anivia", "Vex", "Syndra", "Tristana", "Singed", "Annie", "Quinn", "Heimerdinger"],
  Minor: ["Naafiri", "Kassadin", "Taliyah", "Malzahar", "Zed", "Veigar", "Twisted Fate", "Katarina", "Vel'Koz",
          "Aurelion Sol", "Kog'Maw", "Swain", "Kayle", "Lux", "Zac", "Nasus", "Cho'Gath", "Ziggs", "Xerath",
          "Zilean", "Morgana", "Brand"]
};
