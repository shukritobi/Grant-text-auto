# GTXTA 3.0 — Decision outcome bible

Production reference for subsequent shot planning. **No cutscene shots or prompts are included.** This is a spoiler document, generated from the actual game code. Every mission and encounter has a stable ID. Numeric effects are the current game mechanics, not new planned changes.

## Main missions

### M01 — Last Paycheck

Some greaseball at the docks slides John a fat envelope. One quick drop, he says. Easy money. Eve clocks the envelope and the bastard's twitchy hands.

> EVE: This ain't a paycheck, John. This is bait.

**M01-C1 — Make the drop. No questions.**

- Base effect: cash +800; heat +1; xp +2. Sound: car.
- Story: The drop goes down. The mechanic's receipt says somebody paid for a car that never existed. John pockets it. What the fuck did we just get into?
- RESOLUTION (M01-C1-R): The drop goes down. The mechanic's receipt says somebody paid for a car that never existed. John pockets it. What the fuck did we just get into? | Example actual changes: cash +800; heat +1; xp +2; skill_insight +1.

**M01-C2 — Press him. Who the hell's paying?**

- Base effect: cash +400; bond +6; evidence +1; xp +2. Sound: click.
- Story: Eve spots a second signature under the first. Someone's buying silence, and it ain't cheap.
- RESOLUTION (M01-C2-R): Eve spots a second signature under the first. Someone's buying silence, and it ain't cheap. | Example actual changes: cash +400; bond +6; evidence +1; xp +2; skill_charm +1.

**M01-C3 — Jack the envelope and bounce.**

- Base effect: cash +1500; heat +2; rep +5; violence +1; bond -4. Sound: siren.
- Story: You take the envelope. Inside is a tracking receipt with John's name on it. The bastard wanted you to steal it.
- RESOLUTION (M01-C3-R): You take the envelope. Inside is a tracking receipt with John's name on it. The bastard wanted you to steal it. | Example actual changes: cash +1500; heat +2; bond -4; rep +5; violence +1; skill_combat +1.

### M02 — A Place to Sleep

Rent's due and the landlord's banging on the door. Some neighbor's got a night shift going. Or you could make the landlord stop asking.

> JOHN: A bed and a locked door. That's all I'm asking for.

**M02-C1 — Pay the damn rent.**

- Base effect: cash -250; health +25; bond +8; flags room. Sound: click.
- Story: The neighbor slips you a key. A shitty little room, but it's yours. For once, nobody's kicking the door in.
- RESOLUTION (M02-C1-R): The neighbor slips you a key. A shitty little room, but it's yours. For once, nobody's kicking the door in. | Example actual changes: cash -250; bond +8; skill_insight +1; flags room.

**M02-C2 — Clock in for the night shift.**

- Base effect: cash +500; health -5; xp +2. Sound: click.
- Story: The boss thanks you, then lets slip Meridian's paying for shifts nobody works. That's a hell of a payroll.
- RESOLUTION (M02-C2-R): The boss thanks you, then lets slip Meridian's paying for shifts nobody works. That's a hell of a payroll. | Example actual changes: cash +500; health -5; xp +2; skill_charm +1.

**M02-C3 — Make the landlord back off.**

- Base effect: heat +2; violence +2; bond -7; rep +4. Sound: scream.
- Story: The landlord gives you the key. His kid watches from the stairs. Eve doesn't say a word. That's worse.
- RESOLUTION (M02-C3-R): The landlord gives you the key. His kid watches from the stairs. Eve doesn't say a word. That's worse. | Example actual changes: heat +2; bond -7; rep +4; violence +2; skill_combat +1.

### M03 — The Glass Arcade

There's an arcade full of cash that belongs to a syndicate. The owner talks big. He's got something to lose. So do you.

> EVE: We came for a score, not a goddamn funeral.

**M03-C1 — Keep it slick.**

- Base effect: heist +2200; style quiet; evidence +1; bond +5. Sound: heist.
- Story: The owner spills the truth: the prize money was paying off inspectors. Dirty cash from top to bottom.
- SUCCESS (M03-C1-S): The owner spills the truth: the prize money was paying off inspectors. Dirty cash from top to bottom.  SCORE COMPLETE // $2,200 in the bag. | Example actual changes: cash +2200; heat +1; bond +7; rep +5; evidence +1; xp +5; armor -4; skill_stealth +2.
- COMPROMISED (M03-C1-F): The job went sideways. Your contact fucked you on the deal. The owner spills the truth: the prize money was paying off inspectors. Dirty cash from top to bottom.  SCORE COMPROMISED // $524 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +524; heat +3; bond -1; rep +1; xp +3; armor -24; skill_stealth +1; flags compromised.

**M03-C2 — Talk the bastard into a deal.**

- Base effect: heist +2500; style social; bond +4. Sound: heist.
- Story: His rival slips you a receipt. Turns out this whole job was a loyalty test.
- SUCCESS (M03-C2-S): His rival slips you a receipt. Turns out this whole job was a loyalty test.  SCORE COMPLETE // $2,500 in the bag. | Example actual changes: cash +2500; heat +1; bond +6; rep +5; xp +5; armor -4; skill_charm +2.
- COMPROMISED (M03-C2-F): The job went sideways. Your contact fucked you on the deal. His rival slips you a receipt. Turns out this whole job was a loyalty test.  SCORE COMPROMISED // $596 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +596; heat +3; bond -2; rep +1; xp +3; armor -24; skill_charm +1; flags compromised.

**M03-C3 — Go in loud.**

- Base effect: heist +3200; style loud; violence +2; bond -3. Sound: gun.
- Story: The lights die. The owner already sold your names. Son of a bitch.
- SUCCESS (M03-C3-S): The lights die. The owner already sold your names. Son of a bitch.  SCORE COMPLETE // $3,200 in the bag. | Example actual changes: cash +3200; heat +3; bond -1; rep +5; violence +2; xp +5; armor -12; skill_combat +2.
- COMPROMISED (M03-C3-F): The job went sideways. Your contact fucked you on the deal. The lights die. The owner already sold your names. Son of a bitch.  SCORE COMPROMISED // $762 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +762; heat +5; bond -9; rep +1; violence +2; xp +3; armor -42; skill_combat +1; flags compromised.

### M04 — The Wrong Address

The payout's got Meridian's stamp all over it. Some unknown number sends a picture of your car. Somebody's been watching.

> JOHN: Who the fuck put us on the map?

**M04-C1 — Show Eve the damn message.**

- Base effect: bond +12; evidence +1; xp +2. Sound: click.
- Story: Eve lines up the receipt and the message. Same money, different hands. Somebody's playing both sides.
- RESOLUTION (M04-C1-R): Eve lines up the receipt and the message. Same money, different hands. Somebody's playing both sides. | Example actual changes: bond +12; evidence +1; xp +2; skill_insight +1.

**M04-C2 — Delete it. Keep Eve out of it.**

- Base effect: cash +600; bond -12; flags secret. Sound: click.
- Story: John puts the phone away. Later, Eve notices a whole conversation's gone. Nice try, genius.
- RESOLUTION (M04-C2-R): John puts the phone away. Later, Eve notices a whole conversation's gone. Nice try, genius. | Example actual changes: cash +600; bond -12; skill_charm +1; flags secret.

**M04-C3 — Meet this asshole face to face.**

- Base effect: rep +8; health -8; evidence +2. Sound: car.
- Story: The stranger drops a bomb: your car used to belong to a Meridian executive. You bought somebody else's mess.
- RESOLUTION (M04-C3-R): The stranger drops a bomb: your car used to belong to a Meridian executive. You bought somebody else's mess. | Example actual changes: health -8; rep +8; evidence +2; skill_combat +1.

### M05 — Cargo Moon

Two crews are sniffing around the same missing crate. Both want it back, and both swear the other guys are liars. There's a payday buried in this bullshit.

> EVE: Everybody wants a piece. Nobody gets to own us.

**M05-C1 — Work the syndicate's angle.**

- Base effect: heist +6000; style social; flags syndicate; rep +8. Sound: heist.
- Story: The syndicate pays, then flashes a manifest with your names on an old debt. Welcome to the family, asshole.
- SUCCESS (M05-C1-S): The syndicate pays, then flashes a manifest with your names on an old debt. Welcome to the family, asshole.  SCORE COMPLETE // $6,000 in the bag. | Example actual changes: cash +6000; heat +1; bond +2; rep +13; xp +5; armor -4; skill_charm +2; flags syndicate.
- COMPROMISED (M05-C1-F): The job went sideways. Your contact fucked you on the deal. The syndicate pays, then flashes a manifest with your names on an old debt. Welcome to the family, asshole.  SCORE COMPROMISED // $1,430 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +1430; heat +3; bond -6; rep +9; xp +3; armor -25; skill_charm +1; flags syndicate, compromised.

**M05-C2 — Take the independent gig.**

- Base effect: heist +4800; style quiet; bond +5; evidence +1. Sound: heist.
- Story: The independent broker turns out to be a whistleblower. Her paperwork ties the crate straight to Meridian.
- SUCCESS (M05-C2-S): The independent broker turns out to be a whistleblower. Her paperwork ties the crate straight to Meridian.  SCORE COMPLETE // $4,800 in the bag. | Example actual changes: cash +4800; heat +1; bond +7; rep +5; evidence +1; xp +5; armor -4; skill_stealth +2.
- COMPROMISED (M05-C2-F): The job went sideways. Your contact fucked you on the deal. The independent broker turns out to be a whistleblower. Her paperwork ties the crate straight to Meridian.  SCORE COMPROMISED // $1,144 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +1144; heat +3; bond -1; rep +1; xp +3; armor -25; skill_stealth +1; flags compromised.

**M05-C3 — Fuck both crews. It's our cargo.**

- Base effect: heist +8500; style loud; violence +2; rep +10. Sound: gun.
- Story: Part of the cargo was bait. Now a pissed-off crew is calling in favors.
- SUCCESS (M05-C3-S): Part of the cargo was bait. Now a pissed-off crew is calling in favors.  SCORE COMPLETE // $8,500 in the bag. | Example actual changes: cash +8500; heat +3; bond +2; rep +15; violence +2; xp +5; armor -12; skill_combat +2.
- COMPROMISED (M05-C3-F): The job went sideways. Your contact fucked you on the deal. Part of the cargo was bait. Now a pissed-off crew is calling in favors.  SCORE COMPROMISED // $2,026 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +2026; heat +5; bond -6; rep +11; violence +2; xp +3; armor -43; skill_combat +1; flags compromised.

### M06 — The Red Market

A street broker wants you in on the powder racket. Across the road, a mechanic wants a piece of a garage. Dirty money or honest grease. Your call.

> JOHN: We gonna own something, or just keep running?

**M06-C1 — Put cash into the garage.**

- Base effect: cash -500; bond +7; flags garage; rep +3. Sound: click.
- Story: The mechanic tells you Meridian tried to buy the whole block. That little garage is standing in somebody's way.
- RESOLUTION (M06-C1-R): The mechanic tells you Meridian tried to buy the whole block. That little garage is standing in somebody's way. | Example actual changes: cash -500; bond +7; rep +3; skill_insight +1; flags garage.

**M06-C2 — Get in bed with the broker.**

- Base effect: cash +1600; heat +2; flags broker; rep +8; bond -4. Sound: click.
- Story: The broker grins like he already owns you. The cash comes with strings, pal.
- RESOLUTION (M06-C2-R): The broker grins like he already owns you. The cash comes with strings, pal. | Example actual changes: cash +1600; heat +2; bond -4; rep +8; skill_charm +1; flags broker.

**M06-C3 — Forget the money. Find out who's behind it.**

- Base effect: evidence +3; bond +5; xp +3. Sound: click.
- Story: Same shell company owns the garage and the racket. Ain't that some shit.
- RESOLUTION (M06-C3-R): Same shell company owns the garage and the racket. Ain't that some shit. | Example actual changes: bond +5; evidence +3; xp +3; skill_combat +1.

### M07 — Velvet After Dark

The Velvet's boss lost a diamond stash and wants it back. The dance floor's packed, everyone's sweating, and somebody's lying through their teeth.

> EVE: This music sucks. The money doesn't.

**M07-C1 — Keep the whole thing low-key.**

- Base effect: heist +11000; style quiet; bond +5. Sound: heist.
- Story: Those diamonds? Fake as hell. The real score is the club's books.
- SUCCESS (M07-C1-S): Those diamonds? Fake as hell. The real score is the club's books.  SCORE COMPLETE // $11,000 in the bag. | Example actual changes: cash +11000; heat +1; bond +7; rep +5; xp +5; armor -4; skill_stealth +2.
- COMPROMISED (M07-C1-F): The job went sideways. Your contact fucked you on the deal. Those diamonds? Fake as hell. The real score is the club's books.  SCORE COMPROMISED // $2,622 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +2622; heat +3; bond -1; rep +1; xp +3; armor -25; skill_stealth +1; flags compromised.

**M07-C2 — Cut a deal with the rival.**

- Base effect: heist +9000; style social; evidence +2. Sound: heist.
- Story: The rival shows you where the club's protection money went. Now the boss looks a lot less innocent.
- SUCCESS (M07-C2-S): The rival shows you where the club's protection money went. Now the boss looks a lot less innocent.  SCORE COMPLETE // $9,000 in the bag. | Example actual changes: cash +9000; heat +1; bond +2; rep +5; evidence +2; xp +5; armor -4; skill_charm +2.
- COMPROMISED (M07-C2-F): The job went sideways. Your contact fucked you on the deal. The rival shows you where the club's protection money went. Now the boss looks a lot less innocent.  SCORE COMPROMISED // $2,145 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +2145; heat +3; bond -6; rep +1; evidence +1; xp +3; armor -25; skill_charm +1; flags compromised.

