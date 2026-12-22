/* ════════════════════════════════════════════════════════════════
   SZENEN & EINSTELLUNGEN
   Das ist die einzige Datei, die du bearbeiten musst.
   ════════════════════════════════════════════════════════════════ */

window.KALENDER = {

  // Jahr des Kalenders. Türchen n öffnet sich am n. Dezember (deutsche Zeit).
  jahr: 2026,

  // VORSCHAU: true  → Testmodus, alle Türchen lassen sich öffnen und
  //                   oben erscheint eine Leiste zum Simulieren eines Datums.
  //           false → echter Betrieb mit Datumssperre.
  // Steht automatisch auf true, wenn die Seite lokal läuft (localhost),
  // und auf false auf der echten Seite (GitHub Pages).
  vorschau: ["localhost", "127.0.0.1"].includes(location.hostname),

  // PAPIER (nur Version 1, Eismeer): Was bleibt von einem geöffneten Türchen?
  //   true  → Das Loch zeigt dauerhaft Papier mit der braunen Zahl, die Klappe
  //           bleibt als schmaler Papierstreifen stehen. Am 24. Dezember ist
  //           das Bild dann fast ganz mit Papier bedeckt.
  //   false → Das Papier erscheint nur beim Öffnen. Nach dem Schließen der Szene
  //           verblasst es, und vom Türchen bleibt nur eine feine gestrichelte
  //           Linie mit blasser Zahl – die Szene bleibt ganz frei.
  // (Im Vorschau-Modus lässt sich das unten in der Leiste live umschalten.)
  papierBleibt: false,

  // Name des Dampfboots (erscheint auf beiden Versionen).
  schiff: "S.S. Albatros",

  // Ziel der Reise (erscheint auf der Seekarte in Version 2).
  ziel: "Deception Island",

  // Tag 24: Rätsel-Auflösung
  tag24: {
    // Optional: Adresse eines Formulardienstes (z. B. https://formspree.io/f/xxxx).
    // Leer lassen = die Antwort wird nur im Browser gespeichert.
    formularAdresse: "https://formspree.io/f/xvkrvkea",

    // SHA-256-Hash des Passworts für die Navigationsleiste (öffnet Auflösung und Buch).
    // Aktuell: "polarstern" (Groß-/Kleinschreibung egal).
    codewortHash: "9855483da3d6768e38a08e7f55648bb9c25e5fc566d1c9ef60f543d5cc932c54",

    // Bild unter der Auflösung (Dateiname oder Adresse).
    // Leer lassen = Platzhalter.
    teaserBild: "",

    // Die Auflösung. Öffnet sich erst mit dem Passwort in der Navigationsleiste.
    // shortcut: steht lesbar im Quelltext, verschlüsseln falls jemand dort nachsieht.
    aufloesung: {
      titel: "The Reveal",
      audio: "szenen/audio/25-reveal.mp3",
      text: `
"I believe it happened like this…"

The Inspector didn't finish. He got up and put the kettle on first. He was sixty, and he had been a policeman on those islands for most of it. The Constable was twenty-four. In two years he had seen a stolen boat and a great many sheep.

On the table lay twenty-three statements, in piles. Beside them lay what they had taken off the ship. A logbook. A black notebook. A big spanner. A small gun. A man's handkerchief, folded.

"Start with the time," the Inspector said. "Everybody on that ship had an opinion about the time."

---

"Ten to midnight," the Constable said. "That's the doctor."

"And the watch?"

"Twenty past six. But anyone can set a watch. The doctor said so himself. It's the oldest trick in the book."

"It is. That's why nobody believed it. It was telling the truth the whole time." The Inspector put two cups down. "What did the cook see when they lifted him?"

The Constable found the page. "The deck was dry. Under him. Ten inches of snow all round, and dry wood underneath, the shape of a man."

"And when did it start to snow?"

He pulled the logbook over. "Eighteen hundred. *Light snow, steady.*"

"So if he goes down at ten o'clock, he goes down on four hours of snow. He didn't. He went down when it had hardly begun. And he never moved again, not an inch, or there'd be snow under him somewhere."

"And the Captain had his fingers on that wrist at twenty-five past six."

"Yes. Three witnesses, and one of them's a floor. Robert Ashby died at twenty past six, while they were serving the soup."

The Constable wrote it down. Then he stopped.

"Then the doctor's lying."

"The doctor's lying," the Inspector said. "Leave him there a minute. He'll keep. Who was at dinner?"

---

"Mr. Rhodes and Dr. Bosch."

"In the same room, at the same table, from the gong. They can't stand each other, and each of them is the other one's alibi. Dr. Bosch left before the tart. By then Ashby was dead."

"I had Dr. Bosch down for it," the Constable said. "The powders."

"Go on."

"He's a chemist. He told us he took one powder from the infirmary. The doctor's ledger was a few short. At five o'clock he buys Mr. Ashby a whisky. The girl clears two glasses, and one has a white ring in the bottom, like milk. Ten minutes later Mr. Ashby's blinking at the engineer as if he's falling asleep on his feet." He was quite pink. "I thought he'd drugged him."

"So did I, for about an hour. It's good. But there's no powder on earth that works in ten minutes. And who drinks whisky, of those two?"

The Constable thought. "Mr. Ashby. Dr. Bosch has soda water. The girl poured it for him."

"So whose glass had the powder in it?"

"Oh," said the Constable.

"His own. He hadn't slept since he gave the case away. He'd been taking those powders himself, and he was ashamed of it, so he told us one. He bought that whisky to beg for his diamonds, and when it came to it he was too proud to open his mouth. The hospital rang at noon. There was nothing in Robert Ashby but drink. His flask was empty. He'd emptied it."

"And then Dr. Bosch stops sleeping altogether. Coffee, and tablets."

"Because by then he'd let it slip to Rhodes that there's no safe in New Jersey. Nothing on paper. It's all in his head. He knew what that made his head worth. That's what the gun was for, too. He was never dangerous. He was frightened."

---

"Rhodes knew Mr. Ashby had the case," the Constable said. "It's in the notebook. *R. at the window above the stern. He knows.*"

"He knew from the start. Ashby put the screws on Dr. Bosch at the stern rail, and somebody's cigar smoke came down on the wind. There's a window up there, in the library. Everyone forgets about it. Rhodes told the girl so himself. He heard the whole thing. And on the last evening he stood there again, and watched Ashby put the case in the end locker."

"And he did nothing?"

"Why would he? He'd changed the lock on that saloon before they ever sailed. He's a man who takes his time. He wanted those stones gone. Now he had them in a wooden box, two steps from the sea, and he could pick his night. He told them the truth, sitting there in the snow. Ashby had what he wanted destroyed. He'd no need to kill anybody for it."

"He tried to kill Dr. Bosch."

"He did, in front of the cook, and then he offered the Captain twenty thousand dollars to forget it. He'll answer for that. He's never been asked to answer for anything before. I'm looking forward to it."

---

The kettle boiled. The Inspector made the tea and brought it over.

"The cook," said the Constable. "He says he was in the stores. Then he says the engineer was with him. Then she says, *If Martin says so.*"

"He carried in the soup at the time that counts. Rhodes saw him do it. Afterwards he went looking for Sabrina, all over the ship, because it was the day his brother died and he wanted to tell her the boy's name. He couldn't find her, and he didn't care to tell the Captain that. So he said *stores*. And when he'd had time to think, he gave her an alibi, because he was afraid she'd need one."

"There was oil on his jacket. A thumbprint. The doctor thought they were in it together."

"They are in it together. It's called courting. The whole crew knew, and was too polite to tell us."

The Constable put his hand on the spanner. "And this? The engineer's lost it, the cook's got it. It's got something dark on the jaws, and Mr. Ashby has a broken skull."

"I asked him about that. He looked at me as if I were simple. The bolt on that cold room jumps in a swell. The first night, the door swung open, and there was Mr. Ashby. So he went and got the heaviest thing on the ship and jammed it shut, so it wouldn't happen again when one of the women was in the galley. I had it looked at. It's oil and rust."

"He could have told the engineer."

"He could have told somebody. He's not a talker."

---

"She's the one I can't clear," the Constable said. "Sabrina. Nothing in her log for three and a half hours. Her coat's soaking wet. She walks straight to the body next morning, and she won't tell us where she was. She won't even tell *him*."

"She walked straight to it because Ashby had asked her where on that ship nobody goes. She told him. The lockers, she said, and the boat deck. He went straight up and used the lockers. She's been carrying that about with her ever since. She thinks she sent him there."

"Well," said the Constable. "She did."

"She did. She told a man where to find a quiet place. What he did with it was up to him."

"And where was *she*?"

"There are two places in that answer," the Inspector said. "He used one."

The Constable looked at him.

"Now find me the cook, the last morning. The boats."

He turned the pages. "Third boat, starboard side. The canvas was unlaced. There was a handprint on it. Black. Oil." He looked up. "Somebody'd climbed in."

"Somebody with engine oil on her hands, who'd grown up in and out of her father's fishing boat. She'd had a man's hands on her that evening, and she couldn't say it to anyone. She went up to the galley and couldn't say it there either. So she went where nobody goes, and got in under a cover, and pulled it down after her."

"You don't know that."

"She hasn't told me, and I don't think she's going to. But somebody heard her."

He took up Mrs. Ashby's pile and found the line without looking for it.

"*Somewhere along the row, canvas moved on one of the boats. The wind, I thought.*"

The Constable said nothing for a while.

"They were both up there," he said.

"A few yards apart. One of them crying, and the other one holding her breath until she'd stopped. Mrs. Ashby has no idea what she heard. That's why I believe it. If she'd known it was worth something, she'd have told us properly. And neither of them was at the stern."

"Neither of them knows she's got an alibi."

"No. I thought I might tell them."

---

"Mrs. Ashby lied to us, though," the Constable said. "She lied about the deck. She lied to the Captain about the notebook. She says she never opened it till the day before they landed. That same night she tells the girl it was *yesterday*. And two nights before that, there's a light under her door, and a page turning."

"Good. I wondered if you'd catch that."

"So she'd been reading it all along."

"Every night, I should think. She'd known for days that he'd lost his position. She couldn't bring herself to say so. She was ashamed of having believed him. Look at what she crossed out. The first place is the sacking, and a party, and some woman. She'd sooner be suspected of murder than have that read out."

"And the other place? Opposite the last page. She told us about one, and there are two."

"What had she seen, that evening before dinner, that wasn't hers to tell?"

The Constable went back through the piles. It took him some time.

"The engine room," he said. "The hem of a dress, in the doorway. That was her. She saw him with Sabrina." He put the page down. "He'd written it down. She crossed it out so we wouldn't read Sabrina's name."

"She'd every reason to hate that girl, and she did her a kindness and got herself suspected for it. And it was her in the crew corridor, two nights before. The girl smelt flowers and thought it was the ship. Mrs. Ashby wears lilies."

"So she knew about both of them. She'd a better reason than anyone."

"She had. And at twenty past six she was up on the boat deck with her face in her hands. We don't only have her word for that. We've got a witness who met her coming down the stairs, with the snow still in her hair, and watched her go to her cabin, and heard the door shut."

"Who?"

"We'll come to her," the Inspector said.

---

He drank some of his tea.

"The Captain, now. You've just had him in that chair."

"He's a thief," the Constable said. He sounded sorry about it.

"He is. The bank, the cards, and a little house with a porch. He told us all of it, and he told us straight. The torch at eleven o'clock was him as well. He went back to see if the man had got up."

"Could he have? Got up?"

"No. The hospital says he'd have known nothing after he hit the deck. He was gone in a minute, perhaps two. There was nothing the Captain could have done for him." He turned his cup on the table. "Somebody should tell the Captain that. It won't get him off. But he should know it."

He pulled the pile across.

"He heard a knock when he'd got the case under his arm. Read me that."

"*One knock. Wood on wood. Down at deck level, near the lockers. As if whatever made it had stopped itself.*" The Constable frowned. "He says he's looked for that block ever since."

"He's been playing chess with it."

It was very quiet in the room.

"The stick," said the Constable.

---

"The doctor was there," the Inspector said. "He was there before the Captain, and he was still there when the Captain left, behind the lockers, keeping still. He can't run. It's the first thing anybody tells you about him. So when he heard somebody coming, he hid. And he saw the captain of the ship close the lid on that case and walk off with it."

"So he knew. All that time."

"They both knew. The Captain knew the doctor was lying about the time. The doctor knew how the Captain knew. And they sat across a chessboard from each other, and neither of them could say a word without hanging himself."

"*My cane was wet to the handle*," the Constable read. "He says he went aft. Then he says he was back in the infirmary. There's nothing in between."

"He remembers the first snowflakes on the rail. He remembers the deck was still black. That isn't ten o'clock, is it? He told us himself, and never noticed."

The Constable sat up straight.

"Then it was him. He loves the girl. He followed them. He saw them together, and when she'd gone…"

"That's what I'd have said. Until this."

The Inspector unfolded the handkerchief. It was a good one, white, with *R.A.* in the corner in blue thread.

"Mrs. Ashby ironed it," he said. "Her husband always carried one. When the cook went through his pockets, it wasn't there. It was in the doctor's jacket this morning, on the inside. The Captain had seen him wiping his glasses with it, on a bench outside a cabin. *A good one*, he told us. He noticed that much."

In the middle of the cloth there was a stain. Somebody had washed it more than once. It was still pink.

"Blood?"

"Lipstick."

---

"Mrs. Ashby knelt down next to her husband that morning," the Inspector said. "She told us his face was clean. Almost polished. As if he'd just shaved. Why would it be?"

"Because somebody had wiped it."

"Somebody did, with the man's own handkerchief. You've killed a man out of jealousy. Do you stop to wipe another woman's lipstick off his mouth?"

"No," the Constable said slowly. "I'd leave it. I'd want it found."

"So would I. He didn't do it for himself. He'd have gone on, I think, and seen to the watch as well, only the Captain came. And next morning he knelt down in front of all of them, and he gave us ten o'clock to midnight. Why ten? Why not nine? Why not *in the night*?"

The Constable looked at the piles. He put his finger on one, then on another.

"There was singing," he said. "Mrs. Ashby heard it through the floor. It started a bit after ten. It went on till one."

"Who was singing?"

He didn't answer.

"He gave her the hours when the whole ship could hear her," the Inspector said. "He'd worked it out in the night. He was waiting at her door when she came down at one o'clock. He'd come to tell her, I expect. That he knew. That she needn't be afraid. And all he could get out was *Good night, Lisa.*"

---

The Constable got up. He went to the window and came back.

"She was in the galley," he said. "She told the Captain so. She was tying her apron at the gong. She never stopped, not even to fix her lipstick."

"And then she told us the other one."

"She told us she met him. She did tell us that. She says he told her the diamonds were for his wife, and she turned and ran. She *told* us."

"She did. She told it beautifully. The Captain was up on the bridge, and he heard a man and a woman. There were three women on that ship. One was crying on the boat deck, and one was lying in a boat listening to her. Rhodes had to pour his own wine. And nobody can tell me they saw the girl from the gong until she walked in with the tart, with her face washed and her mouth done fresh."

"That only means she was there. She says she ran."

"She did run. I believe that. Now read me what he said when she ran."

The Constable picked up the pile. He read the page. He turned it over and read the other side, and then he went back and read the first one again.

"He doesn't say anything," he said.

"No."

"She just… she says, *That was when I knew.* And then she's running."

"She's told us about the snowflakes on the diamonds. She's told us the colour of the velvet. She tells you what the light was doing. Here's a man who talks for his living. He's just broken a girl's heart, and she turns and runs from him across an open deck. And he doesn't say *wait*? He doesn't say her name? He doesn't take one step after her?"

The tea had gone cold. Neither of them had noticed.

"He was already down," the Constable said.

"He was already down. If he'd slipped, she'd have told us he slipped. She'd have run for the doctor. She'd have screamed the ship awake, that girl. She left it out. It's the only thing she left out in all these pages, and she left it out so neatly that you read straight over it. So did I, twice."

---

"She pushed him," said the Inspector. "I don't think it was more than that. Both hands, in the chest. She'd given him the biggest secret she ever had, because she was happy, and he'd made a present out of it for his wife. She'd furnished a balcony for the two of them. He'd asked her which side of the street. So she pushed him, the way you'd push anybody. But it was an icy deck, and he was full of whisky, and the lockers were behind him. He went over backwards. His watch hit the wood. She turned round and ran."

"Did she know?"

"I think she heard it. I don't think she looked. And next morning the doctor said ten o'clock, and there it was, like a gift. Perhaps he'd got up again. Perhaps somebody else had come, later on. That's why she was so careful to tell us about the torch."

"She believes that?"

"Some of the time. When she's by herself I don't suppose she does. She hums."

The Constable looked at the page in his hand.

"She sent us after Mrs. Ashby," he said. "*I'd ask her what she was doing up there.* That's not… she was kind to her. She put a blanket round her."

"She was kind to her. I think she meant it. And then the wife came to her cabin with that notebook, and she was frightened." He began to square up the piles, one after another. "But look where she had to be standing to see Mrs. Ashby on those stairs. She was on her way back from the stern. That's the best alibi Mrs. Ashby's got, and the only person who could give it to her was Lisa."

---

He shut the notebook and put the band round it.

"He left one line on the first page. *Tell J. about the paper. Before we're home.* She'd have married him in two rooms over a tobacconist. She *did*. She never wanted a diamond in her life. If he'd told her at breakfast, any morning in eleven months, there'd have been no case, and no lockers. They'd be looking at penguins."

"And the line at the end? *Tell her.*"

"Mrs. Ashby thinks he meant to tell the girl it was over."

"Did he?"

"He told her who it was all for. I don't know that he saw the difference."

The Constable buttoned his jacket. He got one of the buttons wrong and did it again.

"What'll happen to the doctor?"

"He'll tell us he did it. He'll do it very badly. The Captain says he's a terrible liar." The Inspector took his cap off the hook. "Be gentle with him. He's done a wicked thing, and I've seldom seen one done with less in it for himself. She doesn't even know."

"Doesn't know what?"

"That there was anybody there."

They stood at the door for a moment. The Constable had his hand on the handle, and he didn't turn it.

"Seven letters," he said.

"What?"

"The crossword, in the lounge. She couldn't get it. *A sad farewell.*" He looked at the floor. "I did it in my head, while she was talking. It's *goodbye*."

The Inspector didn't say anything to that. He held up one finger.

It came through the wall from the room at the end of the passage, where the crew were waiting. It was very soft. A woman's voice, with no words to it. Something old, and slow, and a little too sad. Nobody had asked her to sing. She probably didn't know she was doing it.

They listened until the end of the line. Then the Inspector opened the door.
`,
    },
  },

  /* ── Die 24 Szenen ─────────────────────────────────────────────
     Jede Szene hat einen Titel und einen Text.
     Leere Zeilen im Text werden zu Absätzen.
     *Wort* wird kursiv, **Wort** fett, ~~Wort~~ durchgestrichen,
     eine Zeile nur mit --- wird zum Szenenwechsel, ein Absatz nur aus
     █-Zeilen wird zu geschwärzten Balken (so lang wie die Zeilen).
     Den Text zwischen die beiden ` (Backticks) schreiben.
     Optional: audio: "szenen/audio/01-frank.mp3" → im Dialog erscheint
     ein Player zum Vorlesen. Ohne audio gibt es keinen Player.    */
  szenen: [
  // ───────── Szene 1 ─────────
  {
    titel: "Frank",
    audio: "szenen/audio/01-frank.mp3",
    text: `
The sea was black at five in the morning. Black, and very still.

I had the bridge to myself. On any other voyage there would have been a helmsman beside me. A mate with a thermos. A boy from the radio room, asking about the weather. Not this time. This time it was me, the wheel, and the hum of the engines coming up through my boots.

Ushuaia was eight hours behind us. Ahead lay the Drake Passage. After that, the ice.

I lit a cigarette and tapped the barometer. It had dropped overnight. Not much. Just enough to notice.

Thirty-one years at sea teaches you to read weather the way you read a man across a card table. This morning the sky was clean. The water was flat. The wind had gone somewhere and hadn't come back. Everything looked fine.

That was what I didn't like about it.

The sea had a good hand. It was just waiting to show it.

---

Three weeks ago the company had called. The whole ship was chartered. Every cabin but one. A private party, they said. No name. The money came through a bank in London. The instructions came through a lawyer. The lawyer told me nothing I couldn't have read off the envelope.

Then they sent the crew home. Paid leave, all of them. Stewards, deckhands, the second cook, the boys from the engine room. What was left of us fit around one table. Me. The doctor. A cook. A stewardess. And one mechanic who knew these engines better than the men who built them.

The *Albatros* was made for a hundred guests. This voyage she carried a handful.

They had come aboard late last night, after dark. I hadn't seen their faces. I'd seen their luggage. Good leather. Heavy trunks. And one small silver case that its owner wouldn't let the porter touch.

I didn't ask. You don't ask. Rich people have their reasons, and their reasons are none of my business. That's half of this job. The other half is bringing them home again.

The one cabin that wasn't chartered had been booked months ago, long before any of this. An older couple from London. The company couldn't cancel them without a lawsuit, so the cabin stayed theirs.

Then, two weeks ago, the names on the tickets changed. A younger couple came aboard instead. Family, the company said. A gift.

I wondered who gives away a cruise to a ghost ship. And who takes it.

A floe slid past to starboard. Then another. Small ones. Grey in the half-light.

I checked our course twice. Then I set the autopilot, the old gyro we call Iron Mike, and pinched out my cigarette.

Seven o'clock. Time for chess. I remember that, because it was the last quiet morning we had.

---

The passenger lounge was built for dancing. Chandeliers. A bar long enough to sleep on. Forty armchairs in red velvet. This morning two of them were in use.

I set up the board by the window. White for him. He always gets white. He insists it's fair, because I always lose anyway.

I heard him before I saw him.

Tap. A step. Tap. A step.

You get to know that rhythm on a ship this quiet.

Henry Ward came in with his stick and his cold hands and a magazine under his arm. He's twenty-five and looks younger. Thin as a pencil. His glasses slide down his nose whenever he looks at the board, which is often. He wears a grey cardigan under his uniform jacket, and he is always cold. Always.

The stick is plain wood, dark with use. The handle is worn pale where his hand goes. He doesn't talk about why he needs it. I don't ask. See above.

"Morning, Captain."

"Doc."

He hooked the stick over the arm of his chair and sat down carefully. Then he opened with the king's pawn. He always does.

We've played every morning since he came aboard. I have won once. On my birthday, last month. He swears he didn't let me.

He's a terrible liar. It's one of the things I like about him.

---

I play chess the way I play everything else. I watch the man, not the board. A man's face tells you what he's holding.

Henry's face told me nothing. He wasn't thinking about me. He was thinking about the board, and the board doesn't care how you look at it.

Chess has no bluffing.

Maybe that's why I lose.

The coin went over my knuckles while I waited. Over and back. Over and back. An old silver dollar, worn smooth. I've had it longer than I've had this ship.

"Did you see the new *Science*?" Henry asked.

"I don't read *Science*."

"You should." He pushed up his glasses. "There's a paper on graphite. Pressed at fifty kilobars, fifteen hundred degrees, with molten metal as a solvent." He moved a knight without looking. "Graphite is soft because its layers slide over each other. Squeeze it hard enough and the layers give up. They lock into a cubic lattice instead."

"Into what?"

"That's the interesting part. Nobody says it outright. They've made grit like that for fifteen years, for drill bits. But there's a German at an industrial lab in America whose last papers were very…" He searched for the word. "Careful. As if he were leaving something out."

I was interested. Honestly, I was. The boy talks about science the way some men talk about horses. His eyes light up. His hands move. He forgets to be cold.

But his knight was sitting on a square where it attacked my rook and my queen at the same time. And I hadn't seen it coming.

The coin stopped.

"Shall we make it interesting?" I said.

It came out before I thought about it. Henry laughed.

"With what? My salary?"

I laughed too. A second late.

I moved my queen. Lost the rook. Looked at the board. Looked at him. He was gazing out of the window at the ice, his chin on his hand.

He wasn't even looking at the game. And he was still beating me.

"Can we play?" I said. It came out harder than I meant.

He blinked. "Sorry. Sorry, Captain."

"Your head's not even in the game, and you're still beating me."

"It isn't." He paused. "In the game, I mean."

"Then where is it?"

---

He didn't answer straight away. He took off his glasses, cleaned them on his cardigan, and put them back on. They slid down again at once.

"There's someone," he said.

"Someone."

"A woman. I've… for a while now. I've thought about her for a while."

"Does she know?"

"No."

"Why not?"

"Because she wouldn't…" He stopped. Started again. "She wouldn't feel the same. I'm fairly sure. I'm almost certain, actually."

"Who is she?"

He picked up one of my captured pawns and turned it in his fingers.

"She's… it doesn't matter who. She's very…"

He didn't finish.

The lounge was cold enough to see your breath near the windows. Henry's collar was dark with sweat.

"Very what?" I said.

"Alive," he said, finally. Then he went red to the ears, as if he had said something indecent.

I didn't push any further. I'm not a cruel man. Not before breakfast, anyway.

But I sat there and wondered. Ten minutes earlier, this boy had explained to me how atoms rearrange themselves under pressure. Fluently. Without taking a breath. He can tell you the name of every bone in your hand and what happens to each one when you break it.

And he couldn't finish one sentence about a girl.

He put the pawn down. Then he moved his queen, without looking.

"Mate," he said. Quietly. Like an apology.

---

I went back up to the bridge before eight.

Iron Mike had held the course. The sea was still flat. The sky was still clean.

The barometer had dropped again.

I put the coin back in my pocket. It sat next to an envelope from my bank. I hadn't opened that yet.

It could wait. Most things can, at sea.
`,
  },
  // ───────── Szene 2 ─────────
  {
    titel: "Lisa",
    audio: "szenen/audio/02-lisa.mp3",
    text: `
The crew mess on the *Albatros* has one long table, bolted to the floor. Forty chairs. That first morning, three of them were taken.

Martin sat at the end by the galley door, so he could get up for the coffee. Sabrina sat beside him, already in her coveralls. I sat across from them in my uniform, because I was on at eight and I hate to rush.

Three people at a table for forty. In a film, that's the shot just before something happens.

"Four guests," I said. "A whole ship for four guests. Who does that?"

"Rich men," Martin said.

He poured me coffee. That was all. With Martin, one sentence is a speech.

"No, no, no. Rich men take a suite. Rich men bring a mistress and twelve suitcases." I put my cup down. "This is something else. A prince in exile. Or a bride who ran away from her wedding, and her father has sent men to bring her back."

Sabrina looked at her plate. "We took on fuel for twice the distance."

"What does that mean?"

"Means we're going further. Or coming back slower. Or..."

She didn't finish. She never does, unless it's about engines.

Her rag was hanging out of the pocket of Martin's apron. Not her pocket. His. I looked at it, then at my coffee, and I smiled into the cup. On a ship everybody knows everything. The trick is to know it politely.

Then, from the corridor: tap. A step. Tap. A step.

Henry came in late, with his stick and a magazine under his arm. His cheeks were pink from the cold upstairs.

"Sorry. Chess ran long."

"Did you win?" I asked.

"I always win. That's why it runs long. The captain doesn't like to lose quickly." He hooked his stick over a chair and sat down next to Martin. "What are we talking about?"

"The guests," I said. "I say it's a runaway bride."

"Hm." He buttered his toast. He took his time with it, the way he takes his time with everything that isn't a person. "Nobody pays for ninety-six empty beds to be comfortable. You pay for that to be alone."

"So?"

"So it isn't a holiday." He took a bite. "It's a meeting."

Nobody said anything for a moment. Martin stopped stirring his coffee.

"A meeting." I threw up my hands. "Henry. You've ruined it. A meeting is the most boring thing in the world."

He laughed. "Your bride would need a very big wedding, Lisa. That's all I'm saying."

Then he opened his magazine and started telling Martin about carbon. Martin listened the way a wall listens. I went up to set the tables.

---

The dining room seats a hundred and twenty. For lunch I laid one table. It looked like a little island in a sea of white cloth.

Mr. Rhodes came in first. A white suit. In Antarctica. *Dios mío.* Silver hair, a cigar, and the walk of a man who has never once waited for a door to open. He didn't ask my name. He called me "the pretty one" and pointed at his glass.

Then the German. Dr. Bosch. Bald, a little moustache, a bow tie so stiff it could stand up without him. He had a small silver case with him and put it on the chair beside him, like a guest. When I reached across to pour his water, he put his hand flat on top of it.

"Do not touch that."

"I wasn't going to, sir."

He tasted the soup. "It's cold."

"It's vichyssoise, sir. It's meant to be."

He looked at me as if I had invented cold soup to insult him personally.

The young couple came in last. The Ashbys. He held the door for her, and she came through it laughing at something he had said. Dark blue dress. Pearls. She smelled of lilies, the expensive kind that don't grow anywhere near the sea.

"You must be Lisa," she said, before I could open my mouth. "Thank you. You're very kind."

I was charmed. Of course I was. In my whole life, guests have called me *miss*, or *girl*, or nothing at all.

Later she asked me to thank Martin for the soup. By name. And to tell Sabrina the cabin heating was working beautifully now. Sabrina never comes up from the engine room. I don't think any of the guests had seen her once.

I thought: what a lovely woman. She takes an interest.

Her husband hardly said a word through the whole meal. He let her talk, and Mr. Rhodes talk, and even Dr. Bosch talk, which nobody else managed. He just sat there and listened, turning his glass slowly by the stem.

Once, when I looked up from the bread basket, he was already looking at me.

---

At night the lounge belongs to me.

Forty red armchairs. Chandeliers turned down low. The bar to polish, a hundred glasses to dry. Nobody to see.

So I sing. I always have. An old bolero my mother used to sing in the kitchen in Valparaíso, too slow and too sad. I sang it to the chandeliers. I sang it to the empty chairs. I put my hand on my heart for the last line, because there is no point singing a bolero if you don't put your hand on your heart.

Then I bowed to nobody, and somebody said:

"What were you thinking about?"

I nearly dropped the glass.

He was in the armchair in the far corner, where the lamp was off. Mr. Ashby. I had no idea how long he had been there. Long enough.

"I'm sorry, sir. I didn't know anyone..."

"Don't be sorry. Just now. When you sang. What were you thinking about?"

I gave him the answer from a film first. Love, the sea, something like that. He waited. He didn't say anything, he just waited, and somehow I heard myself tell him the truth.

Buenos Aires. A real stage, with a real curtain. My name outside, in lights, spelled right.

"Buenos Aires," he said, slowly. "And after that?"

"Everywhere."

"Everywhere," he said, as if he wanted to remember the word exactly. Then he stood up, wished me goodnight, and went.

He didn't touch me. He didn't even shake my hand.

You'll want to know when it started. It started there.
`,
  },
  // ───────── Szene 3 ─────────
  {
    titel: "Henry",
    audio: "szenen/audio/03-henry.mp3",
    text: `
The Drake Passage is the roughest water on earth. That isn't a figure of speech. Nothing stands between the Pacific and the Atlantic down there. No land to break the waves. They come round the bottom of the world and keep coming.

We were in it by the second morning.

The infirmary has six bunks. By ten o'clock, four were full. That made it the busiest room on the ship.

I like the infirmary in a storm. Everything has a place, and everything in its place is strapped down. The bottles sit in racks. The instruments sit in trays with lips around the edge. You hold the rail with one hand and do your work with the other.

Everyone else on board was learning to walk that day. I'd had practice.

---

The worst patient was in bunk two.

He was green. Properly green, the colour of old pea soup. He was sweating through a starched collar he refused to take off. And he was polite in the way some men are polite when they would like you dead.

"This is intolerable," he said. "Is there nothing you can give me?"

"There is. You won't like it."

"I don't like any of this."

He had brought a small silver case down with him, not unlike my emergency case. It lay on the blanket next to him, and his hand lay on the handle. Every time the ship rolled, the hand closed.

I wrote his name on the card. *Bosch, A.* Then I stopped and looked at it.

I knew that name. I had read it a dozen times. Short papers, very dense, on the conversion of graphite at high pressure. Phase diagrams. Solvent catalysts. Growth rates at fifty-five kilobars. The man who wrote them knew more about what happens to carbon than anyone alive. And for two years now, he'd been writing less and less.

"Dr. Bosch," I said. "The Dr. Bosch? High-pressure synthesis?"

He opened one eye. For a second the green went out of him.

"You read the literature."

"Every month. The last paper especially. You stopped right before the interesting part."

"Did I."

"The growth rates. You gave figures for the small crystals and nothing for the large ones. It was very..." I looked for a polite word. "Careful."

"Careful." He gave a short laugh, without much breath behind it. "My papers are careful, Doctor, because my editors are fools. And my employers are worse."

I sat down on the stool beside his bunk. I couldn't help it. I asked him about the press. Whether he still used an iron-nickel solvent. How he held the temperature steady for days at a time, when everyone else lost their crystals after hours. He answered. At first in single words. Then in sentences. Then he was sitting halfway up, drawing a lattice in the air with one finger, and his seasickness had been forgotten by both of us.

"Anybody can make grit," he said. "Grit is for drills. Grit is for industry. But to grow a stone. Clear. Large. A stone you could not tell apart from…"

He stopped.

He looked at me. He looked at the case. He turned the ring on his finger once, all the way round.

"Some results," he said, "are not for journals."

Then he lay back down and closed his eyes, and he was green again.

---

I went to the dispensary and measured out his dose. The ship dropped into a trough. Bottles chimed in their racks. I held the rail and thought.

Graphite. A press. A man who used to publish and stopped. A silver case he wouldn't let go of, even while he was being sick.

And a whole ship chartered for four guests. I had called it a meeting at breakfast, to tease Lisa. It didn't feel like a joke anymore.

I didn't say any of it. Not to anyone. It was a theory, and theories are cheap. I told myself it was the most interesting thing on the ship.

---

At eleven, Mr. Ashby put his head round the door.

"Sorry. Is this where the drowning go?"

"Only the ones who can still walk."

He laughed. He had a good laugh. Quiet, but it made you want to hear it again.

"My wife," he said. "She's asked me to tell you she's dying. She'd also like it on record that this cruise was my idea."

I gave him two tablets in an envelope and told him to make her drink water, even if she threw it straight back up. He listened carefully. He repeated it back to me. Two tablets, water, even if.

While I wrote the label, he stood by bunk two and talked to Dr. Bosch. Two questions, very polite. Where he lived. Where he worked. I don't think anyone had asked Dr. Bosch a polite question all morning. He answered both.

When Mr. Ashby took the envelope, I saw his hand. There was an ink stain on his middle finger. Deep, old, the kind you get from a fountain pen that leaks. A man who writes a lot of letters home, I thought.

I'm a doctor. I notice hands. I'm afraid that's all it was.

He thanked me and said I should come and play cards with them, when the sea let us. I said I would. I meant it. I liked him.

---

In the afternoon Lisa came by for aspirin. Her head, she said. She'd been up late. She was humming, but quietly, as if even that hurt.

I gave her the aspirin, and the last of the ginger tea.

---

The storm went on all night.

I lay in my bunk with the light off and listened to the ship. The groan of the hull. The engines labouring up each wave and coasting down the other side.

I kept thinking about graphite. About how ordinary it is. Pencil lead. The grey on your fingers after an exam. And how, if you press it hard enough and long enough, the atoms give up. They let go of everything they were. And they become something else. Something hard and clear, and very valuable.

I thought it was the most interesting thing on the ship.

I was wrong about that.
`,
  },
  // ───────── Szene 4 ─────────
  {
    titel: "Robert's Notebook",
    audio: "szenen/audio/04-robert.mp3",
    text: `
**Day 1, 9 a.m.**

Ushuaia astern. Snow down to the waterline. A ship for a hundred, and we are four.

Captain met us at the gangway. Dawson. American, Navy, white beard. Asks nothing.

**Day 1, 1 p.m.**

Lunch. One table laid in a room for a hundred and twenty.

R. White suit, in this cold. Cigar before the soup. Never looks at whoever is serving him. Useful.

B. German. Bow tie, starched collar, a ring he turns. Small silver case on the chair beside him, like a guest. Hand flat on the lid whenever anyone came near. Complained about the soup. It was meant to be cold.

Bosch? Check the name.

J. charmed the table. Even B. answered her. J. already knows the crew. Every name. Of course she does.

**Day 1, 4 p.m.**

The cook brought the coffee up himself. Big man. Says less than the walls. Brass token on a cord round his neck. Numbered.

Passed the mechanic in a corridor below. A woman, which I didn't expect. Wouldn't look at me. Stood flat to the wall until I'd gone by.

**Day 1, 9 p.m.**

Dinner. J. laughed at something and the whole empty room turned to look at her. Forty tables, all of them turned.

R. and B. haven't said a word to each other in public. Not one.

J. asked, later, what all the secrecy was for. I hadn't said there was any.

J. thinks this is a holiday. Let her.

**Day 1, 11.30 p.m.**

Lounge, late.

**Day 2, 7 a.m.**

The Drake. Can't hold the pen still. Pen leaking again. Ink to the knuckle.

J. green. She says she's dying, and she wants it on record that this was my idea. It was.

Post came aboard at Ushuaia. The tailor's bill, forwarded. How did they know where to send it?

~~Overdraft 1,140.~~ ~~Tailor 212.~~ ~~Flat, to March, 380.~~

Cuffs turned again. J. didn't notice.

**Day 2, 11 a.m.**

Infirmary, for J.'s tablets.

Dr Ward. Young, thin, a stick. Kind. Reads *Science*. Last night, after midnight, he was in the corridor outside the lounge. No book. No reason. Said he couldn't sleep.

B. in bunk two, green as the sea. Case on the blanket, hand on the handle. Asked him two polite questions.

Lives: New Jersey. Works: "an industrial laboratory." Wouldn't name it.

He answered both.

**Day 2, 8 p.m.**

Dinner. Half the table empty. B. in the infirmary. J. in bed with a basin.

R. and me. Soup, fish, beef. He asked for more bread. The sea like a ploughed field, and he ate as if it were flat.

Captain looked in at nine. Didn't sit. Gone by ten past.

**Day 2, 9.30 p.m.**

████████████████████████████████████
██████████████████████████████
█████████████████████████████████████
████████████████████

**Day 2, 10.50 p.m.**

Lisa. 11. Crew deck.

I shouldn't.
`,
  },
  // ───────── Szene 5 ─────────
  {
    titel: "Lisa",
    audio: "szenen/audio/05-lisa.mp3",
    text: `
The morning after the storm was like the first morning of a new film.

You know the shot. The ship has come through the night. The music changes. The camera goes up and up, and there is nothing but blue sky and a sea like glass. That was what it was like. The Drake was behind us, and in front of us was ice.

Real ice. Not ice in a glass. White floes as big as tables, as big as rooms, turning slowly in the sun. Some of them had a blue light inside, like a church window. I stood at the door with the coffee tray and forgot to move.

Everybody came out on deck to look. Even the ones who had been dying the day before.

Mr. Rhodes came out in his white suit, with a blanket over his shoulders like a king's cape. He looked at the ice the way a man looks at a field he is thinking of buying. Dr. Bosch didn't come out at all. Somebody said he was still in his cabin. With his case, I thought, and smiled.

Mrs. Ashby was the happiest person on the ship. She was wrapped in a fur coat up to her nose, and she was pointing at everything. A bird. A floe. A seal on a floe, black and fat, lying in the sun like an old man on a beach.

"Look at him, Robert! He doesn't care about any of us!"

Mr. Ashby stood at the rail beside her. She had her arm through his. He was looking where she pointed. He laughed when she laughed.

He didn't look at me once.

That was right. That was how it should be. In the films they never look at each other in public. That's how you know.

I took the coffee tray back inside.

---

At lunch I laid one table again, the little island in the sea of white cloth. Martin brought the soup up himself, because it was heavy and the ship was still rolling a little. He stood at the sideboard with the ladle and I carried the bowls.

Mr. Rhodes ate his soup and talked about Cape Town. Mrs. Ashby asked a hundred questions. Dr. Bosch had come up after all, with the silver case on the chair beside him. He had a bow tie on again, as if the storm had never happened. He sent his bread back because it was cold.

"It's fresh, sir. It's only been out of the oven..."

"It is cold."

I took it back. Martin put the same bread in the oven for one minute and gave it to me again. Dr. Bosch said it was much better.

Then Mr. Rhodes put down his fork.

"The pretty one will bring the drinks to the saloon," he said. "Three o'clock. Dr. Bosch and I have some business."

He didn't say it to me. He said it to the table, the way you would say the car should be ready at three. Mrs. Ashby looked at me and made a funny face, as if to say: *men*. Mr. Ashby turned his glass by the stem and said nothing.

Behind me, I heard the ladle stop.

"Yes, sir," I said.

Inside, I was already in costume. You know the picture. The war, the hotel, the generals at a table with a map. And the maid who brings the drinks and sees everything. She is never the star. But without her there is no story.

I didn't know yet how right I was.

---

In the galley, after lunch, Martin was scraping plates.

"Three o'clock," I said. "Private business. *Claro.* I'm going to be a spy."

He didn't laugh. He doesn't, usually. He scraped one more plate and put it in the sink.

"Be careful," he said.

That was all. With Martin, two words are a warning and three are a speech.

"Of what? Of an old man with a cigar?"

He looked at me for a moment. Then he went back to his plates.

I went down to my cabin. I put on a fresh blouse and a fresh apron. I did my lipstick twice, because the first time my hand wasn't steady. The ship, I told myself. It was only the ship.

---

The saloon is the prettiest room on the *Albatros*. Green leather chairs. Brass lamps with green glass shades. A table of dark wood, polished so well you could see the ceiling in it. And a big window at the end, full of ice and sky.

At three o'clock exactly I wheeled in the trolley. Whisky, soda, a bucket of ice, two crystal glasses, a dish of almonds.

Mr. Rhodes was already there, standing at the window. Dr. Bosch sat at the table with the silver case in front of him. When I was inside, Mr. Rhodes went to the door. He turned the key. Then he put the key in his pocket.

You'll want to know exactly who was in that room. Three of us. Him, the German, and me.

Dr. Bosch looked at me, then at Mr. Rhodes.

"Must she be here?"

"Something pleasant to look at, for once." Mr. Rhodes sat down and took out a cigar. "She doesn't count."

So I didn't count.

I poured whisky for Mr. Rhodes and soda water for Dr. Bosch, who doesn't drink, it seems. I set out the almonds. Then I stood by the trolley with my hands folded, like a lamp.

They talked as if I were one.

"I can make them," Dr. Bosch said. "Not grit. Not powder for drills. Stones. Clear. Large. Better than anything that comes out of your ground."

"So you have told me. In your letters."

"Letters are cheap. I have brought proof."

"And when I have seen your proof," Mr. Rhodes said, "you will stop making them."

"That depends."

"On the sum."

"My employers pay me a clerk's wage," he said. "Whatever I discover, they will take the credit. Their name on the patent. My name nowhere." He said it very flat, as if he had said it to himself many times. "Offer me a sum I would need three lives to earn and nobody will hear of my breakthrough."

Mr. Rhodes smiled.

He took a little white card out of his pocket and a gold pen. He wrote something on the card. Then he slid it across the table, face down, with one finger.

I couldn't see it. I was too far away, and I didn't dare lean. I only saw the German's face. He turned the card over and read it. He read it twice. Then he put it in his breast pocket, very carefully, as if it might break.

"Ice," Mr. Rhodes said, without looking at me. The bucket was almost empty.

I took the bucket. He unlocked the door, let me out, and I heard the key turn again behind me.

I stood in the corridor with the empty bucket. The corridor was very quiet. Somewhere far away the engines were humming. I thought: this is the part where the maid puts her ear to the door.

I didn't. I went to the galley and filled the bucket. Martin watched me do it and didn't ask.

When I came back, the door was still locked. I had to knock. Mr. Rhodes opened it, looked at me, let me in, and locked it again.

"…in a safe in New Jersey," Dr. Bosch was saying. "With a lawyer. If anything happens to me, they are published. Every page."

"Nothing will happen to you, Doctor." Mr. Rhodes tapped his ash into the tray. "Why would it?"

He said it very kindly. I don't know why it made me cold.

"And the samples," he said. "The samples will be destroyed."

"The samples stay with me until the money has cleared."

Mr. Rhodes drew on his cigar. "Okay, then show me."

Dr. Bosch put the silver case on the table and unlocked it with a small key from his watch chain. Before he lifted the lid, he looked at me.

Only for a second. A quick, sharp look. Then at Mr. Rhodes. He didn't say anything. He opened the lid.

Grey velvet. Five stones in a row. Each one the size of a fingernail.

The sun came through the window and went into them. It came out again on the ceiling. Little pieces of light, all over the green and the brass. They shook when the ship moved.

I forgot to breathe.

"Made," Dr. Bosch said. "Not mined. Made, in a press, in eleven days. Tell me which of yours is better."

Mr. Rhodes leaned over the case. He looked for a long time. He didn't touch them. Then he reached out and closed the lid himself, slowly, the way you would close a book you didn't like.

The lights on the ceiling went out.

He turned around and saw me. I was still holding the ice tongs. I don't know what my face was doing.

He came over, smiling. He put his hand on my wrist. His fingers were warm, and very heavy, and they stayed there.

"You didn't hear a word of that, did you, my dear?"

"Not one, *señor*."

He looked at me a moment longer. Then he patted my wrist, twice, like you pat a dog.

He believed me. Men like him always do. They have never once in their lives wondered what the furniture thinks.

---

When they let me go, my hands were shaking so much I had to leave the trolley in the corridor.

I went to the lounge. It was empty. I polished glasses that were already clean. I polished the same one for a long time. Each time I closed my eyes I saw the light on the ceiling.

Made, not mined. I didn't understand how. I understood what it meant. A man could make the most precious thing in the world, like bread. And another man would pay him more than three lives' worth never to bake it again.

And I had been in the room.

---

In the crew mess that night they were waiting for me like a first-night audience. Martin, Sabrina, Henry. Even the soup was waiting.

"Well?" Sabrina said.

I wanted to tell them. *Madre mía*, how I wanted to. It was the best scene I had ever been in, and I had to play it with my mouth shut.

I sat down. I took my time with the bread. I let them wait. A good actress always lets them wait.

"They locked the saloon," I said. "Even I had to knock."

The table went up like a match.

Sabrina said a locked door meant papers. Contracts. "You don't lock a door for a chat. You lock it for something you can lose."

Martin said, "Money," and nothing after that.

I said maybe spies. Maybe a wedding after all, a very secret one. Sabrina laughed. Even Martin's mouth moved a little at the corner.

Only Henry didn't say anything. He looked into his tea as if there were something written at the bottom. Then he started telling Sabrina about the ice outside, how old it was, how many thousands of years, and she listened, and the moment passed.

I hummed and ate my soup.

---

That night I lay in my bunk a long time with my eyes open. The ship creaked around me. The ice knocked softly on the hull, like someone at a door.

I had a secret. A real one. Like in the films.

I didn't know yet who I would tell.
`,
  },
  // ───────── Szene 6 ─────────
  {
    titel: "Frank",
    audio: "szenen/audio/06-frank.mp3",
    text: `
By evening we were in the ice proper.

Not the big stuff yet. Brash, mostly. Small floes, packed loose, grinding along the hull like gravel under a wheel. I had her down to five knots and the searchlight on. The sky was still light in the west, green at the edge, the way it only goes down there.

You don't leave the bridge in ice. Every captain knows that. Every captain does it anyway, for coffee.

I gave Iron Mike the heading, checked the radar twice, and went below.

---

The galley was warm and smelled of onions. Martin was at the board with a knife. Sabrina sat on the counter with her boots hanging down, eating bread out of her hand. Lisa had gone to bed early, they said. The doctor was in his infirmary.

"Captain." Sabrina pointed her bread at me. "Have you heard?"

"I've heard the ice. That's about all I hear up there."

Martin poured my coffee without being asked. Black, no sugar. He set it down in front of me.

"They locked the saloon," he said.

That was the whole report. Sabrina gave me the rest. Mr. Rhodes and the German, three o'clock, behind a locked door. Lisa serving the drinks. Lisa had to knock to get back in with the ice. Lisa wouldn't say one word more, and Lisa always says one word more.

"So?" I said. "A man wants privacy. He paid for the whole ship. He can lock any door on it he likes."

"It's not just the door." Sabrina leaned forward. "That lock is new. It was changed in Ushuaia, the day before we sailed. Brass. A good one, too, not company stuff. I saw the shavings on the carpet."

"Did they," I said. "News to me."

The coin was going over my knuckles. I hadn't noticed I'd taken it out. It went over, and back, and over, and then it didn't. It slipped. It hit the floor, rolled in a little circle, and went under the counter.

Martin bent down for it.

He came up with it between two fingers. He didn't give it back straight away. He looked at it. An old silver dollar, worn smooth. He turned it over once and looked at the other side, too.

It was a beat too long. Nobody else would have noticed. I noticed.

He held it out. I took it.

"Thank you, Martin."

He went back to his onions. He didn't say anything. Neither did I.

There are men you can sit across from for a whole night and never learn a thing. Martin is one of them. I'd always liked that about him, until then.

"Somebody planned all this," Sabrina said. "Long before any of us came aboard. You don't fit a lock like that for a chat."

"Rich people have their reasons," I said. "And their reasons are none of our business. You keep her engines turning. Martin keeps us fed. I keep us off the ice. That's the job."

It came out the way I wanted. Easy. Fatherly. I'm good at that voice. I've had it for thirty years.

Sabrina rolled her eyes, but she smiled.

"He was nice to me, you know. Mr. Rhodes. He asked about the engines. How old they were, what they cost to run. He listened, too. Most of them don't."

Martin's knife stopped.

"He asks about everything he owns," he said.

Then the knife went on.

It was the longest thing I'd heard him say all week. Sabrina looked at me. I looked at my coffee. It was good coffee. I finished it and went back up.

---

I'd been on the bridge half an hour when the German came up.

Dr. Bosch doesn't knock. He comes in the way the cold comes in, all at once, and stands there until you notice him. He had his jacket buttoned to the top and his bow tie on, and he was angry before he opened his mouth.

"Captain. The heating in my cabin."

"It's an old ship, Doctor."

"It does not work."

"It works. It just doesn't work very hard."

"And the engines. All night, the engines. And the coffee at dinner was cold. I have said so twice."

"I'll speak to the cook."

He didn't go. I had expected that. Men like him don't climb three decks to complain about coffee. They send for you. So I waited, and watched the floes come into the light and slide away under the bow.

"The radio," he said at last. "On this ship."

"We have one."

"Can it receive a cable? From New York?"

"From anywhere. It comes through Port Stanley, on the Falklands. They pass it on."

"And who takes it down?"

"On this voyage? Me." The radio boys were at home with their mothers. "I'm the whole radio room."

He thought about that. I don't think he liked it.

"If a cable comes for me. From a bank." He said *bank* as if it were a word he didn't trust. "You will bring it to me yourself. Directly. Sealed."

"We don't have sealed out here, Doctor. We have me."

He came to the chart table, to make his point. He put both hands on the chart, right across our course line, and leaned over it toward me. His jacket swung open.

Under his left arm was a holster. Brown leather, a strap over the shoulder. A small pistol in it, the butt worn smooth where a hand had held it a long time. Or held it often, which isn't the same thing.

I looked at the chart.

I looked at our position, and at the soundings, and at the pencil line I'd drawn that morning. I looked at it very carefully. I'm sure it was a good line.

---

In the Pacific, in 'forty-four, I had a boy on my watch who slept with a pistol under his pillow. A farm boy from Ohio. Polite. Wrote to his mother every Sunday. Every night he put that gun under his pillow, and every morning he put it back in his locker, and he never once took it out in anger.

He wasn't a dangerous man. He was frightened. There's a difference, and you learn it fast, or you don't learn it at all.

The German had the same look. Not the gun. The look. A man who has worked out, somewhere along the way, that he's worth more dead than alive to somebody.

I understood him better than he would have liked.

"Sealed," he said again.

"I'll bring it myself. You have my word."

He straightened up. His jacket fell closed. He pulled it straight with both hands and touched his bow tie.

"Thank you, Captain." He didn't sound thankful. He sounded like a man who'd been given change and was counting it.

Then he was gone, and the cold went out with him.

I didn't mention the gun to anyone. I'm mentioning it now.

Looking away is half the job. I've always been good at my job.

---

The light in the west had gone. The searchlight made a white road on the water, and the ice came up out of the dark into it, and went back into the dark again.

I needed to note a bearing. A berg to starboard, a big one, the first real one. I patted my pockets for paper.

What I found was the envelope from my bank.

I hadn't opened it. It had been in my pocket since Ushuaia. It was soft at the corners by now.

I turned it over and wrote the bearing on the back. Two-four-oh. Range about four miles. I drew a little triangle next to it, for the berg.

Then I folded it once and put it back in my pocket. Next to the coin.

I lit a cigarette. Then, before it was finished, I lit another one from it.

Everybody on that ship was carrying something. I just didn't know yet what mine would be.
`,
  },
  // ───────── Szene 7 ─────────
  {
    titel: "Lisa",
    audio: "szenen/audio/07-lisa.mp3",
    text: `
I lay in my bunk and listened to the ice. It had been knocking on the hull for an hour, softly, like someone at a door. I knew all its sounds by now. The little taps, the long scrape, the bump that made the cup jump on the shelf.

The knocking came again. Three times, very soft. A pause. Then three times again, exactly the same.

Ice doesn't count.

I sat up so fast I hit my head on the bunk above. Nobody sleeps up there. It's only for suitcases and my good shoes. I said a word my mother wouldn't like and went to the door in my nightdress, and I opened it a little.

Mr. Ashby. Robert. In his coat, with the collar up, as if he had come in from the snow and not from one deck up.

"I've been knocking for ages," he whispered. "I thought you were asleep. I nearly went back up."

Then he looked down the corridor, and back at me.

"I shouldn't," he said.

He had said that the night before, too.

---

The night before, he had come at eleven, like he said. We stood in the crew corridor under the little red night light, and we talked, very quietly, about nothing. Valparaíso. The rain in London. Whether ice is really blue or only looks blue. Then he kissed me. Once. Then he stepped back and said, "I shouldn't," and he went up the stairs, and I stood there with my back against the cold wall until I couldn't feel my feet.

I didn't sleep. In the morning he stood at the rail with his wife and didn't look at me once. That was how it should be. I told myself so all day.

Now he was at my door again, saying the same thing.

So I took his hand and pulled him in.

---

You know the part of the film where the camera turns away. The lovers come together, and the music goes up, and the camera goes politely to the window. You see the curtain moving. The moon. The sea.

My cabin had no curtain and no moon. It had one porthole, as big as a dinner plate, and behind it the ice going past, white and grey, white and grey.

So let the camera look at that. I'm not going to tell you the rest. They never do in the films, either, and the films are right.

---

Afterwards he lay on his back with his arm around me. The bunk was too narrow for two. My shoulder was against the porthole, and the glass was so cold it burned. On the other side of me was Robert, and he was warm. I stayed exactly in the middle and didn't move.

I talked. I always talk afterwards. He didn't. He listened, the way he had listened in the lounge that first night. He listens like other men look at you.

I told him about the storm and Mrs. Ashby's basin. He smiled at that in the dark. I told him about the seal on the floe, the fat one that looked like an old man on a beach. He'd seen it too, of course. He let me tell it anyway. I told him about Dr. Bosch and his cold bread.

Then I told him about Mr. Rhodes's hand on my wrist.

He went very still. I felt it all down his side.

"He touched you?"

"Only here." I held up my wrist. "Like this. And then he patted it. Like a dog."

He took my wrist and held it, in the same place. He didn't say anything for a while. I liked that. I liked it very much. In the films the man always says something stupid, like *I'll kill him*. Robert just held my wrist and was quiet, and that was better than anything he could have said.

Then he asked, as if it were nothing at all:

"What were they talking about, in there?"

---

I'm a good mimic. Everybody says so. I can do Martin with three words and Sabrina with two.

So I did them for him. Mr. Rhodes first, low and slow, like honey that has gone a little bad. *Something pleasant to look at, for once. She doesn't count.* Robert laughed. Then the German, stiff as his collar. *Must she be here?*

"And then," I said, "just before he opened his precious case, he gave me a look. Like this." I made my eyes small and sharp. "As if I had stolen a spoon."

"He looked at you?"

"For one second. Then he decided I was furniture, like the other one."

Robert laughed again, a little later than before.

I told him the rest. I wasn't trying to. It just came out, the way a song comes out when you're happy. The safe in New Jersey, with a lawyer, and every page published if anything happens to the German. Mr. Rhodes saying *nothing will happen to you, Doctor*, so kindly that I went cold. The little white card with the number on it, face down, that I never saw.

And the stones.

I told him about the stones. Five of them, on grey velvet. The light on the ceiling. *Made. Not mined. Made, in a press, in eleven days.* I couldn't do the voices for that part. I just told it.

"In the silver case," Robert said quietly.

That's what he does. He says your words back to you, slowly, as if he wants to remember them exactly. He did it in the lounge that first night, too.

"Always in the silver case," I said. "He carries it like a baby. He takes it to dinner. I think he takes it to the bathroom."

Robert reached over me to the shelf, where he had put his coat. He took a little silver flask out of the pocket and drank from it. One swallow. Then he put it back.

"Will he really make more?" he asked.

"Not if Mr. Rhodes pays him."

"And the five he has?"

"They stay with him. Until the money has cleared." I did the German again. "*Until the money has cleared.*"

He didn't laugh at that one. He kissed my hair instead.

---

After that I talked about better things.

I told him about Buenos Aires again. The stage with the real curtain. And after Buenos Aires, Hollywood, why not. A flat with a balcony over a street with trees. Jacarandas, purple ones, the kind that drop their flowers on the cars and nobody minds. A little table on the balcony, two chairs. Coffee in the morning. Lines to learn in the afternoon.

"Tell me where," he said.

So I told him. Which city. Which street. Which side of the street, for the morning sun.

He wanted to know everything. How high up the balcony would be. What colour the chairs were. I made it all up as I went, and he listened to every word as if he were going to build it.

I fell asleep somewhere on the balcony.

---

When I woke, the cabin was grey. The little lamp over the sink was on, turned down low.

Robert was sitting on the floor under the porthole with his coat around his shoulders. He was writing. A small black notebook on his knee, and a pen, and he was writing fast, not stopping to think.

I watched him for a while. I didn't move. He had ink on his finger, I had seen it before. A man who writes a lot, I thought, and I liked that, too.

"What are you writing?"

He closed the notebook. Not fast. He smiled at me.

"Things I noticed."

"About me?"

"About everything."

Poems, I thought. Or a diary, like a girl. Nobody had ever written anything about me before. I lay there and pretended to be asleep again, so he could go on, and I was so happy I wanted to cry.

He didn't go on. He put the notebook in his inside pocket and came back to the bunk and sat on the edge.

"I have to go. Before the ship wakes up."

---

I opened the door for him. I looked out first, the way you do.

The crew corridor at night is not like the corridors upstairs. No carpet. No brass. A long grey tube with pipes along the ceiling and a red bulb at each end, so you can see just enough to be afraid of something.

And it is never quiet. People think a ship sleeps. It doesn't. The engines were going under the floor, a deep slow thud that you feel in your teeth more than hear. A pipe above me was ticking, tick, tick, the way they do when the hot water cools. Somewhere aft, something big groaned, long and low, like an animal turning over. The ice, or the hull, or both. Water was dripping into a bucket nobody had emptied.

Robert touched my cheek and went. His steps went up the corridor and up the stairs, and then they were gone.

And then a door closed. Further down. Very softly, the way you close a door when you don't want to be heard closing it.

I looked. At the far end of the corridor, under the red bulb, something moved. A shadow. Then the corner, and nothing.

The corridor smelled the way it always does. Soap, diesel, wet rope, the soup from dinner. And for one breath, something else. Something sweet. Like spring. Like a garden after rain, a whole bed of flowers, in a place where nothing has grown for a thousand miles.

Then the engines thudded and the pipe ticked and it was only diesel again.

The doctor, I thought. He doesn't sleep, everybody knows that. He walks around at night with his cold hands and his books and his sad face. He'd seen Robert leave, and now he would look at me at breakfast with those big eyes behind his glasses, and I would have to pretend I didn't know why.

I closed the door. I got back into the bunk, which was still warm on his side. I pulled the blanket up to my chin and hummed my mother's bolero, very quietly, to the porthole.

Somebody had been in the corridor. I told myself it was the doctor.

Then I told myself it was the ship.
`,
  },
  // ───────── Szene 8 ─────────
  {
    titel: "Albert",
    audio: "szenen/audio/08-albert.mp3",
    text: `
The iceberg appeared at a quarter past nine. I know the time because Mrs. Ashby announced it, as if she had arranged it herself.

"Everybody! Everybody, come and look!"

They came. They always come when she calls. Mr. Rhodes with his first cigar of the day. The Captain, briefly, from the bridge wing. The crew at the rail in their aprons and overalls, like children at a zoo. Mrs. Ashby went from one to the next, taking arms and pointing, a hostess at a garden party whose garden happened to be the Antarctic.

I went to the stern. I find tourism vulgar, and I said so, to no one in particular.

I had my case with me, of course. I set it down at my feet, against the rail, where I could feel it with my shoe.

The iceberg was perhaps sixty metres high and a great deal larger below the water, as they always are. Compressed snow, some thousands of years old. The blue in it is not a colour. It is the absence of air.

That is all there is to say about an iceberg. The others found a good deal more.

---

Mr. Ashby joined me after a few minutes.

I had spoken to him once, in the infirmary, during the storm. He had asked me two polite questions and I had answered them, which I have regretted since. He leaned on the rail beside me, his hands in his coat pockets, and looked at the ice as if it were mildly amusing.

"Impressive," he said.

"It is frozen water."

"That's one way of looking at it." He smiled. "You're a man who likes to know what things really are. I admire that. So do I. I used to work for a newspaper."

He said it lightly. As if it were a joke about himself.

Then he told me what I had brought aboard.

He knew everything. The stones. The press. Mr. Rhodes, and the sum, and what the sum was for. He even knew about New Jersey. He spoke quietly and pleasantly, looking at the iceberg the whole time, as a man might discuss the weather.

His terms were simple. The case, or the story. The story would go to his old newspaper, and from there to every newspaper. My employers would read it. Mr. Rhodes would read it. Everyone would read it, and I would be finished in an afternoon.

I let him finish. It was not a pleasant place to listen. The wind came round the stern in gusts. The engines are loudest there, a dull thumping under the boards. Someone above us had left a window open, and somebody's cigar came down on the wind. Everything about that morning offended me.

Then I told him he could go to the devil. *Zum Teufel*, I said. I told him that a man who earns his living from keyholes should take care which doors he listens at. I told him that I had dealt with greater men than a scribbler on his honeymoon, and that I would not be spoken to in this way.

Then I turned and walked off, and left him standing at the rail.

That is all there is to it. I have nothing to add to what I said yesterday.

---

My cabin was cold again. I took off my coat and did not sit down. I straightened my tie in the mirror, twice, until it was right.

The weight under my arm was still there. It is always there. I had not needed to think of it at the stern, and I did not think of it now.

---

At lunch the dining room was the usual absurdity. A room for a hundred and twenty, and one table laid in the middle of it.

I sat at the far end, by myself.

The soup was oversalted. I told the cook so. He took the bowl away without a word and brought another, exactly the same, which I suppose is what passes for an apology in his kitchen. The coffee was lukewarm. I said that too.

The bread came round with the girl. The stewardess. The one who stood by the trolley in the saloon.

"This bread is from yesterday."

"No, señor, it is from this morning. Martin…"

"I can tell yesterday's bread from today's bread, Fräulein. It is my profession to tell things apart."

She took it away. I watched her go to the sideboard. I watched her a moment longer than I needed to, perhaps. Her service is poor. She is too busy listening to her own humming to attend to anything. Someone ought to tell her.

Mr. Ashby sat with his wife and ate his fish. He did not look at me once.

Mr. Rhodes, on the other hand, was in a wonderful mood.

He told a story about a horse. He praised the soup, the same soup, to the cook's face. When the coffee came, he turned to me with his cigar in his fingers and smiled. It was wider than yesterday's smile. I noticed that. I notice such things.

"Sleeping well, Doctor Bosch?"

"Tolerably."

"Good. That's good. A man should sleep well, at our age." He tapped his ash. Then, to the whole table, pleasantly: "People on this ship are talking, I hear."

"Talking?" said Mrs. Ashby. "About what?"

"Oh, the usual things." He looked at me. "Shipboard romances. Locked doors. You know how it is with a small crew. Nothing to do but talk."

Mrs. Ashby laughed. Mr. Ashby turned the stem of his glass.

I turned my ring once, all the way round, and finished my coffee.

---

In the afternoon I had a headache. The cold does it, and the noise, and the cigar smoke, and the conversation.

I went down to the infirmary for a powder. The young doctor was not there. He was up on deck with the others, I was told, looking at ice. Young men find ice interesting.

The infirmary was in order, I will give him that. Everything strapped down, everything labelled. Bottles in racks. Instruments in trays. I found the powders myself, on the second shelf, and took one with a glass of water. I did not wait for him. I had no wish to discuss carbon again.

Then I went back to my cabin and lay down.

---

The case was under my bed. Where it belonged.

I did not take it out. There was no need. I know what is in it. I know it the way a man knows his own name, or the number of his own house.

It is a curious thing about a ship. Everything moves. The floor, the light, the water in the glass. The cabin was not the cabin I had boarded in Ushuaia. The towels had been changed and the blanket was a different blanket, and the ice outside the porthole was new every hour.

The case was the only thing in the room that had not changed.

---

I did not go up to dinner. I was not hungry, and I did not care to watch Mr. Rhodes enjoy himself for a second time in one day.

I heard the gong from my cabin, far away, like something under water. Then the ship was quiet, except for the engines.

I slept that night with the light on. Not for any reason. I prefer the light.
`,
  },
  // ───────── Szene 9 ─────────
  {
    titel: "Sabrina",
    audio: "szenen/audio/09-sabrina.mp3",
    text: `
Sixteen hundred. Port engine, oil pressure good. Starboard engine, oil pressure good. Cooling water four degrees above where I like it, so I opened the seacock another quarter turn. It came down.

That's how I'd write it in the log. That's how I'll tell it to you, if you don't mind. It's easier.

The engine room on the *Albatros* is three decks down and as long as a church. Two big diesels, side by side, like a pair of old horses in a stall. Port and starboard. They were built in Glasgow before I was born. They've been round the world more times than anyone on this ship, and they've never once stopped on me.

People think engines are loud. They are. But they're not only loud. Each one has its own voice. Port is deeper. Starboard has a little knock in it at low revs, like a man clearing his throat before he says something. When they're happy, they sing the same note. When one isn't, you hear it before any gauge tells you.

That afternoon they were both happy. We were slow in the ice, so they were taking it easy. Purring, nearly.

I was happy too. I'd like that written down somewhere.

---

Sixteen thirty. Changed the fuel filter on starboard. Cleaned the strainer. Wiped down.

My da had a fishing boat out of Dingle. An old Kelvin engine in her, older than him. I was six the first time he let me hold the spanner. Eleven when I could take the injector out on my own. My brothers wanted the nets and the money. I wanted to know why the thing went.

Nobody ever stopped me learning. They just never expected me to get on with it. That's a different thing. I got on with it anyway.

On a ship, the engine room is mine. Upstairs is theirs. The guests, the brass, the chandeliers. I go up for meals in the crew mess and to sleep, and then I come back down, where things make sense.

Nobody comes down here. That's the best part.

---

Seventeen ten. He came down the ladder.

I heard him before I saw him. Good shoes on steel rungs, careful, one at a time, like a man who's had a drink and knows it. Then Mr. Ashby, in his shirtsleeves, with his jacket over his arm.

I'd passed him once, two days ago, in a corridor. I'd stood flat to the wall until he'd gone. I wasn't expecting him in my engine room.

"Sorry," he said. "I'm not lost. I wanted to see where the noise comes from."

I didn't say anything. I wiped my hands on my rag. They were clean, I'd just washed them, but I wiped them anyway.

"Is it all right? If I look?"

"Don't touch anything hot," I said. "That's most of it."

He laughed. He had a nice laugh.

And then he asked about the engines. Good questions. Not the ones guests ask, how fast does she go, how much does she cost. He wanted to know why there were two. What happens if one goes. How you know, before it goes. Why the starboard one sounded different.

"You can hear that?"

"Anyone can hear it," he said. "I just didn't know if it meant anything."

"It doesn't. It's just her. She's always done it."

So I told him. About the knock, and the cooling water, and the filters. About Glasgow. I showed him the logbook. I forgot to look at the floor. I forgot I was talking to a passenger. For ten minutes it was only two people and two engines, and one of them wanted to know how the other worked.

I've thought about those ten minutes a lot since. I'd rather I hadn't liked them.

---

He took a flask out of his jacket and drank from it. He offered it to me. I shook my head.

"On a ship this size," he said, "is there anywhere nobody goes?"

It was an engineering question. I gave him an engineering answer. I didn't even think about it.

"Aft deck. The lockers by the stern rail, for the mooring lines. Nobody opens those between ports. And the boat deck, when the weather's bad. Nobody goes up there in the cold unless they have to."

"Nobody," he said. Slowly, as if he wanted to remember the word.

"Only me. When something needs greasing."

He smiled at me then, as if I'd given him a present.

"Can I tell you a secret?" He came a step closer. "I've got a case full of ice."

I didn't know what he meant. I said the ice was outside, mostly.

"Not the cold kind." He laughed. He laughed for too long. Then he tapped his nose, like a child. "Sparkling. Enough to change a man's whole life. Two lives."

I didn't ask where it came from. He didn't say.

---

He was close now. Too close. I could smell the whisky on him, and soap, and something underneath that was just him.

He put his hand on my arm. Above the elbow. It stayed there.

"You're wasted down here," he said. "You know that?"

His thumb moved on my sleeve. Then his hand moved up to my shoulder, and his other hand came to my waist, and the engine room was suddenly very small.

I didn't say no. I didn't say anything. I looked at the starboard engine. I listened to the little knock, the throat clearing. I counted it. One. Two. Three. I had the rag in my hand and I was wiping my fingers, over and over, though there was nothing on them.

I don't know how to say no to people. I can tell a man his gasket is shot. I can't tell him to take his hand off me.

He must have felt it. Or seen my face, or the rag. Something.

He let go. He stepped back, all at once, like a man who's touched a hot pipe.

"Sorry," he said. "That was… I'm sorry. I've had a drink." He rubbed his face with both hands. When he took them away he looked younger, and tired. "That's not an excuse. I'm sorry."

I nodded. I couldn't do more than that.

"Is there someone?" he asked. Quieter. "Upstairs?"

I opened my mouth, and nothing came. I looked at the floor.

"Lucky man," he said.

Then he looked over my shoulder at the doorway, and his face changed.

I turned round.

Somebody had been standing at the top of the ladder, in the doorway to the passage. I saw the movement. A dress. The hem of a dress, dark, going round the edge of the door. Then nothing. Footsteps on the steel, light and quick, going away.

Nobody wears a dress in an engine room.

He didn't say anything. He looked at the empty doorway for a long time.

---

Then he picked up his jacket.

"I should go and dress for dinner," he said. He smiled at me, but it wasn't the same smile. "Thank you for the tour. Truly."

He went up the ladder, faster than he'd come down.

I told your colleague all this. He wrote it down. He didn't ask about the engines.

---

Eighteen-oh-five. The dinner gong. You can just hear it down here if the engines are slow. A faint bronze sound through the deckhead, like something happening in another house.

Eighteen fifteen. Port engine, oil pressure good. Starboard engine, oil pressure good. I wrote it in the log. My hand was shaking, so the numbers are ugly. You can look. They're still true.

Then I went up to the galley.

Martin was cooking for four. Lamb, I think. Something with rosemary. He had his back to me, at the board, chopping. I came in and stood by the door with my hands in my pockets so he couldn't see them.

I wanted to tell him. I wanted to tell him so much it was like a stone in my throat.

But what would I say? A passenger came down and was kind to me and then wasn't, and then was sorry. I didn't do anything. I didn't do anything at all. That was the whole trouble.

Martin doesn't talk much. In two years he's told me one thing about home. A brother. Younger than him. Dead at nineteen, at work. That's all he said, and he said it to the window, not to me. I've never asked for more. You don't, with Martin. You wait.

So I didn't tell him. I stood there and said nothing, which is what I'm best at.

He looked round at me. Just once. A long look.

The knife stopped on the board.

Then it started again.

I went to the crew mess and sat down with a cup of tea I didn't drink. Upstairs, they'd be sitting down to dinner. Mr. Ashby would be there with his wife, with his nice laugh, as if nothing had happened.

I thought that was the last I'd see of him that night.

It was.
`,
  },
  // ───────── Szene 10 ─────────
  {
    titel: "Frank",
    audio: "szenen/audio/10-frank.mp3",
    text: `
The gong for dinner had gone ten minutes before. I heard it from the bridge. I always take my dinner late on this run. Somebody has to mind the ship, and there was nobody else.

The light was flat and grey. Grey water, grey ice, a grey line where they met. A little snow had started. Not much. It came at the windows sideways and melted there.

The barometer was lower than the night before. I'd stopped tapping it. It only ever told me the same thing.

Then I heard steps.

On the deck below the bridge wing. Slow ones. Two people, maybe.

I stood still and listened.

Nobody should have been out there. Not in that weather. Not at that hour. Dinner had just started. Everyone on this ship was either eating it or serving it.

The steps came closer. Then voices. The wind tore them up before they reached me, so I only got pieces. A word. Half a word. A laugh that stopped too soon.

A man. And a woman.

I tried to put faces to them. I couldn't. On a ship this empty you'd think it would be easy. It wasn't. The wind makes everybody sound like a stranger.

Then the voices were gone. The steps too.

Lovers, I thought. Or a quarrel. On a ship, it's usually one or the other, and it's none of my business either way.

I turned back to the sea. A floe the size of a tennis court slid past to port. I watched it go. I checked our heading. I lit a cigarette.

Then I heard it again.

Not steps, this time. Something else. Muffled. Wooden. Once. Then once more.

I held my breath.

Nothing. Just the wind, and the snow ticking on the glass.

Maybe I'd imagined it. Ice in the rigging makes all kinds of noises. A loose block can knock for an hour before anyone finds it. I've heard ships talk to themselves my whole life.

But I couldn't let it go.

Thirty-one years at sea, and I still can't leave a noise alone. I've thought about that a good deal since. Whether things would have gone differently if I could.

I set Iron Mike. I took my oilskin from its hook. I went out into the cold.

---

When I came into the dining room, they were on dessert.

On a full run, that room drowns out the engines.

That night I could hear the snow against the portholes.

I was used to it being empty by then. We all were. But it was emptier than the nights before. I couldn't have told you why. I just felt it, standing in the doorway. Too many white tables. Too many chairs pushed in.

"Captain!"

Mr. Rhodes raised his glass to me from across the room. White suit, silver hair, a cigar he hadn't lit yet. He looked like the only man in the world who was enjoying himself.

"Join me. You must try this. Your cook is wasted on a ship."

I said I'd eaten. I hadn't. He waved at the chair beside him, and somehow I was sitting in it.

Lisa brought the dessert. Some sort of tart, with cream. She set it down in front of me with a little smile and went on round the table. She was humming. Something slow, under her breath. A girl in a good mood, I thought. At least somebody was.

There was no sign of the cook. The galley door stood open, and nothing moved behind it.

Rhodes watched me pick up the fork.

"You look frozen, Captain."

My hands were cold. I hadn't noticed until he said it. My cuffs were wet where the snow had melted on them. I put my hands in my lap.

"It's the bridge," I said. "The heating's never been right up there."

"Of course." He smiled. "Of course it is."

He took his time lighting the cigar. He turned it in the flame until it was burning evenly all the way round. Then he leaned back.

"Tell me something. Does a captain know everything that happens on his ship?"

"Most things."

"Most things." He liked that. "Who goes where. Who has a key to what. Who carries what aboard."

"I don't ask what people carry aboard, Mr. Rhodes."

"No?"

"Rich people have their reasons. Their reasons are none of my business."

"A sensible policy." He tapped his ash into the saucer. "I've always found that most problems solve themselves. If no one asks too many questions."

He was looking at me the way I look at a man across a card table. Waiting for something to show on my face.

I know that look. I've worn it.

"Do you play cards, Mr. Rhodes?" I said.

It came out before I thought about it.

He laughed, quietly. "No, Captain. I don't gamble." He drew on the cigar. "I own the house."

I ate the tart. I couldn't have told you what it tasted like.

Mr. Rhodes talked about Kimberley. The heat there. The dust. Shafts so deep a man could go down at sunrise and not see daylight till the next morning.

"You have to be firm with the men," he said. "It's the only thing they understand."

Martin was back, from wherever he'd been. He came for the plates. He stood beside my chair a moment longer than he needed to. Then he took them and went back to the galley.

After that Rhodes talked about the weather in London, and about a horse he'd once owned. I nodded in the right places.

Upstairs, Iron Mike held our course through the grey. Nobody was on the bridge. I should have gone back up.

I didn't. Not for a while.

It was a long time before my hands were warm again.
`,
  },
  // ───────── Szene 11 ─────────
  {
    titel: "Julia",
    audio: "szenen/audio/11-julia.mp3",
    text: `
You asked whether we were happy. I don't see what that has to do with anything. But I'll tell you about that night, since you asked about that too.

I didn't go to dinner. I had a headache.

I sat in the library for a while, with a book I didn't read. I heard the gong from there, far away, somewhere below. I thought of the dining room and all those white tables. Somebody ought to be down there, I thought, to make it feel less empty. Usually that somebody was me.

Then I went to our cabin. I told myself I'd lie down for ten minutes.

The cabin was warm. Sabrina had seen to the heating when we came aboard, and it had worked beautifully ever since. I lay on top of the covers without changing. I turned the pillow over, so the cool side was against my face. My skin felt tight, the way it does after a whole day on deck in the wind. I hadn't been on deck.

After a while I got up and took off my dress. I hung it up properly. My mother taught me that. Whatever happens, you hang it up properly. I washed my face. Then I washed it again. I got into bed on my side and left his side free.

I lay there and thought about him. Not about where he was. About him.

I met Robert at a party in Soho, the kind my family didn't go to. Everybody there was talking. Robert was the only one listening. He asked me what I wanted. Not what I did, or who my father was. What I wanted. I laughed, because nobody had ever asked me that, and then I couldn't stop laughing. He waited until I'd finished. Then he asked again.

I told him. I've forgotten what. I remember that he remembered, weeks later, every word.

My family were against it, of course. A newspaperman. No money, no people, two rooms above a tobacconist. My father said he'd give it a year. That was nine years ago.

On the day of his first front page we drank cheap wine on the floor. I gave him a watch. He read the piece out to me three times.

He loved it, the paper. He used to come home with ink on his fingers and the whole day still in his head, and he'd tell it to me in bed until the birds started. Who said what. Who lied. Who thought nobody had noticed. He noticed everything.

He didn't tell me so much any more. Not for a year or so. He still went to the office every morning. He still came home with ink on his finger. But when I asked about his day, he asked about mine.

His cuffs had gone thin. I offered to have his shirts turned. He said no, he liked them as they were. My father would have bought him a dozen new ones, and Robert would never have let him. He wanted to give me everything himself. He used to say that like a promise. Lately he said it like a debt.

This trip was his idea. My parents had booked it months ago, and then they lost interest, because of some business with the ship. Robert said, "Let's go instead. A second honeymoon, Jules. The end of the world." So I asked them for the tickets. I begged, if you want to know. My mother gave in first. She always does.

Footsteps went past in the corridor. Not his. Too heavy. Later, another pair, quick and light. Not his either.

I didn't let myself guess where he was.

Some time after ten I heard laughter. It came up through the floor, from the lounge, I think. Two or three voices. Then a woman singing. Something slow. I couldn't make out the words. I lay and listened to it for a long time. It was very beautiful. I remember being angry that it was so beautiful.

Outside, it was snowing. I could hear it against the porthole, very faint, like someone brushing down a coat.

The singing stopped. Somebody laughed once more.

I must have fallen asleep after that. I don't remember deciding to.

---

When I woke, the porthole was grey. His side of the bed was smooth. His pyjamas were still folded on his pillow.

I put on my warmest things. I did my hair. I didn't hurry. I think I believed that if I didn't hurry, there was nothing to hurry about.

The dining room was laid for breakfast. Mr. Rhodes sat at his usual table with the newspapers he'd brought from Buenos Aires. He read them every morning as if they were new. Dr. Bosch sat at the far end of the room, as far from him as the room allowed. Nobody else.

"Good morning, Mr. Rhodes. Dr. Bosch. Has either of you seen my husband?"

Mr. Rhodes lowered his paper. "Not since yesterday, Mrs. Ashby. Is something the matter?"

"No. He went out early, I expect."

Dr. Bosch said he had not seen him. He said it to his plate.

Lisa came over with the coffee. When I said Robert's name, the pot stopped over my cup, just for a moment. Then it went on pouring.

"He'll have slept somewhere warm, Mrs. Ashby," she said. She gave me a lovely, bright smile. "Men do, on holiday."

"Thank you, Lisa," I said. I didn't drink the coffee.

The lounge was empty. The chairs were still pulled close round one table. Three glasses, an ashtray, a bottle with an inch left in it. Nobody had cleared it away yet.

I tried the promenade deck, as far as the snow would let me. Nobody.

Then I went down to the engine room.

I can't tell you why. Because nobody else would think of looking there, perhaps. The ladder was steep. The noise came up to meet me, and the heat, and the smell of oil.

Sabrina was at the far end with a clipboard. She saw my shoes first, I think, and then the rest of me. She wiped her hands on her rag. They were perfectly clean.

"Mrs. Ashby."

"Good morning, Sabrina. I'm sorry to bother you. I'm looking for my husband. He didn't come back last night."

She looked at the floor. Then at the engine. Then at me.

"I haven't seen him," she said. "Not since…" She stopped. "Not today."

"No. Well. Thank you."

I turned to go. She put the clipboard down.

"I'll come with you," she said.

I hadn't asked her to. I was grateful. I still am.

On the stairs she went ahead of me, quickly. She didn't go towards the cabins or the bridge. She went aft.

"Where are we going?"

"There are lockers aft," she said, without turning round. "Nobody goes there."

"Why would he go where nobody goes?"

She didn't answer. She held the door to the deck open for me and looked at the floor.

---

It was very cold. The sky was grey, and everything under it was white. It had snowed all night, and nobody had walked there since. Ours were the first footprints.

The lockers run along the rail at the stern, a row of wooden boxes for ropes and life jackets. Something was lying beside them. A long shape, white on top and dark underneath.

Sabrina stopped. She put her arm out across me, the way you do in a motorcar when you brake too hard.

I walked into it. Then I walked past it.

He was lying on his back, with his face turned towards the sea, as if he'd heard something out there. There was snow on his shoulders and in his hair. His face was clean, almost polished, the way it looked in the mornings after he'd shaved. There was snow in the fold of his collar. One hand lay open on the deck beside him, bare.

The watch was on that wrist. The glass was cracked straight across. The hands had stopped at twenty past six.

I knelt down. I don't remember deciding to. I said his name, the way you'd say it to someone asleep in a chair. I touched his face. It was as cold as the deck.

Behind him, one of the lockers stood open. There was nothing in it but snow.

---

Sabrina rang the ship's bell. I'd never heard it before. It went on and on, and then it stopped, and then they came.

They came one at a time, out of the door and into the snow. Each of them stopped at the same place, where Sabrina had stopped.

Martin came first, in his apron, a cloth still in his hand. He looked at Robert. Then he looked at Sabrina, and he kept looking at her. I thought he was afraid she'd faint. She was very white.

The Captain came next. He'd come down from the bridge without his coat. He took one look and said nothing at all. His coin was going over his knuckles, round and back, round and back. I'd seen him do it at dinner. I thought it must steady him.

Mr. Rhodes came out with his cigar. The wind had put it out. He stood there and lit it again. Everybody has their own way of not shaking, I thought.

Dr. Bosch stopped further back than the others. He didn't look at Robert. He looked at the open locker. He looked at it for a long time, turning the ring on his finger. Some men can't look at the dead, I thought. He was a scientist. Perhaps he'd never seen one.

Lisa came after him. She put her hand over her mouth and stayed by the door. She didn't say a word. She didn't come any closer. She was so pale her lips looked blue.

Then a stick on the stairs. Tap, a step. Tap, a step. Henry came out into the snow slowly, because of his leg. He was sweating. In that cold. I could see it on his forehead.

"Let me through," he said, though nobody was in his way.

---

He got down beside Robert on one knee and laid his stick on the deck. It took him a long time. Nobody helped him. I don't think anybody knew how.

Then he was different. His hands were quick. He talked while he worked, not to us, more to himself, and his voice was steady for the first time.

"A fracture. Here, at the back of the skull." He touched Robert's head very gently. "Rigor in the jaw. The neck. The arms." He tried the arm, then the leg. "Not yet the legs. Not fully." He laid his palm flat on Robert's chest, under the coat. "Very cold. In this weather that tells us less than you'd think."

He sat back on his heel. He pushed his glasses up. They slid down again.

"Between ten o'clock and midnight," he said. "I can't be more exact than that."

Somebody let out a breath. The Captain's coin had stopped. I thought he'd dropped it. He hadn't. It lay quite still between his fingers, and he was looking at Henry.

I heard myself say it before I knew I would.

"His watch says twenty past six."

Everyone looked at me. Then at the watch. Henry looked at it too. He didn't say anything.

"Watches stop," Mr. Rhodes said mildly. "They aren't always right."

"Or a fall breaks them," Dr. Bosch said. "At any time." He was still looking at the locker.

"Which is it, Doctor?" Martin said.

"I've told you what I see," Henry said.

"At twenty past six we were all at dinner," Mr. Rhodes said.

"Not all," Martin said.

And then everybody was talking at once. Who'd been where. Who'd gone to bed early. Who'd heard what, and when. Nobody listened to anybody. Every one of them was looking at somebody else. Nobody was looking at Robert any more, except me.

Lisa had come closer by then. "*Dios mío,*" she said, very quietly, to nobody. Then she was beside me with a blanket from somewhere, and she put it round my shoulders and her arm round me, and she held on. "Ay, Mrs. Ashby. Ay, I'm so sorry."

She was crying now. She cried beautifully, the way women cry in films, the tears just running and her face not spoiled at all. I remember thinking that. I remember being ashamed of thinking it. She was being kind to me. She was the only one who was.

"That's enough," the Captain said. He didn't raise his voice, but everybody stopped. "Nobody touches anything. Martin, fetch a sheet."

I let Lisa lead me inside. At the door I took the blanket off and gave it back to her.

I went back to our cabin. There was something I had to do before anyone else did.
`,
  },
  // ───────── Szene 12 ─────────
  {
    titel: "Frank",
    audio: "szenen/audio/12-frank.mp3",
    text: `
Port Stanley answered on the third call.

"Albatros, this is Stanley Radio. Say again your last."

I said it again. A passenger. Dead. Found on the after deck this morning. The voice on the other end was young. He asked me to spell the name. I spelled it. A-S-H-B-Y.

"Stand by, Albatros."

I stood by. The set hissed. Out of the window the sea was the colour of a gun barrel, and the snow had stopped at last. It had snowed all night. The foredeck was white from rail to rail.

Then an older voice came on. He wanted our position, our speed, how many souls aboard. Nobody was to touch anything more than they had to. Nobody was to leave the ship.

"Nobody's going anywhere," I said. "There's nowhere to go."

He didn't laugh. I hadn't meant him to.

When he'd signed off, I took her off autopilot and brought her round myself. North, for the Falklands. Three days, maybe four. Behind us the ice went on being white and enormous, and it didn't care one way or the other.

---

We'd moved him before breakfast. Martin and I.

There was nowhere else to put him. A ship this size has no proper place for the dead. The only cold room is the galley's, behind the heavy door, with the meat and the butter and the crates of eggs from Ushuaia.

Martin cleared a shelf. He did it carefully, the way he does everything. He moved the butter to the floor. Then we went up for Robert.

He was stiff by then, and heavy, and the sheet kept catching on the snow. Martin took the shoulders. I took the feet. When we lifted him, Martin stood a moment and looked down at the place where he'd been lying.

I didn't look. I was looking at the sky. More snow on the way, by the colour of it.

We carried him down the companionway, one step at a time, and laid him on the shelf in the cold. Martin straightened the sheet over his face. His hand went to his chest, to that brass thing he wears on a cord, and stayed there.

"He should have a priest," Martin said.

"He'll get one. In Stanley."

Martin nodded. Then he shut the cold room door, and slid the bolt, and went back to his stove. He had breakfast to make. Somebody had to.

---

A death at sea goes in the log. Date, time, position, cause, signed by the master and the ship's surgeon. It's the same form it was in the Navy. Only the ships have changed.

Henry came up to the chart room at ten. He'd shaved. He'd cut himself doing it, just under the jaw, a little nick with a fleck of paper on it.

"Cause of death," I said.

"A blow to the back of the head. Consistent with a fall."

I wrote it.

"Time of death?"

"Between twenty-two hundred and midnight."

I wrote that too. *Between 2200 and 2400.* My pen was moving fine until it reached the end of the line. Then it stopped.

Just above it on the page was the night before. My own hand. The weather, the way I write it every watch. *1800. Wind SW 5. Light snow, steady. Vis. 3 miles.*

You'll have seen the log. It's all there.

"Captain?"

"Pen's running dry," I said. I shook it. It wasn't. I finished the line.

Henry signed under my name. His signature was small and neat, like a schoolboy's. He blotted it twice. Then he stood there with his hands in his cardigan sleeves.

"It's cold in here," he said.

It wasn't. The chart room's the warmest place on the ship. The heating pipe runs right under the table. There was a shine on his top lip.

I've sat across from a lot of men in thirty years. I know what a man looks like when he's holding something. Henry looked like that. I expect I did too.

"Thank you, Doctor," I said.

He went. Tap, a step. Tap, a step. I listened to him all the way down the ladder.

---

Mr. Rhodes came up to the bridge before lunch.

He had a blanket over the white suit, the way he wears it on deck, like a cape. He looked at the compass. He looked at the chart, where I'd pencilled the new course. Then he looked at me.

"Stanley, Captain?"

"Nearest police, Mr. Rhodes. Nearest anything."

"I see." He took his time with the cigar. "This is a private charter. You'll remember that. What happened to Mr. Ashby is a tragedy. But it's a private tragedy. His wife will want to take him home to England. Not to some island full of sheep."

"There are rules for this, sir."

"There are always rules." He smiled. "And there are always people who understand that rules are written by men. I'm sure we can come to an arrangement, Captain."

The coin was going over my knuckles. Over, and back.

"I'll tell the inspector your views," I said.

He smiled a little wider. He looked at me for a long moment. It was the same look as at dinner the night before. A man across a card table, waiting to see what shows.

Then he nodded, as if I'd answered something.

"Do," he said, and went below.

I let it go. You let a lot go in my job. It's most of the job.

---

I'm not a policeman. I've never pretended to be. But she's my ship, and a man died on her, and the man on the radio would want to know who was where.

So in the afternoon I went down to the crew mess and started asking.

I started at the gong. That's where a good report starts. At the beginning.

Lisa was clearing cups. She stopped with one in each hand.

"But the doctor said ten o'clock, Captain."

"I heard him."

"So why ask about dinner?"

"Because a report starts at the beginning, Lisa. Not halfway through."

She thought about that. Then she smiled at me, the bright one, and went on with the cups.

Martin was at the board in the galley, slicing onions. I asked him where he'd been when the dessert went out.

He didn't look up. "Stores."

"Long time in the stores."

"Big ship."

The knife went on. Thin slices, all the same. I remembered the galley door standing open the night before, and nothing moving behind it. I didn't say so. I just stood there long enough for him to know I'd noticed.

Sabrina was in the engine room, under the starboard engine, with only her boots showing. She slid out when I said her name.

I asked about the evening. She showed me her log. *1815. Port engine, oil pressure good. Starboard engine, oil pressure good.* The numbers were scrawled, not like her. The next line was in her usual hand. *2150. Both engines normal. All quiet.* Between the two, nothing.

"And in between?"

"Here," she said. "With the engines."

"Anyone with you?"

She looked at the starboard engine. As if it might answer for her.

"No, Captain."

That evening I wrote two names on the back of a weather form. *Martin. Sabrina.* Just the names. Nothing after them.

I looked at them for a long time. I didn't like them there. I've trusted Sabrina with my engines for years. I drink Martin's coffee every morning, black, and I've never once had to ask for it. Neither of them could tell me where they'd been while the rest of us ate dessert.

The doctor had said ten o'clock.

I folded the form and put it in my breast pocket.

---

It was after ten, and still light, the way it stays light down there, when Dr. Bosch came up the bridge ladder.

The last time he'd come up, it was about the heating, and he'd walked straight in. This time he stopped in the doorway with one hand on the frame. His bow tie was crooked. I'd never seen it crooked. He saw me looking, and straightened it, and then he straightened it again.

"Captain. You will search this ship."

"Search it for what, Dr. Bosch?"

"For a thief."
`,
  },
  // ───────── Szene 13 ─────────
  {
    titel: "Albert",
    audio: "szenen/audio/13-albert.mp3",
    text: `
I bolted the door at a quarter past eleven. Then I checked the bolt. Then I checked it again, because the first time my hand had not been quite steady, and a thing done with an unsteady hand has not been done.

The case was under my bed. Where it belonged.

---

I had been to the Captain. I had asked him to search the ship.

He looked at me as if I had asked him to search the sea. Americans have that look. They are polite about it.

"For a thief," I said, and he said he would think about it.

There is a thief on this ship. That is not a feeling. It is a conclusion. A man is dead on the aft deck, and beside him is a locker, and the locker is open, and there is nothing in it. I stood there this morning with the others and looked at it for a long time. I can only guess what was in that locker. I do not have to guess very hard.

The others looked at the dead man. That is the difference between us.

---

I sat on the bunk in my shirt sleeves. The holster was on the chair, where I could reach it. The curtain was drawn, but the light came round the edges anyway. It does not get dark here. I find that indecent.

I thought about the young doctor.

He had knelt by the body and turned the wrist and looked at the eyes. He had done it well. I will say that for him. Then he had stood up and said, *Between ten o'clock and midnight.* He said it the way a student gives an answer he has learned the night before.

Between ten and midnight I was in this cabin. Alone. With the light on.

I said so to no one, out loud, to hear how it sounded. It sounded like a man saying he was alone.

---

At half past eleven someone knocked.

Not loudly. Two knocks, and then a wait, as if the person knocking had all the time in the world and was prepared to spend some of it on me.

"Doctor Bosch. It's Rhodes. A word."

I did not answer. I put my hand on the holster.

"I can stand out here, of course," he said, through the door. "The corridor is very comfortable. And very quiet. Voices carry, on a ship. You'd be amazed what carries."

I took my hand off the holster and drew the bolt.

He was in a silk dressing gown, wine red, with a cigar he had not lit. He came in and looked round my cabin the way he looks at the ice, as if he were deciding what it was worth. Then he sat down on my only chair, on top of my holster, and did not seem to notice.

"Terrible business," he said. "That young man."

"Yes."

"A journalist, I'm told. Did you know that?"

"I do not concern myself with the professions of other passengers."

"No. Of course not." He turned the cigar in his fingers. "I'll tell you why I've come, Doctor. I can't sleep. At my age you don't. And I lie there and I think, I've paid a very great deal of money for something I've seen exactly once." He smiled. "Humour an old man. Let me look at them again."

"It is late."

"It is. So it won't take long."

---

I have told you the case was under my bed. I am telling you now that it was not.

It has not been under my bed since the iceberg.

At the stern, that morning, I did not tell Mr. Ashby to go to the devil. I said that afterwards, to the mirror, in German, several times. At the rail I said nothing at all. I picked up the case from where it stood against my shoe, and I held it out to him, and he took it. He said thank you. He was polite to the end. Then he carried it away under his coat, with the iceberg behind him, and I stood at the stern and was sick over the side, which no one saw, because they were all looking at the ice.

That is what happened. The rest I told to the mirror, until it sounded true.

---

"Well, Doctor?"

I did not kneel. There was no point in kneeling.

"They are in a safe place," I said.

"Under the bed, I'd have thought. You're a man of habit." He was still smiling. "Unless, of course, a young man walked off with them."

I turned my ring. Once, all the way round. Then I turned it again.

"You knew."

"I knew he had them. I didn't know he'd be dead." He looked at the cigar. "And now he is, and his locker's empty, and you are going up to the Captain at ten o'clock at night, asking him to search the ship. I wonder why a man would do that, Doctor. If he had his stones safe under the bed."

"I did not kill him."

"I never said you did."

"I was here. All evening."

"Alone?"

I said nothing.

"Mm," Mr. Rhodes said. He looked at the end of his cigar. "I'll tell you what I'd think, Doctor, if I were a policeman in Port Stanley. A man has something taken from him. Something he values very highly. He goes to ask for it back. Politely, at first. It's an icy deck. People slip."

"That is absurd."

"Is it?"

"If I had killed him, I would have them!" I heard my own voice, and could not stop it. "Do you think I would leave them in a locker for the cook to find? You do not understand. Those stones are the proof. The only proof. Without them there is nothing. *Nichts!* Nothing!"

The cabin was very quiet after that.

Mr. Rhodes's smile grew a little wider. Not much. A man who was not watching would have missed it. He took a box of matches from the pocket of his dressing gown and lit his cigar, slowly, turning it in the flame until it was burning evenly all the way round. He took his time over it. I have never seen a man take so much time over a match.

"Nothing," he said. "Well. That's a great pity, Doctor. For everyone."

He stood up. He looked down at the chair, and saw the holster for the first time, and looked at it with mild interest, as one looks at a dog that belongs to someone else.

"Good night," he said. "Do sleep well."

---

I bolted the door behind him. I checked the bolt.

I had said too much. I knew it before he had finished lighting the cigar.

In the saloon I had told Mr. Rhodes that my notes were in a safe in New Jersey. There is no safe. There are no notes. The method is not written down anywhere. It is here, behind my eyes, and nowhere else in the world.

Since the saloon, that lie had been my insurance. A man does not murder the only copy of a thing he wants buried, while he believes there is another copy.

Now he knew there was not.

I took the gun out of the holster. It is a small gun, and old, and I have only ever fired it at a target. I lay down on the bunk in my clothes, with the light on, and held it on my chest with both hands.

Somewhere a door closed. I cocked the gun.

I did not uncock it.
`,
  },

  // ───────── Szene 14 ─────────
  {
    titel: "Henry",
    audio: "szenen/audio/14-henry.mp3",
    text: `
Dr. Bosch didn't come to breakfast. Lisa knocked at nine with a tray, and nobody answered, and she came and found me instead of the Captain. I don't know why. I didn't ask.

I knocked three times. I said my name. After a long time the bolt went back.

He was dressed. Yesterday's suit, yesterday's collar. No bow tie. I had never seen him without one. His face was grey, the way faces go after a night with no sleep in them, and the skin under his eyes looked bruised.

"I did not send for you," he said.

"No. May I come in anyway?"

He thought about it. Then he stepped back.

The cabin was very warm. The light was on, though it was day outside. The bunk hadn't been slept in. It had been lain on. There's a difference, if you look at a lot of beds. And under the pillow, where the corner had been pushed up, I could see the butt of a gun. Small. Dark. The grip worn smooth.

He saw me see it. He didn't move to hide it.

"Sit down, please, Dr. Bosch."

He sat on the edge of the bunk. I took his wrist. His pulse was a hundred and ten. His hands were cold and shaking, a fine fast tremor, the kind you can't stop by wanting to.

"You haven't slept."

"I am aware."

"I can give you something. A barbiturate, a small dose. You'd have six hours…"

"No." He said it too quickly. Then, more carefully: "I would like the opposite, Doctor. If you have it."

I did, of course. Caffeine tablets. Every ship's medicine chest has a bottle of them. I started telling him about them, how they block adenosine at the receptor, so the brain never gets the message that it's tired. It's a neat trick, chemically. The body keeps asking to stop, and the message never arrives.

He let me talk. I think it was the first time in a day that anyone had talked to him about something he understood.

"There is a thief on this ship, Doctor," he said, when I'd finished. "The Captain does not believe me."

I pushed my glasses up. The cabin was very warm.

"I'm sure he's doing everything he can," I said.

I gave him two tablets in an envelope. Not more than two in a day, I said. He nodded. He didn't look at the envelope. He looked at the door.

I didn't mention the gun to anyone.

---

Lunch was the one table in the middle of the dining room, as always now. Mr. Rhodes. Mrs. Ashby, very upright, eating nothing. Dr. Bosch didn't come. I sat at the end, with my stick hooked over the chair.

Lisa brought the bread. She said "Doctor" when she put the basket down, and that was all, and she didn't look at me. I looked at her hands. They were steady. I don't know why that was worse.

Martin served the fish himself.

He leaned in over Mr. Rhodes's shoulder to set down the plate. As he straightened, the cord at his neck came loose from his collar, and the brass token swung out on it and hung there, turning.

Mr. Rhodes caught it between two fingers.

He did it gently. The way you might stop a fly. He turned the token over and looked at the number stamped on the back, and then at the other side.

"Bultfontein," he said. He smiled. "One of mine."

Martin stopped moving.

I don't mean he stood still. Waiters stand still. I mean everything in him stopped. The hand with the empty tray. The breath. I've seen it in the wards, once or twice. A man hears a word from a doctor and his whole body waits to see if it heard correctly.

"Where did you come by this?" Mr. Rhodes said.

"My brother."

"Ah." Mr. Rhodes let the token go. It swung back against Martin's shirt. "Those are meant to be handed in at the shaft, you know. They're company property."

Nobody at the table said anything at all.

Martin went back to the galley. Usually, after he's served, you hear the knife going on the board. Onions for supper. Something. That day, for the whole of lunch, there was no sound from the galley at all.

---

At three the Captain came to find me.

"I'm talking to Martin and Sabrina again," he said. "I'd like an officer there. For the record."

"I'm not much of an officer."

"You're what I've got."

The crew mess is small. One table, two benches, a calendar from a ship's chandler in Montevideo, still on October. Martin sat on one bench and Sabrina on the other, not beside each other. The Captain stood. I sat at the end, with a notebook I didn't write in.

He asked them the same question as the day before. Where were you while the dessert went out?

"Stores," Martin said.

"Engine room," Sabrina said.

"Lisa served the dessert, Martin. That's your job."

Nothing.

"Sabrina, your log has nothing in it between a quarter past six and ten to ten. Three and a half hours. That isn't like you."

She looked at the table.

"One of you," he said, "could clear the other with a single sentence. I'd bet my ship on it. And neither of you will say it."

He waited. They waited. I could hear the engines through the bench, and the ticking of a pipe somewhere, and nothing else.

I'm a doctor. I notice hands.

Sabrina wasn't looking at Martin. She was looking at Martin's hands, flat on the table. And on the shoulder of Martin's white jacket, just where a hand would rest if someone stood behind him and put one there, was a black mark. A thumbprint. Engine oil.

Martin had no business in the engine room. None at all.

So he'd been down there with her, and close enough for that. When, and what the two of them had been doing while the dessert went out, the mark didn't say. Only that whatever it was, they were in it together.

I didn't say anything. I'm not proud of that, but it wasn't hard. I know something about sitting very still while somebody looks for you.

After twenty minutes the Captain let them go. They went out separately, a minute apart. He stood at the porthole for a while with his back to me.

"Well, Henry," he said. "What do you make of that?"

"I don't know, sir."

He nodded slowly, as if that was the answer he'd expected from me.

He never asked me where I'd been at dessert. I never asked him either.

---

That evening I went up for air. The fog had come down, and the deck lamps made yellow rooms in it, one after another, all the way along the rail.

Mr. Rhodes was in one of them. Alone, with his cigar.

"Doctor Ward." He sounded pleased, as if he'd been hoping for company. "A word, if you've a moment. How is our friend Dr. Bosch? I hear he's not been well."

"He's tired."

"Tired. Yes." The cigar glowed and faded. "Is he sleeping, would you say?"

"Not much."

"No," Mr. Rhodes said. "No, I shouldn't think he is."

He smiled at me, very kindly, and wished me good night.
`,
  },

  // ───────── Szene 15 ─────────
  {
    titel: "Lisa",
    audio: "szenen/audio/15-lisa.mp3",
    text: `
There is a kind of film where the girl searches a house.

You know it. Night, a candle, a long corridor. She opens drawers. She lifts the corner of a carpet. Every door creaks, and the music climbs, and you want to shout at her to stop. She never stops. That's the film.

Mine had no candle and no music. It had a tray.

---

I took Mrs. Ashby her tea at ten.

She hadn't asked for it. Nobody asks for anything on this ship any more. They sit in their cabins and wait for Stanley. So I knocked, and I said, "Tea, Mrs. Ashby," in my brightest voice, and after a while she said, "Come in, Lisa."

She was sitting by the porthole in a grey dress, with her hands in her lap. Not reading. Not sewing. Just sitting, very straight, the way they teach girls like her to sit. She smiled at me. She always smiles. Even then.

I put the tray down on the little table. I took my time.

His side of the cabin was still his. A hairbrush on the shelf, with a few dark hairs in it. Two shirts on hangers, the cuffs gone thin. His pyjamas folded on the pillow. Nobody had touched them. I understood that. I wouldn't have touched them either.

His coat was not on the hook. Of course not. He had been wearing it. The coat was down in the cold room with him, behind Martin's bolt, and if the notebook had been in the pocket, the Captain would have found it. Or the doctor. And somebody would have looked at me differently by now.

Nobody had. So it was here. Or somewhere he sat.

I moved the sugar bowl. I straightened the cup. My eyes went over the shelf, the drawer under the bunk, the writing case on the chair. Black leather, small. That was all I was looking for. Something the size of my hand.

"Are you looking for something, Lisa?"

"Only the sugar tongs, señora. I'm so stupid today."

"I don't take sugar," Mrs. Ashby said. "You know that."

She said it kindly. She was still smiling. I laughed, and said something about my head, and went out with the tray. In the corridor I found I was humming. I stopped.

---

He liked the lounge. He liked the chair by the piano, the one with its back to the wall, so he could see the whole room. A man who listens likes to see who's coming.

I did the lounge as if I were cleaning it. I lifted every cushion. I ran my hand down the sides of the chairs, where coins go, and pencils, and once in Punta Arenas a set of false teeth. I found a button. A matchbook from Buenos Aires. A hairpin that might have been mine.

No notebook.

The library is one deck up, at the back of the ship. Nobody uses it. Mrs. Ashby sometimes, and Robert, in the afternoons, when he said he was reading. Three shelves of books nobody chose, and two leather chairs, and a big window that looks straight down on the stern.

Mr. Rhodes was standing at it.

I nearly dropped my duster. He didn't turn round. He had his cigar, unlit, and his hands behind his back, and he was looking down. I knew what was down there without looking. The rail. The row of lockers. The place where the snow had been trodden flat by all of us, yesterday morning, and then snowed over again.

"Excuse me, sir. I'll come back later."

"Not at all." Now he turned. He smiled at me, the slow one, like a man who has just remembered the name of a dog. "Come and see. It's a remarkable view."

I didn't go. I stood by the door with my duster.

"You can see the whole of the stern from here," he said. "Everyone who comes. Everyone who goes." He looked down again. "People forget about windows, I find. They think that when they're outside, they're alone."

"Yes, sir."

"Carry on, my dear. I'm only an old man looking at the sea."

He went past me and out. The door closed. I stood there with my heart going like a little drum.

Rich men like to look at where things happened. They go to the place where the old king was shot and buy a postcard. That's all it was. I told myself so. I did the shelves, every book, one by one. I did the chairs. I did the little table by the window, and I didn't look down.

No notebook there either.

---

At four the Captain sent for me.

The crew mess, he said. I knew why. He'd had Martin and Sabrina in there since three. I passed them on the stairs. Sabrina first. Then, a minute behind her, Martin, who didn't look at me at all.

I could have told the Captain a thing or two about those two. I didn't. You don't, on a ship. And I didn't know where they'd been that night any more than he did.

The Captain was standing by the porthole. And at the end of the table, with his stick hooked over the bench and a notebook open in front of him, was Henry.

"Sit down, Lisa," the Captain said. "The doctor's here for the record. Nothing to worry about."

I sat down. I smiled at Henry. He looked at his notebook.

Poor Henry. If I say good morning to him, he goes red to his ears.

"Tell me about the evening," the Captain said. "From the gong."

So I told him.

You know when you've learned a part well. The words come out on their own, and you can listen to yourself saying them, and they sound true. I told him I was in the galley from the gong. I was tying my apron when it went. Martin was at the stove. I did the plates. I did the sauce. I washed the soup bowls because there was nobody else to wash them. I didn't stop once. Not to sit down, not to eat, not even to fix my lipstick.

The Captain listened. His coin went over his knuckles.

"Who took the main course out?"

"Martin. Three people at one table, Captain. You don't need two of us for that."

"And Martin was in the galley with you."

"Martin was in and out." I shrugged. "Martin is always in and out. When you're working, you don't look at Martin. You look at the plates."

"Was he there, Lisa, or wasn't he?"

"Some of the time."

At the end of the table, Henry's pen moved. He wrote something short. The crew mess is never warm. There was a shine on his forehead anyway.

"And the dessert?" the Captain said.

"Martin had gone to the stores. So I took it out myself. The tart, with cream." I laughed. "And then you came in, Captain, frozen like a fish. Mr. Rhodes made you sit down. Your hands were blue. I gave you the biggest piece."

I meant it nicely. I did. He'd looked so cold.

The coin stopped. This time it stayed stopped.

"So I did," he said. "Thank you, Lisa. That'll be all."

Henry didn't look up when I went. I wanted to say something to him. Something kind, about his notebook, or the cold. But he was writing again, very small, and I left him to it.

I told the Captain exactly what I've told you. Every word.

---

In the evening I was in the galley, with the bread for supper. Martin was at the board. Onions again. He cuts them so thin you can read through them.

Mr. Rhodes came to the galley door.

He never comes to the galley. Guests don't. He stood in the doorway in his white suit with his glass in his hand, as if he'd lost his way to the dining room.

"Ice, if you have it," he said. To me. I went to the cold box.

While he waited, he looked round the galley the way he looks at everything. The stove. The pans. The back of Martin's neck, and the cord on it.

"Bultfontein," he said to Martin. Pleasantly, the way you'd name a horse. "I've been trying to place that number since lunch. Shaft four. We closed it in sixty-six. A fall, as I recall, or the water came in. One loses track." He held out his glass, and I put the ice in it. Two pieces. My hand was very steady. He didn't look at me. "A shocking waste. It took us a year to get that shaft working again."

The knife went on.

"He was nineteen," Martin said.

Mr. Rhodes swirled the ice in his glass and listened to it.

"Then he knew the risks," he said.

He thanked me for the ice, and went.

The knife had stopped on the board.

In a film, this is where the music stops too. Everything goes silent, and you can hear the clock. There was no clock in the galley. There was only the stove ticking, and the onions, and Martin's hand, flat on the board beside the knife. Then his other hand went up to his collar, to the cord, and closed round the thing that hung there.

He stood like that for a long time.

I put the bread in the oven and didn't say a word. Some things you don't say to Martin. You let him come back on his own.

---

It was late when I went up to my cabin. I took the long way, through the passenger corridor. I told myself it was quicker. It isn't.

All the doors were dark. All but one.

There was light under Mrs. Ashby's door. A thin yellow line on the carpet. I stopped, with my shoes in my hand so they wouldn't make a sound.

Inside, it was very quiet. No crying. No voice.

And then, small and dry, the sound of a page turning.
`,
  },
  // ───────── Szene 16 ─────────
  {
    titel: "Martin",
    audio: "szenen/audio/16-martin.mp3",
    text: `
You asked what I was doing on the stern. I'll tell you what I did. That's what I know.

But first Peter. Or the rest won't make sense.

---

Peter was my brother. He was nineteen. He went down at Bultfontein because the pay was better than the docks. I was at sea. There was nobody to tell him not to.

Shaft four. There was a fall, and after the fall the water came in. Seven men were below. The company sealed the shaft with them still inside. The water was coming up, and the rest of the mine was worth more than seven men.

A year later they pumped it out. They went back to work. Over him.

The token came to my mother in an envelope, with his last week's pay. Less one day.

Mr. Rhodes called it a shocking waste. He meant the shaft.

---

He smokes on the stern. Every morning, before anyone's up. One cigar at the rail, with a blanket over the white suit. I know because I'm up. I light the stove at five.

I went up at four. I didn't light the stove.

It wasn't dark. It doesn't get dark down there, not properly. The sky was grey, the sea was grey, and the snow on the deck was grey too, because nobody had swept it. The wind came round the stern in pieces. Under the boards, the engines.

I stood by the lockers. Not by his place at the rail. By the lockers, where you can see the whole of the after deck and the door you come out by.

I had nothing in my hands. My hands were cold. I put them in my pockets.

I had his name ready. Peter. I had the shaft. I had the envelope, and the pay, less one day. I had it all in order, the way you lay out a station before service. I was going to say it to him, all of it, slowly. I was going to make him hear it once.

After that I didn't have anything. I didn't think about after that.

---

At twenty past five the door opened.

Not him. Dr. Bosch.

He came out in his coat with the collar up, and no hat. His face was the colour of the sky. He didn't see me. He went along the rail to the lockers at the other end, and he opened the first one, and looked in. Then he shut it, and opened the next.

He was looking for something. He looked in every one, all the way along. Ropes. Life jackets. A fender. Snow. He put his hand in and felt around under the ropes, like a man looking for his keys in the dark.

His right hand stayed in his coat pocket the whole time. There was something heavy in it. The coat hung down on that side.

He got to the last locker. It was the one that had been open, that morning. He stood in front of it a long time without opening it.

I didn't move. It was none of my business.

---

Then the door again.

Mr. Rhodes. White suit, the blanket over it. A cigar in his fingers. He didn't light it.

He didn't go to the rail, where he always goes. He didn't look at the sea. He looked at Dr. Bosch, bent over the last locker, with his back to the door. Then he walked towards him.

He walked quietly. A big man, in good shoes, on snow. I've seen men walk like that. Not on ships. At home, in the bush, when there's something in the grass ahead of them and they don't want it to know.

I knew then what he'd come for. Not his cigar.

"Good morning, Dr. Bosch," Mr. Rhodes said.

Dr. Bosch turned round. His hand came out of his pocket with the gun in it.

Mr. Rhodes was already too close. He took the wrist, the way you'd take a child's. He turned it. The gun went off.

It was very loud. Louder than you'd think, on a ship, in the cold. Something hit the rail and sang. The gulls came up off the wake, all at once, screaming.

The gun went across the deck, spinning in the snow.

Mr. Rhodes still had the wrist. He put his other hand flat on Dr. Bosch's chest. He pushed. Not hard. Just steady. Dr. Bosch went back against the rail, and the rail is low there, at the stern, low enough to sit on. His heels came up off the deck.

He was saying something in German, over and over. His voice had gone high and thin, like a boy's.

Mr. Rhodes didn't say anything. He wasn't even breathing hard. He was looking at Dr. Bosch's face with no expression on his own at all. The way he looked at my brother's token. Like a number.

---

I don't remember crossing the deck.

I remember my hands on the blanket, on his shoulders, and pulling. He was heavy. He came away. Dr. Bosch went down on the deck by the rail. Mr. Rhodes went down on his back in the snow, and I went down with him.

Then I had his throat.

I'm a big man. I know what my hands can do. I've known since I was fourteen. I've spent my life keeping them busy with other things. Knives. Pans. Onions.

His face went red, then darker. The cigar was in the snow by his ear. His hands came up and pulled at my wrists, and he couldn't move them. His watch was gold. It pressed into my wrist. I remember the watch.

I didn't say Peter's name. I'd had it ready for an hour. I didn't say anything.

---

"Martin!"

The Captain. I didn't hear him come. He had my shoulders.

"Martin. Let go, son."

I didn't.

"Martin. Look at me. That's enough now. That's enough."

He didn't pull. Not at first. He just held on, and kept saying it, in the voice he uses when the weather's bad and somebody new is frightened. Like there was all the time in the world.

I let go.

I don't know why then and not before. I've thought about it. I don't know.

The Captain pulled me back, and I let him. I sat in the snow. My hands were open on my knees. They were shaking. They never shake.

Mr. Rhodes rolled on his side and coughed. He coughed for a long time.

---

They came out one after the other. Lisa, in her coat over her nightdress. Mrs. Ashby, behind her, with her hand at her throat. Sabrina, from below, in her coveralls. She looked at me and then at the snow, and she didn't come closer.

The doctor came last, on his stick. He can't hurry. Everybody knows that. By the time he got to the stern it was over, and he knelt down by Dr. Bosch, because Dr. Bosch was the one shaking worst.

The Captain picked the gun up out of the snow. He broke it open, and took the bullets out, and put them in one pocket and the gun in the other.

"He tried to put me over the rail," Dr. Bosch said. He was holding the doctor's sleeve. "Over the rail. Like the other one."

Nobody answered him.

"Henry," the Captain said. "Stay with me. I'll want you."

The doctor looked up. Then he nodded, and stayed where he was.

---

Mr. Rhodes was sitting up by then. The blanket was gone. His white suit was wet through down the back, and there was snow in his hair, and the marks of my fingers were coming up on his neck, red and then purple.

He looked at Dr. Bosch. He looked at me. He looked at the Captain.

Then he started to laugh.

Not loud. A rough little laugh, because of his throat. He put his hand to his neck while he did it, as if it hurt him to laugh and he didn't mind.

"You think it was me," he said. "All of you. I can see it."

"Get up, Mr. Rhodes," the Captain said.

Mr. Rhodes didn't get up. He sat in the snow, in his ruined suit, and smiled up at us.

"I didn't kill Ashby," he said. "Why would I? He had what I wanted destroyed."
`,
  },
  // ───────── Szene 17 ─────────
  {
    titel: "Sabrina",
    audio: "szenen/audio/17-sabrina.mp3",
    text: `
Zero-one-ten. Rounds.

The ice had been knocking on the bow all evening. Small stuff, but a lot of it. I went forward to check the bilges in the forepeak. It's a long walk through the lower passage, and the bulbs are far apart.

At the end of the passage, where the ladder goes up to the fo'c'sle, there was a torch.

The Captain. In his shirtsleeves, with his oilskin rolled up under one arm, round something heavy. A toolbox, I thought. Or the big lamp from the bridge. He went up the ladder slowly, carrying it, and I heard the hatch to the chain locker go back.

Checking the hull, I thought. Where the anchor chain comes in, you can see the plates from inside. If the ice had done anything to her, that's where it would show. A good captain looks himself. He doesn't send someone.

I liked him for it. I still do, mostly.

I didn't go up to help. He hadn't asked. And I didn't want to have to say why I was awake.

---

Zero-five-thirty. I hadn't slept.

I went along the crew passage to Martin's cabin. The door was on the hook, open an inch, the way he leaves it. His bunk was empty. The blanket was folded square at the foot. I put my hand on the pillow. It was cold.

The stove in the galley was cold too. Martin lights it at five. Every day, for two years, Martin has lit the stove at five.

I was still standing by it when I heard the shot.

---

You've heard about the stern from the others. I came up last but one, in my coveralls. I'm not going to tell it again.

Only this. Martin was sitting in the snow, and his hands were open on his knees. I've seen those hands do everything. Gut a fish. Lift a sack of flour with two fingers. I'd never seen them with nothing to do.

I didn't go to him. Not with everybody there.

I looked at the snow instead. At the lockers. At the last one, at the end. Then I went below.

---

Fifteen ten. Port engine, oil pressure good. Starboard engine, oil pressure good.

The Captain came down the ladder. The doctor stayed at the top. He can't do ladders quickly, and the Captain didn't wait for him.

"Martin says you were with him," the Captain said. "At dinner, the night Mr. Ashby died. In the stores, while the tart went out."

He let that sit.

"Two days ago he said stores and nothing else. This morning he had his hands round a man's neck. And this afternoon he remembers you." He turned the wheel on the bilge valve a quarter, back and forth, without looking at it. "Funny time to remember."

"Yes, sir."

"Is it true?"

"If Martin says so."

He looked at me for a long time. He's got kind eyes. That's the worst thing about him.

"That's not a yes, Sabrina."

I didn't say anything. He went back up. I heard the doctor's stick start off along the passage above, and the Captain's steps slow down to match it.

---

Twenty-one forty. Martin came down the ladder.

You don't whisper in an engine room. You lean in close and say it under the noise. So that's what we did.

"You told him I was with you," I said.

"Yes."

"I wasn't."

"I know."

Starboard did her little knock, the one like a man clearing his throat.

"I looked for you," Martin said. "That night."

He told me where. The crew mess. Here. The drying room, where I sit when the heaters are on. The lamp locker. The forepeak. Here again. He'd left the pans on the stove for it. He'd left the tart for Lisa.

"You weren't anywhere," he said.

"Why that night?"

He looked at the port engine for a while.

"It was the day," he said. "Four years."

I didn't understand. Then I did.

"I wanted to tell you his name," he said.

In two years he had never told me the name. I'd never asked. You don't, with Martin. You wait. And the one night he came to find me, I wasn't there to be found.

"Tell me now."

"Peter."

That was all. He didn't tell me the rest. He didn't need to. He'd told it to the stern that morning, I think, in his head, for an hour.

---

Then it was his turn.

"In the morning," he said, "Mrs. Ashby came to you. And you went aft. Straight to the lockers."

"Somebody had to look somewhere."

"You didn't look. You went."

I could have told him then. That a man had come down this ladder, and asked me where on this ship nobody goes, and I'd told him. The lockers by the stern rail. I'd said it like I was telling him where we keep the grease.

But then I'd have had to tell him the rest. The hand on my arm. The engine room getting small. And me standing there with clean fingers, saying nothing, which is the part I still can't…

I didn't tell him.

"When I came down here the second time," Martin said, "your coat was on the hook. By the ladder."

I waited.

"It was wet. The snow had gone to water on the shoulders."

Starboard knocked. I counted three.

"Then at ten you were in the lounge," he said, "with a glass in your hand. As if."

He didn't ask where I'd been. He'd asked it, really, by not asking.

I didn't tell him.

---

At the bottom of the ladder he stopped.

"I said you were with me," he said. "So you were."

Then he went up.

I stood with my hand on starboard's casing, feeling her run, until it was too hot to keep there.

I'd always thought being covered for would feel like a coat round your shoulders. It doesn't. It feels like finding out that the one person who knows you best thinks you might need it.
`,
  },
  // ───────── Szene 18 ─────────
  {
    titel: "Henry",
    audio: "szenen/audio/18-henry.mp3",
    text: `
"We missed our game this morning, Doc."

It was nine in the evening. I'd been on my feet since the shot. Dr. Bosch, first: a sedative this time, and he took it. The box on the second shelf was a few powders short of my ledger. I made a note. Then Mr. Rhodes, in his cabin, with the Captain at the door and the key in the Captain's pocket. Bruising to the larynx. A burst vessel in the left eye. He'd live. He thanked me very courteously and asked whether I played bridge.

Then the bridge, because the Captain wanted me there while he radioed Stanley. Then supper in the chart room, because the Captain was eating there and said I might as well.

Now chess.

"It's late, sir."

"It's never late on this ship. It's never dark enough." He was already setting up the pieces. "Sit down, Henry."

So I sat down.

---

The lounge at night is mostly shadow. One lamp on, by the window, and the rest of the room going back into the dark.

I opened with the king's pawn. I always do. He knows I always do.

He answered differently. Not the careful defence he's played every morning since Ushuaia. Something sharp. A pawn thrown forward on the side of the board where my king was going to live. I took it. He gave me another.

"You're giving me pieces, Captain."

"Am I?"

He lit a cigarette from the end of the last one. He'd been doing that all evening.

Chess is a closed system. Everything that matters is on the board, in plain sight, sixty-four squares, thirty-two pieces. No hidden cards. No luck. That's why I like it. Whatever happens, you can see exactly why.

That night I couldn't see why. He was playing as if he had something I couldn't see.

---

"Twenty past six, Doc," he said. He didn't look up. "That watch."

My bishop was in my hand. I put it down on the square I'd meant. I'm almost sure it was the square I'd meant.

"A broken watch," I said. "It's the oldest trick in the book. Anyone can set a watch. You turn the crown, you drop it on the deck. Every detective novel on the ship's shelf has one."

"That's true." He moved a knight. "Anyone could."

"The body tells you more than a watch. Rigor begins in the small muscles of the face and jaw. It moves down through the trunk, then the limbs. In the cold it slows, of course, which is why I gave a window rather than… I gave a window."

"You did."

"Two hours is very generous, in the field."

"I'm sure it is."

He drew on his cigarette and looked at the board. Not at me. He always looks at me. That's how he plays, he told me once: he watches the man, not the pieces. That night he didn't look at me once.

He knew something. I could see that. I knew something too. Neither of us knew how much the other one knew, and neither of us could ask.

That was the whole game.

---

"Where were you, Doc? At dinner."

You'll want to know that too. Everybody does, in the end.

"I don't go to dinner. I'm not a guest."

"I know. So where were you while they were eating?"

"I ate in the infirmary. Soup. I read for a while. A journal." That was true. "Then I went up on deck. For some air."

"In that weather?" the Captain asked.

"The infirmary's very close. Below the waterline, you can feel it in your chest."

"What time?"

"After the gong. A while after."

He nodded. He moved a rook.

I thought back to the evening Robert Ashby died. I went up the after companionway. It was snowing a little. I remember the first flakes on the rail, and that the deck was still black where it had been swept that morning. I remember thinking how quiet it was, with everyone at dinner. I went aft.

I was back in the infirmary. My cane was wet to the handle.

"Not long," I said. "Ten minutes. A quarter of an hour. I got cold."

"You're always cold, Doc."

"Yes."

---

The door opened at the far end of the lounge, and Lisa came in with a tray.

She'd been somewhere else all day. Now she was back. She came down between the armchairs collecting glasses that didn't need collecting, and her face was lit up the way it hadn't been since the morning we found him.

"They've locked him in, Captain? Mr. Rhodes?"

"For now."

"*Gracias a Dios.*" She put her hand flat on her heart, like a girl at the end of a picture. "I always knew. From the first day. The way he looked at people. Like a man at a market."

She took our cups, which were still half full, and smiled at us both, and went out again. I listened to her go all the way down the corridor. Her steps were light. They hadn't been light for three days.

The Captain watched me watching the door.

"She took it hard," he said. "Ashby. They all liked him, the women. He had a way of listening, I hear."

"Some women will love anything," I said. "Even a man who goes from his wife's bed to theirs and back before breakfast. Perhaps especially that. It saves them the trouble of being lied to later. He's lying to somebody else already, in plain sight, so they think…"

I stopped.

The Captain had raised his eyes from the board. For the first time all evening, he was looking at me.

"I mean in general," I said. I picked up a captured pawn and put it down again. "It's quite well documented, actually. Intermittent reward. You see it in laboratory animals. A pigeon that's fed every time loses interest. A pigeon that's fed at random will peck the lever until it drops. It's not a moral observation. It's behavioural. I read a paper."

"A paper," he said.

"In *Science*. Or *Nature*. One of them."

"I don't read either," the Captain said.

He looked at me a moment longer. Then he looked back at the board, and moved his queen.

The lounge was cold. My collar was damp anyway.

---

After that we played. Properly, for a while. I won his knight. He won it back. At move thirty I was a rook up with a clean position and nothing on the board that could hurt me. My father would have called it a won game. Any book would.

I looked at it for a long time.

Then I reached out and laid my king down on its side. It rolled a little on the board, and stopped against his bishop.

"I resign," I said.

The Captain looked at the board. Then at me.

"You're a rook up, Henry."

"I resign."

I meant the game. I want to be clear about that. I was tired, and I'd been on my feet since dawn, and I couldn't see the end of it. That's all I meant.

I got my stick from the arm of the chair. It took me a while to get up. It always does.

At the door I looked back. The Captain was sitting alone in the lamplight. He'd picked up my king. He turned it over once in his fingers, and then he set it back on its square, upright, exactly where it had been.

"We'll finish it in Stanley," he said.
`,
  },
  // ───────── Szene 19 ─────────
  {
    titel: "Lisa",
    audio: "szenen/audio/19-lisa.mp3",
    text: `
They locked him in his cabin at nine in the morning. By the evening the whole ship had decided.

Mr. Rhodes. Of course Mr. Rhodes. You only had to look at him. A man who puts a girl's wrist down like a dog's paw. A man who walks up behind an old German in the snow and tries to put him over the rail. Who else could it have been?

I said it to Martin in the galley, and he said nothing. I said it to Mrs. Ashby with her tea, and she said, "Perhaps, Lisa," very softly. I said it to myself in the mirror, and the mirror believed me.

So that night, when the dishes were done, I went to the lounge and sang.

---

The first time since. I hadn't known if it would come. You think a voice is like a hand, that it's always there. It isn't. For three days I opened my mouth and there was nothing in it.

That night there was. My mother's bolero, the slow one, the one about the sailor who doesn't come home. I sang it to the black window, with the lamp behind me, so I could see myself in the glass. A girl in a white blouse with her sleeves rolled up, singing. Like the last scene of a picture, when the worst is over.

I didn't hear Sabrina come in. When I finished, she was sitting on the arm of a chair by the door, in her coveralls, with her hands in her lap.

"That was nice," she said.

"*Gracias.*" I did a little bow. "The engine room's audience. Very exclusive."

She didn't smile. She looked at the carpet.

"Everybody says it was him," she said. "Rhodes."

"Of course it was him."

"Then it doesn't matter now." She was quiet for a while. Then she said, to the carpet: "He tried it with me too, you know."

I thought she meant Mr. Rhodes. I nearly laughed. *Who hasn't he tried it with,* I was going to say. *He tried it with the ice.*

"Mr. Rhodes?" I asked.

"Mr. Ashby." She still didn't look up. "In the engine room. The night he… Before dinner. He'd had a drink. Only he wasn't drunk the way men get drunk. He was slow. He kept blinking, like he was falling asleep standing up. He said I was wasted down there. He put his hand…" She stopped. "Then he said sorry. That's all. I wanted somebody to know. I didn't want it to be Martin."

You know the scene. The heroine hears the thing that breaks her heart, and she doesn't let it show. She lifts her chin. She makes a joke. The audience knows, and she knows the audience knows, and that's what makes them cry.

I did it beautifully.

"*Ay*, men!" I threw up my hands. "All of them! Every single one, the same! You know what my mother says? A man is a bus. You miss one, there's another in ten minutes." I laughed. I laughed and laughed. I poured her a glass from the bar, a big one, and one for me. "*Salud.* To the engine room."

She drank it. She looked at me over the glass for a long moment, with her clean small face, and I think she saw everything. Then she said good night and went below.

I finished my glass. I finished hers.

---

What I told you before, about the galley. That's what I told the Captain. This is the other one.

---

When the gong went, I wasn't tying my apron. I was already at the door.

He'd said after the gong. On the aft deck, by the lockers. Nobody goes there, he said. I don't know who told him that. Somebody on the crew, it must have been. He always knew things like that.

Martin was at the stove with his back to me. I took my coat from the hook and went out, and he didn't turn round. Three people at one table. He could manage. He'd managed before.

It was cold outside, and grey, and the snow was just beginning. Little flakes, like ash from a cigarette. He was standing by the lockers in his coat with the collar up. When he saw me, he smiled, and I ran the last few steps. I couldn't help it. In the films the girl always runs the last few steps.

He kissed me. Once. Then he stepped back.

"I have to show you something," he said.

He opened the last locker, the one at the end, and took out a case. A silver case. I knew it at once. I'd watched it go into the saloon on Dr. Bosch's knee, and I'd watched it come out again.

He opened it on top of the locker. The stones were inside on the grey velvet. The snow fell on them and didn't melt for a second, and then it did.

"How?" I said.

He didn't tell me how. He was looking at the stones, not at me. And he said, very gently, the way you say a thing you've practised:

"They're for Julia."

I didn't understand. I said, "What?" like a stupid girl in a film, and he said it again.

For Julia. So that she would never have to know. So that she could have the life she was born to, and never find out that he couldn't give it to her. The flat, and the shirts, and her mother's dinners. Everything he'd lost. He said he was sorry. He said he'd come to tell me. He said I deserved to be told properly, not to find out.

I had told him about the saloon. I had told him about the stones, lying in my bunk with his arm round me, because I was happy and it came out like a song. He had taken that, and turned it into this. A present for his wife.

And the balcony. The jacarandas. The two chairs.

He had asked me which side of the street. For the morning sun.

That was when I knew. He was never going to leave her. Not for me, not for anybody.

Hurt and furious, I turned and ran. All the way back to my cabin, with my face burning in the cold and my breath coming in pieces.

---

At the bottom of the stairs from the boat deck I had to stop. Somebody was coming down.

Mrs. Ashby. In her camel coat, with no hat, and snow in her hair. Her face was wet. From the snow, I thought. She held the rail with both hands, like a woman on a ship for the first time.

I stepped back into the doorway of the linen room and stood very still. She went past so close I could smell her. She didn't see me. She didn't see anything. She went along the corridor and into her cabin, and I heard the door.

Then I ran on.

You can see the whole of the stern from the boat deck. I know. I've stood up there for the icebergs. I didn't think about it that night. I've thought about it since.

---

I sat on my bunk. I don't know how long.

Then I got up and looked in the mirror over the sink. My face was white and my mouth was smudged, where he'd kissed me. I washed my face. I did my lipstick again, the red one, very carefully, the way you do before you go on. You can't go on with a smudged mouth.

Then I went to the galley.

It was empty. Nobody at the stove. The tart was on the counter, already cut, with the cream in a jug beside it. Through the door I could hear forks in the dining room, and Mr. Rhodes's voice, going on about something.

So I put on my apron, and I took out the tart.

After ten I sang in the lounge, for Martin and Sabrina and a bottle we shouldn't have opened. I sang to the window, the way I always do.

Around eleven, between two songs, there was a light in the glass. Not mine. Down on the after deck, small and yellow in the grey, moving. A torch. It went slowly towards the stern, and stopped there a long time. Then it went out.

I forgot the first line of the next song. Martin looked up. I laughed and started again.

I sang until one in the morning, and they clapped, and I was very good.

When I came down from the lounge, Henry was standing at my door.

He had his stick, and his cardigan buttoned up wrong, and he looked as if he'd been standing there a long time, working out what to say. He's like that. He rehearses. I've seen his lips move in the corridor.

"Henry," I said. "It's late."

"Yes."

He looked at me. Then at the door, then at me again. His mouth opened a little. I waited. In the films this is where the shy one says it, all at once, and the music comes up.

"Good night, Lisa," he said.

That was all. He stood there a moment longer, as if there were more. Then he turned and went back along the corridor, slowly, the stick first and then his foot, the way he walks. I listened to him all the way to the stairs.

I closed the door and leaned on it. I was smiling. I couldn't have told you why.
`,
  },
  // ───────── Szene 20 ─────────
  {
    titel: "Frank",
    audio: "szenen/audio/20-frank.mp3",
    text: `
I unlocked Mr. Rhodes's cabin at eight in the morning. The key had been in my pocket all night. I'd felt it there every time I turned over.

Henry went in first. He looked at the throat, and the eye, and listened to the chest, and said Mr. Rhodes would live to be very old. Mr. Rhodes thanked him in a whisper. That was all the voice he had left.

"Wait outside, Doc," I said. "Don't go far."

Henry went out. I heard him settle on the bench in the passage. He'd learned by then that when I said don't go far, I meant it.

---

The cabin was the best on the ship. Mahogany, a writing desk, a porthole the size of a cartwheel. He'd made it his own in a week. Cigar boxes on the desk. Newspapers from Buenos Aires, folded to the shipping prices. The white suit hung on the door, and somebody had sponged it, though it would never be white again.

He sat in the armchair in a silk dressing gown, with a scarf round his neck to hide the marks. The left eye was red where it should have been white.

"Captain." He waved me to the other chair. "Sit. I can't shout, so you'll have to come close."

I sat.

"I'll be brief," he said. "It hurts to talk. Stanley is a day away. When we get there, a policeman who has never left those islands will want to know why a man in my position walked up behind Dr. Bosch on a cold morning. I'd rather he didn't ask."

"He'll ask, Mr. Rhodes."

"Only if someone tells him there's something to ask about." He reached for a cigar, looked at it, and put it back. His throat wouldn't have stood it. "The log could say there was a misunderstanding. Dr. Bosch is a nervous man. He had a gun. There was a struggle over it. Nobody's fault."

"And Martin?"

"Your cook came to help me. I'd say so myself. Very gallant."

I didn't answer.

"Twenty thousand dollars," Mr. Rhodes said. "American. Into any bank you like, the day we land."

I did the sum before I could stop myself. It was the pension, near enough. It was the little house in Mystic, the one I'd stopped talking about. I'd stopped talking about it because there was no point.

"You're wondering how I know," he said. "When I charter a ship, Captain, I charter its captain's history along with it. Your bank in New London was very forthcoming. So were two gentlemen in Montevideo who play a great deal of poker."

I'll tell you the truth. I sat there longer than I'd like.

"No, Mr. Rhodes," I said.

He looked at me with the good eye. Then he laughed, very quietly, and put his hand to his throat because it hurt.

"Extraordinary," he whispered. "I'd have staked a mine on you. I don't think I've ever misread a man so badly."

He hadn't misread me. Not by an inch. That was the trouble.

---

"Well," he said, after a while. "If I can't buy you, I'll have to be honest with you. It's cheaper. Ask your questions."

"The night Mr. Ashby died. Dinner. From the gong."

He tilted his head. "Your doctor said ten o'clock."

"I know what the doctor said."

He looked at me for a long moment. I've been looked at by better card players. Not many.

"You're very interested in dinner, Captain," he said.

"Humour me."

So he did. He's a man who remembers what he's paid for, and he'd paid for that dinner.

"Ashby looked in at the gong. Said his wife had a headache and he'd see to her. He didn't even sit down. So it was Bosch and I." He smiled a little. "Your cook brought the soup himself, and then the lamb. Put the dishes down and went straight out again. I didn't see him again until the plates. Nobody poured the wine. I poured my own. I can't remember when I last did that."

"And Dr. Bosch?"

"Picked at the lamb as if it might bite him. Left before the tart. Said it disagreed with him." He shrugged. "Then the girl brought the tart. And then you came in, Captain, looking frozen."

"After dinner?"

"My cabin. A brandy, a book, and nobody to vouch for me. As your doctor would say, that hangs me." He closed the good eye. "I'm tired now. Lock the door on your way out. I know you will."

I locked it.

---

Henry was on the bench, wiping his glasses with a handkerchief. A good one. He put it away and stood up when I came out. I told him he could go down to the infirmary, and that I'd send for him at noon. He nodded and went. I stood in the passage until I couldn't hear him any more.

I'd kept that boy at my elbow for three days. The crew mess, the bridge, the chart room, the chessboard. Not for his company, though I like his company.

---

I went up to the bridge wing, where I'd been standing that night, and I went over it again. I'd been over it a hundred times. This time I went slowly, the way you go over a chart when you've run aground once already.

Steps on the deck below. Two people. Voices, a man and a woman, torn up by the wind.

Then the voices went. The steps too.

I'd always told it to myself as one thing, all of a piece. It wasn't. The voices went first. Then I'd turned back to the sea. I'd watched a floe go by. I'd checked the heading, and lit a cigarette, and smoked half of it.

That's a long time, on a quiet ship.

I stood there with the cigarette going out in my fingers.

Mr. Rhodes had sat in the dining room from the gong to the tart. I'd seen the end of it myself. He was telling the truth, the way rich men do when it costs them nothing.

Dr. Bosch had picked at his lamb and gone.

Martin had brought the lamb and gone. Where, he'd told me twice now, two different ways.

And the doctor had given us ten o'clock.

---

I went below and forward, through the lower passage, the long way. The engine room door was open. Sabrina was on her knees by the port engine, working on a nut with a spanner a size too small, swearing at it under her breath in Irish.

"Somebody's had my big one," she said, without looking up.

"I'll keep an eye out."

She bent to the engine again, and I left her to it.

I had a dead man, a day to Stanley, and nobody else.

I went forward to check on something.
`,
  },
  // ───────── Szene 21 ─────────
  {
    titel: "Julia",
    audio: "szenen/audio/21-julia.mp3",
    text: `
I kept it in my hatbox. Under the green felt hat, the one I never wear. It sat there for four days, and I didn't open it once.

It's a cheap thing. Black cloth covers, an elastic band, the corners gone soft. He bought them by the dozen from a stationer's in Fleet Street. He always had one in his inside pocket. That night he hadn't. It was in his grey jacket, in the wardrobe, next to my dresses. That was the first thing I did, that morning, when I came back from the stern. Before I cried. Before I sat down.

I didn't read it. I put it under the hat and closed the lid.

---

The day before we reached Stanley, the Captain knocked on my door. It was after lunch. Henry was with him, a step behind, leaning on his stick. Henry was always with him by then.

"Mrs. Ashby. I'm sorry to trouble you."

"You're not troubling me, Captain. Come in. Both of you."

The Captain stayed in the doorway. He looked tired. He's a kind man, I think, under all that charm, and kind men look tired on ships like that one.

"Did your husband keep any papers?" he asked. "Letters. A diary. Anything he wrote in."

"Robert?" I laughed. "Never. He kept everything in his head, Captain. It used to drive me mad. He'd remember what a porter said to him ten years ago, and he couldn't remember where he'd put his gloves."

I went on laughing a little longer than it was funny. I heard myself do it. I smoothed my skirt and stopped.

The Captain nodded. He didn't look at the hatbox. Nobody looks at a hatbox.

"If there's anything you need, Mrs. Ashby," Henry said.

"Thank you, Henry. You're very sweet."

He went pink to the ears. The Captain said, "Come on, Doc," and they went.

I stood there for a while after the door closed. Somebody was going to ask me again. In Stanley, perhaps. Somebody with a notepad. And I'd say the same thing, and I'd say it well.

I thought I ought to know what I was lying about.

---

On the first page, before Ushuaia, before anything else, there was one line on its own.

*Tell J. about the paper. Before we're home.*

I read it twice. I didn't understand it. What about the paper? He went there every morning. He came home with ink on his finger. I turned the page.

The rest was the voyage. Little notes, the way he always wrote them, as if every word cost him a penny. *R. White suit, in this cold.* *B. German. Bow tie.* The crew, the weather, the soup. He'd written about me too.

*J. charmed the table.*

I smiled at that. I'm not proud of it.

Further down the same day: *J. thinks this is a holiday. Let her.*

I stopped smiling.

On the next page there were numbers. A tailor's bill. An overdraft. The rent on the flat, to March. All crossed out, neatly, as if crossing them out had paid them. I'd never seen a number in Robert's hand that had anything to do with money. I didn't know he knew how to write them.

---

And then the second night. Half past nine. Two whole pages.

He'd been drinking when he wrote it. I could tell. The letters got bigger as they went, and the lines ran downhill.

He'd been sacked. Eleven months ago.

Eleven months. Every morning he'd kissed me at the door and gone off with his hat and his umbrella, and every morning he'd gone to the reading room at the British Museum, and sat there till six, writing things nobody bought. That was where the ink came from. That was all the paper there was.

The reason was on the same page. There was a party. There was a woman. I won't tell you who. I won't tell you any of it. That part isn't Robert's to give you any more. It's mine.

I have a pen my mother gave me when I was sixteen. A fat little thing with a gold band. I write all my letters with it, in violet ink. Robert used to say he could pick my letters out of a pile from across the room.

I filled it. I sat at the dressing table, and I crossed out every line he'd written on those two pages. Not once. Over and over, back and forth, until the paper went shiny and wet and you couldn't have read a word if you'd held it up to the sun.

You'll find that page. You won't be able to read it. That's the idea.

When I'd finished, there was ink on my middle finger. Violet. I didn't wash it off.

---

Then, the same night, later. Three words and a time.

*Lisa. 11. Crew deck.*

And under it: *I shouldn't.*

I turned that page quite quickly. I don't know why I'm telling you that.

He was right, though. He shouldn't have.

---

The iceberg day was short.

*Ice. All on deck. B. and I below. Done.*

Some business. Robert always had some business. I used to think that was the newspaper.

Then the last day. The day it happened. Three entries, close together.

*Snow by evening, Captain says.*

*B. stood me a whisky in the lounge. Five o'clock. Wants to talk. Didn't.*

*R. at the window above the stern. He knows.*

I read that last one and went cold. Properly cold, the way you go when a door opens behind you.

I knew the window. It's the library window. It looks straight down on the stern. I sat at it myself that evening, with a book, until the gong. There was nothing down there. The lockers, the rail, the first of the snow.

And everybody on that ship knew by now what Mr. Rhodes did at the stern. What he'd done to Dr. Bosch, yesterday morning, at the rail.

He knows. Knows what? Robert wrote that before he died. Hours before. Whatever it was, Mr. Rhodes knew it first.

I nearly took the book to the Captain then and there. I had my hand on the door.

But the Captain would read all of it. The violet page. The crew deck. *Let her.* I'd have had to stand there while a kind, tired man read my marriage.

So I didn't. You may think that was wrong. I've thought so too.

---

I said I hadn't been on deck that night. That isn't quite true.

I sat in the library until the gong. That part was true. But when the gong went, I didn't go down to the cabin. I went up.

I'd seen something earlier that evening. Before dinner. It isn't mine to tell, so I won't. I'll only tell you that I couldn't sit at a table and pass the salt. Not to anyone. I went up to the boat deck to be sick of him. That's the only way I can put it.

It was dark already, and the snow had started. The lifeboats hang up there in a row, under canvas, with the ropes going up into the dark. I stood between two of them, out of the wind, and I cried. I don't cry prettily. Not like some people. I cried the way you're sick, bent over, holding on to something.

Somewhere along the row, canvas moved on one of the boats. A flap, a creak, and then nothing. The wind, I thought. There was a great deal of wind.

I didn't look down at the stern. I had my hands over my face. I wasn't looking at anything.

I stayed until I couldn't feel my fingers. Then I came down the stairs holding the rail with both hands, and went along the corridor to our cabin, and nobody saw me. I'm sure of that. That was when I washed my face. Twice.

The rest is as I told you.

---

The last page had only one line on it. The letters were small and straight.

*L., aft, after the gong. Tell her.*

I sat with it for a long time. The ship was very quiet. Somewhere below, somebody dropped a pan.

Then I uncapped the violet pen again. I didn't cross it out. I drew a line under it, slowly, the whole length, and then another.

I knew exactly who I was going to show it to.
`,
  },
  // ───────── Szene 22 ─────────
  {
    titel: "Lisa",
    audio: "szenen/audio/22-lisa.mp3",
    text: `
The last night before Stanley, Martin made a stew. Nobody had asked for anything else. Nobody had asked for anything at all, for days.

The Captain and Henry had their supper in the chart room again. Martin put both plates on one tray, and I carried it up. The Captain said thank you without looking round. Henry looked round. He always does.

When I came back down, Martin was at the board with an onion.

"Butter," he said.

I looked at him. He didn't look at me.

"For the morning," he said. "Bring two."

---

The cold room is at the end of the galley, behind a heavy white door with a bolt. I hadn't been inside since. Martin had. Martin went in every day, for the eggs and the meat, as if nothing was in there but eggs and meat. I don't know how he did it. I think he just did it, the way he does everything.

The bolt was across. Under the handle somebody had jammed a spanner. A big one, the kind from the engine room, as long as my arm. It was wedged in so hard the door couldn't have moved in a hurricane.

I pulled at it. Nothing. I pulled with both hands, with my foot against the wall. Nothing.

"Martin."

He put down the knife and came over, wiping his hands on his apron. He took the spanner in one hand and pulled once, hard, and it came out. He leaned it against the wall. There was something dark on the jaws. I thought oil, or rust.

He went back to his onion.

I wasn't thinking about the spanner. I was thinking about the door.

You know the shot. The girl's hand on the handle. Close-up. The music goes very low. Everybody in the cinema wants to shout, *don't.*

I opened it.

The cold came out like a breath. The light was one bulb in a cage. Shelves, crates, a side of lamb on a hook. The butter was on the floor, in a crate, where somebody had moved it.

And on the top shelf, at the back, under a sheet, the long shape.

I didn't look at it. I looked at the butter. I took two blocks and came out and shut the door and slid the bolt.

Martin came over and put the spanner back under the handle. He struck it twice with the heel of his hand, until it sat. Then he took the butter from me without a word.

---

After supper I cleared the lounge. Dr. Bosch had been in there all afternoon with his coffee. He doesn't sleep. You could see it from the door: six cups, all empty, lined up on the table like soldiers.

I stacked them on the tray, and I remembered the other time.

The day it happened. Before dinner. I'd come up to clear the lounge before the gong, the way I always did. There wasn't much. An ashtray. Two whisky glasses, one with a pale dried ring at the bottom, like milk. A newspaper, folded to the crossword, half done.

I remember the crossword because I tried one of the clues. Seven letters, *a sad farewell.* I couldn't get it. I put the paper on the rack and thought about the gong, and the aft deck, and what he'd said. *After the gong.* I was already running there in my head.

I stacked the doctor's cups. I carried them down. My hands were quite steady.

---

She knocked at nine.

I knew her knock. Not because I'd heard it before. Because nobody else on that ship knocked like that, twice, polite, as if the door might be asleep.

"Lisa. May I?"

Mrs. Ashby. In her camel coat, with a scarf, as if she'd come from a long way away and not from one deck up. Her face was very calm. She looked like a woman who'd been crying for a week and had finished.

"Of course, señora. Of course. Come in. Sit. Here, the chair, I'll take the bunk. Do you want tea? I can make tea. It's no trouble."

"No, thank you."

She sat in my one chair with her handbag on her knees. She opened it. On top lay a man's handkerchief, white, folded very small, with *R.A.* in the corner in blue thread. She moved it aside, the way you move a sleeping cat. Underneath was a little book with black cloth covers and an elastic band, and the corners gone soft.

For three days I'd been looking for leather. I'd had it in my head as leather. That's funny, isn't it? You make a picture of a thing, and then you look for the picture, and the thing sits in somebody's handbag the whole time.

She took off the band. She opened it at a page she didn't have to look for. She turned it round, and held it out to me, so I could read it.

*Lisa. 11. Crew deck.*

*I shouldn't.*

There's a moment on the stage when you open your mouth and the line isn't there. You've said it a hundred times. You know it the way you know your own name. And it's gone. The lights are on you, and the theatre is very big, and very quiet, and there's nothing in your head but the sound of your own blood.

I stood there with my mouth open.

"I'm not here to shout at you, Lisa," she said. "Please sit down. You look as if you're going to faint, and I'm too tired to catch you."

I sat on the bunk.

There was ink on her finger. Her middle finger, on the right hand. Violet. The colour of a bruise, a day old.

"I didn't come about that," she said. She closed the book on her finger, to keep the place. "I know about that. I'd like us not to talk about it, if you don't mind. I came about this."

She opened it again, near the back. The last page with writing on it. One line.

*L., aft, after the gong. Tell her.*

There were two lines under it. Violet. The same violet. They were very straight. She must have used a ruler, or a very steady hand.

On the page opposite, something else had been crossed out. A few lines, in the same violet, back and forth and back again, until the paper had gone shiny. You couldn't have read a word of it.

"He meant to end it," Mrs. Ashby said. "Didn't he? That's what this is. He was going to take you aside after the gong, and tell you it was over. That it was always going to be me."

She said it kindly. A little too kindly, for a wife saying it to the other woman.

"He was going to tell you," she said. "And then he didn't get the chance. So I thought somebody ought to. I'm sorry, Lisa. I am. I know what he was like. I know how he listened."

I nodded. I couldn't do anything else. I nodded like a doll in the back window of a car.

She was right. More right than she knew.

I found I was looking at her hands, not at the book.

"When did you do that?" I said. I pointed at the violet lines. "The underlining."

She looked at them as if somebody else had drawn them. "Yesterday."

"Not before?"

"I didn't open it before yesterday."

"And that?" I pointed at the page opposite, the shiny one.

She laid her hand flat over it. "That has nothing to do with you."

"Then who?"

"Nobody you need to worry about, Lisa."

"But you knew he'd be somewhere, señora. After the gong. And you didn't come down to dinner."

"I had a headache."

"Everybody said." I folded my hands on my knee, the way the inspector does in the last reel, in the drawing room, with everybody on the sofas. "Where did you go, with your headache?"

"The library." She said it at once. "And then our cabin."

"The library window looks straight down on the stern."

Something moved in her face. Only a little. "It was dark by then."

"Not at the gong. Not quite."

She smoothed her coat over her knees. Once, and then again, though there was nothing there to smooth.

"I didn't look out of the window, Lisa."

"And after the library? Did you go out at all?"

"In the snow?" she said. "Why would anyone go out in the snow?"

I didn't answer. I could have. I could have said: because I saw you. On the stairs from the boat deck, with snow in your hair, holding the rail with both hands. But to say where I saw her, I'd have had to say where I was coming from.

So I said nothing, and I let her hear me say nothing. That works on the stage too.

She closed the book on her finger. "Did you go?" she asked. "After the gong. Did you see him?"

"No, señora. I was in the galley. All evening. You can ask the doctor."

I don't know why I said the doctor. It just came.

"The doctor," she said.

"He saw me there."

She looked at me for a long moment. Then she looked down at the book.

"If I'd known where he was going, Lisa…" She stopped.

"Yes?"

"I'd have gone down there myself."

She looked at the porthole. "To stop him."

"Of course, señora."

Neither of us said anything after that.

"Well," she said. She put the band back round it, and put it in her handbag, and shut the clasp. "I'm keeping it. In case you wondered. I wouldn't want you to have to look for it any more."

She stood up. At the door she turned round, and smiled at me, the smile from the first night, when she knew my name before I'd said it.

"Good night, Lisa."

"Good night, señora."

---

You know what I saw on the stairs that night. I've told you. I'd ask her what she was doing up there. And I'd ask her why a woman with a headache underlines *after the gong*, twice.

I don't know what she did with the book. Maybe she gave it to you. Maybe it's at the bottom of the sea by now.

After she'd gone, I washed the two cups from the morning that were still by my sink. I dried them and put them on the shelf, the handles to the right, the way my mother does.

I was humming. I didn't notice until I'd finished the second cup.
`,
  },
  // ───────── Szene 23 ─────────
  {
    titel: "Martin",
    audio: "szenen/audio/23-martin.mp3",
    text: `
The last night. I'll tell it in order.

---

At ten I was scrubbing the stove. Mrs. Ashby came to the galley door. She didn't come in. Guests don't, as a rule.

"Martin. I'm sorry. It's late."

"It's all right."

"They'll take him tomorrow. In Stanley. And everything with him." She had one hand in her coat pocket. The other held a black book against her coat, flat, the way you hold a hymn book. "His things. In his pockets. I'd like to have them. Before they do."

I dried my hands. I took the spanner out from under the cold room handle and went in.

He was where we'd put him. I didn't lift the sheet higher than I had to. His coat was still on him. I went through the pockets the way you go through a drawer you didn't fill.

A wallet, thin. Two pencils, one broken. A box of matches from a hotel in Buenos Aires. A flat silver flask, empty. The key to cabin three. Some coins. Argentine, and one English penny.

I put it all on a clean cloth and folded the corners over and brought it out to her.

She opened it on the counter. She touched each thing once, with one finger, like counting.

"His handkerchief," she said.

"No."

"He always had one. Always. I ironed them." She looked at me. "Was it on the floor? In there?"

"No."

She stood a moment. Then she folded the cloth up again, with the book on top, and held it all against her coat.

"Thank you, Martin."

I put the spanner back under the handle. When I looked up, she'd gone.

---

I don't sleep much. I hadn't slept much since the stern. At one I gave up and went to the galley door for air.

The galley door opens on the forward deck. It was clear for once. No snow. A bit of moon. The sea was black and quite flat.

The Captain was at the rail. Alone. No coat, no cap. He had something in his arms, wrapped in his oilskin. Square. Heavy. He held it against his chest, the way you'd hold a child that's asleep.

Then he held it out. Over the rail. Over the water. Both arms straight.

He stood like that a long time. Long enough for his arms to shake. I could see them shake from the door.

Then he brought it back in. Against his chest again. He stood there with his head down. Then he went forward, and I heard the hatch.

I've sailed with him two years. I know about the cards. Everybody below knows, and nobody says. A man who owes like that doesn't hold a thing out over the sea unless it's worth more than he owes.

It wasn't my business. I went back in and shut the door.

---

At five I lit the stove. At half past I went up to the boat deck to look for land. You see furthest from up there.

There was no land yet. Only the grey.

The boats hang in a row, four a side, under canvas. The canvas laces down to the gunwale with a line, every foot or so. On the third boat, starboard side, the lacing was loose at the after end. A good yard of it. The canvas lifted when the wind came under it.

On the canvas, by the gap, there were marks. Black. Oil. Like a hand. Four fingers and the heel of the palm, where somebody had pushed it back to get in, or out.

Loose canvas tears. I laced it up again, tight, and made it off.

Then I stood at the rail and waited. At seven the land came up. Low and brown, with no trees. The Captain brought her in himself. Henry was on the bridge with him. He'd been on the bridge with him since first light.

Sabrina came up from below and stood next to me. Her coveralls, her hands in the pockets. We watched the land. She didn't say anything. I didn't.

I had my hand on my chest. On the token. I took it away.

---

That's the night. Now the other thing.

Nobody asked me. So I didn't say.

The morning we found him, the Captain and I carried him down. I took the shoulders. The Captain took the feet. When we lifted him off the deck, I looked at the place where he'd been.

It had snowed all night. Ten inches on the lockers. Ten inches on the rail. Ten inches on everything.

Under him the deck was dry. The shape of him. Dry wood, and snow all round it, like a mould.

The doctor said ten o'clock. I heard him. Everybody heard him.

I'm a cook. I'm not a doctor. I'm telling you what I saw.

And Mrs. Ashby has a black book. She had it in her hand last night, in my galley. I don't know what's in it. I didn't ask.

---

They came out for us at nine. A grey launch, two men in it, and a flag. We tied up alongside. Mrs. Ashby came out on deck with her cloth bundle. Dr. Bosch came out with nothing. Mr. Rhodes came out with Henry beside him, and a scarf round his neck.

The Captain was the last off the bridge.

His hands were empty. I'd seen what they held the night before.
`,
  },
  // ───────── Szene 24 ─────────
  {
    titel: "Frank",
    audio: "szenen/audio/24-frank.mp3",
    text: `
You've heard them all by now. The cook, the girl, the doctor. Mine's the last, so I'll make it a short one.

I took it. The silver case. Dr. Bosch's diamonds. I took them off the stern the night Mr. Ashby died, and I've had them ever since.

There. That's the part I've been carrying. The rest is only how.

---

You'll have seen my log. Thirty-one years, and it's a clean one. It's the only clean thing I own.

There's a letter from my bank in New London that I didn't open for a week. There are two gentlemen in Montevideo who play a great deal of poker, and I owe them more than this ship pays me in a year. There's a little house in Mystic with a porch, that I used to talk about. I stopped talking about it.

I'm not telling you that so you'll feel sorry for me. I'm telling you so you'll know what was in my head when I opened that case. It was the house. God help me, it was the porch.

---

You know about the noise. I've told it to you before, and I told it to you true. What I left out is what came between the bridge and the dining room.

I went aft. The snow was only starting. A little, on the rail, on the lockers. Not enough to cover anything.

He was lying by the lockers. On his back, with his face towards the sea.

I knelt down. I said his name. I took my glove off and put two fingers on his throat, the way they teach you. My hands were so cold I couldn't feel my own pulse, let alone his. I tried his wrist. His watch was there, the glass cracked across. I looked at my own. Twenty-five past six.

I told myself he was dead. I want you to understand that. I told myself, because it was easier than the other thing. If he wasn't dead, I had to shout. If I shouted, they'd all come. And the case was on top of the last locker, with its lid open and snow falling on the stones.

I closed the lid.

I'd like to tell you I stood there and fought it out with myself. I didn't. I closed the lid, and I put the case under my oilskin, and I went forward.

I'd gone ten steps when I heard it behind me.

One knock. Wood on wood, close by. Not the rigging. Lower than that, down at deck level, near the lockers. Then nothing. Not a second one. As if whatever made it had stopped itself.

I stood there with the case under my coat and my heart going like a pump. I looked back. Lockers, the rail, the snow coming down, and him. Nothing else.

A loose block, I told myself. Ice in a fitting. I didn't go back to look. I've looked for that block since, every way I know how. I never did find it.

I put the case under my bunk. I went down to the dining room. Mr. Rhodes asked me to sit, and I sat, and the girl brought me the tart. My cuffs were wet. My hands didn't warm up till midnight.

---

At eleven I went back.

I took a torch. I told myself I'd made a mistake. He'd be gone. He'd have got up, and gone to bed with a headache, and in the morning he'd be at breakfast asking the cook for more toast.

He was white all over. The snow had covered him like a sheet. I stood there with the torch till my arm shook. Then I went back up to the bridge and wrote *Snow, steady* in the log.

I'd hoped I was wrong. That's all I have to say about eleven o'clock.

---

In the morning the doctor knelt by him and said between ten and midnight.

I'd felt that man's wrist at twenty-five past six.

I couldn't say so. You see that. To say the doctor was wrong, I'd have to say how I knew. And to say how I knew, I'd have to say what I was doing on the stern, and what I'd carried off it.

So I said nothing. I had my coin in my fingers. I held on to it, and I listened to the others argue about the watch.

---

After that I did the only thing I could think of. I went looking for who'd been on deck at dinner, since I knew that was the hour that mattered. I couldn't tell anybody why.

The cook was out of his galley. The engineer was nowhere. Mr. Rhodes was at the table, and I believed him. The German left before the tart. The wife had a headache. The girl, nobody saw till she brought the tart. Every one of them came to nothing, or to something I couldn't use.

And the doctor. The doctor had lied, and I didn't know why.

I kept that boy at my side for three days. The crew mess. The bridge. The chessboard. I told myself I was watching him. I was. But I'll tell you something else. I like him. He plays a fair game of chess and he's frightened of everything except the dead, and I couldn't make myself ask him the one question. Because the first thing he'd have said was: *How do you know, Captain?*

So we played chess. He resigned a rook up. He knew something. I knew something. Neither of us said it.

I've lain awake over it every night since. That's yours now.

---

Mr. Rhodes offered me twenty thousand dollars to lose a page of my log. I turned him down. He said he'd never misread a man so badly.

He hadn't. I turned him down because I already had more than that, wrapped in an oilskin, in the chain locker forward. You can laugh. I did, after.

Last night I took it up on deck. I held it out over the side. I held it there till my arms gave out. If I let go, I'd be a thief for nothing. If I kept it, I'd be a thief. I couldn't make my hands do either.

So I brought it back in.

It's in the chain locker. Under the spare shackles, wrapped in my oilskin. Here's the key. Your man can fetch it. I'll show him, if you want.

That's all of it. I didn't kill Robert Ashby. I left him in the snow, and I took what was beside him, and I let a boy lie for me without asking him why. Put that down however you like.

---

"Right. I think we're done here."

A pen clicked. Paper slid across a table.

"I've written down your statement. Please read it through yourself. If everything is correct, sign at the bottom."

The scratch of a pen. A long one.

"Thank you, Captain Dawson. Please wait with the rest of the crew. We'll let you know about the rest of the procedure."

A chair scraped. A door opened and closed.

---

"Well?"

"I'm a hundred percent certain what happened."

"Really? I haven't the faintest idea."

"I believe it happened like this…"

**END**
`,
  },
  ],
};
