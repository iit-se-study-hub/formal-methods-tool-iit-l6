/* Sinhala for the Animation guide (anim.js). Keys are the exact English text; anim.js looks each one up with T().
   Same rules as the rest of the site: B code, ProB keywords, file names and values that ProB itself prints
   (team names, phases, "Player", "Score" …) stay in English. Anything missing here simply shows in English.
   The tab button itself stays "Animation guide" in both languages, like the site's other tab buttons. */
const ANIM_SI = {
  /* state bar (section 4) */

  /* top of the page */
  "Animation guide": "Animation මඟපෙන්වීම",
  "Draw the state in ProB": "ProB එකේ state එක අඳින්න",
  "ProB can show a machine's state as a grid of pictures or text.": "ProB එකට පුළුවන් machine එකක state එක පින්තූර හරි text හරි තියෙන grid එකක් විදියට පෙන්නන්න.",
  "The whole drawing is defined in DEFINITIONS.": "සම්පූර්ණ චිත්‍රය DEFINITIONS ඇතුලේ define කරලා තියෙන්නේ.",
  "This page first explains how the Battleships sample does it.": "මුලින්ම Battleships sample එක ඒක කරන්නේ කොහොමද කියලා මේ පිටුවෙන් පැහැදිලි කරනවා.",
  "Then it gives a ready animation block for ChessTournament.": "ඊට පස්සේ ChessTournament එකට ලෑස්ති කරපු animation block එකක් දෙනවා.",
  "View the machine": "Machine එක බලන්න",
  "Hide the machine": "Machine එක හංගන්න",
  "The brief asks for a single .mch on Blackboard.": "Brief එක ඉල්ලන්නේ Blackboard එකට එක .mch එකයි.",
  "The marking scheme has no animation row, so an animation is optional.": "Marking scheme එකේ animation ගැන පේළියක් නෑ, ඒ නිසා animation එක අනිවාර්ය නෑ.",
  "Use it to see your machine work and to demo it in the viva.": "ඔයාගේ machine එක වැඩ කරන හැටි බලන්නත්, viva එකේ demo කරන්නත් ඒක පාවිච්චි කරන්න.",
  "The text-only version below needs no image files, so it still fits in one .mch.": "පහළ තියෙන text-only version එකට image files ඕන නෑ, ඒ නිසා ඒකත් එක .mch එකක් ඇතුළටම දාන්න පුළුවන්.",

  /* 1 */
  "Learn it step by step": "පියවරෙන් පියවර ඉගෙන ගන්න",
  "An interactive lesson in 6 levels: triples, comprehensions, pictures, layers with <code>&lt;+</code>, flipping a board, and a tiny machine you can run.": "Levels 6කින් යුත් interactive පාඩමක්: triples, comprehensions, පින්තූර, <code>&lt;+</code> එක්ක layers, board එකක් පෙරළන හැටි, සහ run කරලා බලන්න පුළුවන් පුංචි machine එකක්.",
  "Each level has quick checks, and it ends with a spot-the-mistake challenge and a cheat sheet.": "හැම level එකකම ඉක්මන් checks තියෙනවා. අන්තිමට වැරදි හොයන challenge එකක් සහ cheat sheet එකක් තියෙනවා.",
  "Made with Gemini Canvas and checked against the facts on this page. It is in English.": "මේක හැදුවේ Gemini Canvas එකෙන්, මේ පිටුවේ තියෙන කරුණු එක්ක check කරලා. ඒක තියෙන්නේ ඉංග්‍රීසියෙන්.",
  "Interactive ProB animation lesson": "ProB animation interactive පාඩම",
  "Open full screen": "සම්පූර්ණ තිරයෙන් open කරන්න",
  "1 · The one idea: a function from (row, column) to a value": "1 · එකම අදහස: (row, column) එකක ඉඳන් අගයකට යන function එකක්",
  "ProB evaluates <code>ANIMATION_FUNCTION</code> in the current state.": "ProB එක දැනට තියෙන state එකේ <code>ANIMATION_FUNCTION</code> එක evaluate කරනවා.",
  "It must be a set of triples <code>(row, column, value)</code>, normally written <code>{r,c,i | …}</code>.": "ඒක triples <code>(row, column, value)</code> වලින් හැදිච්ච set එකක් වෙන්න ඕනේ, සාමාන්‍යයෙන් ලියන්නේ <code>{r,c,i | …}</code> විදියට.",
  "Row 1 is the top row; column 1 is the left column.": "Row 1 කියන්නේ උඩම පේළිය; column 1 කියන්නේ වම්පැත්තේම තීරුව.",
  "A number <i>n</i> is drawn as the picture <code>ANIMATION_IMGn</code>.": "අංකයක් <i>n</i> නම් <code>ANIMATION_IMGn</code> පින්තූරය අඳිනවා.",
  "Any other value is shown as text.": "වෙන ඕනම අගයක් text විදියට පෙන්නනවා.",
  "The value (hover a triple)": "අගය (triple එකක් උඩට mouse එක ගෙනියන්න)",
  "What ProB draws": "ProB අඳින දේ",
  "with ANIMATION_IMG0 = empty, IMG1 = ship, IMG2 = miss.": "මෙතන ANIMATION_IMG0 = empty, IMG1 = ship, IMG2 = miss.",

  /* 2 */
  "2 · The definitions ProB looks for": "2 · ProB හොයන definitions",
  "From the reference that ships with ProB (prob_summary.txt, version 1.16.1).": "ProB එකත් එක්කම එන reference එකෙන් ගත්තේ (prob_summary.txt, version 1.16.1).",
  "<i>n</i> can be empty or a number.": "<i>n</i> හිස්ව තියෙන්නත් පුළුවන්, අංකයක් වෙන්නත් පුළුවන්.",
  "Definition": "Definition එක",
  "What it does": "ඒකෙන් කරන දේ",
  "values": "අගයන්",
  "A function (INT*INT) +-> value: what to draw in each cell. You can have several (ANIMATION_FUNCTION, ANIMATION_FUNCTION1, …), each with its own value type.":
    "Function එකක් (INT*INT) +-> value: හැම cell එකකම අඳින්න ඕන දේ. මේවා කීපයක් තියාගන්න පුළුවන් (ANIMATION_FUNCTION, ANIMATION_FUNCTION1, …), හැම එකකටම තමන්ගේම value type එකක් එක්ක.",
  "The same, for cells nothing else fills: the background.": "ඒ වගේම එකක්, වෙන කිසිම දෙයක් පුරවන්නේ නැති cells වලට: ඒ කියන්නේ background එක.",
  "Integers (with ANIMATION_IMGn they become pictures), BOOL, elements of any set, STRING values, or other values, which are pretty-printed as text.":
    "Integers (ANIMATION_IMGn එක්ක ඒවා පින්තූර වෙනවා), BOOL, ඕනම set එකක elements, STRING අගයන්, නැත්නම් වෙන අගයන්. ඒ අන්තිම ඒවා text විදියට ලස්සනට print කරනවා.",
  "The picture for value n. The path is relative to the .mch file. The reference says gif; the Battleships sample uses png.":
    "අගය n ට අදාළ පින්තූරය. Path එක ගණන් ගන්නේ .mch file එක තියෙන තැන ඉඳන්. Reference එකේ කියන්නේ gif කියලා; Battleships sample එක පාවිච්චි කරන්නේ png.",
  "Show the integer n as this text instead (a string without spaces).": "Integer n වෙනුවට මේ text එක පෙන්නන්න (spaces නැති string එකක්).",
  "Pads strings to the longest one so text columns line up.": "Strings ඔක්කොම දිගම එකේ දිගට පුරවනවා, එතකොට text columns පේළියට ගැළපෙනවා.",
  "Extra pixels between images (…_STRING_PADDING for text).": "Images අතර එකතු කරන අමතර pixels (text වලට …_STRING_PADDING).",
  "Right-clicking cell (r, c) offers the operation calls in substitution S (see the ProB examples Jars.mch, gol.mch).":
    "Cell (r, c) එක right-click කළාම substitution S එකේ තියෙන operation calls පෙන්නනවා (ProB examples Jars.mch, gol.mch බලන්න).",
  "A different view: draw a set as graph nodes (optionally with colours) and a relation as edges.":
    "වෙනස් view එකක්: set එකක් graph nodes විදියට (කැමති නම් පාට එක්ක), relation එකක් edges විදියට අඳිනවා.",

  /* 3 */
  "3 · Reading the Battleships sample": "3 · Battleships sample එක කියවමු",
  "<code>BattleshipsGameSingleMCH.mch</code> draws both players' 10 × 10 boards side by side.": "<code>BattleshipsGameSingleMCH.mch</code> එක players දෙන්නගේම 10 × 10 boards දෙක පැත්තට පැත්තට අඳිනවා.",
  "It uses three functions, each in its own range of columns.": "ඒකට functions තුනක් පාවිච්චි කරනවා, හැම එකක්ම තමන්ගේම columns පරාසයක.",
  "Each board is built from layers joined with <code>&lt;+</code> (override): where two layers both give a cell, the later one wins.": "හැම board එකක්ම හදන්නේ <code>&lt;+</code> (override) වලින් එකතු කරපු layers වලින්: layers දෙකක්ම එකම cell එකට අගයක් දෙනවා නම්, පස්සේ එන එක දිනනවා.",
  "With the machine open, tap a function or a layer below to see its lines.": "Machine එක open කරලා තියෙද්දී, පහළ තියෙන function එකක් හරි layer එකක් හරි tap කරලා ඒකේ lines බලන්න.",
  "Where each function draws": "හැම function එකක්ම අඳින තැන",
  "c : 1..10 · ANIMATION_FUNCTION · player 1's board": "c : 1..10 · ANIMATION_FUNCTION · player 1 ගේ board එක",
  "c = 11 · ANIMATION_FUNCTION2 · separator image": "c = 11 · ANIMATION_FUNCTION2 · වෙන් කරන (separator) පින්තූරය",
  "c : 12..21 · ANIMATION_FUNCTION1 · player 2's board (uses c-11)": "c : 12..21 · ANIMATION_FUNCTION1 · player 2 ගේ board එක (c-11 පාවිච්චි කරනවා)",
  "ANIMATION_IMG0–7 · the pictures": "ANIMATION_IMG0–7 · පින්තූර",
  "Player 1's board, layer by layer": "Player 1 ගේ board එක, layer එකෙන් layer එක",
  "Switch layers off and on.": "Layers off කරලා on කරලා බලන්න.",
  "With the empty layer off, unfilled cells have no value at all.": "Empty layer එක off නම්, පුරවලා නැති cells වලට කිසිම අගයක් නෑ.",
  "every square: empty": "හැම කොටුවක්ම: empty",
  "The drawing (hover a square)": "ඇඳිල්ල (කොටුවක් උඩට mouse එක ගෙනියන්න)",
  "ProB's rows count down from the top, but the game's y-axis counts up. So cell (r, c) shows board square <code>(c |-> 11 - r)</code>.":
    "ProB එකේ rows ගණන් කරන්නේ උඩ ඉඳන් පහළට, ඒත් game එකේ y-axis එක ගණන් කරන්නේ පහළ ඉඳන් උඩට. ඒ නිසා cell (r, c) එකේ පෙන්නන්නේ board එකේ <code>(c |-> 11 - r)</code> කොටුව.",
  "Cell (r, c) = ({0}, {1}) shows board square <code>(c |-> 11 - r)</code> = ({2} |-> {3}): {4}.": "Cell (r, c) = ({0}, {1}) එකේ පෙන්නන්නේ board කොටුව <code>(c |-> 11 - r)</code> = ({2} |-> {3}): {4}.",
  "no value": "අගයක් නෑ",
  "Two ways the sample is organised": "Sample එක සංවිධානය කරලා තියෙන ක්‍රම දෙක",
  "Single MCH approach": "Single MCH ක්‍රමය",
  "Everything (ships, shots, hits) is a variable of one machine.": "ඔක්කොම (ships, shots, hits) එකම machine එකක variables.",
  "The animation reads them directly: <code>p1_submarine</code>, <code>hits_on_p1</code>.": "Animation එක ඒවා කෙලින්ම කියවනවා: <code>p1_submarine</code>, <code>hits_on_p1</code>.",
  "This matches the coursework, which is one .mch.": "Coursework එකත් එක .mch එකක් නිසා, ඒකට ගැළපෙන්නේ මේ ක්‍රමය.",
  "Structuring approach": "Structuring ක්‍රමය",
  "<code>BattleShipsGamesCollectionMCH</code> INCLUDES two renamed copies: <code>P1_Ships.SinglePlayerShipsData</code> and <code>P2_Ships.SinglePlayerShipsData</code>.": "<code>BattleShipsGamesCollectionMCH</code> එක නම වෙනස් කරපු copies දෙකක් INCLUDES කරනවා: <code>P1_Ships.SinglePlayerShipsData</code> සහ <code>P2_Ships.SinglePlayerShipsData</code>.",
  "It SEES <code>BattleshipsGameData</code>.": "ඒක <code>BattleshipsGameData</code> SEES කරනවා.",
  "The animation reads the included variables with the prefix: <code>P1_Ships.submarine</code>.": "Animation එක include කරපු variables කියවන්නේ prefix එකත් එක්ක: <code>P1_Ships.submarine</code>.",
  "Same pictures, more files.": "පින්තූර එකමයි, files වැඩියි.",

  /* 4 */
  "4 · An animation for ChessTournament": "4 · ChessTournament එකට animation එකක්",
  "A text-only table with one row per player, in rank order: team, games and score.": "Text විතරක් තියෙන table එකක්, rank පිළිවෙළට හැම player කෙනෙක්ටම එක පේළියක්: team, games සහ score.",
  "The phase and the team scores sit below it.": "ඒකට පහළින් phase එක සහ team scores තියෙනවා.",
  "The 12 × 12 schedule is on the right.": "12 × 12 schedule එක තියෙන්නේ දකුණු පැත්තේ.",
  "It reads only your existing variables and definitions, so no operation changes.": "ඒක කියවන්නේ ඔයාගේ දැනට තියෙන variables සහ definitions විතරයි, ඒ නිසා කිසිම operation එකක් වෙනස් වෙන්නේ නෑ.",
  "The blocks in sections 4–6 use the names from one sample ChessTournament machine: <code>ability</code>, <code>teamOf</code>, <code>matches</code>, <code>gamesOf</code>, <code>playerScore</code>, <code>teamScore</code> and <code>phase</code>. If your machine names these differently, rename them in the block to match your .mch before you paste it.": "Sections 4–6 වල blocks වල තියෙන්නේ එක sample ChessTournament machine එකක නම්: <code>ability</code>, <code>teamOf</code>, <code>matches</code>, <code>gamesOf</code>, <code>playerScore</code>, <code>teamScore</code> සහ <code>phase</code>. ඔයාගේ machine එකේ මේවාට වෙනස් නම් තියෙනවා නම්, paste කරන්න කලින් block එකේ ඒ නම් ඔයාගේ .mch එකේ නම් වලට rename කරන්න.",
  "Live preview of what the block computes for this state": "මේ state එකට block එක ගණනය කරන දේ, සජීවීව",
  "Colour each cell by the definition that fills it": "හැම cell එකක්ම ඒක පුරවන definition එකේ පාටින් පෙන්නන්න",
  "ANIMATION_FUNCTION (labels)": "ANIMATION_FUNCTION (ලේබල්)",
  "…3 integers": "…3 integers",
  "…4 phase": "…4 phase",
  "…5 schedule strings": "…5 schedule strings",
  "This preview is drawn by the page, from the same rules.": "මේ preview එක අඳින්නේ මේ පිටුවෙන්ම, එකම නීති පාවිච්චි කරලා.",
  "ProB's own window will look plainer, with its own fonts and spacing.": "ProB window එකේ මේක පේන්නේ මීට වඩා සරලව, ProB එකේම fonts සහ spacing එක්ක.",
  "Copy": "Copy කරන්න",
  "Copied": "Copy වුණා",
  "Press Ctrl+C": "Ctrl+C ඔබන්න",
  "A helper. ability is a bijection, so its inverse is a function: rk(1) = Alice … rk(12) = Louis. Row r of the table shows player rk(r-1).":
    "උදව්කාර definition එකක්. ability කියන්නේ bijection එකක්, ඒ නිසා ඒකේ inverse එකත් function එකක්: rk(1) = Alice … rk(12) = Louis. Table එකේ row r එකේ පෙන්නන්නේ player rk(r-1).",
  "The background: a blank string in every cell of a 17 × 17 grid. ProB uses it wherever no other function gives a value.":
    "Background එක: 17 × 17 grid එකේ හැම cell එකකටම හිස් string එකක්. වෙන කිසිම function එකක් අගයක් නොදෙන හැම තැනකම ProB මේක පාවිච්චි කරනවා.",
  "Fixed labels, written as a set of literal triples (row, column, text).": "වෙනස් නොවෙන ලේබල්, literal triples (row, column, text) වලින් හැදිච්ච set එකක් විදියට ලියලා.",
  "PLAYERS values: player names down column 1 (rows 2–13) and across row 1 above the grid (columns 6–17).":
    "PLAYERS අගයන්: column 1 දිගේ පහළට player නම් (rows 2–13), ඒ වගේම grid එකට උඩින් row 1 දිගේ හරහට (columns 6–17).",
  "TEAMS values: each player's team in column 2. The guard rk(r-1) : dom(teamOf) leaves the cell blank for players without a team, so teamOf is never applied outside its domain.":
    "TEAMS අගයන්: column 2 එකේ හැම player කෙනෙක්ගේම team එක. rk(r-1) : dom(teamOf) කියන guard එක නිසා team එකක් නැති players ලාගේ cell එක හිස්ව තියෙනවා, ඒ නිසා teamOf කවදාවත් ඒකේ domain එකෙන් පිට apply වෙන්නේ නෑ.",
  "Integers: gamesOf in column 3, playerScore in column 4, teamScore in row 17.": "Integers: column 3 එකේ gamesOf, column 4 එකේ playerScore, row 17 එකේ teamScore.",
  "A PHASES value: the current phase in row 15.": "PHASES අගයක්: row 15 එකේ දැනට තියෙන phase එක.",
  "Strings for the 12 × 12 schedule grid, built in three layers with <+ : '.' everywhere, '#' for same-team pairs, 'X' for scheduled pairs. Later layers win.":
    "12 × 12 schedule grid එකට strings, <+ එක්ක layers තුනකින් හදලා: හැම තැනම '.', එකම team එකේ pairs වලට '#', schedule කරපු pairs වලට 'X'. පස්සේ එන layers දිනනවා.",
  "Checked here, with this block added: probcli 1.16.1 type-checks the machine.": "මෙතන check කළා, මේ block එක එකතු කරලා: probcli 1.16.1 එකෙන් machine එක type-check වෙනවා.",
  "It replays ReachGamePlay.prob2trace (41 steps), and every function returns the cells shown above.": "ReachGamePlay.prob2trace (පියවර 41) replay වෙනවා, හැම function එකක්ම උඩ පෙන්නන cells ම දෙනවා.",
  "Atelier B's parser (bcomp) also accepts it.": "Atelier B එකේ parser එකත් (bcomp) ඒක පිළිගන්නවා.",

  /* 5 */
  "5 · Picture version of the schedule": "5 · Schedule එකේ පින්තූර version එක",
  "The same 12 × 12 schedule, drawn with images like Battleships.": "Battleships වගේම images වලින් අඳින එකම 12 × 12 schedule එක.",
  "Each value is a number, and ANIMATION_IMG0–3 say which picture to use.": "හැම අගයක්ම අංකයක්, පාවිච්චි කරන්න ඕන පින්තූරය කියන්නේ ANIMATION_IMG0–3.",
  "You would need to make the four images and keep an <code>images</code> folder next to the .mch.": "ඒකට පින්තූර හතර ඔයාම හදලා, .mch එක ළඟ <code>images</code> folder එකක් තියාගන්න ඕනේ.",
  "A single-file upload can't include that folder.": "එක file එකක් විතරක් upload කරද්දී ඒ folder එක දාන්න බෑ.",
  "Preview (rows and columns in rank order)": "Preview එක (rows සහ columns rank පිළිවෙළට)",
  "0 free": "0 නිදහස්",
  "1 same team": "1 එකම team එක",
  "2 row ↦ column": "2 row ↦ column",
  "3 column ↦ row": "3 column ↦ row",
  "Here row r is rk(r) directly, with no header row.": "මෙතන row r කියන්නේ කෙලින්ම rk(r), header row එකක් නෑ.",

  /* 6 */
  "6 · Graph version": "6 · Graph version එක",
  "CUSTOM_GRAPH draws the players as nodes, coloured by team.": "CUSTOM_GRAPH එකෙන් players ලා team එකේ පාටින් nodes විදියට අඳිනවා.",
  "Every scheduled match is an edge.": "Schedule කරපු හැම match එකක්ම edge එකක්.",
  "ProB Tcl/Tk lists it among its graph visualisations.": "ProB Tcl/Tk එකේ graph visualisations අතරේ මේක පෙන්නනවා.",
  "Match graph": "Match graph එක",
  "{0} edges = ran(matches)": "edges {0} = ran(matches)",
  "Players without a team are not in CUSTOM_GRAPH_NODES (shown faded here).": "Team එකක් නැති players ලා CUSTOM_GRAPH_NODES එකේ නෑ (මෙතන පෙන්නන්නේ පාට අඩු කරලා).",

  /* 7 */
  "7 · Adding it, step by step": "7 · පියවරෙන් පියවර එකතු කරමු",
  "<b>Work on a copy.</b> Copy the project folder and keep the file name <code>ChessTournament.mch</code>: the MACHINE name must match the file name.": "<b>Copy එකක වැඩ කරන්න.</b> Project folder එක copy කරන්න, file name එක <code>ChessTournament.mch</code> ම තියාගන්න: MACHINE නම file name එකට ගැළපෙන්නම ඕනේ.",
  "<b>End your last definition with <code>;</code></b> Line 50 (gamesBetween) is the last definition and has no semicolon. Definitions are separated by <code>;</code>, with none after the very last one.":
    "<b>අන්තිම definition එක <code>;</code> එකකින් ඉවර කරන්න.</b> Line 50 (gamesBetween) තමයි අන්තිම definition එක, ඒකට semicolon එකක් නෑ. Definitions වෙන් කරන්නේ <code>;</code> වලින්, අන්තිමම එකට පස්සේ එකක්වත් නෑ.",
  "<b>Paste the block</b> straight after it, still inside DEFINITIONS (before OPERATIONS).": "<b>Block එක paste කරන්න</b> ඒකට කෙලින්ම පස්සේ, තාමත් DEFINITIONS ඇතුළේ (OPERATIONS වලට කලින්).",
  "<b>Open it in ProB Tcl/Tk</b> (<code>tools/StartProB.bat</code>), run SETUP_CONSTANTS then INITIALISATION. The grid appears in the main window and updates after every operation.":
    "<b>ProB Tcl/Tk එකේ open කරන්න</b> (<code>tools/StartProB.bat</code>), SETUP_CONSTANTS ඊට පස්සේ INITIALISATION run කරන්න. Grid එක main window එකේ පේනවා, හැම operation එකකටම පස්සේ update වෙනවා.",
  "<b>Play the tournament.</b> Run your test-table calls and watch the table: teams fill in, the X's appear in the schedule, scores rise in game play.":
    "<b>Tournament එක ගහලා බලන්න.</b> ඔයාගේ test-table calls run කරලා table එක බලාගෙන ඉන්න: teams පිරෙනවා, schedule එකේ X පේන්න ගන්නවා, game play එකේදී scores වැඩි වෙනවා.",
  "<b>Recheck in Atelier B</b> before you use the file anywhere else. Definitions are only expanded where they are used, and no operation uses these, so the type check and proof obligations should not change.":
    "<b>Atelier B එකේ ආයෙත් check කරන්න</b> file එක වෙන කොහේවත් පාවිච්චි කරන්න කලින්. Definitions expand වෙන්නේ ඒවා පාවිච්චි කරන තැන්වල විතරයි, මේවා කිසිම operation එකක පාවිච්චි වෙන්නේ නෑ, ඒ නිසා type check එකයි proof obligations ටයි වෙනස් වෙන්න බෑ.",
  "<b>Be ready to explain it.</b> If you show it in the viva, be able to read each <code>{r,c,i | …}</code> out loud.": "<b>පැහැදිලි කරන්න ලෑස්ති වෙලා ඉන්න.</b> Viva එකේ පෙන්නනවා නම්, හැම <code>{r,c,i | …}</code> එකක්ම ශබ්ද නඟලා කියවන්න පුළුවන් වෙන්න ඕනේ.",

  /* 8 */
  "8 · Common mistakes": "8 · නිතරම වෙන වැරදි",
  "One value type per function": "එක function එකකට එක value type එකයි",
  "Mixing a string and a number in one function is a type error. Put each type in its own ANIMATION_FUNCTIONn, as the block does.":
    "එකම function එකක string එකකුයි අංකයකුයි මිශ්‍ර කළොත් type error එකක්. Block එකේ කරලා තියෙනවා වගේ, හැම type එකක්ම වෙනම ANIMATION_FUNCTIONn එකක දාන්න.",
  "Use <+ for layers, not \\/": "Layers වලට <+ පාවිච්චි කරන්න, \\/ නෙවෙයි",
  "A union of two layers that disagree gives a cell two values, so it's no longer a function. <+ lets the later layer win.":
    "එකඟ නොවෙන layers දෙකක union එකෙන් cell එකකට අගයන් දෙකක් එනවා, එතකොට ඒක තවදුරටත් function එකක් නෙවෙයි. <+ එකෙන් පස්සේ එන layer එකට දිනන්න දෙනවා.",
  "Keep the functions apart": "Functions වෙන වෙනම තියාගන්න",
  "Give each ANIMATION_FUNCTIONn its own cells, and use ANIMATION_FUNCTION_DEFAULT for the background.": "හැම ANIMATION_FUNCTIONn එකකටම තමන්ගේම cells දෙන්න, background එකට ANIMATION_FUNCTION_DEFAULT පාවිච්චි කරන්න.",
  "Guard partial functions": "Partial functions ආරක්ෂා කරන්න (guard)",
  "teamOf(p) is undefined for a player with no team. Add p : dom(teamOf) before using it, or ProB reports a well-definedness error before every player has a team.": "Team එකක් නැති player කෙනෙක්ට teamOf(p) define වෙලා නෑ. ඒක පාවිච්චි කරන්න කලින් p : dom(teamOf) එකතු කරන්න, නැත්නම් හැම player කෙනෙක්ටම team එකක් ලැබෙන්න කලින් ProB well-definedness error එකක් දෙනවා.",
  "Row first, then column": "මුලින් row, ඊට පස්සේ column",
  "{r,c,i | …} is (row, column, value), and row 1 is the TOP. Battleships flips it with (c |-> 11 - r).": "{r,c,i | …} කියන්නේ (row, column, value), row 1 කියන්නේ උඩම පේළිය. Battleships එකේ (c |-> 11 - r) වලින් ඒක පෙරළනවා.",
  "Semicolons": "Semicolons",
  "A ; between every two definitions, none after the last. A missing one gives a parse error that points at the next line.": "හැම definitions දෙකක් අතරම ; එකක්, අන්තිම එකට පස්සේ එකක්වත් නෑ. එකක් අඩු වුණොත් ඊළඟ line එක පෙන්නන parse error එකක් එනවා.",
  "Image paths": "Image paths",
  "Relative to the .mch file. A missing image file just doesn't show, so check the folder name.": ".mch file එක තියෙන තැන ඉඳන් ගණන් ගන්නේ. Image file එකක් නැත්නම් ඒක නිකම්ම පේන්නේ නෑ, ඒ නිසා folder එකේ නම check කරන්න.",
  "The reference says the text must have no spaces. Returning STRING values directly, as above, avoids that limit.": "Reference එකේ කියනවා text එකේ spaces තියෙන්න බෑ කියලා. උඩ කරලා තියෙනවා වගේ STRING අගයන් කෙලින්ම return කළොත් ඒ සීමාව නෑ.",

  /* "View the machine" drawer */
  "From Blackboard's Sample Animation.zip": "Blackboard එකේ Sample Animation.zip එකෙන්",
  "Close": "වහන්න",
  "Drag to resize. Double-click to reset.": "ප්‍රමාණය වෙනස් කරන්න අදින්න. මුල් ප්‍රමාණයට යන්න double-click කරන්න.",
  "Resize the machine panel": "Machine panel එකේ ප්‍රමාණය වෙනස් කරන්න"
};