**M07-C3 — Start trouble.**

- Base effect: heist +15500; style loud; violence +3. Sound: gun.
- Story: The club boss wanted a goddamn circus. He used the chaos to wipe his debts.
- SUCCESS (M07-C3-S): The club boss wanted a goddamn circus. He used the chaos to wipe his debts.  SCORE COMPLETE // $15,500 in the bag. | Example actual changes: cash +15500; heat +3; bond +2; rep +5; violence +3; xp +5; armor -12; skill_combat +2.
- COMPROMISED (M07-C3-F): The job went sideways. Your contact fucked you on the deal. The club boss wanted a goddamn circus. He used the chaos to wipe his debts.  SCORE COMPROMISED // $3,695 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +3695; heat +5; bond -6; rep +1; violence +3; xp +3; armor -43; skill_combat +1; flags compromised.

### M08 — Two Seats, One Road

Nothing out here but stars, a busted radio and the two of you. Eve finally asks the question John's been dodging since day one.

> EVE: Are we a team, or am I just riding shotgun?

**M08-C1 — It's us against the world.**

- Base effect: bond +20; flags romance. Sound: click.
- Story: Eve admits she's been putting money aside for two tickets out. She was planning a life while John was planning scores.
- RESOLUTION (M08-C1-R): Eve admits she's been putting money aside for two tickets out. She was planning a life while John was planning scores. | Example actual changes: bond +20; skill_insight +1; flags romance.

**M08-C2 — Keep it strictly business.**

- Base effect: bond +7; flags partners. Sound: click.
- Story: You draw the line between work and love. Let's see how long the city lets that stand.
- RESOLUTION (M08-C2-R): You draw the line between work and love. Let's see how long the city lets that stand. | Example actual changes: bond +7; skill_charm +1; flags partners.

**M08-C3 — I don't owe anybody a promise.**

- Base effect: bond -18; flags distance; rep +4. Sound: click.
- Story: Eve shuts her phone off. John's got the whole desert to listen to her silence.
- RESOLUTION (M08-C3-R): Eve shuts her phone off. John's got the whole desert to listen to her silence. | Example actual changes: bond -18; rep +4; skill_combat +1; flags distance.

### M09 — Meridian Reserve

A private vault's holding the filthy books of a real-estate kingpin. Some washed-up fixer wants his cut. There's enough cash in this racket to vanish.

> JOHN: One good score. We could be ghosts.

**M09-C1 — Take the clean route.**

- Base effect: heist +28000; style quiet; evidence +3; bond +5. Sound: heist.
- Story: There it is: the original envelope payment, buried in the reserve's books. This shit goes all the way back.
- SUCCESS (M09-C1-S): There it is: the original envelope payment, buried in the reserve's books. This shit goes all the way back.  SCORE COMPLETE // $28,000 in the bag. | Example actual changes: cash +28000; heat +1; bond +7; rep +5; evidence +3; xp +5; armor -4; skill_stealth +2.
- COMPROMISED (M09-C1-F): The job went sideways. Your contact fucked you on the deal. There it is: the original envelope payment, buried in the reserve's books. This shit goes all the way back.  SCORE COMPROMISED // $6,675 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +6675; heat +3; bond -1; rep +1; evidence +1; xp +3; armor -26; skill_stealth +1; flags compromised.

**M09-C2 — Make the fixer an offer.**

- Base effect: heist +22000; style social; rep +6. Sound: heist.
- Story: The fixer admits he used to work for Meridian. The old bastard wants out.
- SUCCESS (M09-C2-S): The fixer admits he used to work for Meridian. The old bastard wants out.  SCORE COMPLETE // $22,000 in the bag. | Example actual changes: cash +22000; heat +1; bond +2; rep +11; xp +5; armor -4; skill_charm +2.
- COMPROMISED (M09-C2-F): The job went sideways. Your contact fucked you on the deal. The fixer admits he used to work for Meridian. The old bastard wants out.  SCORE COMPROMISED // $5,244 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +5244; heat +3; bond -6; rep +7; xp +3; armor -26; skill_charm +1; flags compromised.

**M09-C3 — Take the whole damn thing.**

- Base effect: heist +42000; style loud; violence +3; bond -5. Sound: gun.
- Story: The vault was insured for exactly this kind of hit. You might've just made Meridian richer.
- SUCCESS (M09-C3-S): The vault was insured for exactly this kind of hit. You might've just made Meridian richer.  SCORE COMPLETE // $42,000 in the bag. | Example actual changes: cash +42000; heat +3; bond -3; rep +5; violence +3; xp +5; armor -12; skill_combat +2.
- COMPROMISED (M09-C3-F): The job went sideways. Your contact fucked you on the deal. The vault was insured for exactly this kind of hit. You might've just made Meridian richer.  SCORE COMPROMISED // $10,012 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +10012; heat +5; bond -11; rep +1; violence +3; xp +3; armor -44; skill_combat +1; flags compromised.

### M10 — Someone Is Listening

A detective says Meridian's bankrolling both sides of the gang war. She wants the ledger. Protection, she says. John hates that word.

> EVE: Either we use this shit, or it uses us.

**M10-C1 — Give her a copy.**

- Base effect: evidence +4; heat -2; bond +5; flags detective. Sound: click.
- Story: The detective sees her old boss's account in the books. Her face goes white.
- RESOLUTION (M10-C1-R): The detective sees her old boss's account in the books. Her face goes white. | Example actual changes: bond +5; evidence +4; skill_insight +1; flags detective.

**M10-C2 — Sell the damn thing back.**

- Base effect: cash +12000; evidence -2; rep +7; bond -6; flags soldLedger. Sound: click.
- Story: The buyer hands over the cash and destroys his copy. Something about that grin feels wrong.
- RESOLUTION (M10-C2-R): The buyer hands over the cash and destroys his copy. Something about that grin feels wrong. | Example actual changes: cash +12000; bond -6; rep +7; evidence -2; skill_charm +1; flags soldLedger.

**M10-C3 — Keep every copy.**

- Base effect: evidence +2; heat +1; xp +3. Sound: click.
- Story: One name in the ledger belongs to somebody from your own neighborhood. This just got personal.
- RESOLUTION (M10-C3-R): One name in the ledger belongs to somebody from your own neighborhood. This just got personal. | Example actual changes: heat +1; evidence +2; xp +3; skill_combat +1.

### M11 — Desert Signal

Some telecom bigshot's stashed a fortune out in the sticks. The road's empty, the sky's huge, and the silence feels like a warning.

> JOHN: Funny how small the city looks when you're miles from its bullshit.

**M11-C1 — Keep your head down.**

- Base effect: heist +35000; style quiet; evidence +2. Sound: heist.
- Story: A file links the telecom company to a missing journalist. That's no ordinary stash.
- SUCCESS (M11-C1-S): A file links the telecom company to a missing journalist. That's no ordinary stash.  SCORE COMPLETE // $35,000 in the bag. | Example actual changes: cash +35000; heat +1; bond +2; rep +5; evidence +2; xp +5; armor -4; skill_stealth +2.
- COMPROMISED (M11-C1-F): The job went sideways. Your contact fucked you on the deal. A file links the telecom company to a missing journalist. That's no ordinary stash.  SCORE COMPROMISED // $8,344 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +8344; heat +3; bond -6; rep +1; evidence +1; xp +3; armor -26; skill_stealth +1; flags compromised.

**M11-C2 — Split the take.**

- Base effect: heist +28000; style social; bond +8; rep +5. Sound: heist.
- Story: Your contact used to blow the whistle for a living. She's been waiting to get back in the fight.
- SUCCESS (M11-C2-S): Your contact used to blow the whistle for a living. She's been waiting to get back in the fight.  SCORE COMPLETE // $28,000 in the bag. | Example actual changes: cash +28000; heat +1; bond +10; rep +10; xp +5; armor -4; skill_charm +2.
- COMPROMISED (M11-C2-F): The job went sideways. Your contact fucked you on the deal. Your contact used to blow the whistle for a living. She's been waiting to get back in the fight.  SCORE COMPROMISED // $6,675 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +6675; heat +3; bond +2; rep +6; xp +3; armor -26; skill_charm +1; flags compromised.

**M11-C3 — Roll the dice on everything.**

- Base effect: heist +50000; style loud; violence +3. Sound: gun.
- Story: The cache was a setup. Somebody wanted a scandal with your faces on it.
- SUCCESS (M11-C3-S): The cache was a setup. Somebody wanted a scandal with your faces on it.  SCORE COMPLETE // $50,000 in the bag. | Example actual changes: cash +50000; heat +3; bond +2; rep +5; violence +3; xp +5; armor -12; skill_combat +2.
- COMPROMISED (M11-C3-F): The job went sideways. Your contact fucked you on the deal. The cache was a setup. Somebody wanted a scandal with your faces on it.  SCORE COMPROMISED // $11,920 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +11920; heat +5; bond -6; rep +1; violence +3; xp +3; armor -44; skill_combat +1; flags compromised.

### M12 — The Cost of Loyalty

An old friend owes two crews and can't pay either. He's got that look people get when they know the clock's running out.

> EVE: If we ditch him, don't tell me we're family.

**M12-C1 — Cover his ass. Pay it.**

- Base effect: cash -4000; bond +14; flags ally; rep +7. Sound: click.
- Story: Your friend admits the debt started when he told Meridian to shove it. Now he owes you his life.
- RESOLUTION (M12-C1-R): Your friend admits the debt started when he told Meridian to shove it. Now he owes you his life. | Example actual changes: cash -4000; bond +14; rep +7; skill_insight +1; flags ally.

**M12-C2 — Promise him a favor.**

- Base effect: rep -3; bond +6; flags ally. Sound: click.
- Story: He takes your word and points you toward the people who bought his debt.
- RESOLUTION (M12-C2-R): He takes your word and points you toward the people who bought his debt. | Example actual changes: bond +6; rep -3; skill_charm +1; flags ally.

**M12-C3 — Not our problem. Leave him.**

- Base effect: cash +3000; bond -15; flags betrayal. Sound: click.
- Story: He stops picking up the phone. Then his name turns up on a rival's payroll. That's on you.
- RESOLUTION (M12-C3-R): He stops picking up the phone. Then his name turns up on a rival's payroll. That's on you. | Example actual changes: cash +3000; bond -15; skill_combat +1; flags betrayal.

### M13 — Iron Crown

Meridian's auctioning off shit it took from broke families. A bunch of angry workers want somebody to hit the company's pocket. The city smells blood.

> JOHN: These suits been robbing people longer than us.

**M13-C1 — Get the auction fund.**

- Base effect: heist +65000; style quiet; evidence +3. Sound: heist.
- Story: Same property, three buyers. The auction books are a fucking racket.
- SUCCESS (M13-C1-S): Same property, three buyers. The auction books are a fucking racket.  SCORE COMPLETE // $65,000 in the bag. | Example actual changes: cash +65000; heat +1; bond +2; rep +5; evidence +3; xp +5; armor -4; skill_stealth +2.
- COMPROMISED (M13-C1-F): The job went sideways. Your contact fucked you on the deal. Same property, three buyers. The auction books are a fucking racket.  SCORE COMPROMISED // $15,496 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +15496; heat +3; bond -6; rep +1; evidence +1; xp +3; armor -27; skill_stealth +1; flags compromised.

**M13-C2 — Side with the workers.**

- Base effect: heist +48000; style social; bond +8; flags workers. Sound: heist.
- Story: The workers say they'll talk when the truth comes out. Finally, somebody's got your back.
- SUCCESS (M13-C2-S): The workers say they'll talk when the truth comes out. Finally, somebody's got your back.  SCORE COMPLETE // $48,000 in the bag. | Example actual changes: cash +48000; heat +1; bond +10; rep +5; xp +5; armor -4; skill_charm +2; flags workers.
- COMPROMISED (M13-C2-F): The job went sideways. Your contact fucked you on the deal. The workers say they'll talk when the truth comes out. Finally, somebody's got your back.  SCORE COMPROMISED // $11,443 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +11443; heat +3; bond +2; rep +1; xp +3; armor -27; skill_charm +1; flags workers, compromised.

**M13-C3 — Empty the whole pot.**

- Base effect: heist +85000; style loud; violence +4; rep +12. Sound: gun.
- Story: A suit blames you on live TV for a dirty auction. The bastard's got some nerve.
- SUCCESS (M13-C3-S): A suit blames you on live TV for a dirty auction. The bastard's got some nerve.  SCORE COMPLETE // $85,000 in the bag. | Example actual changes: cash +85000; heat +3; bond +2; rep +17; violence +4; xp +5; armor -12; skill_combat +2.
- COMPROMISED (M13-C3-F): The job went sideways. Your contact fucked you on the deal. A suit blames you on live TV for a dirty auction. The bastard's got some nerve.  SCORE COMPROMISED // $20,264 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +20264; heat +5; bond -6; rep +13; violence +4; xp +3; armor -45; skill_combat +1; flags compromised.

### M14 — Velvet Empire

