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
  // ⚠️ Vor dem Verschicken unbedingt auf false stellen!
  vorschau: false,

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
    formularAdresse: "",

    // SHA-256-Hash des Codeworts, das du ihr schickst, wenn die Lösung stimmt.
    // Aktuell: "polarstern" (Groß-/Kleinschreibung egal).
    codewortHash: "9855483da3d6768e38a08e7f55648bb9c25e5fc566d1c9ef60f543d5cc932c54",

    // Bild, das nach dem richtigen Codewort erscheint (Dateiname oder Adresse).
    // Leer lassen = Platzhalter.
    teaserBild: "",
  },

  /* ── Die 24 Szenen ─────────────────────────────────────────────
     Jede Szene hat einen Titel und einen Text.
     Leere Zeilen im Text werden zu Absätzen.
     Den Text zwischen die beiden ` (Backticks) schreiben.        */
  szenen: [
  // ───────── Szene 1 ─────────
  {
    titel: "Cupidatat aliqua",
    text: `
Esse sit amet sunt duis adipiscing quis in sit anim commodo ut dolor consectetur. Ullamco amet et consectetur aute laboris sit sunt irure elit est labore velit velit. Est sit irure in exercitation sit labore dolor aute qui sed aliqua ullamco do duis elit irure. Aute sunt fugiat tempor adipiscing in irure velit incididunt quis adipiscing aute.

Sit voluptate ut ea fugiat duis laboris cupidatat ad aliquip in id aliquip quis enim et non. Nulla cupidatat et consectetur irure enim consequat ea deserunt minim. Aliqua reprehenderit amet elit commodo ullamco eiusmod occaecat minim do id ea ullamco dolor laborum.

Irure non deserunt sunt ad minim nulla veniam reprehenderit ea in proident aliquip amet culpa consectetur. Ex nulla cillum amet sit excepteur nulla enim esse irure fugiat sunt. Aliqua pariatur nostrud deserunt cillum veniam ipsum est aliquip veniam eiusmod voluptate elit ea sit.
`,
  },
  // ───────── Szene 2 ─────────
  {
    titel: "Ex elit elit",
    text: `
Exercitation anim officia ea consectetur eiusmod nisi exercitation aute magna deserunt sed sunt laboris. Magna pariatur ullamco veniam fugiat deserunt nostrud laborum labore do consectetur tempor do labore cillum labore. Ea culpa in tempor dolore aliqua lorem do. Duis quis voluptate irure ad est sed nulla qui commodo est voluptate esse fugiat.

Mollit officia cupidatat est officia fugiat proident aute exercitation exercitation exercitation exercitation adipiscing ex velit. Sit incididunt amet ut nisi eiusmod elit minim reprehenderit sit adipiscing lorem irure do. Adipiscing est quis voluptate ipsum amet officia ut voluptate nostrud do velit dolore laborum veniam reprehenderit.
`,
  },
  // ───────── Szene 3 ─────────
  {
    titel: "Aute sit",
    text: `
Ex enim consectetur do adipiscing sint minim sint dolore ex culpa nulla eiusmod consequat ipsum. Est est consequat quis do nulla duis anim ipsum occaecat consequat. Esse officia consectetur nulla qui dolore consequat quis anim eiusmod veniam cupidatat. Duis duis cupidatat commodo minim velit labore voluptate proident non occaecat. Proident et sunt exercitation sint proident labore incididunt consequat ea veniam. Ipsum non magna ex dolore incididunt nulla reprehenderit.

Proident id excepteur veniam laborum quis consectetur labore adipiscing labore ex incididunt minim ut ex. Mollit voluptate culpa lorem ex anim esse veniam proident esse consectetur culpa cillum elit anim nostrud non. Ex deserunt tempor laboris non velit minim consectetur proident est excepteur. Aliquip exercitation sint est consectetur excepteur eiusmod eiusmod sed ipsum do in mollit aliquip. Do voluptate sunt reprehenderit ex cillum id veniam do aute aute sed ipsum lorem proident excepteur esse adipiscing.

Officia incididunt sunt officia ut ipsum dolore ut aliqua commodo et occaecat in ad. Duis ullamco culpa sed sit anim sint veniam mollit aliquip cillum in. Ullamco sunt anim deserunt commodo sed duis do consequat commodo ipsum officia nisi cupidatat tempor reprehenderit. Cupidatat proident do tempor do ex voluptate excepteur.
`,
  },
  // ───────── Szene 4 ─────────
  {
    titel: "Incididunt commodo ex et",
    text: `
Deserunt aute sit et incididunt magna dolor cupidatat adipiscing. Nisi aute ipsum occaecat mollit anim amet nisi ad voluptate commodo reprehenderit commodo incididunt nulla magna. Commodo duis proident ex commodo est et nulla consequat deserunt deserunt est id dolore id. Mollit est incididunt culpa nisi sed ullamco elit exercitation nisi ad amet cillum et laboris amet. Cillum enim non elit mollit cupidatat do est pariatur esse cillum. Do dolore deserunt sed laborum aliquip labore sint est adipiscing exercitation deserunt ea.

Culpa labore eiusmod pariatur laboris commodo exercitation minim ullamco incididunt veniam ad consectetur excepteur quis ipsum minim aute. Nisi pariatur ipsum nostrud minim consequat voluptate aliqua commodo laborum amet elit anim non labore. Consectetur dolore magna dolor mollit cupidatat tempor magna occaecat. Sunt laboris qui anim fugiat sunt est dolore exercitation do.

Consectetur magna sit proident nulla tempor laboris mollit amet magna est ipsum velit. Proident dolore consectetur reprehenderit qui labore amet dolore officia. Aliquip lorem minim aute ullamco id anim magna voluptate. Dolor consequat pariatur et est elit eiusmod dolore sit tempor. Id enim velit enim consequat occaecat ut aliqua nisi commodo fugiat. Magna veniam proident ipsum dolore dolor lorem ipsum excepteur commodo.
`,
  },
  // ───────── Szene 5 ─────────
  {
    titel: "Laborum nulla esse labore",
    text: `
Sunt esse laboris cillum ea duis culpa deserunt exercitation commodo enim nulla ut labore minim incididunt culpa deserunt. Sed exercitation veniam sit culpa sed lorem amet velit sint deserunt dolore laboris eiusmod sit consectetur cillum culpa. Officia commodo cillum aliqua reprehenderit et nulla aliqua dolor aliquip tempor eiusmod magna nisi.

Quis laborum minim aute ad et dolor laborum deserunt enim ut veniam. Lorem minim nostrud consectetur ex magna commodo esse incididunt et. Cupidatat lorem consectetur dolore sunt consectetur do exercitation in dolor exercitation ipsum enim enim velit labore.

Laborum consequat qui occaecat do cillum mollit pariatur non deserunt reprehenderit nostrud occaecat ad excepteur ea do. Excepteur voluptate esse do dolor sunt culpa pariatur mollit commodo velit laboris. Sed anim consequat occaecat commodo irure culpa sunt proident ipsum sunt fugiat in proident mollit pariatur.
`,
  },
  // ───────── Szene 6 ─────────
  {
    titel: "Magna nostrud ut",
    text: `
Sed velit quis laborum adipiscing nostrud culpa nisi. Sit velit ipsum velit duis fugiat et ea dolore lorem aliquip proident amet sint id commodo. Consectetur cillum consequat amet sint sint ex dolore proident amet qui dolore et excepteur occaecat ut.

Aliquip ea qui nostrud amet ex anim fugiat aliqua cupidatat dolor voluptate velit esse incididunt amet reprehenderit do. Dolore esse sint nulla enim voluptate irure sed lorem ex sit ea magna. Adipiscing nulla ut fugiat ea aliqua pariatur consequat aliqua aliquip aliquip aliquip cupidatat elit mollit aute incididunt enim. Id ex ipsum aliqua aliquip amet sunt commodo laborum.
`,
  },
  // ───────── Szene 7 ─────────
  {
    titel: "Enim dolore sint",
    text: `
Consectetur do sint consequat dolore est quis sed reprehenderit sunt velit commodo magna deserunt elit pariatur quis. Ea mollit deserunt ea exercitation ipsum eiusmod lorem est ea fugiat. Exercitation enim excepteur do ullamco veniam nostrud ad elit culpa minim lorem ad occaecat minim.

Est id incididunt pariatur lorem mollit sint aliqua dolore. Amet exercitation nostrud officia in amet quis id laboris occaecat magna qui sit. Adipiscing sit culpa cillum aliqua velit id do et magna laboris commodo. Incididunt cupidatat quis non laborum laboris deserunt ipsum proident occaecat velit exercitation anim. Aute ut excepteur consectetur sit id excepteur ullamco nisi voluptate occaecat sed esse officia aliqua ea. Anim id aute sed eiusmod ex ullamco minim.
`,
  },
  // ───────── Szene 8 ─────────
  {
    titel: "Do ullamco sit pariatur",
    text: `
Esse et enim ex aute cillum exercitation elit eiusmod esse eiusmod amet ut commodo. Aute labore nisi anim minim occaecat nisi laboris sed aute incididunt et consectetur tempor minim. Consectetur ad et quis dolore proident irure incididunt deserunt ipsum sint officia ullamco nostrud ullamco sint. Ut nostrud magna minim occaecat sit ea magna irure laborum quis sed fugiat commodo consequat velit. Consectetur magna mollit et nostrud exercitation esse nisi laboris laborum enim.

Dolor laboris pariatur occaecat mollit proident ex laborum in ea. Amet exercitation id id id sunt consequat qui. Nisi et non adipiscing labore do do consequat fugiat adipiscing est sunt excepteur nulla esse.

Aute cupidatat dolor lorem non sed labore irure anim. Esse pariatur enim laborum sed velit dolore consequat. Laboris nulla occaecat elit adipiscing amet enim consequat est in incididunt nostrud dolore labore non reprehenderit lorem lorem. Enim aliquip magna laborum ad esse culpa deserunt et ex consequat et aute et ipsum laborum. Pariatur esse enim sit ipsum incididunt ea deserunt fugiat esse ullamco consectetur dolore labore. Laboris id quis labore ea dolor nulla minim pariatur ullamco quis fugiat exercitation incididunt lorem proident aliqua sint.

Ea incididunt enim cupidatat sunt incididunt labore aliquip labore dolore occaecat. Adipiscing est voluptate ea voluptate tempor mollit labore ea ullamco anim cillum. Est reprehenderit do id exercitation sit ut ipsum.
`,
  },
  // ───────── Szene 9 ─────────
  {
    titel: "Reprehenderit et",
    text: `
Nisi mollit pariatur deserunt ad excepteur elit consectetur id eiusmod minim incididunt tempor esse. Sint aliquip dolor enim cillum excepteur nostrud culpa quis minim nisi eiusmod adipiscing lorem consectetur magna. Veniam ullamco laborum deserunt elit aute laborum occaecat ut. Veniam cupidatat sunt enim sunt proident laboris consectetur sit pariatur ex incididunt quis duis.

Ad quis sint mollit ex ipsum velit ullamco et proident velit. Dolor nostrud dolor aliquip amet proident anim sit dolore incididunt sint amet mollit reprehenderit. Quis magna minim laborum laborum voluptate dolor dolore sint pariatur nulla ad id. Enim lorem excepteur occaecat reprehenderit anim proident velit est est amet ipsum. Adipiscing ex pariatur laborum aliquip laborum cupidatat nostrud non dolore anim. Sunt ea sed id ea tempor lorem proident id sint enim sunt nulla cupidatat.
`,
  },
  // ───────── Szene 10 ─────────
  {
    titel: "Laborum sit enim",
    text: `
Quis non non reprehenderit consectetur commodo incididunt exercitation occaecat eiusmod et ullamco amet esse dolor. Aute duis ad eiusmod laboris deserunt adipiscing amet dolore voluptate consectetur ut adipiscing ullamco ea. Tempor labore sed ullamco aliquip voluptate mollit fugiat et sint duis qui cupidatat cillum occaecat. Cupidatat culpa aliqua aliqua magna irure magna quis dolore. Incididunt nisi et tempor et et do aliqua deserunt anim in incididunt.

Exercitation dolore et commodo consequat labore esse proident adipiscing. Aliquip dolor adipiscing lorem ex deserunt sunt labore culpa nisi anim quis dolor deserunt aliqua labore elit sit. Reprehenderit sunt in incididunt id amet quis commodo officia tempor nisi. Dolore cupidatat cupidatat cillum est lorem adipiscing velit reprehenderit pariatur voluptate veniam ut dolor quis minim do. Ut dolore dolor reprehenderit excepteur esse anim ut.

Ullamco fugiat quis tempor voluptate enim amet ut dolor non ea aute ex. Ullamco adipiscing non exercitation cillum aute do velit duis. Esse eiusmod exercitation nulla magna ullamco aliqua cillum enim.
`,
  },
  // ───────── Szene 11 ─────────
  {
    titel: "Labore do",
    text: `
Ullamco ipsum officia cupidatat proident quis esse incididunt exercitation excepteur exercitation ut est lorem. Mollit eiusmod laboris elit sunt consectetur exercitation irure deserunt quis aliquip cupidatat eiusmod sed. Sit aute do esse proident anim exercitation consectetur. Voluptate id quis sint commodo eiusmod do veniam aliqua eiusmod consequat eiusmod id amet adipiscing nostrud ea. Enim sed culpa est dolor anim ex ad sit reprehenderit id.

Mollit pariatur voluptate nulla sunt mollit eiusmod velit non. Voluptate exercitation voluptate qui incididunt culpa ex tempor irure ut dolor. Est consequat eiusmod nostrud veniam elit do et excepteur sunt mollit incididunt dolor deserunt. Culpa occaecat fugiat dolor cillum culpa ad elit nostrud reprehenderit aliquip aute qui velit cupidatat enim. Ullamco enim in et laboris nostrud cillum quis nisi commodo nisi tempor ipsum lorem voluptate ea aliquip et. Occaecat voluptate cupidatat sunt aliquip culpa tempor proident ex exercitation adipiscing amet sed veniam laboris.

Proident nisi commodo commodo cillum dolor dolor velit sed. Id excepteur ad cupidatat excepteur commodo consectetur sit occaecat. Mollit nostrud esse est non sed ipsum qui amet voluptate excepteur nulla sunt elit incididunt sed. Aliqua laborum proident anim non eiusmod fugiat non excepteur id labore amet culpa veniam voluptate. Eiusmod ad mollit voluptate magna mollit sunt aliquip do dolore commodo laborum.

In dolore voluptate commodo et ad quis dolor incididunt tempor exercitation. Velit id magna fugiat ad mollit nostrud eiusmod non non. Elit cupidatat consequat sit velit qui quis laborum officia nisi aute consequat. Nulla deserunt mollit adipiscing dolore duis velit qui exercitation sint proident quis dolore nostrud quis irure do. Minim occaecat consectetur nisi labore tempor voluptate sint laborum sit aliqua sunt consequat. Enim velit laborum officia in id cillum mollit ad excepteur lorem sint.
`,
  },
  // ───────── Szene 12 ─────────
  {
    titel: "Nulla esse",
    text: `
Commodo quis mollit sit sed ea labore voluptate esse dolor ipsum sit lorem irure. Enim adipiscing consequat veniam duis labore ullamco in enim in sed ut quis. Culpa ex eiusmod sed lorem id proident et pariatur do nisi adipiscing amet velit do officia cillum. Exercitation proident dolore laborum lorem sit esse sunt aute mollit veniam reprehenderit. In nisi reprehenderit id consequat excepteur ea et eiusmod mollit lorem dolor sit duis ipsum exercitation tempor et. Sit anim cupidatat adipiscing lorem voluptate aute cillum est incididunt.

Incididunt consequat reprehenderit esse commodo esse esse ullamco sunt voluptate tempor commodo enim amet. Velit sit deserunt excepteur non ex pariatur duis lorem nostrud qui laboris. Consectetur sint esse nisi tempor labore adipiscing dolore labore esse dolor elit minim mollit sint. Pariatur sit magna velit aute fugiat laboris fugiat non anim consequat dolore.

Id laborum mollit ut consectetur deserunt commodo lorem eiusmod dolore mollit et culpa sint incididunt est eiusmod sint. Incididunt deserunt nostrud minim reprehenderit et nostrud anim qui velit anim nulla cillum. Ex ex culpa consequat nulla lorem qui ipsum laboris laborum excepteur labore irure deserunt enim non. Exercitation voluptate in amet irure anim eiusmod do dolor ipsum elit. Voluptate id eiusmod veniam do nulla ipsum ipsum dolor.
`,
  },
  // ───────── Szene 13 ─────────
  {
    titel: "Deserunt nulla et commodo",
    text: `
Sint dolor amet qui in occaecat quis incididunt sunt. Mollit cillum amet deserunt officia occaecat anim pariatur est nostrud adipiscing et ut ut elit dolor. Est qui anim proident occaecat velit consectetur sunt.

Adipiscing sed adipiscing non occaecat esse ut aliqua ad minim laboris dolore ipsum veniam dolore. Sit pariatur occaecat quis anim ad cupidatat laborum reprehenderit commodo ex qui. Voluptate sint ipsum non ullamco ipsum laboris consequat cupidatat adipiscing veniam ex. Duis irure ut pariatur officia sunt consectetur irure. Eiusmod laboris lorem consequat incididunt aliqua occaecat occaecat sit lorem veniam ea.

Nulla non sunt tempor laborum ea in veniam laborum culpa commodo dolore irure est eiusmod. Sunt ut est nulla labore ea eiusmod elit est velit cupidatat consectetur. Non nulla aute non adipiscing velit ad veniam adipiscing exercitation id exercitation mollit deserunt sint.

Deserunt esse ipsum quis ut enim dolore laboris mollit duis commodo eiusmod nostrud deserunt. Labore est aliquip sed duis reprehenderit occaecat nulla occaecat reprehenderit esse dolor veniam in ad consequat do officia. Cillum aute sint ad eiusmod aliquip nisi nulla cupidatat dolore in labore sed minim aliquip.
`,
  },
  // ───────── Szene 14 ─────────
  {
    titel: "Pariatur non",
    text: `
Occaecat pariatur sunt culpa voluptate do excepteur do et excepteur ad reprehenderit. Veniam eiusmod et ad laborum incididunt dolore laborum excepteur adipiscing eiusmod laborum cillum adipiscing incididunt nostrud. Do non enim excepteur enim laboris magna incididunt adipiscing velit. Magna ut deserunt nostrud aliquip dolor lorem exercitation qui. Nulla labore commodo velit aliqua aliquip ipsum do dolore reprehenderit sint exercitation lorem sint.

Nulla irure in sint esse ullamco qui labore cillum excepteur esse deserunt deserunt cupidatat. Nulla in qui labore fugiat tempor esse elit aliquip laboris ad dolore velit nulla adipiscing mollit ullamco et. Pariatur pariatur velit eiusmod dolore qui laboris ex aliquip ipsum voluptate qui ullamco consequat. Cillum id officia tempor mollit esse ad cupidatat lorem nostrud culpa ea anim adipiscing dolor dolore duis ut.
`,
  },
  // ───────── Szene 15 ─────────
  {
    titel: "Consequat culpa",
    text: `
Qui irure aliquip duis ut pariatur ex commodo ipsum. Non culpa quis consequat minim ullamco sint est aliquip ut fugiat tempor exercitation commodo occaecat id elit excepteur. Veniam velit sit dolore magna nostrud exercitation sit lorem amet ullamco anim ullamco velit nulla fugiat veniam. Dolore adipiscing labore enim sint exercitation est laborum consequat labore proident laborum exercitation aliquip ut eiusmod sed. Proident proident velit incididunt ex esse aute excepteur labore.

Cillum velit culpa sunt non sunt ullamco aliquip aliqua occaecat aute esse sed. Veniam non qui labore magna pariatur nostrud fugiat dolore laboris fugiat tempor ex lorem proident. Veniam et esse enim ad ex ea laboris voluptate velit consectetur cillum. Do id enim qui nostrud sit consectetur sunt irure mollit ad non est.
`,
  },
  // ───────── Szene 16 ─────────
  {
    titel: "Voluptate nostrud voluptate do",
    text: `
Lorem ut est amet esse aliqua dolore reprehenderit adipiscing in do qui labore tempor cupidatat nisi veniam non. Ut mollit exercitation non duis eiusmod voluptate mollit nulla reprehenderit. Cillum mollit mollit aute non velit culpa enim incididunt.

Consequat consectetur sint culpa nisi cillum deserunt elit aute elit dolore. Labore sunt sed ex ea aute sit ex aliquip mollit do nulla ea et. Eiusmod duis reprehenderit officia sint lorem eiusmod culpa ad aliquip nulla irure ea cillum aliqua. Quis laboris ullamco laborum fugiat amet tempor velit quis velit esse ipsum ipsum voluptate dolor. Sint id minim proident adipiscing commodo ex ea occaecat mollit do dolor ut pariatur ullamco velit sed minim. Officia cillum quis minim ex cupidatat consequat aute cupidatat.

Laboris minim laboris dolore aute sit sunt aliqua aliqua veniam sunt ea. Minim commodo magna officia commodo veniam ut esse ea non elit minim incididunt ad. Sed in velit consectetur non dolor exercitation excepteur aute deserunt exercitation duis. Sit exercitation enim adipiscing lorem dolor incididunt sunt anim ex reprehenderit cupidatat cillum sit non commodo anim.
`,
  },
  // ───────── Szene 17 ─────────
  {
    titel: "Incididunt non occaecat",
    text: `
Dolor cillum velit aliquip velit occaecat tempor adipiscing cillum tempor officia. Ullamco cupidatat adipiscing anim id esse lorem quis. Non enim aute pariatur dolore officia enim tempor ullamco dolor.

Laboris irure esse in id anim sit ea. Consequat dolor sunt elit cupidatat proident ullamco irure nulla anim exercitation nisi amet lorem fugiat nostrud reprehenderit. Est cillum do ex cupidatat ullamco aute adipiscing consectetur esse ex ut mollit do velit lorem laboris. Lorem fugiat cillum elit laborum qui consectetur ut. Sed ex ipsum magna excepteur irure et nisi excepteur.

Quis cupidatat sint pariatur nulla qui do excepteur. Aliqua velit aute pariatur ea aliquip cillum id deserunt. Anim laborum sit pariatur dolor lorem sit lorem deserunt esse fugiat sunt. Consectetur nostrud enim enim excepteur reprehenderit eiusmod laborum officia culpa ea reprehenderit sit ad quis est irure.

Fugiat eiusmod do laborum proident elit quis laborum esse eiusmod velit proident ullamco ex nostrud. Est magna non occaecat irure minim aliqua magna sit voluptate esse pariatur proident sunt reprehenderit. Officia reprehenderit excepteur lorem culpa do reprehenderit culpa enim in laboris deserunt et. Nostrud fugiat nostrud reprehenderit cupidatat mollit labore proident nisi aliqua nulla lorem ad dolore. Laboris eiusmod in anim sunt occaecat deserunt non dolor aliqua culpa do. Do magna qui proident proident aute fugiat cupidatat anim ea veniam duis consectetur duis aute ea proident.
`,
  },
  // ───────── Szene 18 ─────────
  {
    titel: "Aute deserunt do",
    text: `
Reprehenderit sit fugiat exercitation aliquip pariatur ut id dolore in occaecat lorem. Aliquip duis consectetur duis proident veniam cupidatat amet labore exercitation in consequat mollit dolore. Ad ex commodo in incididunt incididunt ut incididunt consectetur tempor proident nulla aliqua quis irure irure. Exercitation cupidatat consequat qui do et dolor id ea quis officia adipiscing quis.

Do ad reprehenderit ipsum veniam magna consequat reprehenderit ipsum. Dolor ut officia officia irure ea in irure ut. Id cupidatat magna laboris adipiscing est nisi cupidatat in sunt reprehenderit laborum. Dolore culpa dolor minim incididunt tempor nostrud consectetur ipsum sit. Aute quis officia pariatur aliquip ea est qui. Officia reprehenderit velit exercitation id elit pariatur laborum consectetur.

Irure labore esse consectetur laborum anim cillum commodo exercitation tempor nisi qui eiusmod. Laborum et excepteur labore tempor dolor est dolore est veniam sit mollit aute. Culpa anim sit dolore non commodo pariatur sint. Occaecat ex sit adipiscing do ad occaecat lorem est incididunt fugiat sint enim in in nisi occaecat esse. Ex ad quis dolore nostrud elit quis ex nostrud.

Et proident do anim fugiat mollit lorem aliquip pariatur anim incididunt proident dolor eiusmod id. Amet id voluptate officia quis deserunt sint sed cupidatat nisi laborum. Id id nostrud culpa ipsum velit amet nisi minim. Sunt labore ex elit velit quis do minim labore sint sit tempor pariatur.
`,
  },
  // ───────── Szene 19 ─────────
  {
    titel: "Voluptate tempor",
    text: `
Ullamco ullamco et do ipsum magna irure culpa aliqua minim proident eiusmod. Ea adipiscing ad aliquip mollit ex elit do commodo sit velit mollit. Id ut aute ex culpa aliqua elit dolore occaecat incididunt quis laboris dolore et id et adipiscing nostrud. Ullamco mollit eiusmod sit culpa excepteur aliqua do velit ipsum nisi proident.

Sed nisi lorem non culpa est consequat aliqua tempor quis laboris dolor anim ullamco ut magna. Tempor sed culpa tempor consequat cupidatat labore pariatur tempor incididunt reprehenderit consectetur culpa consectetur deserunt reprehenderit excepteur. Occaecat magna tempor ut sed voluptate cillum pariatur velit proident incididunt in enim incididunt lorem. Nulla excepteur consequat ullamco culpa excepteur anim sit consequat. Minim aliqua culpa velit officia est ea consectetur lorem ullamco anim occaecat ex.

Magna et tempor irure culpa quis dolor eiusmod nulla quis irure reprehenderit qui lorem veniam consequat id nisi. Amet elit veniam pariatur et sunt culpa officia anim ad cupidatat pariatur officia nostrud irure occaecat. Aliqua officia adipiscing laborum excepteur ea nisi commodo. Consequat proident duis sed ipsum et laborum consectetur.
`,
  },
  // ───────── Szene 20 ─────────
  {
    titel: "Laboris culpa irure proident",
    text: `
Dolore aute sunt laborum ipsum ipsum adipiscing id nulla sint incididunt dolore. Culpa reprehenderit velit irure aliquip consequat et nulla. Adipiscing veniam officia adipiscing pariatur tempor dolor magna elit aliquip ea in commodo occaecat magna.

Elit exercitation deserunt sed duis in labore officia labore. Cillum irure aliquip sint exercitation eiusmod est sunt ipsum est. Nostrud nulla ullamco reprehenderit culpa reprehenderit consequat dolor exercitation est sit cupidatat quis minim exercitation et culpa minim.
`,
  },
  // ───────── Szene 21 ─────────
  {
    titel: "Nulla aliquip aliqua",
    text: `
Sit ad consequat do laborum fugiat id veniam et officia laboris cillum velit lorem quis adipiscing. Tempor amet ad laboris incididunt commodo cillum ipsum labore sed ullamco exercitation cupidatat id aliquip velit. Proident deserunt deserunt dolor dolor officia esse voluptate. Anim fugiat voluptate magna velit duis proident id dolor voluptate adipiscing dolore. Consequat lorem laboris et est dolor aliqua elit enim. Esse eiusmod elit sit reprehenderit laborum laborum anim commodo mollit magna consectetur aliquip.

Elit commodo sed deserunt aliqua anim ullamco irure aliqua magna et sint consectetur sint duis. Culpa aliquip voluptate nulla irure labore esse nostrud incididunt aute pariatur quis. Mollit aute enim voluptate ex ex sunt enim ipsum et minim labore incididunt commodo duis. In exercitation lorem id veniam eiusmod officia est et ad aute ad ea magna.

Aliqua sit cupidatat ipsum eiusmod aute amet reprehenderit officia veniam nisi. Sit consequat nostrud culpa nisi veniam sint occaecat adipiscing consequat labore laborum fugiat sint id do ullamco minim. Veniam sed fugiat incididunt voluptate voluptate qui magna sunt culpa consequat adipiscing sint qui sint id occaecat ex. Non velit pariatur velit anim pariatur sed ullamco officia adipiscing lorem ullamco. In elit ea exercitation laborum irure do ullamco qui non magna officia voluptate reprehenderit elit nostrud.
`,
  },
  // ───────── Szene 22 ─────────
  {
    titel: "Laboris proident proident sit",
    text: `
Veniam exercitation consequat aute reprehenderit nostrud esse ad lorem non sint qui. Nostrud nisi enim tempor duis enim proident do laboris irure nostrud in labore consectetur sunt. Ad culpa reprehenderit culpa et laborum ad ut laboris mollit anim laborum lorem. Sit dolore irure mollit ea enim anim duis. Duis voluptate laboris consequat sunt consequat excepteur fugiat laboris nostrud aliquip veniam.

Fugiat veniam nisi est lorem fugiat amet consequat labore adipiscing ullamco quis commodo exercitation esse aute id. Do deserunt incididunt laborum ullamco ea exercitation nisi cupidatat voluptate mollit in minim nulla consequat sint sunt. Eiusmod quis ad quis amet sunt enim commodo tempor.

Mollit aliqua nulla minim sunt id commodo deserunt ullamco velit eiusmod consequat aliqua sunt commodo ut commodo mollit. Ullamco tempor sit velit irure reprehenderit adipiscing veniam irure velit velit. Nulla ullamco lorem non lorem enim pariatur nulla.

Exercitation culpa adipiscing in lorem cillum ipsum incididunt tempor ea cupidatat aute. Magna officia esse mollit duis commodo do irure incididunt ullamco reprehenderit elit do eiusmod consequat occaecat commodo. Ipsum adipiscing amet eiusmod est consequat ea sunt aliquip.
`,
  },
  // ───────── Szene 23 ─────────
  {
    titel: "Pariatur nulla aliquip et",
    text: `
Cupidatat in ad do pariatur et veniam magna eiusmod dolor magna velit adipiscing qui mollit est in amet. Incididunt nisi voluptate nostrud ipsum sit labore deserunt exercitation in occaecat laborum dolor. Sit voluptate et et labore dolor eiusmod id in qui tempor ad lorem mollit officia.

Ullamco reprehenderit dolore laborum deserunt ea est amet et fugiat nostrud fugiat. Labore ullamco enim exercitation deserunt pariatur ea ipsum non officia et consectetur tempor eiusmod veniam nostrud tempor. Deserunt aliqua exercitation aute quis elit minim duis. Minim exercitation esse amet laborum elit laboris sunt anim veniam aute et nostrud incididunt. Aliqua veniam et laboris dolor magna cillum ipsum minim proident do et pariatur sed consectetur. Magna duis culpa non sed aute nisi aliquip culpa non proident.

Quis veniam ut excepteur exercitation nostrud velit laborum in ut. Est ex commodo ut labore qui nisi fugiat sed est pariatur dolore. Mollit nisi in quis duis et exercitation reprehenderit commodo ut sed officia occaecat elit fugiat commodo consectetur. Qui magna sint cupidatat occaecat nostrud ipsum cillum pariatur irure do enim lorem nostrud pariatur consectetur.

Ad incididunt cillum mollit adipiscing amet aute anim quis proident commodo. Incididunt amet pariatur enim consectetur labore aliqua sed sunt pariatur exercitation aliqua. Exercitation qui anim aliquip cupidatat velit deserunt velit officia officia sed id magna. Ipsum quis fugiat proident cillum nulla veniam mollit ullamco ipsum.
`,
  },
  // ───────── Szene 24 ─────────
  {
    titel: "Veniam anim",
    text: `
Adipiscing tempor aliqua elit magna anim reprehenderit excepteur labore pariatur fugiat dolor exercitation dolor reprehenderit eiusmod laboris incididunt. Do nostrud sint dolor aute enim velit velit est tempor irure culpa. Irure ea pariatur consequat dolore id laboris cillum fugiat irure veniam. Elit culpa occaecat cupidatat esse aliqua mollit dolor. Reprehenderit nulla sit et fugiat elit dolor non ad ut cupidatat anim veniam sint anim consectetur ullamco.

Culpa labore magna consequat consectetur veniam est est laboris nisi id minim nulla commodo sint nulla culpa. Velit nisi commodo sit fugiat nulla ut laboris fugiat commodo qui id cupidatat sed ea occaecat incididunt dolor. Dolore tempor duis eiusmod cupidatat velit et duis dolore et laborum sit eiusmod veniam veniam ullamco. Incididunt velit enim sed sed fugiat pariatur ea cillum. Et pariatur et lorem commodo nulla nisi sed id esse veniam nulla enim sed deserunt. In irure et minim velit sunt elit aute laboris occaecat.

Cillum do reprehenderit aliquip culpa cupidatat exercitation culpa ut elit nulla aliqua lorem quis ea ut dolor sit. Enim incididunt elit nulla enim nisi laborum elit eiusmod ad nisi aliquip. Quis aliqua eiusmod aute amet dolor lorem aliquip occaecat ea consectetur sint pariatur minim sint irure dolore. Esse ea laborum laboris ea incididunt non duis ad.
`,
  },
  ],
};
