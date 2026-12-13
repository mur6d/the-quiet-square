// Plans are keyed by the exact sequence. Transposed lines keep the context of their own move order.
const planLibrary = {
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7 h3 h6 Nbd2 Be6 Bc2": [
    "d4",
    "Prepare d4 with the rook on e1 behind e4. Use the bishop on c2 to support the center before moving the d2-knight.",
    "Use the bishop on e6 to contest the center. Look for ...d5 when the exchange on e5 will not cost a pawn."
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O dxc3 Qb3 Qf6 e5 Qg6 Nxc3 Nge7 Ba3": [
    "e7",
    "Your bishop on a3 attacks the knight on e7. The bishop on c4 and queen on b3 line up against f7. Bring a rook to the center while Black sorts out those threats.",
    "The knight on e7 blocks the a3–f8 diagonal, so castling is still legal. Before moving that knight, check the pressure on f7 and the pawn on e5."
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6 d4 exd3 Nxd3 O-O": [
    "d3",
    "The knight blocks the d-file on d3 and protects f2. Castle and develop the b1-knight before trying to exploit your extra pawn.",
    "Bring the f8-rook to e8 before White castles. The queen can join the d6-bishop on the b8–h2 diagonal from c7."
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 Nc3 h6 h3 d6 O-O O-O Be3 Bb6 Qd2 Be6": [
    "e3",
    "Your c3-knight controls d5 but blocks the c-pawn. Decide how to handle the pressure on c4 before preparing d4.",
    "The e6-bishop attacks c4. The bishop on b6 also points at e3, so check both exchanges before playing ...d5."
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#": [
    "f3",
    "The knight check cannot be blocked. Go back to 4.Nxe5 and try castling instead of accepting the bait.",
    "The e4-queen protects f3 and the white bishop on e2 blocks an escape. The knight on f3 attacks the king on e1."
  ],
  "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7": [
    "d4",
    "Keep d4 supported and develop the b1-knight. If the center closes, reroute a knight toward g3 to attack.",
    "The d7-knight backs e5. Test White’s pawn center with ...c5 and watch for a d5 advance that closes the center."
  ],
  "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8 h3 h6 Bf4": [
    "e5",
    "With queens gone, use your king and rooks early. Protect the extra space on e5 while challenging the doubled c-pawns.",
    "Use the bishop pair on open diagonals and undermine e5. Your king can help defend the center now that queens are gone."
  ],
  "e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4 Nxd4 c5 Nb3 Qxd1 Rxd1 Bd7 Nc3 O-O-O Be3 b6": [
    "d1",
    "The rook already has the open d-file. Contest the seventh rank and preserve the four-against-three kingside majority.",
    "Use the bishops to contest the open files. Activate the queenside majority before White creates a passed pawn on the other wing."
  ],
  "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Nc5 c3 d4": [
    "d4",
    "Black’s pawn on d4 attacks c3. Resolve that contact before deciding where to develop your remaining queenside pieces.",
    "Keep the c5-knight active. The d4 wedge can open lines, but check whether White can remove it with tempo."
  ],
  "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Nbd7 Qd2 b5 O-O-O Nb6 Kb1 Be7 Na5 Qc7": [
    "b6",
    "The bishop on e3 attacks the b6-knight. After Bxb6 and ...Qxb6, look for Nd5, which attacks the queen on b6.",
    "If the knight on b6 falls, recapture with the queen. Watch for a knight jump to d5 before advancing the b-pawn."
  ],
  "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be2 e6 O-O Be7 Be3 O-O f4 Qc7 Kh1 a6 a4": [
    "e5",
    "Your f4-pawn supports e5. Prepare the push with a rook on the e-file and check whether the c3-knight will be pinned.",
    "Contest the center before White builds a kingside attack. Use ...b5 only after accounting for the a4-pawn."
  ],
  "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5": [
    "d5",
    "Black has struck first with ...d5. Calculate the exchanges on that square before starting the h-pawn attack.",
    "Open the center while the white king is on c1. The g7-bishop can become more important than a flank pawn."
  ],
  "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5": [
    "d5",
    "Keep the knight on d5. If Black trades it, look for a recapture that keeps pressure on d6 and room for the a3-knight.",
    "Challenge the d5-knight and look for ...f5. The doubled pawns are a resource if they can break up White’s center."
  ],
  "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Bd7 b4 cxd4 cxd4 Rc8 Be3 Nge7 Bd3 Nf5 Bxf5 exf5": [
    "d4",
    "The pawn on d4 supports e5. Defend it against the queen and knight before opening the queenside with your b-pawn.",
    "Keep pressure on the base at d4. Use the c-file and the bishop on d7 instead of chasing the advanced e-pawn."
  ],
  "e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4 Ne2 Nbc6": [
    "c3",
    "The queen won two pawns but is far from home. The pawn on d4 attacks c3, so prepare a way to develop the c1-bishop if Black takes there.",
    "The rook on g8 attacks g2 and the pawn on d4 threatens ...dxc3. Open more lines before White can bring the queen back."
  ],
  "e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4 Qb6 Nf3 Be7 O-O O-O": [
    "d4",
    "Your e5-pawn restricts Black’s pieces. Keep d4 defended and use the bishop on d3 to put pressure on h7.",
    "The queen on b6 and knight on c6 target d4. Consider ...f6 against the front of the pawn chain once your king is safe."
  ],
  "e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O h3 h6 Re1 Nc6 c3 Ne7 Nbd2 Bf5": [
    "e1",
    "The pawn structure is symmetrical. Use the open e-file and contest the active bishop on f5 before it dictates exchanges.",
    "The bishop on f5 attacks d3. Decide which minor pieces to trade before committing a rook to the e-file."
  ],
  "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6": [
    "h5",
    "Your h-pawn has gained space. Decide where to castle before opening the h-file or pushing g4.",
    "Finish development and hit d4 with ...c5. Check the safety of your king before castling toward the h5-pawn."
  ],
  "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 O-O Nc6 Be3 cxd4 Nxd4 Nge7 f4 Nxd4 Bxd4 Nc6 c3 Be7": [
    "d4",
    "The bishop on d4 helps hold e5. If Black plays ...Nxd4, the c3-pawn can recapture and rebuild the chain.",
    "The c6-knight attacks d4. Compare trading there with castling first, especially if White is ready to push g4 against your bishop."
  ],
  "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 cxd5 Nxd5 Bd2 Nc6 Bd3 O-O O-O Be7": [
    "d4",
    "The isolated d-pawn gives your pieces room. Prepare d5 while you still have enough pieces for an attack.",
    "Blockade d5 with a knight. Trade attackers so the isolated pawn on d4 becomes a target."
  ],
  "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 Nf3 Bd6 Bd3 O-O O-O Re8 c3 Nd7 Qc2 Nf8": [
    "e4",
    "The queen and bishop point toward h7. First contest e4 so a black knight cannot close that diagonal.",
    "Use the open e-file and the knight on f8 to protect the king. Challenge White’s center with ...c5."
  ],
  "e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6 d4 Nd7 Bd3 Ngf6 O-O dxe4 Nxe4 Nxe4 Qxe4 Nf6 Qe3 Bd6": [
    "h7",
    "The queen was attacked on e4. After retreating it, bring the c1-bishop into play and keep the d3-bishop aimed at h7.",
    "The knight on f6 guards h7. Castle before starting a fight in the center with ...c5 against the d4-pawn."
  ],
  "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 exd5 Bd3 Bb7 O-O Nbd7": [
    "c6",
    "The c-file is half-open for White. Prepare b4 and b5 to leave a target on c6 if Black recaptures there.",
    "Time ...c5 before the queenside comes under pressure. The bishop on b7 becomes stronger once d5 clears."
  ],
  "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Qe2 b5 Bd3 Bb7 a4 b4 Nbd2 Nbd7": [
    "e4",
    "Use the bishop on d3 and queen on e2 to prepare e4. Watch for the b4-pawn driving a knight away from the center.",
    "The bishop on b7 points at the kingside. Hit d4 with the c-pawn while White works to occupy e4."
  ],
  "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 Nbd7 e4 Bg6": [
    "e4",
    "Your e4 and d4 pawns control the center. Watch the pin from b4 before you push e5.",
    "Increase the pressure on e4 and d4 before White consolidates. Keep the pin on c3 while it helps."
  ],
  "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 a6 O-O c5 Qe2 Bb7": [
    "d4",
    "Decide how to handle the c5-pawn’s pressure on d4. The bishop on d3 can attack h7 if the center holds.",
    "Use the bishop on b7 and the c5-pawn together. Opening the c-file can expose White’s queenside."
  ],
  "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2": [
    "c5",
    "Black has closed the kingside with ...f4. Open the queenside with c5 or prepare b4 while watching the attack near your king.",
    "The f4-pawn gives space. Prepare ...g5 and bring a knight toward the king before the c-file opens."
  ],
  "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 Nge2 c6 Qd2 a6 O-O-O b5 Kb1 Nbd7 Nc1 Bb7": [
    "b4",
    "Black threatens to gain time with ...b4. Protect c3 and look for a central break that slows the queenside attack.",
    "Your b-pawn is already advanced toward the king on b1. Use ...b4 to dislodge the knight and open files."
  ],
  "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5 Re8 e5 dxe5 fxe5": [
    "e5",
    "Your pawn on e5 attacks the f6-knight. Check the pressure down the e-file before advancing either central pawn.",
    "Respond to the attack on f6. The rook on e8 can target e5 once the knight moves."
  ],
  "d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 c6 h3 Qc7 Be3 Re8 Qc2": [
    "d5",
    "The queen on c2 supports e4. Look for d5 if closing the center leaves you room to expand on the queenside.",
    "Time ...exd4 or ...d5 against the broad center. Keep the g7-bishop’s diagonal in mind."
  ],
  "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 b6 Ne5 Bb7 f4 Ne7 Qf3": [
    "e5",
    "Your knight on e5 anchors the attack. Bring the queen toward h3 only if d4 stays supported.",
    "Challenge e5 by exchanging the knight or preparing ...f6. Counter in the center before White brings more pieces to the kingside."
  ],
  "d4 Nf6 Nf3 g6 Bf4 Bg7 e3 O-O Be2 d6 O-O Nbd7 h3 Qe8 Bh2 e5 c4 Qe7 Nc3 c6 b4": [
    "b4",
    "Your b-pawn has claimed queenside space. Keep an eye on e4 and decide whether to close the center with d5.",
    "Attack the white center with ...e4 or ...exd4. Watch the b4-pawn and decide where to place the queenside rook."
  ],
  "d4 d5 Nc3 Nf6 Bf4 c5 e3 e6 Nb5 Na6 c3 Be7 Nf3 O-O Bd3 cxd4 exd4 Nh5 Be3 Nb8 O-O a6": [
    "b5",
    "The pawn on a6 attacks the b5-knight. Na3 keeps it safe and gives it a route back through c2.",
    "The a6-pawn freed the b8-knight from defending c7. Bring the knight to c6, where it will attack d4."
  ],
  "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 O-O Bb7 Ne5": [
    "e5",
    "Keep the knight on e5 supported. If Black trades it, consider which recapture opens the best line for the bishop on d3.",
    "Challenge e5 with a knight and use the bishop on b7 once the center opens."
  ],
  "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Nc2 Bxe3 Nxe3 O-O Be2 d6 O-O Be6 Nd2 Rad8": [
    "d4",
    "Your knight on e3 controls d5. Look for a central square for the d2-knight and contest the d-file.",
    "The rook on d8 backs the d-pawn. Look for ...d5 to challenge e4 and release the pieces."
  ],
  "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3 g6 g3 Bg7 Bb2 O-O": [
    "e5",
    "Your advanced e5-pawn restricts Black. Keep the long diagonal open for the bishop on b2 and check the attack on c4.",
    "Use the d5-knight and pressure from a6 against c4. Test whether White can keep e5 protected."
  ],
  "e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O": [
    "d5",
    "Pressure the isolated d5-pawn with a rook and blockade it before exchanging pieces.",
    "Use your central space for active play. Prepare ...d4 if it opens lines for the bishop pair."
  ],
  "e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Nf6 O-O O-O e5 Bxc3 bxc3 d5 exf6 dxc4 fxg7 Re8 Qxd8 Rxd8": [
    "e1",
    "The queens have come off. Contest the open e-file with Re1 and bring the c1-bishop into play. The pawn on g7 keeps Black’s king occupied.",
    "Both rooks have open files. Use the c8-bishop and the rook on d8 to create threats before trying to hold your extra queenside pawns."
  ],
  "c4 c5 Nf3 Nf6 g3 b6 Bg2 Bb7 O-O e6 Nc3 Be7 d4 cxd4 Qxd4 d6 Rd1 a6 b3 Nbd7 Bb2": [
    "d5",
    "The d-file points directly at d6. Stop the ...d5 break until you can exploit the open file.",
    "Your position is compact. Prepare ...d5 or ...b5 so several pieces become active at once."
  ],
  "c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 d3 O-O Be3 Be6 Rc1 f5": [
    "f5",
    "Black has advanced the f-pawn. Check whether you can use the c-file before committing to exchanges near your king.",
    "Use ...f4 to gain a tempo on the e3-bishop if the center allows it. Watch for a rook entering on c7."
  ],
  "c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 d3 Nc6 Nf3 Be7 O-O O-O Bd2 Be6 Ne4 f6": [
    "c5",
    "The knight on e4 can jump to c5 and attack the e6-bishop. Put the queen on c2 to support that jump.",
    "The f6-pawn secures e5. Watch for Nc5 against your bishop and look for ...a5 to slow White’s queenside advance."
  ],
  "c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 Nge7 O-O O-O d3 Be6 b3 f5 Nd5 Bd7": [
    "d5",
    "The c4- and e4-pawns both support the knight on d5. Use b2 for the dark-squared bishop and watch the tension between e4 and f5.",
    "The f5-pawn challenges e4. Before exchanging the d5-knight, check which white pawn could recapture and force your other knight to move."
  ],
  "e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6 a4 a5 Re1 Na6 Bf1 Nb4 h3": [
    "b4",
    "The knight on b4 eyes c2. Keep the queenside secure and prepare e5 once the center is supported.",
    "Keep the threat to c2 alive. Use it to buy time for a central challenge with ...e5."
  ],
  "e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Nc6 O-O e5 fxe5 dxe5 d5 Ne7 Qe1": [
    "e5",
    "Your d5-pawn closes the center. Bring the queen toward h4 if you can handle the break against d5.",
    "Pressure the base of White’s center and look for ...c6. Do not let the queen and bishop coordinate freely on the kingside."
  ],
  "e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 O-O-O b5 Bh6 Bxh6 Qxh6 Qa5 e5 dxe5 dxe5 Ng4 Qg7 Rf8": [
    "g4",
    "The knight on g4 attacks f2 and e5. Developing with Nh3 guards f2 and lets the h1-rook reach the center.",
    "The king on e8 can no longer castle short. Use the queen on a5 and the b5-pawn to threaten the knight on c3 and the king on c1."
  ],
  "e4 d6 d4 Nf6 Nc3 g6 Bc4 Bg7 Nf3 O-O O-O c6 a4 d5 exd5 cxd5 Bb3 Nc6": [
    "d5",
    "Use the half-open e-file. If Black exchanges the knight on c3, choose a recapture that keeps d4 defended.",
    "The d5-pawn holds space. Use the g7-bishop and knight on c6 to make d4 hard to support."
  ],
  "e4 d6 d4 Nf6 Nc3 g6 Bg5 Bg7 Qd2 O-O O-O-O c6 f4 b5 Bd3 Qa5 Kb1 b4 Nce2 Nbd7 Nf3 Ba6": [
    "d3",
    "The bishop on a6 looks across at d3. Decide whether to exchange bishops before starting a pawn attack on the kingside.",
    "The b-pawn drove the knight off c3. With the queen already on a5, consider ...c5 to open more lines next to the king on b1."
  ],
  "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O e6 Re1 Bb4 Bd2 O-O Ne5": [
    "e5",
    "Your centralized knight can help pressure f7. Check the pin on the c3-knight before opening the center.",
    "The bishop on b4 attacks the c3-knight. Use the pressure along the diagonal to e1 before White can build an attack."
  ],
  "e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2 Bg7 O-O O-O c4 Nb6 Nc3 Nc6 Be3 Bg4 d5 Bxf3 Bxf3 Ne5": [
    "d5",
    "The advanced d-pawn restricts both black knights. Support it and look for play on the open e-file.",
    "Use the knight on e5 to attack f3 and c4. Challenge the d-pawn before it gets another step."
  ],
  "e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 c4 e6 dxe6 Nc6 Be3 Qe7 exf7+ Qxf7 Nc3 Nb4 Qa4+ c6": [
    "c2",
    "The knight on b4 threatens a fork on c2. Put the rook on c1 to cover that square before chasing the knight with a3.",
    "The bishop on f5 guards d3, so ...Nd3+ can be useful if the knight is attacked. Develop the f8-bishop and consider castling."
  ],
  "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 Nf3 Nc6 d4 Bb4+ Nc3 Qe7 Be2 Bxc4 O-O Bxe2 Nxe2 O-O-O Nc3 Rhe8": [
    "d4",
    "The black rook on d8 attacks the isolated d4-pawn. Develop the c1-bishop to g5 to pressure the knight on f6.",
    "With opposite-side castling, the rook on d8 pins the d4-pawn to the queen. Increase that pressure before advancing the kingside pawns."
  ],
  "e4 Nf6 e5 Nd5 d4 d6 Nf3 g6 c4 Nb6 exd6 cxd6 Nc3 Bg7 Be2 O-O O-O Nc6 Be3": [
    "d4",
    "Use your central pawns to limit the knights. Before pushing d5, check the g7-bishop’s diagonal toward b2.",
    "Pressure d4 with the knight on c6 and bishop on g7. Try to force the center forward and attack it from the side."
  ],
  "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5 Nc3 e6 Nf3 Bb4 Be2 O-O O-O": [
    "e5",
    "Your advanced e5-pawn controls f6. Keep its support intact before moving the knight on f3.",
    "Pressure the c3-knight with your bishop on b4. Challenge d4 or undermine the advanced e5-pawn with ...f6."
  ],
  "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Nc6 h3 Bf5": [
    "d5",
    "Calculate d5 against the c6-knight. The c4-pawn supports that advance, but moving the d-pawn opens the f5-bishop’s path to c2.",
    "The c6-knight attacks d4. Use the f5-bishop to control e4, then decide whether to provoke d5 or prevent it."
  ],
  "e4 Nf6 e5 Nd5 c4 Nb6 d4 d6 f4 dxe5 fxe5 Nc6 Nf3 Bg4 Be3 e6 Nc3 Bb4": [
    "c3",
    "The bishop on b4 pins your knight to the king. Get the king safe before using your central space.",
    "Keep White’s king in the center by increasing pressure on c3 and d4. Check if trading on f3 damages the pawn cover."
  ],
  "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 Bf5 O-O Nc6 Be3 Qd7": [
    "e4",
    "The black knight on e4 is the key defender. Challenge it while keeping d4 protected and the bishop on d3 active.",
    "Support the knight on e4 and hit d4 if the c3-knight moves. Watch for exchanges that open the f-file."
  ],
  "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nf3 Be7 Nxe5 O-O Nxc6 dxc6 d4 Bf6 Be3 a5 O-O-O b5": [
    "b5",
    "The b5-pawn is heading toward your king. Look at a4 to slow it down while preparing to use the open e-file.",
    "The queenside majority gives you a target on c3. Check the safety of b5 before advancing to b4."
  ],
  "e4 e5 Nc3 Nf6 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5 Bd6 Nf3 Qe7 d3 O-O a4 Re8 O-O Bg4": [
    "f3",
    "The bishop on g4 pins the knight to the queen. Be careful about moving it while the rook and queen on the e-file target e4.",
    "Use the pin against f3 and the pressure on e4. The d6-bishop can join an attack on h2 if White leaves it undefended."
  ],
  "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 c5 O-O Nc6 Be3 Bg4": [
    "d4",
    "Pressure the e4-knight with your pieces. Make sure the pin from g4 does not leave d4 loose.",
    "The c5-pawn attacks d4. Use the bishop on g4 to add pressure before White can chase your knight from e4."
  ],
  "e4 e5 f4 exf4 Nf3 g5 Bc4 Bg7 O-O d6 c3 h6 d4 Nc6 Qb3 Qd7 Qc2 Nf6 Nbd2 O-O": [
    "e5",
    "The d4- and e4-pawns give you space. Prepare e5 against the f6-knight, but look out for ...g4 chasing your own knight.",
    "The g5-pawn secures f4. Before pushing it, check if e5 will drive away the knight defending your king."
  ],
  "e4 e5 f4 Bc5 Nf3 d6 Nc3 Nc6 Bb5 Ne7 fxe5 dxe5 Nxe5 O-O Nxc6 bxc6 Bc4 Qd4 Qe2": [
    "d4",
    "The black queen and bishop line up on the a7–g1 diagonal. Calculate checks on f2 before moving the king or trading queens.",
    "The queen on d4 attacks the bishop on c4. Look for threats to f2 while White’s king is still in the center."
  ],
  "e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4 Nh5 Nc3 O-O": [
    "f4",
    "Your center gives you activity. Check the threat from the knight on h5 and the pawns near your uncastled king.",
    "The knight on h5 supports f4. Coordinate your bishops with the rook on f8 before White can castle."
  ],
  "e4 e5 f4 exf4 Nf3 d6 d4 g5 h4 g4 Ng1 Bh6 Ne2 Qf6 Nbc3 c6 Qd2 f3 Nf4 Ne7": [
    "f3",
    "The f3-pawn threatens to take on g2. Compare taking it now with moving your queen to e3 to guard the knight on f4.",
    "Your advanced f-pawn threatens the pawn on g2. Check whether a trade there lets White’s bishop escape from f1 with tempo."
  ],
  "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Bxc3+ Qxc3 Ne4 Qc2 Nc6 e3 e5 Nf3 Bf5 Bd3 exd4 Nxd4 Nxd4 exd4 Bg6 O-O O-O": [
    "e4",
    "Keep the e4-knight under pressure with the bishop on d3. Develop the c1-bishop and put a rook on the open e-file.",
    "The d5-pawn anchors the knight on e4. Prepare ...c6 to secure that pawn before attacking on the kingside."
  ],
  "d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 O-O Bd3 Nc6 Ne2 b6 O-O Ba6 e4 Na5": [
    "c4",
    "The knight on a5 and bishop on a6 bear down on c4. Find counterplay in the center before the pawn falls.",
    "Keep piling up on c4. Be ready for White’s e5 advance against the knight on f6."
  ],
  "d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4 Qc7": [
    "d4",
    "The bishops favor an open board. Prepare e4 and check whether the c3-pawn is strong enough to support d4.",
    "Challenge d4 before White gets e4 in. The queen on c7 can support pressure on c3 after the c-file opens."
  ],
  "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Bg5 Bb7 f3 d5 e3 Nbd7 Bd3 c5": [
    "e4",
    "The f3-pawn supports e4. Check the tension on d4 before expanding, since your king is still in the center.",
    "Use the pawn on c5 to force a decision on d4. A central exchange can open the b7-bishop’s diagonal."
  ],
  "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8 d5 Na6 Be3 e5": [
    "e5",
    "Black has hit the center with ...e5. Decide whether a capture opens the g7-bishop or a closed center gives you queenside room.",
    "Keep your kingside pawn mass mobile. Check the e5 tension before preparing ...f4 against the bishop on e3."
  ],
  "d4 f5 c4 e6 g3 Nf6 Bg2 d5 Nf3 c6 O-O Bd6 Nc3 O-O Bf4 Bxf4 gxf4 Nbd7": [
    "e5",
    "Your doubled f-pawns have opened the g-file for a rook. The f4-pawn also supports a knight on e5, where Black no longer has a dark-squared bishop to contest it.",
    "The e4 outpost is supported by d5 and f5. Bring a knight there and watch for pressure down White’s open g-file."
  ],
  "d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 f3 exf3 Nxf3 Bg7 Qd2 O-O O-O-O d6 Bh6": [
    "g7",
    "Your h6-bishop attacks the defender on g7. Look at the consequences of exchanging it before you open the h-file.",
    "Defuse the pressure on g7. With kings on opposite wings, open lines toward c1 when you can spare a move."
  ],
  "d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O d6 Nc3 Qe8 Re1 Qh5 e4 fxe4 Nxe4": [
    "h5",
    "Black’s queen has arrived on h5. Trade a kingside attacker or force the queen away while your knight holds e4.",
    "The queen on h5 needs a partner. Bring the f6-knight into the attack only if e6 and d6 stay safe."
  ],
  "Nf3 d5 c4 d4 g3 Nc6 Bg2 e5 O-O Nf6 d3 Be7 Nbd2 O-O a3 a5 Rb1 h6 b4 axb4": [
    "b4",
    "Recover the pawn on b4 if the rook on b1 will gain a useful open file. Watch for a knight arriving on c3 or b4.",
    "The space on d4 restricts White’s knights. Check what the b1-rook will attack if the b-file opens."
  ],
  "Nf3 d5 c4 c6 g3 Nf6 Bg2 Bf5 O-O e6 d3 Be7 Nbd2 O-O Qc2 h6 e4 Bh7 Re1 a5": [
    "e5",
    "Consider e5 against the f6-knight. Your rook on e1 helps support the pawn as it moves forward.",
    "Pressure e4 before the pawn reaches e5. Use the a5-pawn to discourage easy queenside expansion."
  ],
  "Nf3 d5 c4 c6 g3 Nf6 Bg2 Bf5 O-O e6 b3 h6 Bb2 Be7 d3 O-O Nbd2 Nbd7 Rc1 Re8": [
    "c4",
    "The rook on c1 supports the c4-pawn. Look at cxd5 if it will open a file, or Re1 to prepare e4.",
    "The bishop on f5 eyes d3. If White plays e4, a retreat to h7 keeps the bishop on the same diagonal."
  ],
  "Nf3 d5 c4 Nf6 g3 g6 Bg2 Bg7 O-O O-O d4 c6 Nc3 dxc4 e3 b5 Ne5 Nd5 Nxc6 Nxc6 Nxd5 Bb7 Nc3 Qb6": [
    "b6",
    "The queen on b6 now watches the diagonal toward d4. Consider Nd5 to chase the queen while keeping an eye on the b7-bishop.",
    "The knight on c6 stands between your bishop and d5. If White plays Nd5, move the queen to safety before trying to dislodge the knight."
  ],
  "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6 c4 Nb4 Be2 O-O": [
    "d4",
    "The knight on b4 has moved away from the center. Look at the tension between c4 and d5 and watch the knight fork on c2.",
    "Your knight on e4 is active. Use the knight on b4 to pressure c2, but keep the d5-pawn defended."
  ],
  "e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 Nc3 Nc6 Bc4+ Ke8 dxc5 dxc5 Bg5 Be7 O-O": [
    "d1",
    "The open d-file gives Black a chance to trade queens. If that happens, recapture with a rook so it enters the game on an open file.",
    "You have an extra knight for two pawns and cannot castle. Use ...Qxd1 to remove White’s strongest attacking piece before developing the c8-bishop."
  ],
  "Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2 c5 e4 Nc6 Re1 b6 e5 Nd7": [
    "e5",
    "The e5-pawn takes f6 away. Reroute the d2-knight through f1 and bring more pieces toward the king.",
    "Pressure e5 before White completes a kingside buildup. Use ...f6 only if the resulting open files are safe."
  ],
  "Nf3 c5 g3 Nc6 Bg2 g6 O-O Bg7 d3 d6 Nbd2 e5 e4 Nge7 c3 O-O Re1 h6": [
    "d4",
    "Your c3-pawn supports d4. Use the break to challenge e5 and open a route for the knight on d2.",
    "Keep control of d4 and use the knights to slow White’s central break. Look for queenside room with the b-pawn."
  ],
  "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 O-O Qd2 Qa5 Rc1 cxd4 cxd4": [
    "d4",
    "The pawn on d4 protects the center. Check the pressure from the g7-bishop before advancing it, especially while the queen on a5 can attack a2.",
    "Use the queen on a5 and the g7-bishop to create threats on both sides of the c-file. A knight on c6 adds pressure to d4."
  ],
  "d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6 Be2 b5 Qb3 c5 dxc5 Bb7 e5 Nfd7 Be3 Nxe5 Nxe5 Bxe5 O-O": [
    "c5",
    "The c5-pawn controls d6 but the black bishops are active. Keep it protected with the bishop on e3 and put a rook on the open d-file.",
    "The bishop pair points into White’s camp. Use ...Nc6 and ...Nd4 to attack the queen on b3 and challenge the bishop on e3."
  ],
  "d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 a4 c5 dxc5 Bxc5 Qxc4 Qe7 Rd1 Bd7": [
    "d7",
    "The rook on d1 faces the bishop on d7. Look for Ne5, which attacks the bishop again and clears the long diagonal for the g2-bishop.",
    "Develop the b8-knight while the queen on c4 is exposed. A rook on c8 could force the queen to move."
  ],
  "d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 Nbd7 Nbd2 b6 e4 Bb7 Re1": [
    "e4",
    "The rook on e1 supports e4. Decide whether to open the long diagonal by exchanging on d5 or gain space with e5.",
    "Pressure e4 with the bishop on b7 and prepare ...c5 to attack d4 from the side."
  ],
  "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O Re8": [
    "e5",
    "Your d5-pawn cramps Black. Prepare e5 with enough support to stop the rook on e8 taking over the file.",
    "Use the e-file to hold back e5. Prepare ...b5 on the queenside so White has to defend both wings."
  ],
  "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Nf3 O-O Be2 Re8 e5 Nfd7 e6 fxe6 dxe6 Nb6": [
    "e6",
    "Your pawn on e6 is deep in enemy territory. Use f5 to give it support, but keep a route open for your king to castle.",
    "Use the rook on e8 to put pressure on the passed pawn. Check if White can support it with f5 before committing to a capture."
  ],
  "d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Nc3 Ne4 Qc2 Nxc3 Qxc3": [
    "c3",
    "The queen on c3 protects the center but can be attacked with tempo. Develop the c1-bishop and decide how to contest e5.",
    "Use the bishop on b7 to pressure the long diagonal. A timely ...c5 can challenge d4 while White’s queen is exposed."
  ],
  "d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 Be7 e3 O-O Bd3 d5 O-O c5 dxc5 bxc5 b3": [
    "b2",
    "The b3-pawn makes room for your bishop to reach b2. Bring it to the long diagonal and watch Black’s hanging pawns on c5 and d5.",
    "Keep the c5 and d5 pawns mobile. A well-timed ...d4 can open the b7-bishop and attack c3."
  ],
  "d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O Nbd7": [
    "b2",
    "You have an extra pawn. Protect b2, complete development and look for exchanges that reduce the pressure on the a- and b-files.",
    "Use the open a- and b-files. Combine pressure against b2 with the bishop on g7 before White can consolidate."
  ],
  "d4 Nf6 c4 c5 d5 b5 Nf3 g6 e3 b4 Nbd2 Bg7 Bd3 d6 O-O O-O e4 e6": [
    "b4",
    "Black’s pawn on b4 restricts your queenside. Check whether you can open the center with e5 while it is far from the action.",
    "Challenge d5 with the e6-pawn and keep the b4 wedge if it restricts the d2-knight."
  ],
  "f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 g3 g4 Nh4 Be7 Ng2 h5 d4 h4 Bf4": [
    "h4",
    "The h4-pawn attacks g3. Count the captures around your uncastled king and use the bishop on f4 to contest the dark squares.",
    "Keep the h-file attack going while White’s king is in the center. Watch for an exchange of the bishop on e7."
  ],
  "f4 d5 Nf3 Nf6 e3 e6 b3 Be7 Bb2 O-O Bd3 c5 O-O Nc6 Ne5 Qc7 Rf3 Nb4 Bf1 a6 Rg3 Rd8": [
    "g3",
    "Lifting the rook from f1 to f3 and across to g3 puts it in front of your own g-pawn. Look for a way to add the queen to the attack.",
    "The b4-knight attacks c2. Check whether the rook on d8 can support ...d4 before White gets the queen to the kingside."
  ],
  "e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O Re1 c6 a4 Qc7 h3 h6": [
    "d4",
    "Use your extra central space to prepare a d5 advance. The bishop on c4 can become dangerous if the center opens.",
    "Look for ...exd4 to relieve pressure. Make a route for the d7-knight without blocking the c8-bishop."
  ],
  "e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O Nc6 Be3 Re8 Qd2 Bf8": [
    "d5",
    "Both kings have castled short. Use the knight on d4 and the queen on d2 to keep control of the d-file and prevent ...d5.",
    "Keep the rook on e8 active and prepare ...d5. The bishop on f8 will have more scope once the d6-pawn moves."
  ],
  "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#": [
    "d5",
    "The knight on d5 delivers the final check. The bishop on f7 and the other knight cover the king’s exits.",
    "The capture on d1 gave White time for a forced mate. Go back to the knight sacrifice and test a different reply."
  ],
  "e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 h6 Bh4 Be6": [
    "c3",
    "The c3-pawn supports d4. Before pushing it, check whether moving the knight on f3 exposes the queen or the king.",
    "Target the doubled c-pawns if the center stays closed. The bishop on e6 can help challenge the bishop on b5."
  ],
  "e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O Bd2 d5 O-O Bxc3 Bxc3 Nxe4 Bxe4 dxe4 Re1 Bf5": [
    "e4",
    "The black pawn on e4 blocks your rook. Look for Qh5 to attack its defender on f5 and leave the queen closer to the king.",
    "The bishop on f5 protects e4 but is exposed to Qh5. Centralize your queen to help defend the bishop or challenge White’s queen."
  ],
  "e4 g6 d4 Bg7 Nc3 d6 Nf3 a6 Be2 b5 O-O Bb7 Re1 Nd7 a3 e6 Be3 Ne7 Qd2 O-O": [
    "b5",
    "Hold back the b5-pawn with your queenside pieces. Use the e1-rook to support a central push before Black expands again.",
    "Use the b7-bishop against e4. Prepare a central pawn break while the white pieces are tied to the queenside."
  ],
  "e4 g6 d4 Bg7 Nc3 d6 Be3 Nf6 Qd2 O-O O-O-O c6 f3 b5 g4 Nbd7 h4": [
    "h5",
    "Your king is on c1. Use the h-pawn to open a file toward g8, but check how quickly Black can play ...b4.",
    "Use ...b4 to drive away the c3-knight. Check White’s threats on the h-file before committing another pawn."
  ],
  "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Ba5 e4 Nge7 Be2 O-O": [
    "b3",
    "The black queen is still on a3. Look for Rb3 to attack it again and prepare to castle short while your knight on d5 controls c7.",
    "Your queen has strayed far from the rest of the pieces. Check where it will retreat after Rb3 and challenge the knight on d5."
  ],
  "d4 e5 dxe5 d6 exd6 Bxd6 Nf3 Nc6 e4 Nf6 Nc3 O-O Bd3 Re8 O-O Bg4 h3 Bh5 Be3 Qd7": [
    "e4",
    "The rook on e8 targets e4. Check the pin on the f3-knight and finish development while keeping the extra pawn.",
    "Use the rook and queen to maintain pressure down the e-file. The bishop on h5 can help overload the f3-knight."
  ],
  "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#": [
    "c1",
    "The final queen check exploits the trapped king. Revisit the moment after ...Qxb2 and develop the knight to c3.",
    "The bishop sacrifice pulled White’s queen away from c1. Compare this with the defense that develops the knight first."
  ]
};