The old club's up for grabs. Cheap enough to be suspicious. Eve sees a home base. John sees another bill with a lock on the door.

> EVE: Imagine a joint where nobody gets to tell us what to do.

**M14-C1 — Buy the damn club.**

- Base effect: cash -15000; flags club; bond +8. Sound: click.
- Story: Behind the bar, a photo shows Meridian's founders before they went to war. Guess who used to drink together.
- RESOLUTION (M14-C1-R): Behind the bar, a photo shows Meridian's founders before they went to war. Guess who used to drink together. | Example actual changes: cash -15000; bond +8; skill_insight +1; flags club.

**M14-C2 — Back the neighborhood venue.**

- Base effect: cash -5000; bond +10; flags community; rep +8. Sound: click.
- Story: The volunteers remember the old fight against Meridian. You just bought some real goodwill.
- RESOLUTION (M14-C2-R): The volunteers remember the old fight against Meridian. You just bought some real goodwill. | Example actual changes: cash -5000; bond +10; rep +8; skill_charm +1; flags community.

**M14-C3 — Keep the stack. No new bills.**

- Base effect: bond -5; xp +1. Sound: click.
- Story: The owner sells to a stranger who knows both your names. That can't be good.
- RESOLUTION (M14-C3-R): The owner sells to a stranger who knows both your names. That can't be good. | Example actual changes: bond -5; xp +1; skill_combat +1.

### M15 — Skyline Exchange

Meridian's board is moving its fortune. They're throwing a fancy exchange for the rich and rotten. An invitation lands in your lap. Could be a score. Could be a coffin.

> EVE: I'm not going home broke after all this shit.

**M15-C1 — Get the books.**

- Base effect: heist +100000; style quiet; evidence +4. Sound: heist.
- Story: The board's been dipping into the county rescue fund. Those rich bastards were stealing from everybody.
- SUCCESS (M15-C1-S): The board's been dipping into the county rescue fund. Those rich bastards were stealing from everybody.  SCORE COMPLETE // $100,000 in the bag. | Example actual changes: cash +100000; heat +1; bond +2; rep +5; evidence +4; xp +5; armor -4; skill_stealth +2.
- COMPROMISED (M15-C1-F): The job went sideways. Your contact fucked you on the deal. The board's been dipping into the county rescue fund. Those rich bastards were stealing from everybody.  SCORE COMPROMISED // $23,840 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +23840; heat +3; bond -6; rep +1; evidence +2; xp +3; armor -27; skill_stealth +1; flags compromised.

**M15-C2 — Deal with the insider.**

- Base effect: heist +80000; style social; flags insider; bond +5. Sound: heist.
- Story: The insider admits her family is tied to the board. She's ready to burn that bridge.
- SUCCESS (M15-C2-S): The insider admits her family is tied to the board. She's ready to burn that bridge.  SCORE COMPLETE // $80,000 in the bag. | Example actual changes: cash +80000; heat +1; bond +7; rep +5; xp +5; armor -4; skill_charm +2; flags insider.
- COMPROMISED (M15-C2-F): The job went sideways. Your contact fucked you on the deal. The insider admits her family is tied to the board. She's ready to burn that bridge.  SCORE COMPROMISED // $19,072 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +19072; heat +3; bond -1; rep +1; xp +3; armor -27; skill_charm +1; flags insider, compromised.

**M15-C3 — Take their damn fortune.**

- Base effect: heist +145000; style loud; violence +4. Sound: gun.
- Story: The board expected a spectacular hit. Your headlines are their perfect distraction.
- SUCCESS (M15-C3-S): The board expected a spectacular hit. Your headlines are their perfect distraction.  SCORE COMPLETE // $145,000 in the bag. | Example actual changes: cash +145000; heat +3; bond +2; rep +5; violence +4; xp +5; armor -12; skill_combat +2.
- COMPROMISED (M15-C3-F): The job went sideways. Your contact fucked you on the deal. The board expected a spectacular hit. Your headlines are their perfect distraction.  SCORE COMPROMISED // $34,568 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +34568; heat +5; bond -6; rep +1; violence +4; xp +3; armor -45; skill_combat +1; flags compromised.

### M16 — The Flood Warning

Storm's coming hard. A former ally shows up soaked, begging for the last seat out. There's never enough room when the whole city's sinking.

> JOHN: Everybody wants a ride when the sky falls.

**M16-C1 — Get him out of here.**

- Base effect: cash -2000; bond +9; flags rescued. Sound: click.
- Story: Your passenger admits he's carrying another copy of the ledger. Helping him just changed the game.
- RESOLUTION (M16-C1-R): Your passenger admits he's carrying another copy of the ledger. Helping him just changed the game. | Example actual changes: cash -2000; bond +9; skill_insight +1; flags rescued.

**M16-C2 — Give him the car.**

- Base effect: cash -600; bond +7; flags rescued. Sound: click.
- Story: He swears he'll return the favor. You'll remember that when you need somewhere to disappear.
- RESOLUTION (M16-C2-R): He swears he'll return the favor. You'll remember that when you need somewhere to disappear. | Example actual changes: cash -600; bond +7; skill_charm +1; flags rescued.

**M16-C3 — Floor it. Don't look back.**

- Base effect: rep +5; bond -10. Sound: car.
- Story: You drive off. The radio calls him a wanted witness. Shit.
- RESOLUTION (M16-C3-R): You drive off. The radio calls him a wanted witness. Shit. | Example actual changes: bond -10; rep +5; skill_combat +1.

### M17 — Blackout County

The city's blacked out. Phones won't stop ringing. Every crew wants its pound of flesh. You've got one chance to decide what matters.

> EVE: No more bullshit promises. Pick something worth saving.

**M17-C1 — Keep Eve and John safe.**

- Base effect: bond +15; health +15; flags together. Sound: click.
- Story: In the dark, the argument finally ends. You choose each other. No witnesses, no big speeches.
- RESOLUTION (M17-C1-R): In the dark, the argument finally ends. You choose each other. No witnesses, no big speeches. | Example actual changes: bond +15; skill_insight +1; flags together.

**M17-C2 — Hold onto the evidence.**

- Base effect: evidence +4; heat -1; flags truth. Sound: click.
- Story: A surviving document ties the emergency fund to the first shell company. The whole damn puzzle clicks.
- RESOLUTION (M17-C2-R): A surviving document ties the emergency fund to the first shell company. The whole damn puzzle clicks. | Example actual changes: evidence +4; skill_charm +1; flags truth.

**M17-C3 — Save the damn fortune.**

- Base effect: cash +20000; bond -9; flags fortune. Sound: click.
- Story: Eve sees that somebody's been tracking your money since the very first run.
- RESOLUTION (M17-C3-R): Eve sees that somebody's been tracking your money since the very first run. | Example actual changes: cash +20000; bond -9; skill_combat +1; flags fortune.

### M18 — The Last Vault

Meridian's last reserve is sitting in the emergency treasury. One last score, before the whole rotten house comes down.

> JOHN: One more job. Then I'm done with this shit.

**M18-C1 — Keep it tight and clean.**

- Base effect: heist +165000; style quiet; evidence +4; bond +5. Sound: heist.
- Story: The reserve includes a fund meant to buy your silence. Your names were on the list all along.
- SUCCESS (M18-C1-S): The reserve includes a fund meant to buy your silence. Your names were on the list all along.  SCORE COMPLETE // $165,000 in the bag. | Example actual changes: cash +165000; heat +1; bond +7; rep +5; evidence +4; xp +5; armor -4; skill_stealth +2.
- COMPROMISED (M18-C1-F): The job went sideways. Your contact fucked you on the deal. The reserve includes a fund meant to buy your silence. Your names were on the list all along.  SCORE COMPROMISED // $39,336 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +39336; heat +3; bond -1; rep +1; evidence +2; xp +3; armor -28; skill_stealth +1; flags compromised.

**M18-C2 — Cut one last deal.**

- Base effect: heist +125000; style social; bond +7. Sound: heist.
- Story: Your contact admits the board can't even control its own people anymore.
- SUCCESS (M18-C2-S): Your contact admits the board can't even control its own people anymore.  SCORE COMPLETE // $125,000 in the bag. | Example actual changes: cash +125000; heat +1; bond +9; rep +5; xp +5; armor -4; skill_charm +2.
- COMPROMISED (M18-C2-F): The job went sideways. Your contact fucked you on the deal. Your contact admits the board can't even control its own people anymore.  SCORE COMPROMISED // $29,800 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +29800; heat +3; bond +1; rep +1; xp +3; armor -28; skill_charm +1; flags compromised.

**M18-C3 — All in. Fuck the consequences.**

- Base effect: heist +240000; style loud; violence +5. Sound: gun.
- Story: The vault's biggest asset was a list of debts, not cash. The city never forgets who owes who.
- SUCCESS (M18-C3-S): The vault's biggest asset was a list of debts, not cash. The city never forgets who owes who.  SCORE COMPLETE // $240,000 in the bag. | Example actual changes: cash +240000; heat +3; bond +2; rep +5; violence +5; xp +5; armor -12; skill_combat +2.
- COMPROMISED (M18-C3-F): The job went sideways. Your contact fucked you on the deal. The vault's biggest asset was a list of debts, not cash. The city never forgets who owes who.  SCORE COMPROMISED // $57,216 scraped back. The rest is gone. The whole damn city is watching. | Example actual changes: cash +57216; heat +5; bond -6; rep +1; violence +5; xp +3; armor -46; skill_combat +1; flags compromised.

### M19 — The Price of Truth

Meridian sends a smooth-talking suit with a fat check and a clean slate. All you've got to do is sell out the people who kept you alive.

> EVE: Look at this asshole. Thinks everybody's got a price.

**M19-C1 — Tell him to shove it.**

- Base effect: evidence +3; bond +10; flags rejected. Sound: click.
- Story: The suit admits the deal was always meant to split you two. That's the whole fucking play.
- RESOLUTION (M19-C1-R): The suit admits the deal was always meant to split you two. That's the whole fucking play. | Example actual changes: bond +10; evidence +3; skill_insight +1; flags rejected.

**M19-C2 — Take the money. Sign.**

- Base effect: cash +100000; bond -18; evidence -5; flags deal. Sound: click.
- Story: The money clears. A second contract turns up with your names already printed. You weren't negotiating shit.
- RESOLUTION (M19-C2-R): The money clears. A second contract turns up with your names already printed. You weren't negotiating shit. | Example actual changes: cash +100000; bond -18; evidence -5; skill_charm +1; flags deal.

**M19-C3 — Put the offer on the record.**

- Base effect: evidence +5; rep +10; heat +1; flags truth. Sound: click.
- Story: The records blow a hole through Meridian's version of the storm. Somebody's about to have a very bad day.
- RESOLUTION (M19-C3-R): The records blow a hole through Meridian's version of the storm. Somebody's about to have a very bad day. | Example actual changes: heat +1; rep +10; evidence +5; skill_combat +1; flags truth.

### M20 — Before the Sun Comes Up

Rain stops. The streets go quiet. Every dollar, every lie, every bastard you screwed over brought you here. No more running in circles.

> JOHN: This is it. We pick our own damn ending.

**M20-C1 — Get out together.**

- Base effect: final leave. Sound: car.
- Ending route: leave; see ordered conditions below.

**M20-C2 — Bring the whole rotten empire down.**

- Base effect: final truth. Sound: siren.
- Ending route: truth; see ordered conditions below.

**M20-C3 — Take the city for ourselves.**

- Base effect: final power. Sound: gun.
- Ending route: power; see ordered conditions below.

## Finale — ending conditions (evaluated top to bottom)

| Route / ID | Ending | First matching condition |
|---|---|---|
| leave / E01 | The Second Betrayal | affairRumor and bond &lt;45 |
| leave / E02 | Separate Roads | bond &lt;35 |
| leave / E03 | Last Headlines | heat ≥4 and violence ≥15 |
| leave / E04 | A Quiet Fortune | cash+savings ≥260,000, bond ≥78, heat ≤2 |
| leave / E05 | Two Against the World | bond ≥65 |
| leave / E06 | Borrowed Freedom | otherwise |
| truth / E07 | Daylight | evidence ≥20, at least one ally, bond ≥55, no deal flag |
| truth / E08 | The Double Agent | evidence ≥14 and deal flag |
| truth / E09 | The Witness | evidence ≥9 |
| truth / E10 | The Vanishing File | otherwise |
| power / E11 | The Puppet Crown | syndicate and betrayal flags, reputation &lt;55 |
| power / E12 | County Monarchs | cash+savings ≥320,000, reputation ≥45, weapon tier ≥2, bond ≥35 |
| power / E13 | The Lonely Throne | same cash, reputation and weapon thresholds, bond &lt;35 |
| power / E14 | Crown of Ash | otherwise |

**The Second Betrayal:** Eve's done with the lies. She takes off with her own plans. John sits on a pile of money and realizes he can't buy yesterday back.

**Separate Roads:** Two cars. Two different roads. No big goodbye. Harbor County keeps the dirty little secrets.

**Last Headlines:** The city finally collects. John and Eve's names end up on the front page for all the wrong damn reasons.

**A Quiet Fortune:** You got the cash and got the hell out. Somewhere far from Harbor County, two strangers start a new life. Nobody knows their real names.

**Two Against the World:** You leave with whatever's left in the tank and in your pockets. Screw the fortune. You're still a team.

**Borrowed Freedom:** You make it out, but the debt and the bullshit don't stay behind. Freedom's on credit.

**Daylight:** The books go public. Meridian's empire comes crashing down. John and Eve walk into court together and tell the whole damn story.

**The Double Agent:** Meridian goes down, but your own signed deal hits the headlines. You screwed the suits, and the suits screwed you right back.

**The Witness:** The dirt gets out. Now you're stuck fighting the bastards in court instead of on the street.

**The Vanishing File:** Not enough dirt. Meridian walks, the suits rewrite the story, and your whole damn crusade disappears into a filing cabinet.

**The Puppet Crown:** You think you run the city. The syndicate knows better. Congratulations, boss. You're somebody else's puppet.

**County Monarchs:** Meridian's gone. You've got the cash, the pull and the firepower. Harbor County answers to you now. For how long? That's the million-dollar question.

**The Lonely Throne:** John gets the city. Eve leaves a letter and no return address. All that power, and nobody riding shotgun.

**Crown of Ash:** You went for the crown without the juice to hold it. The empire burns before you even get to sit on the throne.

## Story callbacks

- M08 affairRumor: bond −8.
- M10 witnessNetwork: evidence +2.
- M12 syndicate: reputation −3.
- M14 scammed: XP +2.
- M17 bigfoot: cash +500.
- M19 betrayal: bond −5.

## Heist rules

Quiet/social/loud chance uses character, skill XP, specialist skill, heat, injury and betrayal status; bounded 13–87%. Success pays 100% of listed score. Failure pays floor(score × (0.08 + random × 0.16)), costs more health and heat, reduces evidence and bond, and adds compromised flag. Armor absorbs damage. Cash cannot go negative; heat is capped at 5; health and bond at 100; hospital reset and daily expenses may alter final deltas. All eight heists have success/failure branches for each of three approaches. A failed heist still advances the plot. For money-gated mission choices, insufficient funds blocks the action without advancing.

## Encounters

Each entry has a unique setup and two authored outcome texts. Exact reachable path variants and representative changes are in the companion encounter-path CSV files, grouped by category. A path is a sequence of displayed choice numbers. Outcomes were tested with forced random draws 0.01 and 0.99; deterministic exits are deduplicated. Fixture: $10,000 cash, stake $200, bond 55, health 100, heat 0, time 10:00, no prior flags, John. Real effects depend on stake, flags, prior stats and clock. Every terminal path was checked.

### HELP0 — Flat Tire (HELP)

Some guy waves you down next to a station wagon smoking like a cheap cigar.

JOHN: Ain't our problem. Or is it?

- Favorable: His daughter owns a repair shop. She offers a permanent discount. Turns out there's a little gold in this pile of crap.
- Unfavorable: The spare tire rolls into a ditch; he claims you owe him a new wheel. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP1 — The Last Bus (HELP)

An old lady missed the last bus. She's holding a cake like it's the crown jewels.

EVE: Don't be an asshole. Hear 'em out.

- Favorable: She's a retired judge who recognizes Meridian's logo. Well, shit. That actually worked.
- Unfavorable: The cake is for a funeral you accidentally crash. Everyone thinks you are the caterer. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP2 — The Shopping Cart King (HELP)

A poor bastard's wrestling a mountain of shopping carts.

JOHN: What's the catch? There's always a catch.

- Favorable: He returns a lost wallet full of money and insists on splitting the cash. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The carts roll down a hill into a fruit stand. You pay for the oranges. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP3 — A Dog Named Tax (HELP)

A dog jumps in your ride. Its collar says TAX. It ain't moving.

JOHN: Ain't our problem. Or is it?

- Favorable: Its owner is an accountant with a useful financial tip. You walk away grinning. Not bad for a day's work.
- Unfavorable: Tax eats your lunch, then returns to its owner without so much as a thank-you. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP4 — The Wrong Ambulance (HELP)

Some wedding guest looks green as hell and begs for a ride to the clinic.

EVE: Don't be an asshole. Hear 'em out.

- Favorable: The bride rewards you and Eve with a ridiculous portrait of yourselves. John whistles. Eve just shakes her head.
- Unfavorable: He was only carsick; the cleanup bill is larger than the tip. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP5 — The Floating Sofa (HELP)

A fisherman is trying to drag a goddamn sofa out of the harbor.

JOHN: What's the catch? There's always a catch.

- Favorable: A waterproof envelope under the cushions contains a valuable family heirloom. Turns out there's a little gold in this pile of crap.
- Unfavorable: The sofa was home to a pissed-off crab. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP6 — Birthday Breakdown (HELP)

A clown's ride just died outside a kid's birthday. Talk about a bad day.

JOHN: Ain't our problem. Or is it?

- Favorable: He pays you and teaches John how to keep a straight face under pressure. Well, shit. That actually worked.
- Unfavorable: The children demand a replacement clown. Eve films John's performance. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP7 — A Piano on the Road (HELP)

A piano's missing a wheel and there's a steep-ass hill under it.

EVE: Don't be an asshole. Hear 'em out.

- Favorable: She plays a thank-you concert and introduces you to a club owner. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The piano makes a final, spectacular chord as it falls into a dumpster. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP8 — The Midnight Delivery (HELP)

A nurse shoves a parcel toward you. She's late for her shift.

JOHN: What's the catch? There's always a catch.

- Favorable: It contains a child's forgotten stuffed toy. The hospital staff remember you. You walk away grinning. Not bad for a day's work.
- Unfavorable: The address was wrong; you lose a night's sleep tracking down the right one. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP9 — The Stranded Magician (HELP)

Some magician locked himself out of his van. Hell of a trick.

JOHN: Ain't our problem. Or is it?

- Favorable: His damn grateful assistant teaches Eve an impressive distraction trick. John whistles. Eve just shakes her head.
- Unfavorable: He insists the missing keys were part of the act. His rabbit disagrees. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP10 — The Broken Wheelchair (HELP)

A guy's wheelchair wheel is jammed. He waves you over.

EVE: Don't be an asshole. Hear 'em out.

- Favorable: He's a former city engineer who knows why some public contracts vanished. Turns out there's a little gold in this pile of crap.
- Unfavorable: A passing camera crew edits the scene to make you look like an incompetent mechanic. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP11 — A Sandwich Emergency (HELP)

A kid drops a whole tray of lunches. The gulls are already circling.

JOHN: What's the catch? There's always a catch.

- Favorable: Her grandfather runs a diner and offers you a standing meal discount. Well, shit. That actually worked.
- Unfavorable: A flock of gulls steals the replacement sandwiches before you can hand them over. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP12 — The Lost Tourist (HELP)

A tourist opens a map from the damn stone age.

JOHN: Ain't our problem. Or is it?

- Favorable: He's researching the county's missing public archives and shares a clue. Hell yeah. For once, the city didn't screw you.
- Unfavorable: You both end up at a wax museum that closed in 1987. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP13 — The Forgotten Ring (HELP)

A groom's crawling around the roadside looking for a ring.

EVE: Don't be an asshole. Hear 'em out.

- Favorable: The ring is found in his sock; he throws you some cash for putting up with it anyway. You walk away grinning. Not bad for a day's work.
- Unfavorable: It was in his bride's pocket all along. She's furious at everyone. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP14 — Little Free Library (HELP)

A librarian's trying to save boxes of books before the sky opens up.

JOHN: What's the catch? There's always a catch.

- Favorable: Inside a donated novel is a handwritten account of a crooked land deal. John whistles. Eve just shakes her head.
- Unfavorable: The boxes disintegrate in the rain and you spend an hour rescuing soggy detective novels. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP15 — One More Fare (HELP)

A cabbie looks dead on his feet. One last passenger to get home.

JOHN: Ain't our problem. Or is it?

- Favorable: The passenger is a musician who offers to perform at your future club. Turns out there's a little gold in this pile of crap.
- Unfavorable: The passenger gives you a coupon for a taxi company that no longer exists. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE0 — Number on a Napkin (ROMANCE)

Some fine stranger slips John a napkin. Wants his number. Eve's ordering coffee. Oh, this could get messy.

EVE: Don't make me regret trusting you.

- Favorable: The guy is recruiting actors for a commercial; Eve laughs at the misunderstanding. You walk away grinning. Not bad for a day's work.
- Unfavorable: A photo of John exchanging numbers reaches Eve before he can explain. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE1 — The Hotel Key (ROMANCE)

A woman slides John a hotel key and a note. No explanation.

JOHN: This is gonna end badly, ain't it?

- Favorable: It belongs to a hotel lost-property locker containing a reward. John whistles. Eve just shakes her head.
- Unfavorable: The guest is an ex of someone in Meridian. A misleading photograph starts circulating. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE2 — Eve's Old Flame (ROMANCE)

A musician recognizes Eve and asks her to meet him alone.

EVE: You got something you wanna tell me?

- Favorable: He apologizes for an old mistake and offers a useful introduction. Turns out there's a little gold in this pile of crap.
- Unfavorable: John's jealousy makes an innocent evening into a public argument. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE3 — The Dating Coach (ROMANCE)

Some loudmouth claims he can fix John's love life. For a fee, naturally.

EVE: Don't make me regret trusting you.

- Favorable: His best advice is to listen. It actually works. Well, shit. That actually worked.
- Unfavorable: He sends a disastrous message from a group chat and refuses responsibility. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE4 — Two Tickets (ROMANCE)

A stranger hands Eve two concert tickets and a wink.

JOHN: This is gonna end badly, ain't it?

- Favorable: The second ticket was always meant for John; the date repairs their bond. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The tickets are counterfeit, and the real holders are not amused. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE5 — A Familiar Perfume (ROMANCE)

John pulls a note with a heart out of his jacket. Wrong damn time for that.

EVE: You got something you wanna tell me?

- Favorable: It's a prank from a dry-cleaner who mixed up two jackets. You walk away grinning. Not bad for a day's work.
- Unfavorable: The jacket belonged to a rival's partner; Eve demands answers. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE6 — The Speed-Date Bet (ROMANCE)

A bar host wants both of you in a speed-date contest. What could possibly go wrong?

EVE: Don't make me regret trusting you.

- Favorable: They realize they are each other's most interesting date. John whistles. Eve just shakes her head.
- Unfavorable: A contestant posts a misleading clip that fuels a fight. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE7 — The Secret Admirer (ROMANCE)

Flowers arrive for Eve. No name. John starts doing the math.

JOHN: This is gonna end badly, ain't it?

- Favorable: The florist accidentally delivered flowers meant for a retirement party. Turns out there's a little gold in this pile of crap.
- Unfavorable: A former contact uses the gift to manipulate the pair's trust. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE8 — The Matching Tattoo (ROMANCE)

A tattoo guy says John and some stranger have matching ink.

EVE: You got something you wanna tell me?

- Favorable: It's the logo of a discontinued cereal brand. Well, shit. That actually worked.
- Unfavorable: A rival reads the symbol as a sign of allegiance and Eve feels betrayed. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE9 — A Dance for Cash (ROMANCE)

Somebody offers John cash to get on the dance floor. Eve's already laughing.

EVE: Don't make me regret trusting you.

- Favorable: Eve joins him on stage and they win with a terrible improvised routine. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The host introduces John as single on the livestream. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE10 — The Anniversary Trap (ROMANCE)

Free dinner if you pretend you're engaged. The waiter wants a story.

JOHN: This is gonna end badly, ain't it?

- Favorable: Eve calls the bluff, and the owner reveals the offer is a genuine promotion. You walk away grinning. Not bad for a day's work.
- Unfavorable: A relative of Eve sees the announcement and demands a wedding date. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE11 — The Voice Message (ROMANCE)

A voice message tells Eve John's been keeping a secret.

EVE: You got something you wanna tell me?

- Favorable: The recording was stitched together from an old radio advert. John whistles. Eve just shakes her head.
- Unfavorable: The message contains one real secret among several lies. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE12 — The Lookalike (ROMANCE)

Somebody swears they saw John kissing another woman across town.

EVE: Don't make me regret trusting you.

- Favorable: A near-identical man is revealed to be a hopeless local Elvis impersonator. Turns out there's a little gold in this pile of crap.
- Unfavorable: The impersonator has been using John's name, and Eve is not convinced. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE13 — Love Letter Hotline (ROMANCE)

A radio DJ wants to hear your dirty laundry live on air.

JOHN: This is gonna end badly, ain't it?

- Favorable: The pair win a cash prize for the most unexpectedly sincere story. Well, shit. That actually worked.
- Unfavorable: Their embarrassing confession becomes the station's morning jingle. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE14 — The Private Detective (ROMANCE)

A private eye says he's got dirt on one of you.

EVE: You got something you wanna tell me?

- Favorable: The evidence exposes a surprise birthday fund rather than an affair. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The detective was paid by Meridian to exploit old suspicions. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE15 — The Ex's Wedding (ROMANCE)

An invitation lands in John's lap. His ex is getting hitched.

EVE: Don't make me regret trusting you.

- Favorable: The bride thanks Eve for helping John grow up. You walk away grinning. Not bad for a day's work.
- Unfavorable: An old grudge resurfaces when the seating chart places them at the wrong table. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY0 — The Hairy Hitchhiker (MYSTERY)

A huge hairy bastard crosses the road. Ain't no bear. A fisherman points into the woods, scared shitless.

JOHN: What the actual fuck?