function openingPlan(san, side) {
  const tokens = san.split(' ');
  let match;
  while (tokens.length) {
    match = planLibrary[tokens.join(' ')];
    if (match) break;
    tokens.pop();
  }
  if (!match) return null;
  const [focus, white, black] = match;
  return {
    focus,
    own: side === 'w' ? white : black,
    opponent: side === 'w' ? black : white,
    base: tokens.join(' '),
  };
}
// Show the annotated position even when the learner saved a longer continuation.
function planDiagram(san, side, note = '') {
  const plan = openingPlan(san, side),
    g = new Chess();
  for (const token of (plan?.base || san).split(' ')) g.move(token);
  const cells = g.board().flat();
  if (side === 'b') cells.reverse();
  const board = cells
    .map((piece, i) => {
      const idx = side === 'w' ? i : 63 - i;
      const square = 'abcdefgh'[idx % 8] + (8 - Math.floor(idx / 8));
      return `<span class="${(Math.floor(i / 8) + i) % 2 ? 'dark' : 'light'} ${square === plan?.focus ? 'targetSquare' : ''}">${piece ? pieceMarkup(piece.color + piece.type) : ''}</span>`;
    })
    .join('');
  return `<div class="diagram planBoard">${board}</div>${planCards(san, side, note)}`;
}
function planCards(san, side, note = '') {
  const plan = openingPlan(san, side);
  if (!plan && !note)
    return '<p>Add a plan to this line in Repertoire, or use Stockfish to compare moves.</p>';
  return `${note ? `<div class="personalNote"><small>My notes</small><p>${escapeText(note)}</p></div>` : ''}
 ${
   plan
     ? `<div class="planCaption">After ${Math.ceil(plan.base.split(' ').length / 2)}${plan.base.split(' ').length % 2 ? '.' : '…'} ${plan.base.split(' ').at(-1)} <b>Key square · ${plan.focus}</b></div>
 <div class="planIdea"><small>${sideName(side)} · My plan</small><p>${plan.own}</p></div>
 <div class="planIdea counter"><small>${sideName(other(side))} · Other side</small><p>${plan.opponent}</p></div>`
     : ''
 }`;
}