- Favorable: The camera captures an unmistakable towering creature with enormous feet. A wildlife scientist confirms the extraordinary evidence. Bigfoot is real in Harbor County. You walk away grinning. Not bad for a day's work.
- Unfavorable: The figure removes a shaggy coat. It's Barry, an unusually hairy local man who got lost looking for his car keys. He offers you a sandwich and tells you to stop screaming. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY1 — The Talking Payphone (MYSTERY)

A dead payphone starts ringing. No wire, no power. What the hell?

EVE: Either we're rich or we're idiots.

- Favorable: The voice is a retired technician warning you about a buried file. John whistles. Eve just shakes her head.
- Unfavorable: A ventriloquist is testing his new routine from a nearby bench. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY2 — Lights Over Salt Flats (MYSTERY)

Three lights circle the desert without making a damn sound.

JOHN: I didn't sign up for this X-Files shit.

- Favorable: A meteorologist rewards you for footage of a rare atmospheric event. Turns out there's a little gold in this pile of crap.
- Unfavorable: The lights are remote-controlled lanterns from a wedding rehearsal. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY3 — The Vanishing Diner (MYSTERY)

There's a diner on a road that didn't have one yesterday.

JOHN: What the actual fuck?

- Favorable: Its cook has a box of photographs documenting the county's lost history. Well, shit. That actually worked.
- Unfavorable: It's a film set; you accidentally become an unpaid extra. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY4 — The Singing Drain (MYSTERY)

A drain starts singing at midnight. Same tune every night.

EVE: Either we're rich or we're idiots.

- Favorable: An abandoned radio experiment contains a lost recording worth money. Hell yeah. For once, the city didn't screw you.
- Unfavorable: A busker is practicing underground because the acoustics are excellent. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY5 — Footprints on the Roof (MYSTERY)

Big muddy footprints on a roof. Whatever made them got up there somehow.

JOHN: I didn't sign up for this X-Files shit.

- Favorable: A wildlife researcher identifies an unusual animal and pays for the report. You walk away grinning. Not bad for a day's work.
- Unfavorable: A window cleaner has strapped novelty feet to his boots. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY6 — The Empty Luggage (MYSTERY)

A suitcase's buzzing on a bench. Nobody's touching it.

JOHN: What the actual fuck?

- Favorable: A lost prototype recorder contains a whistleblower's testimony. John whistles. Eve just shakes her head.
- Unfavorable: An electric toothbrush has switched itself on inside a forgotten suitcase. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY7 — The Future Newspaper (MYSTERY)

A newsstand's selling tomorrow's front page. Explain that shit.

EVE: Either we're rich or we're idiots.

- Favorable: It's a leaked mock-up naming a corrupt executive before the press conference. Turns out there's a little gold in this pile of crap.
- Unfavorable: The paper is an art student's project; you are featured as its gullible reader. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY8 — The Moon Fish (MYSTERY)

Something glowing under the pier has the fishermen freaked out.

JOHN: I didn't sign up for this X-Files shit.

- Favorable: A biologist confirms a rare bloom and buys the photograph. Well, shit. That actually worked.
- Unfavorable: Someone has dropped a waterproof disco light. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY9 — The Elevator to Nowhere (MYSTERY)

An elevator's got a floor that isn't on the building plans.

JOHN: What the actual fuck?

- Favorable: A forgotten archive contains records of a mysterious old land sale. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The display is broken and the lift delivers you to a janitor's birthday party. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY10 — The Missing Statue (MYSTERY)

A statue vanishes, then turns up facing the other way.

EVE: Either we're rich or we're idiots.

- Favorable: A hidden inscription reveals a long-forgotten public art commission. You walk away grinning. Not bad for a day's work.
- Unfavorable: Students have been moving a lightweight replica for a prank. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY11 — The Radio from 1979 (MYSTERY)

A radio's playing a news bulletin from decades ago. Like it's happening now.

JOHN: I didn't sign up for this X-Files shit.

- Favorable: A collector discovers a rare original recording and pays you. John whistles. Eve just shakes her head.
- Unfavorable: A pirate station is airing retro commercials for nostalgia. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY12 — The Unmarked Map (MYSTERY)

A guy sells you a map with one big X. Naturally, it's in the middle of nowhere.

JOHN: What the actual fuck?

- Favorable: A historical marker leads to a legitimate museum reward. Turns out there's a little gold in this pile of crap.
- Unfavorable: The X points to the vendor's own picnic spot. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY13 — The Invisible Bicycle (MYSTERY)

Some cyclist's pedaling down the street with no damn bicycle.

EVE: Either we're rich or we're idiots.

- Favorable: An inventor demonstrates a remarkable optical illusion and pays for feedback. Well, shit. That actually worked.
- Unfavorable: It's a mime. He asks you for a tip. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY14 — The Midnight Bell (MYSTERY)

A bell rings in an abandoned church. No rope.

JOHN: I didn't sign up for this X-Files shit.

- Favorable: A structural engineer discovers an unusual wind resonance and thanks you. Hell yeah. For once, the city didn't screw you.
- Unfavorable: A teenager has installed a novelty Bluetooth speaker. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY15 — The Desert Penguin (MYSTERY)

A trucker swears a penguin crossed the desert highway.

JOHN: What the actual fuck?

- Favorable: A missing zoo mascot costume contains a lost charity collection. You walk away grinning. Not bad for a day's work.
- Unfavorable: It was a strangely shaped black-and-white roadside sign. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY0 — The Golden Opportunity (MONEY)

Gold suit. Big grin. This clown says collectible spoons will make you rich.

EVE: If it sounds too good, it probably smells like shit.

- Favorable: A real antique dealer buys a genuinely rare spoon. Well, shit. That actually worked.
- Unfavorable: The spoons are plastic and the gold suit is rented. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY1 — The Parking Meter Millionaire (MONEY)

A guy's selling shares in a parking empire. He looks like he's never paid for parking.

JOHN: Show me the money, not the bullshit.

- Favorable: A real parking operator buys the man's clever but modest prototype. Hell yeah. For once, the city didn't screw you.
- Unfavorable: He owns exactly one broken parking meter. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY2 — The Invisible Resort (MONEY)

A slick suit waves a brochure for a luxury resort in the desert.

EVE: Your cash, your funeral.

- Favorable: A registered surveyor reveals a small legitimate project nearby. You walk away grinning. Not bad for a day's work.
- Unfavorable: The resort exists only in the brochure and a child's sandpit. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY3 — The Miracle Plant (MONEY)

Some hustler says a houseplant will double your cash. Yeah, sure.

EVE: If it sounds too good, it probably smells like shit.

- Favorable: The plant is a rare cultivar that a nursery wants to buy. John whistles. Eve just shakes her head.
- Unfavorable: The plant is artificial, including the dirt. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY4 — The Coin Oracle (MONEY)

A fortune teller's got a magic coin. Guaranteed to go up, apparently.

JOHN: Show me the money, not the bullshit.

- Favorable: An appraiser discovers an unrelated rare coin in your change. Turns out there's a little gold in this pile of crap.
- Unfavorable: The fortune teller predicts a loss only after you pay. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY5 — The Vending Machine Fortune (MONEY)

A vendor wants you in on a vending machine empire.

EVE: Your cash, your funeral.

- Favorable: One machine actually earns enough to become a modest investment. Well, shit. That actually worked.
- Unfavorable: The other machines dispense receipts for imaginary snacks. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY6 — The Luxury Air Bottle (MONEY)

An influencer's selling premium air. Actual fucking air.

EVE: If it sounds too good, it probably smells like shit.

- Favorable: A comedian buys the ridiculous concept for an advert. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The bottles are empty, and the influencer disappears. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY7 — The Phantom Franchise (MONEY)

A salesman claims some celebrity backs his franchise. Look at that grin.

JOHN: Show me the money, not the bullshit.

- Favorable: The celebrity's agent exposes the fake and rewards the tip. You walk away grinning. Not bad for a day's work.
- Unfavorable: The endorsement is a photo of the businessman standing beside a cardboard cutout. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY8 — The Diamond Receipt (MONEY)

A stranger waves a certificate for a diamond you've never seen.

EVE: Your cash, your funeral.

- Favorable: A jeweler identifies the issuer as a company under investigation. John whistles. Eve just shakes her head.
- Unfavorable: The certificate is worth precisely the paper it is printed on. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY9 — The Million-Dollar Pigeon (MONEY)

This guy wants investment in a race pigeon. Says it's unbeatable.

EVE: If it sounds too good, it probably smells like shit.

- Favorable: A real animal sanctuary pays for assistance recovering the bird. Turns out there's a little gold in this pile of crap.
- Unfavorable: The pigeon won't fly farther than the nearest sandwich. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY10 — The Phone Case Empire (MONEY)

A kid's got a phone case that supposedly can't break. Wants startup cash.

JOHN: Show me the money, not the bullshit.

- Favorable: A repair shop buys his practical designs and offers a small commission. Well, shit. That actually worked.
- Unfavorable: The case survives a fall; the phone doesn't. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY11 — The Self-Driving Shopping Trolley (MONEY)

An inventor shows off a robot shopping cart. Wants a partner.

EVE: Your cash, your funeral.

- Favorable: A grocery store buys a working prototype. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The trolley drives straight into a display of discount jam. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY12 — The Weather Fund (MONEY)

A guy claims he can sell sunshine. That's a new one.

EVE: If it sounds too good, it probably smells like shit.

- Favorable: A real solar co-op invites you to a modest project. You walk away grinning. Not bad for a day's work.
- Unfavorable: His company's only asset is a weather app subscription. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY13 — The Celebrity Sauce (MONEY)

A promoter's flogging a famous chef's secret sauce business.

JOHN: Show me the money, not the bullshit.

- Favorable: The chef buys the recipe after checking its origin. John whistles. Eve just shakes her head.
- Unfavorable: The chef has never heard of it and the sauce tastes like toothpaste. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY14 — The Haunted House Shares (MONEY)

Some real estate clown wants you in on a haunted house.

EVE: Your cash, your funeral.

- Favorable: A theater company rents the property for seasonal performances. Turns out there's a little gold in this pile of crap.
- Unfavorable: The only haunting is a leaking pipe and a mountain of debt. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY15 — The Lottery Syndicate (MONEY)

A dude guarantees a lottery jackpot. If you give him cash first.

EVE: If it sounds too good, it probably smells like shit.

- Favorable: A shopkeeper returns money after exposing the bogus guarantee. Well, shit. That actually worked.
- Unfavorable: The tickets are from last year's draw. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE0 — The Runaway Wedding Cake (CHASE)

A catering van starts rolling with a wedding cake inside. Nobody's driving.

JOHN: Move, move, move!

- Favorable: You recover the order just in time, minus a single decorative swan. Well, shit. That actually worked.
- Unfavorable: The cake ends up on the mayor's parked car. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE1 — The Stolen Mascot (CHASE)

A football mascot grabs the trophy and legs it.

EVE: Why the hell are we chasing this?

- Favorable: He's returning it after a misunderstanding; the club pays a reward. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The mascot runs into a fountain and the trophy turns out to be plastic. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE2 — The Chicken Convoy (CHASE)

A truck drops a crate. A whole damn squad of chickens escapes.

JOHN: Well, that's a new one.

- Favorable: You help a farmer recover the flock and receive a reward. You walk away grinning. Not bad for a day's work.
- Unfavorable: One chicken adopts John and won't leave. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE3 — The Shopping Trolley Racer (CHASE)

Some guy on a motorized shopping cart challenges you to a chase.

JOHN: Move, move, move!

- Favorable: He's a retired racing engineer with useful driving advice. John whistles. Eve just shakes her head.
- Unfavorable: The trolley runs out of power after one block. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE4 — The Runaway Balloon (CHASE)

A giant advertising balloon breaks loose and heads across town.

EVE: Why the hell are we chasing this?

- Favorable: The owner pays you for tracking it to a safe landing. Turns out there's a little gold in this pile of crap.
- Unfavorable: It lands on a rival's roof and everyone blames you. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE5 — The Mystery Courier (CHASE)

A courier drops a package and bolts like he owes somebody money.

JOHN: Well, that's a new one.

- Favorable: The parcel contains a lost charity donation and the courier is damn grateful. Well, shit. That actually worked.
- Unfavorable: The package is full of novelty alarm clocks, all set to ring together. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE6 — The Wrong Taxi (CHASE)

A guy's chasing a cab with his briefcase in the back.

JOHN: Move, move, move!

- Favorable: The driver returns it and the owner gives you a reward. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The briefcase is his identical twin's lunchbox. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE7 — The Giant Duck (CHASE)

A truck carrying a giant rubber duck disappears down a side street.

EVE: Why the hell are we chasing this?

- Favorable: A festival organizer pays for help locating the delivery. You walk away grinning. Not bad for a day's work.
- Unfavorable: The duck deflates and turns into a very shitty tarp. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE8 — The Silver Bicycle (CHASE)

A cyclist takes off after somebody yells that the bike's stolen.

JOHN: Well, that's a new one.

- Favorable: A receipt clears up the mix-up and the actual owner thanks you. John whistles. Eve just shakes her head.
- Unfavorable: The bicycle is a rental and all three people have forgotten their passwords. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE9 — The Drone Parade (CHASE)

A drone with a birthday card just went rogue.

JOHN: Move, move, move!

- Favorable: Its owner rewards you for finding it in a garden. Turns out there's a little gold in this pile of crap.
- Unfavorable: The card lands in a politician's press conference. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE10 — The Missing Goat (CHASE)

A goat jacks somebody's hat and makes a run for it.

EVE: Why the hell are we chasing this?

- Favorable: The animal belongs to a damn grateful petting zoo. Well, shit. That actually worked.
- Unfavorable: The goat eats the hat and the zoo offers only a free bag of feed. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE11 — The Blue Suitcase (CHASE)

A suitcase rolls down the station ramp like it's making a getaway.

JOHN: Well, that's a new one.

- Favorable: You reunite a traveler with a cherished family album. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The case bursts open to reveal hundreds of identical socks. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE12 — The Ice Cream Escape (CHASE)

An ice-cream van rolls downhill blasting its stupid jingle.

JOHN: Move, move, move!

- Favorable: The vendor recovers the van and offers free ice cream. You walk away grinning. Not bad for a day's work.
- Unfavorable: The van stops safely, but the freezer has failed. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE13 — The Running Statue (CHASE)

A living statue breaks character and sprints through the crowd.

EVE: Why the hell are we chasing this?

- Favorable: A fellow performer explains a medical emergency and rewards your help. John whistles. Eve just shakes her head.
- Unfavorable: The statue was late for a bus and forgot his donation bucket. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE14 — The Flying Wig (CHASE)

A gust sends a man's wig flying over a fence.

JOHN: Well, that's a new one.

- Favorable: He's a famous actor in disguise and pays for your discretion. Turns out there's a little gold in this pile of crap.
- Unfavorable: The wig lands on a garden ornament and the owner wants it back. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE15 — The Paper Chase (CHASE)

A briefcase bursts open. Papers all over the damn avenue.

JOHN: Move, move, move!

- Favorable: A reporter thanks you for recovering records of a rigged contract. Well, shit. That actually worked.
- Unfavorable: The documents are scripts for a terrible soap opera. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE0 — The Retired Reporter (CLUE)

A reporter flashes a company seal you know too damn well.

EVE: Every bastard leaves a paper trail.

- Favorable: She gives you a copy of a documented corrupt contract. Turns out there's a little gold in this pile of crap.
- Unfavorable: The papers are genuine but refer to a different company. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE1 — The Broken Jukebox (CLUE)

A bartender's got a strange recording stuck in the jukebox.

JOHN: Who's paying who?

- Favorable: The recording contains a forgotten Meridian executive's admission. Well, shit. That actually worked.
- Unfavorable: It's a badly acted crime drama recorded by the owner's uncle. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE2 — The Missing Receipt (CLUE)

A shopkeeper's got two receipts for the same damn bill.

EVE: Don't take a damn thing at face value.

- Favorable: An auditor confirms a pattern that links to the city scandal. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The duplicate came from an accounting software glitch. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE3 — The Paper Trail (CLUE)

A janitor digs up a box of paperwork somebody wanted gone.

EVE: Every bastard leaves a paper trail.

- Favorable: A public contract ties Meridian to a shell charity. You walk away grinning. Not bad for a day's work.
- Unfavorable: Most pages are catering menus from a board meeting. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE4 — The Taxi Confession (CLUE)

A cab passenger used to work for Meridian. Says he's got something to say.

JOHN: Who's paying who?

- Favorable: He provides a useful witness statement. John whistles. Eve just shakes her head.
- Unfavorable: He admits his real secret is stealing office biscuits. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE5 — The Old Photograph (CLUE)

A photographer shows you an old shot with a very familiar face.

EVE: Don't take a damn thing at face value.

- Favorable: The image establishes a previously denied connection. Turns out there's a little gold in this pile of crap.
- Unfavorable: The resemblance is to an unrelated retired footballer. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE6 — The Broken Clock (CLUE)

A watchmaker remembers a customer with a big-shot surname.

EVE: Every bastard leaves a paper trail.

- Favorable: His receipt corroborates an overlooked timeline. Well, shit. That actually worked.
- Unfavorable: The customer used the name as a joke. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE7 — The Locked Drawer (CLUE)

A secretary's retiring and emptying the old office drawers.

JOHN: Who's paying who?

- Favorable: She turns over a legitimate copy of a historic memo. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The memo concerns an office dispute about the thermostat. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE8 — The Auction Catalogue (CLUE)

An auction collector spots two lots with the same serial number.

EVE: Don't take a damn thing at face value.

- Favorable: A curator confirms a suspicious discrepancy in provenance. You walk away grinning. Not bad for a day's work.
- Unfavorable: The duplicate number is a printer's error. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE9 — The Missing Plaque (CLUE)

A historian wants to know why somebody ripped a donor plaque off a wall.

EVE: Every bastard leaves a paper trail.

- Favorable: Public records reveal a hidden relationship between two foundations. John whistles. Eve just shakes her head.
- Unfavorable: The plaque fell off because its screws rusted. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE10 — The Confused Accountant (CLUE)

An accountant's got two reports that don't add up.

JOHN: Who's paying who?

- Favorable: The figures expose a conflict of interest. Turns out there's a little gold in this pile of crap.
- Unfavorable: One report used the wrong financial year. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE11 — The Abandoned Billboard (CLUE)

A sign painter remembers who paid for a campaign nobody talks about.

EVE: Don't take a damn thing at face value.

- Favorable: An old receipt establishes a political connection. Well, shit. That actually worked.
- Unfavorable: The billboard advertised a fictional candidate in a movie. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE12 — The Duplicate Invitation (CLUE)

A rich partygoer's got two invites to the same damn gala.

EVE: Every bastard leaves a paper trail.

- Favorable: A guest list reveals a previously unknown alliance. Hell yeah. For once, the city didn't screw you.
- Unfavorable: One invitation was for the rehearsal dinner. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE13 — The Forgotten Answering Machine (CLUE)

An old landlord's got a message somebody left years ago.

JOHN: Who's paying who?

- Favorable: The message identifies a witness to a public scandal. You walk away grinning. Not bad for a day's work.
- Unfavorable: The caller was ordering takeaway under a silly alias. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE14 — The Street Artist (CLUE)

A street artist says the city painted over his work for a reason.

EVE: Don't take a damn thing at face value.

- Favorable: A dated photograph preserves evidence of a public protest. John whistles. Eve just shakes her head.
- Unfavorable: The mural was painted over because the artist misspelled the mayor's name. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE15 — The Closed Museum (CLUE)

A museum curator's packing up an old exhibit. Something looks off.

EVE: Every bastard leaves a paper trail.

- Favorable: A donated document explains the origin of Meridian's land holdings. Turns out there's a little gold in this pile of crap.
- Unfavorable: The supposedly important document is a souvenir reproduction. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD0 — The Mayor's Doppelganger (WEIRD)

Some guy who looks exactly like the mayor needs help buying groceries.

JOHN: This city is fucking insane.

- Favorable: He's the mayor's brother and offers a useful contact. Well, shit. That actually worked.
- Unfavorable: He's an impersonator who insists on giving a campaign speech in the cereal aisle. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD1 — The Angry Mime (WEIRD)

A pissed-off mime wants you to settle a beef. Silently.

EVE: I swear we're living in a bad movie.

- Favorable: You discover his performance is raising funds for a shelter. Hell yeah. For once, the city didn't screw you.
- Unfavorable: He files a complaint using an incredibly long handwritten note. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD2 — The Pizza Philosopher (WEIRD)

A pizza guy wants to know if pineapple should be a felony.

JOHN: I'm not drunk enough for this.

- Favorable: The debate attracts customers, and he shares the day's extra earnings. You walk away grinning. Not bad for a day's work.
- Unfavorable: A furious food critic bans you from his imaginary pizza society. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD3 — The Invisible Hat (WEIRD)

A vendor says his hat makes you invisible. That's some premium bullshit.

JOHN: This city is fucking insane.

- Favorable: A theater director buys it as a prop and rewards the joke. John whistles. Eve just shakes her head.
- Unfavorable: It's a normal hat with no brim. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD4 — The Funeral for a Phone (WEIRD)

A kid's holding a funeral for a dead phone.

EVE: I swear we're living in a bad movie.

- Favorable: The family thanks you for helping recover important photos. Turns out there's a little gold in this pile of crap.
- Unfavorable: Everyone starts asking you to deliver a eulogy. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD5 — The Alien Hotline (WEIRD)

Some lunatic claims aliens picked him to run their hotline.

JOHN: I'm not drunk enough for this.

- Favorable: A science museum hires him as an eccentric presenter. Well, shit. That actually worked.
- Unfavorable: The hotline is his mother's landline. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD6 — The Competitive Napper (WEIRD)

A champion napper challenges John to a sleep-off.

JOHN: This city is fucking insane.

- Favorable: John wins without even trying, and Eve collects the prize. Hell yeah. For once, the city didn't screw you.
- Unfavorable: John snores so loudly that the judges declare a technical foul. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD7 — The Museum of Nothing (WEIRD)

A curator invites you to a museum full of absolutely fuck-all.

EVE: I swear we're living in a bad movie.

- Favorable: A critic loves the concept and pays for an interview. You walk away grinning. Not bad for a day's work.
- Unfavorable: The museum's only exhibit is a surprisingly expensive entrance ticket. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD8 — The Angry Weather Man (WEIRD)

The weather guy's pissed the whole town off and wants help apologizing.

JOHN: I'm not drunk enough for this.

- Favorable: His sincere apology goes viral and earns a sponsor. John whistles. Eve just shakes her head.
- Unfavorable: It rains during his speech about sunshine. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD9 — The World's Smallest Parade (WEIRD)

One dude. One tiny flag. One whole parade.

JOHN: This city is fucking insane.

- Favorable: A neighbor reveals he is celebrating recovery from a long illness. Turns out there's a little gold in this pile of crap.
- Unfavorable: He's practicing for a parade that was canceled last year. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD10 — The Accidental Wedding (WEIRD)

A wedding officiant mistakes John and Eve for the happy couple.

EVE: I swear we're living in a bad movie.

- Favorable: The real couple laughs and invites them to the reception. Well, shit. That actually worked.
- Unfavorable: The photographer has already printed the wrong names on the pictures. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD11 — The Singing Fridge (WEIRD)

A family's fridge is singing at night. They want answers.

JOHN: I'm not drunk enough for this.

- Favorable: A technician fixes a resonating fan and shares a reward. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The culprit is a musical birthday card on top of the fridge. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD12 — The Cow in the Lobby (WEIRD)

A cow's in a hotel lobby and refuses to check out.

JOHN: This city is fucking insane.

- Favorable: A farmer pays you for helping the staff reunite with her. You walk away grinning. Not bad for a day's work.
- Unfavorable: The hotel manager adds a grass-cleaning fee to your bill. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD13 — The Time Traveler (WEIRD)

A guy in old clothes claims he's from the future.

EVE: I swear we're living in a bad movie.

- Favorable: He's a historian who shares a fascinating forgotten story. John whistles. Eve just shakes her head.
- Unfavorable: He can't work out how to use a revolving door. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD14 — The Compliment Booth (WEIRD)

A man pays strangers for honest compliments. Good luck, pal.

JOHN: I'm not drunk enough for this.

- Favorable: His experiment helps a local charity and you win a small prize. Turns out there's a little gold in this pile of crap.
- Unfavorable: He rejects every compliment as insufficiently specific. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD15 — The Extremely Tiny Horse (WEIRD)

A hustler's selling rides on an invisible tiny horse.

JOHN: This city is fucking insane.

- Favorable: A children's theater hires his hilarious act. Well, shit. That actually worked.
- Unfavorable: His horse is a plush toy strapped to a broom. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK0 — The Fake Badge (RISK)

Some asshole flashes a dodgy badge and demands a fine. Cash. Now.

EVE: Watch this asshole.

- Favorable: A real officer confirms the badge is fake and thanks you. Turns out there's a little gold in this pile of crap.
- Unfavorable: The man's friend records a confrontation that attracts unwanted attention. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK1 — The Misplaced Briefcase (RISK)

A stranger grabs at your suitcase, claiming it's his.

JOHN: Everybody's tough till shit gets real.

- Favorable: A station attendant settles the dispute and finds the actual owner. Well, shit. That actually worked.
- Unfavorable: The guy is a decoy for a humiliating prank. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK2 — The Private Security Interview (RISK)

A recruiter promises a fat advance for a job that sounds too easy.

EVE: Don't let this clown play you.

- Favorable: A real manager exposes the fake recruiter and offers a smaller reward. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The recruiter disappears with your application fee. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK3 — The Wrong Rival (RISK)

A jumpy guy thinks John's related to his rival.

EVE: Watch this asshole.

- Favorable: A mutual friend resolves the confusion and offers a favor. You walk away grinning. Not bad for a day's work.
- Unfavorable: The rumor spreads anyway and damages your reputation. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK4 — The Street Challenge (RISK)

Some loudmouth calls Eve out in front of a crowd.

JOHN: Everybody's tough till shit gets real.

- Favorable: Eve outwits him and the audience cheers. John whistles. Eve just shakes her head.
- Unfavorable: The contest is rigged and the crowd laughs at the result. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK5 — The Bargain Car (RISK)

A seller's got a gorgeous car for practically nothing. Smells funny.

EVE: Don't let this clown play you.

- Favorable: A mechanic spots a harmless paperwork mix-up and negotiates a fair reward. Turns out there's a little gold in this pile of crap.
- Unfavorable: The car is a prop with no engine. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK6 — The Warehouse Warning (RISK)

A warehouse worker tells you to get the hell away from the building.

EVE: Watch this asshole.

- Favorable: He explains a genuine safety hazard and shares useful evidence. Well, shit. That actually worked.
- Unfavorable: He's guarding a surprise party and you ruin it. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK7 — The Unpaid Bill (RISK)

A restaurant boss claims you owe for a meal you never ate.

JOHN: Everybody's tough till shit gets real.

- Favorable: A receipt proves the mistake and the owner apologizes. Hell yeah. For once, the city didn't screw you.
- Unfavorable: A lookalike has been using John's name for free meals. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK8 — The Rival's Apology (RISK)

An old rival shows up with a gift and a peace offering. That's suspicious.

EVE: Don't let this clown play you.

- Favorable: The apology is genuine and the pair gain an unexpected ally. You walk away grinning. Not bad for a day's work.
- Unfavorable: The gift is a gag and the apology was staged for an audience. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK9 — The Broken Streetlight (RISK)

A bunch of people blame you for a smashed streetlight.

EVE: Watch this asshole.

- Favorable: A witness clears your name and throws you some cash for putting up with it. John whistles. Eve just shakes her head.
- Unfavorable: The real culprit has already left and you get stuck with a repair bill. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK10 — The Suspicious Package (RISK)

A delivery company wants you to sort out a weird package mix-up.

JOHN: Everybody's tough till shit gets real.

- Favorable: The package contains harmless equipment and the company pays a fee. Turns out there's a little gold in this pile of crap.
- Unfavorable: The box contains glitter that coats the entire car interior. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK11 — The Silent Auction (RISK)

An auctioneer offers a sealed mystery lot. Won't say what's in it.

EVE: Don't let this clown play you.

- Favorable: The charity provides an independently verified valuable collectible. Well, shit. That actually worked.
- Unfavorable: The prize is an ugly painting of a sad potato. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK12 — The Missing Fuel (RISK)

Some driver reckons you drained his tank while he slept.

EVE: Watch this asshole.

- Favorable: A mechanic finds a leak and pays for your help alerting him. Hell yeah. For once, the city didn't screw you.
- Unfavorable: He blames you despite admitting he never filled the tank. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK13 — The Broken Trophy (RISK)

A club boss says you broke his precious trophy.

JOHN: Everybody's tough till shit gets real.

- Favorable: Security footage proves a cat knocked it off the shelf. You walk away grinning. Not bad for a day's work.
- Unfavorable: The cat is his favorite pet, so he still insists on blaming you. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK14 — The Midnight Debt (RISK)

A stranger claims Eve's family owes him some ancient debt.

EVE: Don't let this clown play you.

- Favorable: An old document proves the debt was settled years ago. John whistles. Eve just shakes her head.
- Unfavorable: The claimant is a petty grifter who spreads a damaging rumor. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK15 — The Red Envelope (RISK)

An envelope arrives for the wrong crew. Your name ain't on it.

EVE: Watch this asshole.

- Favorable: A local mediator recognizes the error and arranges a peaceful resolution. Turns out there's a little gold in this pile of crap.
- Unfavorable: The envelope contains a birthday invitation that everyone misreads as a threat. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP16 — Flooded Basement (HELP)

A house is flooding. The owner begs you to grab the stuff that matters.

EVE: Don't be an asshole. Hear 'em out.

- Favorable: A rescued photo album contains a signed picture from a famous musician. The family shares a reward. Well, shit. That actually worked.
- Unfavorable: A box marked IMPORTANT contains thirty years of expired coupons. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP17 — Bird With a Receipt (HELP)

A bird just jacked a shopkeeper's receipt. Nature's little criminal.

JOHN: What's the catch? There's always a catch.

- Favorable: The receipt was needed for a refund; the shopkeeper rewards its recovery. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The bird shreds it and starts building a nest in your car. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP18 — Broken Sign (HELP)

A sign painter's sweating through his shirt. Inspector's coming.

JOHN: Ain't our problem. Or is it?

- Favorable: A damn grateful shop owner introduces a trustworthy business partner. You walk away grinning. Not bad for a day's work.
- Unfavorable: The sign now advertises fresh car repairs and used bread. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP19 — Last Flower (HELP)

A flower seller has one bunch left and a train to catch.

EVE: Don't be an asshole. Hear 'em out.

- Favorable: Its buyer is a lonely retiree who later sends a generous gift. John whistles. Eve just shakes her head.
- Unfavorable: The flowers trigger a sneeze attack across the platform. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP20 — Lost Hearing Aid (HELP)

An old sailor's lost his hearing aid. At least that's what he's yelling.

JOHN: What's the catch? There's always a catch.

- Favorable: He shares a forgotten harbor union story and throws you some cash for putting up with it. Turns out there's a little gold in this pile of crap.
- Unfavorable: The device was in his other ear all along. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP21 — Empty Fridge (HELP)

A neighbor's got bags of groceries and a mountain of stairs.

JOHN: Ain't our problem. Or is it?

- Favorable: Her daughter is a mechanic who remembers your kindness. Well, shit. That actually worked.
- Unfavorable: The apartment is on the ninth floor and the lift is broken. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP22 — Abandoned Aquarium (HELP)

Some pet shop guy needs a hand moving a huge-ass fish tank.

EVE: Don't be an asshole. Hear 'em out.

- Favorable: A collector offers you a legitimate aquarium venture. Hell yeah. For once, the city didn't screw you.
- Unfavorable: A fish splashes John and he drops his sandwich. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP23 — Hospital Guitar (HELP)

A hospital volunteer snaps a guitar string before a show.

JOHN: What's the catch? There's always a catch.

- Favorable: The patients applaud Eve's performance and a donor thanks you. You walk away grinning. Not bad for a day's work.
- Unfavorable: John's singing sends everyone looking for the television remote. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### HELP24 — Suitcase Staircase (HELP)

Eight suitcases. One traveler. No damn idea how to move them.

JOHN: Ain't our problem. Or is it?

- Favorable: She shares a reward and a useful contact. John whistles. Eve just shakes her head.
- Unfavorable: Every suitcase is filled with rocks for a geology convention. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE16 — Wrong Text Thread (ROMANCE)

A filthy-looking text pops up on the shared phone.

JOHN: This is gonna end badly, ain't it?

- Favorable: The contact was asking about a theatrical costume fitting. John whistles. Eve just shakes her head.
- Unfavorable: John's deleted reply looks worse than the original message. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE17 — Ring Shop (ROMANCE)

A jeweler asks Eve about a ring for somebody else. John hears every word.

EVE: You got something you wanna tell me?

- Favorable: A friend commissioned the ring for their own partner. Turns out there's a little gold in this pile of crap.
- Unfavorable: A rival tells John that Eve is planning a secret wedding. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE18 — Karaoke Confession (ROMANCE)

A stranger sings a love song straight at John. Awkward as hell.

EVE: Don't make me regret trusting you.

- Favorable: It was meant for another John; the band buys you drinks. Well, shit. That actually worked.
- Unfavorable: The guy insists John promised a private duet. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE19 — Anonymous Tip (ROMANCE)

The bartender says Eve met somebody at midnight.

JOHN: This is gonna end badly, ain't it?

- Favorable: She was speaking to a witness about Meridian. Hell yeah. For once, the city didn't screw you.
- Unfavorable: John confronts her before checking and damages their relationship. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE20 — Holiday Couple (ROMANCE)

A tourist wants you to pose as their lover. It's just a photo, right?

EVE: You got something you wanna tell me?

- Favorable: The harmless staged photograph wins a photography contest. You walk away grinning. Not bad for a day's work.
- Unfavorable: The picture gets reposted as proof of a scandal. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE21 — Gift Receipt (ROMANCE)

John finds a pricey receipt in Eve's coat. No gift in sight.

EVE: Don't make me regret trusting you.

- Favorable: Eve bought the gift for a charity auction. John whistles. Eve just shakes her head.
- Unfavorable: She was trying to surprise John, but the accusation ruins the evening. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE22 — Rival's Invitation (ROMANCE)

A rival invites John to a fancy night out. Eve ain't invited.

JOHN: This is gonna end badly, ain't it?

- Favorable: John brings Eve and the rival admits it was a loyalty test. Turns out there's a little gold in this pile of crap.
- Unfavorable: The invitation is a setup intended to divide the partnership. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE23 — Dance Floor Stranger (ROMANCE)

A stranger grabs Eve's hand in the middle of a packed dance floor.

EVE: You got something you wanna tell me?

- Favorable: It's her long-lost school friend who introduces a new ally. Well, shit. That actually worked.
- Unfavorable: A jealous argument ends the night early. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### ROMANCE24 — Unsent Letter (ROMANCE)

An old love letter slides out of John's glovebox. Shit.

EVE: Don't make me regret trusting you.

- Favorable: It's an old letter he never sent. Honesty brings closure. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The letter was written recently enough to raise a difficult question. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY16 — Impossible Rainbow (MYSTERY)

A rainbow hangs over the road. At night. What the actual fuck?

EVE: Either we're rich or we're idiots.

- Favorable: A researcher confirms a rare moonbow and buys the picture. John whistles. Eve just shakes her head.
- Unfavorable: It's light from a sprinkler beside a club. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY17 — Harbor Monster (MYSTERY)

Something enormous rolls under a fishing boat.

JOHN: I didn't sign up for this X-Files shit.

- Favorable: A scientist confirms an unusual marine animal and rewards the report. Turns out there's a little gold in this pile of crap.
- Unfavorable: A discarded inflatable crocodile is caught in the current. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY18 — Whispering Billboard (MYSTERY)

A billboard says your name. Twice.

JOHN: What the actual fuck?

- Favorable: A directional speaker plays a test broadcast with an important clue. Well, shit. That actually worked.
- Unfavorable: A marketing stunt reads names from a volunteer list. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY19 — Unfinished Portrait (MYSTERY)

A painting in an antique shop looks exactly like Eve. That's unsettling.

EVE: Either we're rich or we're idiots.

- Favorable: It depicts a distant relative and a historian wants the story. Hell yeah. For once, the city didn't screw you.
- Unfavorable: A student used her photo from a public event. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY20 — Train That Never Stops (MYSTERY)

A ghost train supposedly rolls through the old tracks every damn night.

JOHN: I didn't sign up for this X-Files shit.

- Favorable: You discover a restored rail vehicle and its preservation society. You walk away grinning. Not bad for a day's work.
- Unfavorable: The noise comes from a factory fan. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY21 — Blue Door (MYSTERY)

A blue door stands in the desert. No house. Just a door.

JOHN: What the actual fuck?

- Favorable: A surveyor confirms it marks an abandoned historic settlement. John whistles. Eve just shakes her head.
- Unfavorable: It's a prop from a shampoo advertisement. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY22 — Missing Shadow (MYSTERY)

A street performer ain't casting a shadow.

EVE: Either we're rich or we're idiots.

- Favorable: A lighting technician reveals an ingenious optical experiment. Turns out there's a little gold in this pile of crap.
- Unfavorable: A black mat conceals the shadow. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY23 — Coded Postcard (MYSTERY)

A postcard covered in weird symbols lands in your hands.

JOHN: I didn't sign up for this X-Files shit.

- Favorable: It leads to a museum's treasure hunt and a real prize. Well, shit. That actually worked.
- Unfavorable: It's a toddler's drawing of a confused dinosaur. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MYSTERY24 — Last Lighthouse Keeper (MYSTERY)

An abandoned lighthouse flashes a signal. Nobody's supposed to be inside.

JOHN: What the actual fuck?

- Favorable: A volunteer reveals a fascinating forgotten archive. Hell yeah. For once, the city didn't screw you.
- Unfavorable: A photographer is testing equipment. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY16 — Alpaca Fund (MONEY)

An alpaca millionaire wants you to buy a stake in his herd.

JOHN: Show me the money, not the bullshit.

- Favorable: A real farmer offers a small transparent deal. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The herd consists of two stuffed toys. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY17 — Rare Water Fund (MONEY)

A salesman calls bottled water limited edition. He's serious.

EVE: Your cash, your funeral.

- Favorable: A designer buys the label for a satire campaign. You walk away grinning. Not bad for a day's work.
- Unfavorable: The bottles were refilled from a tap. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY18 — Celebrity Signature (MONEY)

A guy wants you to invest in a stack of celebrity signatures.

EVE: If it sounds too good, it probably smells like shit.

- Favorable: An authenticator finds one genuine piece. John whistles. Eve just shakes her head.
- Unfavorable: Every signature came from the same bored assistant. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY19 — Robot Butler Fund (MONEY)

Some inventor's selling the dream of a robot butler.

JOHN: Show me the money, not the bullshit.

- Favorable: A workshop pays for a useful component design. Turns out there's a little gold in this pile of crap.
- Unfavorable: The robot is a vacuum with a cardboard face. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY20 — Golf Course Without Grass (MONEY)

Desert golf course. No grass. Memberships on sale today.

EVE: Your cash, your funeral.

- Favorable: A sports group offers a fair alternative investment. Well, shit. That actually worked.
- Unfavorable: The course is nine holes dug in a vacant lot. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY21 — Mystery Subscription (MONEY)

A luxury subscription, says the brochure. For what? Won't say.

EVE: If it sounds too good, it probably smells like shit.

- Favorable: A real delivery company buys a useful part of the idea. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The subscription delivers emails asking for more money. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY22 — Fountain of Youth (MONEY)

A promoter claims he's found the fountain of youth. Bring your wallet.

JOHN: Show me the money, not the bullshit.

- Favorable: A genuine spa offers a modest partnership. You walk away grinning. Not bad for a day's work.
- Unfavorable: The spring is a garden hose behind a motel. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY23 — Guaranteed Film Hit (MONEY)

A producer swears his movie's the next blockbuster. Where's the script?

EVE: Your cash, your funeral.

- Favorable: An independent producer verifies a smaller promising film. John whistles. Eve just shakes her head.
- Unfavorable: The star is his cousin and the script is one page. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### MONEY24 — Digital Island (MONEY)

Some dude's selling an island that exists on a computer.

EVE: If it sounds too good, it probably smells like shit.

- Favorable: A game studio buys the artwork behind the idea. Turns out there's a little gold in this pile of crap.
- Unfavorable: You receive a low-resolution picture of a palm tree. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE16 — Rolling Tire (CHASE)

A tire rolls through the market. People scatter.

EVE: Why the hell are we chasing this?

- Favorable: The owner retrieves it and rewards you. Hell yeah. For once, the city didn't screw you.
- Unfavorable: It lands perfectly around a statue's neck. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE17 — Runaway Stroller (CHASE)

An empty stroller rolls downhill. Nobody's holding it.

JOHN: Well, that's a new one.

- Favorable: A parent retrieves their belongings and thanks you. You walk away grinning. Not bad for a day's work.
- Unfavorable: It's filled with watermelons that scatter everywhere. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE18 — Escaping Parrot (CHASE)

A parrot escapes, screaming somebody's phone number.

JOHN: Move, move, move!

- Favorable: The owner is reunited with the bird and offers a reward. John whistles. Eve just shakes her head.
- Unfavorable: It lands in a tree and repeats John's complaints. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE19 — Hat Shop Sprint (CHASE)

A hat flies out of a shop. The customer takes off after it.

EVE: Why the hell are we chasing this?

- Favorable: A designer rewards you for recovering a unique sample. Turns out there's a little gold in this pile of crap.
- Unfavorable: The hat lands on a mannequin and everyone applauds it. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE20 — Newspaper Cart (CHASE)

A newspaper cart gets caught by the wind and makes a break for it.

JOHN: Well, that's a new one.

- Favorable: A vendor pays you for returning the stock. Well, shit. That actually worked.
- Unfavorable: The headlines scatter and announce your arrival across town. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE21 — Wandering Robot (CHASE)

A delivery robot abandons its route and heads for the beach.

JOHN: Move, move, move!

- Favorable: A technician retrieves it and rewards you. Hell yeah. For once, the city didn't screw you.
- Unfavorable: It insists on delivering sandwiches to a seagull. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE22 — Escaping Kite (CHASE)

A giant kite gets loose. A kid's losing their mind.

EVE: Why the hell are we chasing this?

- Favorable: The recovered kite wins a festival prize and its owner shares the cash. You walk away grinning. Not bad for a day's work.
- Unfavorable: It wraps around a weather vane like a scarf. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE23 — Lost Trombone (CHASE)

A bus pulls away with a musician's trombone inside.

JOHN: Well, that's a new one.

- Favorable: The instrument returns before the evening show. John whistles. Eve just shakes her head.
- Unfavorable: The case contains a folding chair. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CHASE24 — Runaway Mannequin (CHASE)

A mannequin on a wheeled stand rolls off like it's late for work.

JOHN: Move, move, move!

- Favorable: A shop owner pays for help recovering it. Turns out there's a little gold in this pile of crap.
- Unfavorable: A newspaper mistakes it for a protester. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE16 — Carbon Copies (CLUE)

A clerk digs up old carbon copies of city paperwork.

JOHN: Who's paying who?

- Favorable: One proves a public payment was made twice. Well, shit. That actually worked.
- Unfavorable: The supposed duplicate is a canceled draft. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE17 — Rusted Filing Cabinet (CLUE)

A salvage guy finds a rusty cabinet full of forgotten files.

EVE: Don't take a damn thing at face value.

- Favorable: A dated contract links it to Meridian. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The cabinet contains hundreds of lunch menus. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE18 — Former Receptionist (CLUE)

A receptionist remembers a visitor nobody wants to mention.

EVE: Every bastard leaves a paper trail.

- Favorable: Her diary corroborates a witness. You walk away grinning. Not bad for a day's work.
- Unfavorable: The visitor was a television actor rehearsing. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE19 — Charity Ledger (CLUE)

A volunteer spots money missing from a charity's books.

JOHN: Who's paying who?

- Favorable: An audit exposes a missing donation. John whistles. Eve just shakes her head.
- Unfavorable: It's a typo in a public report. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE20 — Signed Menu (CLUE)

A diner owner remembers a suit who signed a menu years ago.

EVE: Don't take a damn thing at face value.

- Favorable: A dated signature contradicts a claimed timeline. Turns out there's a little gold in this pile of crap.
- Unfavorable: The signature belongs to a local impersonator. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE21 — Old Keycard (CLUE)

An old contractor's got a keycard and a story.

EVE: Every bastard leaves a paper trail.

- Favorable: He provides a verified employment record. Well, shit. That actually worked.
- Unfavorable: The card is from a hotel loyalty program. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE22 — School Yearbook (CLUE)

A teacher shows you a yearbook with two very familiar faces.

JOHN: Who's paying who?

- Favorable: A photograph reveals their earlier partnership. Hell yeah. For once, the city didn't screw you.
- Unfavorable: They were standing together for a school play. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE23 — Lost Archive Reel (CLUE)

A filmmaker digs up an unmarked reel of old footage.

EVE: Don't take a damn thing at face value.

- Favorable: It corroborates a public demonstration. You walk away grinning. Not bad for a day's work.
- Unfavorable: It's a home movie of an embarrassing barbecue. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### CLUE24 — Missing Meeting Minute (CLUE)

An organizer's got meeting minutes with a page missing.

EVE: Every bastard leaves a paper trail.

- Favorable: A second copy clarifies an important decision. John whistles. Eve just shakes her head.
- Unfavorable: The missing page lists refreshments. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD16 — World Record Sneeze (WEIRD)

A guy claims he can sneeze louder than your car horn.

EVE: I swear we're living in a bad movie.

- Favorable: A radio host sponsors a comedy performance. Hell yeah. For once, the city didn't screw you.
- Unfavorable: He can't sneeze on demand and blames humidity. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD17 — Philosophical Parking Attendant (WEIRD)

A parking attendant won't take your money till you explain happiness.

JOHN: I'm not drunk enough for this.

- Favorable: Your answer inspires an artist who pays for the quote. You walk away grinning. Not bad for a day's work.
- Unfavorable: He keeps asking until your parking fee doubles. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD18 — Amateur Detective Club (WEIRD)

Three retirees think they've cracked the case of a missing biscuit.

JOHN: This city is fucking insane.

- Favorable: Their attention to detail exposes a genuine bakery mix-up. John whistles. Eve just shakes her head.
- Unfavorable: The biscuit was in the president's pocket. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD19 — Musical Trash Bin (WEIRD)

A trash can plays dramatic music every time somebody opens it.

EVE: I swear we're living in a bad movie.

- Favorable: An inventor wins a prize for the prototype. Turns out there's a little gold in this pile of crap.
- Unfavorable: The batteries die during the presentation. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD20 — Man Who Married a Lamp (WEIRD)

A performer is marrying a damn floor lamp.

JOHN: I'm not drunk enough for this.

- Favorable: The performance raises funds for a theater. Well, shit. That actually worked.
- Unfavorable: The lamp falls over during the vows. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD21 — Silent Podcast (WEIRD)

A podcast host wants you on his show. No talking allowed.

JOHN: This city is fucking insane.

- Favorable: An arts festival buys the concept. Hell yeah. For once, the city didn't screw you.
- Unfavorable: Nobody can tell if the recorder is working. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD22 — World's Slowest Race (WEIRD)

A group challenges John to the world's slowest race.

EVE: I swear we're living in a bad movie.

- Favorable: John wins by misunderstanding the rules perfectly. You walk away grinning. Not bad for a day's work.
- Unfavorable: Everyone finishes before the judge is ready. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD23 — Upside-Down Museum (WEIRD)

A museum insists you look at everything upside down.

JOHN: I'm not drunk enough for this.

- Favorable: A school books an educational visit after your feedback. John whistles. Eve just shakes her head.
- Unfavorable: John becomes dizzy and buys the wrong souvenir. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### WEIRD24 — Human Alarm Clock (WEIRD)

A guy's business model is screaming outside people's windows at dawn.

JOHN: This city is fucking insane.

- Favorable: A theater hires him for a morning show. Turns out there's a little gold in this pile of crap.
- Unfavorable: The entire street files a noise complaint. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK16 — Missing Parking Ticket (RISK)

A guy wants payment for a parking ticket you ain't seen.

JOHN: Everybody's tough till shit gets real.

- Favorable: An attendant confirms the error and clears the charge. Well, shit. That actually worked.
- Unfavorable: He mistook your car for another vehicle. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK17 — Fake Repair Invoice (RISK)

A visitor says he fixed your car. You never asked him to.

EVE: Don't let this clown play you.

- Favorable: The garage owner exposes the invoice. Hell yeah. For once, the city didn't screw you.
- Unfavorable: He leaves useless paperwork on the windshield. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK18 — Unclaimed Contest Prize (RISK)

A contest host wants a fee before handing over your winnings.

EVE: Watch this asshole.

- Favorable: The sponsor confirms the prize was real but the fee wasn't. You walk away grinning. Not bad for a day's work.
- Unfavorable: The prize is a coupon for a closed restaurant. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK19 — Missing Delivery Badge (RISK)

A courier accuses Eve of stealing his badge. In public.

JOHN: Everybody's tough till shit gets real.

- Favorable: Security returns it and clears the misunderstanding. John whistles. Eve just shakes her head.
- Unfavorable: He finds it in his pocket after a public argument. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK20 — Misprinted Warning (RISK)

A poster seems to call John out for something he didn't do.

EVE: Don't let this clown play you.

- Favorable: A printer admits a mistake and pays for the inconvenience. Turns out there's a little gold in this pile of crap.
- Unfavorable: The poster becomes a meme before correction. Another glorious disaster. Welcome to Harbor County.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK21 — Borrowed Toolbox (RISK)

A mechanic says somebody used your name to borrow his tools.

EVE: Watch this asshole.

- Favorable: A former customer returns the tools. Well, shit. That actually worked.
- Unfavorable: The borrower is another John with the same surname. The city wins this round, asshole.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK22 — Suspicious Auctioneer (RISK)

An auctioneer pressures you into buying a dodgy collectible.

JOHN: Everybody's tough till shit gets real.

- Favorable: An appraiser exposes a misleading description. Hell yeah. For once, the city didn't screw you.
- Unfavorable: The item is an ordinary kitchen spoon. Well, fuck.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK23 — Angry Photographer (RISK)

A photographer demands money because your face is in his picture.

EVE: Don't let this clown play you.

- Favorable: A festival organizer resolves the dispute. You walk away grinning. Not bad for a day's work.
- Unfavorable: The photo is blurry and only your shoes are visible. You should've known this was too damn easy.
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.

### RISK24 — Counterfeit Trophy (RISK)

A promoter's selling supposedly official championship trophies. Look cheap as hell.

EVE: Watch this asshole.

- Favorable: A sports club verifies the legitimate award and thanks you. John whistles. Eve just shakes her head.
- Unfavorable: The trophy is a spray-painted plastic cup. John stares. Eve: 'You cannot be serious.'
- Exit: leave encounter; gains XP and relevant skill. Romance exit may change bond.


## Additional side activities and investments

Regular side activities use the existing city job economy and may trigger encounters. Investments mature after their stated number of days, with the following outcomes; unsuccessful high-risk offers can return zero. 

| Asset | Cost | Days | Success chance | Success return | Failure return |
|---|---:|---:|---:|---:|---:|
| Bayfront repair co-op | 1200 | 3 | 83% | 1704 | 420 |
| Old Town food stalls | 650 | 2 | 77% | 975 | 227 |
| Independent film studio | 2400 | 4 | 53% | 5760 | 840 |
| Nightlife venue shares | 6500 | 5 | 66% | 12025 | 2275 |
| Salt Flats solar co-op | 4200 | 6 | 75% | 6930 | 1470 |
| Royal spoon club | 550 | 2 | 12% | 2310 | 0 |
| Luxury bottled air | 1900 | 3 | 15% | 10260 | 0 |
| Moon Million token | 3200 | 3 | 20% | 19200 | 0 |
| Invisible Resort Holdings | 8500 | 5 | 8% | 59500 | 0 |

## QA summary

- All 60 main choices are catalogued; 81 non-finale resolution tests and 14 targeted finale tests executed.
- 2824 encounter terminal path executions; 2214 distinct fixture outcome rows across eight CSVs.
- 200 unique encounters; 58 additional SFX keys; 20 three-minute tracks.
- Mocked DOM and storage: no errors in these tests. This does not prove all combinations of open-world history, RNG and stats, or real-device visual/audio quality.
- Additional regression: 180 complete campaigns (3600 main decisions), pending result save restored successfully, six HUD cells and menu open/close passed in mocked DOM.
