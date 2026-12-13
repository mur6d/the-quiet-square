const families = [
  {
    "name": "Italian Game",
    "eco": "C50–C59",
    "note": "A classical 1.e4 opening. White develops quickly and can keep the game calm with d3 or open the center with d4.",
    "lines": [
      [
        "Giuoco Piano",
        "Both sides develop quietly with d3 and ...d6 before choosing a central break.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7 h3 h6 Nbd2 Be6 Bc2"
      ],
      [
        "Evans Gambit",
        "White offers the b-pawn to gain time and build a strong center.",
        "e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O dxc3 Qb3 Qf6 e5 Qg6 Nxc3 Nge7 Ba3"
      ],
      [
        "Two Knights Defense",
        "White attacks f7 with Ng5. Black strikes back with ...d5 and gains time by chasing the bishop.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6 d4 exd3 Nxd3 O-O"
      ],
      [
        "Italian Four Knights",
        "White plays Nc3 instead of c3 and must prepare the d4 break with pieces.",
        "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 Nc3 h6 h3 d6 O-O O-O Be3 Bb6 Qd2 Be6"
      ],
      [
        "Blackburne Shilling Trap",
        "Black tempts White to take on e5. The queen raids g2 before the knight delivers mate on f3.",
        "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#",
        true,
        "b"
      ]
    ]
  },
  {
    "name": "Ruy Lopez",
    "eco": "C60–C99",
    "note": "White pressures the e5-pawn and prepares a flexible, long-term fight for the center.",
    "lines": [
      [
        "Morphy Defense · Closed",
        "White builds a center with c3 and d4. Black prepares to attack that center from the queenside.",
        "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7"
      ],
      [
        "Berlin Defense",
        "Black exchanges early and aims for a resilient, simplified position.",
        "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8 h3 h6 Bf4"
      ],
      [
        "Exchange Variation",
        "White doubles Black's c-pawns and aims for a lasting endgame edge.",
        "e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4 Nxd4 c5 Nb3 Qxd1 Rxd1 Bd7 Nc3 O-O-O Be3 b6"
      ],
      [
        "Open Ruy Lopez",
        "Black captures on e4 and accepts an open, tactical position.",
        "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Nc5 c3 d4"
      ]
    ]
  },
  {
    "name": "Sicilian Defense",
    "eco": "B20–B99",
    "note": "An ambitious reply to 1.e4. Black gives up symmetry to create active counterplay.",
    "lines": [
      [
        "Najdorf · English Attack",
        "White castles long and moves the king off the c-file before attacking. Black gains space on the queenside.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Nbd7 Qd2 b5 O-O-O Nb6 Kb1 Be7 Na5 Qc7"
      ],
      [
        "Classical Variation",
        "Black develops naturally, often choosing ...e6 and a flexible central structure.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 Nc6 Be2 e6 O-O Be7 Be3 O-O f4 Qc7 Kh1 a6 a4"
      ],
      [
        "Dragon Variation",
        "Black fianchettos the bishop and fights for the long diagonal.",
        "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5"
      ],
      [
        "Sveshnikov Variation",
        "Black trades pawn structure for active pieces and central control.",
        "e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5"
      ]
    ]
  },
  {
    "name": "French Defense",
    "eco": "C00–C19",
    "note": "Black challenges White’s center with ...d5. The pawn chains make plans especially important.",
    "lines": [
      [
        "Advance Variation",
        "White gains space with e5. Black attacks the base of the pawn chain with ...c5.",
        "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Bd7 b4 cxd4 cxd4 Rc8 Be3 Nge7 Bd3 Nf5 Bxf5 exf5"
      ],
      [
        "Winawer · Poisoned Pawn",
        "White raids g7 and h7 with the queen while Black breaks up the center.",
        "e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4 Ne2 Nbc6"
      ],
      [
        "Tarrasch Variation",
        "White develops the knight to d2 and keeps the pawn structure flexible.",
        "e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4 Qb6 Nf3 Be7 O-O O-O"
      ],
      [
        "Exchange Variation",
        "An early exchange creates a symmetrical position with plans for both sides.",
        "e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O h3 h6 Re1 Nc6 c3 Ne7 Nbd2 Bf5"
      ]
    ]
  },
  {
    "name": "Caro-Kann Defense",
    "eco": "B10–B19",
    "note": "A sturdy answer to 1.e4. Black supports the center with a pawn before developing the light-squared bishop.",
    "lines": [
      [
        "Classical Variation",
        "Black develops the bishop actively before closing the center.",
        "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6"
      ],
      [
        "Advance Variation",
        "White gains space with e5. Black brings the bishop outside the pawn chain before playing ...e6 and ...c5.",
        "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 O-O Nc6 Be3 cxd4 Nxd4 Nge7 f4 Nxd4 Bxd4 Nc6 c3 Be7"
      ],
      [
        "Panov-Botvinnik Attack",
        "White accepts an isolated d-pawn for open lines and room for the pieces.",
        "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 cxd5 Nxd5 Bd2 Nc6 Bd3 O-O O-O Be7"
      ],
      [
        "Tartakower Variation",
        "Black accepts doubled f-pawns and gets a half-open e-file and easy development.",
        "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 Nf3 Bd6 Bd3 O-O O-O Re8 c3 Nd7 Qc2 Nf8"
      ],
      [
        "Two Knights Attack",
        "White brings out both knights before moving the d-pawn. After ...Bxf3, the queen recaptures and White keeps the bishop pair.",
        "e4 c6 Nc3 d5 Nf3 Bg4 h3 Bxf3 Qxf3 e6 d4 Nd7 Bd3 Ngf6 O-O dxe4 Nxe4 Nxe4 Qxe4 Nf6 Qe3 Bd6"
      ]
    ]
  },
  {
    "name": "Queen’s Gambit",
    "eco": "D06–D69",
    "note": "White offers a flank pawn to establish central control. Black can accept or defend the center.",
    "lines": [
      [
        "Queen’s Gambit Declined · Tartakower",
        "Black develops the c8-bishop with ...b6 and ...Bb7, keeping the option of challenging d4 with ...c5.",
        "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 exd5 Bd3 Bb7 O-O Nbd7"
      ],
      [
        "Queen’s Gambit Accepted",
        "Black takes the pawn and aims to return it after gaining active piece play.",
        "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Qe2 b5 Bd3 Bb7 a4 b4 Nbd2 Nbd7"
      ],
      [
        "Slav Defense",
        "Black supports d5 with c6 while keeping the light-squared bishop free.",
        "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 Nbd7 e4 Bg6"
      ],
      [
        "Semi-Slav Defense",
        "Black reinforces the center with e6 and prepares active development.",
        "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 a6 O-O c5 Qe2 Bb7"
      ]
    ]
  },
  {
    "name": "King’s Indian Defense",
    "eco": "E60–E99",
    "note": "Black allows White a broad center, then looks for a counterattack with ...e5 or ...c5.",
    "lines": [
      [
        "Classical Variation",
        "White expands on the queenside while Black advances the f-pawn toward the castled king.",
        "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2"
      ],
      [
        "Sämisch Variation",
        "White builds a strong center with f3 and plans a direct kingside expansion.",
        "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 Nge2 c6 Qd2 a6 O-O-O b5 Kb1 Nbd7 Nc1 Bb7"
      ],
      [
        "Four Pawns Attack",
        "White takes maximum central space and prepares a kingside advance.",
        "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5 Re8 e5 dxe5 fxe5"
      ],
      [
        "Fianchetto Variation",
        "White meets Black's kingside setup with a fianchetto and long-term pressure.",
        "d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 c6 h3 Qc7 Be3 Re8 Qc2"
      ]
    ]
  },
  {
    "name": "London System",
    "eco": "D00–D03",
    "note": "A reliable setup for White, often reaching a familiar structure against many Black responses.",
    "lines": [
      [
        "Classical Setup",
        "White develops the dark-squared bishop early, then supports the center and prepares e3.",
        "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 b6 Ne5 Bb7 f4 Ne7 Qf3"
      ],
      [
        "Against the King’s Indian",
        "White builds a compact center and chooses a kingside plan after development.",
        "d4 Nf6 Nf3 g6 Bf4 Bg7 e3 O-O Be2 d6 O-O Nbd7 h3 Qe8 Bh2 e5 c4 Qe7 Nc3 c6 b4"
      ],
      [
        "Jobava London",
        "White plays Nc3 and Bf4 to threaten Nc7+. Black covers c7 with a knight on a6.",
        "d4 d5 Nc3 Nf6 Bf4 c5 e3 e6 Nb5 Na6 c3 Be7 Nf3 O-O Bd3 cxd4 exd4 Nh5 Be3 Nb8 O-O a6"
      ],
      [
        "London against ...c5",
        "Black challenges d4 early. White uses the c-pawn to support d4 and keeps the dark-squared bishop active.",
        "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 O-O Bb7 Ne5"
      ]
    ]
  },
  {
    "name": "Scotch Game",
    "eco": "C44–C47",
    "note": "White opens the center early with d4, seeking active pieces and clear development.",
    "lines": [
      [
        "Classical · Meitner Variation",
        "The bishop and queen attack d4. White reinforces it with c3, then moves the knight to c2.",
        "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Nc2 Bxe3 Nxe3 O-O Be2 d6 O-O Be6 Nd2 Rad8"
      ],
      [
        "Mieses Variation",
        "White exchanges knights on c6, advances e5 and meets ...Qe7 with Qe2 to maintain the pin.",
        "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3 g6 g3 Bg7 Bb2 O-O"
      ],
      [
        "Scotch Four Knights",
        "The knights develop naturally and White opens the center with d4.",
        "e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5 O-O O-O"
      ],
      [
        "Göring Gambit",
        "White offers a pawn for rapid development. After ...d5 the e-pawn captures its way to g7.",
        "e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 Nf6 O-O O-O e5 Bxc3 bxc3 d5 exf6 dxc4 fxg7 Re8 Qxd8 Rxd8"
      ]
    ]
  },
  {
    "name": "English Opening",
    "eco": "A10–A39",
    "note": "White begins with a flank pawn, keeping central options open while controlling d5.",
    "lines": [
      [
        "Symmetrical · Hedgehog",
        "Black accepts a cramped position while preparing the freeing breaks ...d5 and ...b5.",
        "c4 c5 Nf3 Nf6 g3 b6 Bg2 Bb7 O-O e6 Nc3 Be7 d4 cxd4 Qxd4 d6 Rd1 a6 b3 Nbd7 Bb2"
      ],
      [
        "Four Knights",
        "A natural development scheme that often leads to a strategic, maneuvering game.",
        "c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 d3 O-O Be3 Be6 Rc1 f5"
      ],
      [
        "Reversed Sicilian",
        "The c-pawn trades for Black’s d-pawn. White fianchettos on g2 and aims to use the half-open c-file.",
        "c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 d3 Nc6 Nf3 Be7 O-O O-O Bd2 Be6 Ne4 f6"
      ],
      [
        "Botvinnik System",
        "The c4, d3 and e4 pawns hold the light squares. The king’s knight develops to e2 so the f-pawn can advance.",
        "c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 e4 d6 Nge2 Nge7 O-O O-O d3 Be6 b3 f5 Nd5 Bd7"
      ]
    ]
  },
  {
    "name": "Pirc Defense",
    "eco": "B07–B09",
    "note": "Black lets White build a center, then challenges it with timely pawn breaks.",
    "lines": [
      [
        "Classical System",
        "White develops calmly while Black prepares counterplay against the center.",
        "e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6 a4 a5 Re1 Na6 Bf1 Nb4 h3"
      ],
      [
        "Austrian Attack",
        "White claims space with f4 and aims for a direct kingside initiative.",
        "e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Nc6 O-O e5 fxe5 dxe5 d5 Ne7 Qe1"
      ],
      [
        "150 Attack",
        "White castles long and exchanges the g7-bishop, then opens the center while Black’s king is on e8.",
        "e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 O-O-O b5 Bh6 Bxh6 Qxh6 Qa5 e5 dxe5 dxe5 Ng4 Qg7 Rf8"
      ],
      [
        "Kholmov System",
        "The bishop on c4 looks toward f7. Black can hit it with ...d5 once the center is ready.",
        "e4 d6 d4 Nf6 Nc3 g6 Bc4 Bg7 Nf3 O-O O-O c6 a4 d5 exd5 cxd5 Bb3 Nc6"
      ],
      [
        "Byrne Variation",
        "White puts the bishop on g5 before developing the kingside and prepares to castle long with Qd2.",
        "e4 d6 d4 Nf6 Nc3 g6 Bg5 Bg7 Qd2 O-O O-O-O c6 f4 b5 Bd3 Qa5 Kb1 b4 Nce2 Nbd7 Nf3 Ba6"
      ]
    ]
  },
  {
    "name": "Scandinavian Defense",
    "eco": "B01",
    "note": "Black challenges the e-pawn immediately and accepts an early queen decision.",
    "lines": [
      [
        "Main Line · Qa5",
        "Black keeps the queen active on a5 and develops behind a solid center.",
        "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 O-O e6 Re1 Bb4 Bd2 O-O Ne5"
      ],
      [
        "Modern · Nf6",
        "Black delays recapturing, using piece activity to regain the pawn.",
        "e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2 Bg7 O-O O-O c4 Nb6 Nc3 Nc6 Be3 Bg4 d5 Bxf3 Bxf3 Ne5"
      ],
      [
        "Portuguese Gambit",
        "Black plays ...Bg4 instead of taking on d5. White drives the bishop back with f3 and supports the center with Be3.",
        "e4 d5 exd5 Nf6 d4 Bg4 f3 Bf5 c4 e6 dxe6 Nc6 Be3 Qe7 exf7+ Qxf7 Nc3 Nb4 Qa4+ c6"
      ],
      [
        "Icelandic Gambit",
        "White keeps the extra pawn briefly. Black gains time for development and recovers the c4-pawn with the bishop.",
        "e4 d5 exd5 Nf6 c4 e6 dxe6 Bxe6 Nf3 Nc6 d4 Bb4+ Nc3 Qe7 Be2 Bxc4 O-O Bxe2 Nxe2 O-O-O Nc3 Rhe8"
      ]
    ]
  },
  {
    "name": "Alekhine Defense",
    "eco": "B02–B05",
    "note": "Black invites White to advance pawns, then attacks the extended center.",
    "lines": [
      [
        "Modern Variation",
        "Black retreats the knight and prepares to undermine White’s pawn chain.",
        "e4 Nf6 e5 Nd5 d4 d6 Nf3 g6 c4 Nb6 exd6 cxd6 Nc3 Bg7 Be2 O-O O-O Nc6 Be3"
      ],
      [
        "Four Pawns Attack",
        "White takes space with four pawns. Black counters before the center becomes secure.",
        "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5 Nc3 e6 Nf3 Bb4 Be2 O-O O-O"
      ],
      [
        "Exchange Variation",
        "White exchanges in the center and aims for a comfortable space advantage.",
        "e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 exd6 cxd6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O Nc6 h3 Bf5"
      ],
      [
        "Two Pawns Attack · Four Pawns transposition",
        "White chases the knight with c4 before playing d4. After f4 the position resembles the Four Pawns Attack.",
        "e4 Nf6 e5 Nd5 c4 Nb6 d4 d6 f4 dxe5 fxe5 Nc6 Nf3 Bg4 Be3 e6 Nc3 Bb4"
      ]
    ]
  },
  {
    "name": "Vienna Game",
    "eco": "C25–C29",
    "note": "White develops the knight before choosing between a quiet setup and f4.",
    "lines": [
      [
        "Vienna Gambit · ...Bf5",
        "White pushes f4 to challenge e5. Black hits the center with ...d5, then reinforces the e4-knight.",
        "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 Bf5 O-O Nc6 Be3 Qd7"
      ],
      [
        "Frankenstein-Dracula Variation",
        "The queen attacks f7 after ...Nxe4. In this line White recovers a pawn and trades a knight on c6.",
        "e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Bb3 Nc6 Nf3 Be7 Nxe5 O-O Nxc6 dxc6 d4 Bf6 Be3 a5 O-O-O b5"
      ],
      [
        "Four Knights transposition",
        "After Black captures on c6 with the d-pawn, White can take on e5 and retreat.",
        "e4 e5 Nc3 Nf6 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5 Bd6 Nf3 Qe7 d3 O-O a4 Re8 O-O Bg4"
      ],
      [
        "Vienna Gambit · ...c5",
        "Black attacks d4 with ...c5 instead of supporting the advanced knight with ...Bf5.",
        "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 c5 O-O Nc6 Be3 Bg4"
      ]
    ]
  },
  {
    "name": "King’s Gambit",
    "eco": "C30–C39",
    "note": "White offers the f-pawn for rapid development and an open attacking game.",
    "lines": [
      [
        "Accepted · Classical",
        "Black tries to hold the gambit pawn with ...g5. White brings the bishop to c4, castles and builds a center with d4.",
        "e4 e5 f4 exf4 Nf3 g5 Bc4 Bg7 O-O d6 c3 h6 d4 Nc6 Qb3 Qd7 Qc2 Nf6 Nbd2 O-O"
      ],
      [
        "Declined · Classical",
        "Black declines the pawn and develops naturally against White’s center.",
        "e4 e5 f4 Bc5 Nf3 d6 Nc3 Nc6 Bb5 Ne7 fxe5 dxe5 Nxe5 O-O Nxc6 bxc6 Bc4 Qd4 Qe2"
      ],
      [
        "Kieseritzky Gambit",
        "White puts the knight on e5 and develops the bishop to c4. Black gains time with ...d5.",
        "e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4 Nh5 Nc3 O-O"
      ],
      [
        "Fischer Defense",
        "Black uses ...d6 to deny the knight e5, then pushes ...g5 and ...g4 to force it back to g1.",
        "e4 e5 f4 exf4 Nf3 d6 d4 g5 h4 g4 Ng1 Bh6 Ne2 Qf6 Nbc3 c6 Qd2 f3 Nf4 Ne7"
      ]
    ]
  },
  {
    "name": "Nimzo-Indian Defense",
    "eco": "E20–E59",
    "note": "Black pins the c3-knight to contest White’s control of the center.",
    "lines": [
      [
        "Classical · Noa Variation",
        "White uses Qc2 to guard c3. Black challenges the center immediately with ...d5.",
        "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 d5 a3 Bxc3+ Qxc3 Ne4 Qc2 Nc6 e3 e5 Nf3 Bf5 Bd3 exd4 Nxd4 Nxd4 exd4 Bg6 O-O O-O"
      ],
      [
        "Sämisch Variation",
        "White accepts doubled pawns for the bishop pair and central attacking chances.",
        "d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 O-O Bd3 Nc6 Ne2 b6 O-O Ba6 e4 Na5"
      ],
      [
        "Rubinstein Variation",
        "White develops the bishop and knight to support a broad central setup.",
        "d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4 Qc7"
      ],
      [
        "Classical · Keres Defense",
        "White recaptures on c3 with the queen. Black waits to challenge d4 until the bishop reaches b7.",
        "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Bg5 Bb7 f3 d5 e3 Nbd7 Bd3 c5"
      ]
    ]
  },
  {
    "name": "Dutch Defense",
    "eco": "A80–A99",
    "note": "Black takes an unbalanced setup and immediately fights for kingside space.",
    "lines": [
      [
        "Leningrad System",
        "A fianchettoed bishop supports a flexible attack and central break.",
        "d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8 d5 Na6 Be3 e5"
      ],
      [
        "Stonewall Setup",
        "Black builds a firm pawn chain and plans piece play around e4.",
        "d4 f5 c4 e6 g3 Nf6 Bg2 d5 Nf3 c6 O-O Bd6 Nc3 O-O Bf4 Bxf4 gxf4 Nbd7"
      ],
      [
        "Staunton Gambit",
        "White sacrifices a pawn for quick development and open attacking lines.",
        "d4 f5 e4 fxe4 Nc3 Nf6 Bg5 g6 f3 exf3 Nxf3 Bg7 Qd2 O-O O-O-O d6 Bh6"
      ],
      [
        "Classical Variation",
        "Black develops conventionally and keeps options for a central break.",
        "d4 f5 c4 Nf6 g3 e6 Bg2 Be7 Nf3 O-O O-O d6 Nc3 Qe8 Re1 Qh5 e4 fxe4 Nxe4"
      ]
    ]
  },
  {
    "name": "Réti Opening",
    "eco": "A09–A12",
    "note": "White controls the center from the flank and keeps several transpositions available.",
    "lines": [
      [
        "Advance Variation",
        "Black grabs space with ...d4. White fianchettos the bishop and challenges the queenside with b4.",
        "Nf3 d5 c4 d4 g3 Nc6 Bg2 e5 O-O Nf6 d3 Be7 Nbd2 O-O a3 a5 Rb1 h6 b4 axb4"
      ],
      [
        "Anglo-Slav · Central break",
        "White backs e4 with d3 and the d2-knight, challenging Black’s pawn chain from the flank.",
        "Nf3 d5 c4 c6 g3 Nf6 Bg2 Bf5 O-O e6 d3 Be7 Nbd2 O-O Qc2 h6 e4 Bh7 Re1 a5"
      ],
      [
        "Anglo-Slav · Double fianchetto",
        "White develops one bishop to g2 and the other to b2, putting pressure on both central diagonals.",
        "Nf3 d5 c4 c6 g3 Nf6 Bg2 Bf5 O-O e6 b3 h6 Bb2 Be7 d3 O-O Nbd2 Nbd7 Rc1 Re8"
      ],
      [
        "Réti against ...g6",
        "Both kings castle short. Black takes on c4, then tries to hang on to the extra pawn with ...b5.",
        "Nf3 d5 c4 Nf6 g3 g6 Bg2 Bg7 O-O O-O d4 c6 Nc3 dxc4 e3 b5 Ne5 Nd5 Nxc6 Nxc6 Nxd5 Bb7 Nc3 Qb6"
      ]
    ]
  },
  {
    "name": "Petrov Defense",
    "eco": "C42–C43",
    "note": "Black mirrors White's first move and challenges the e4-pawn symmetrically.",
    "lines": [
      [
        "Classical Attack",
        "White wins a pawn briefly and gives it back to secure an active center.",
        "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Be7 O-O Nc6 c4 Nb4 Be2 O-O"
      ],
      [
        "Cochrane Gambit",
        "White offers the knight on f7 to expose the king. Black counterattacks the center with ...c5.",
        "e4 e5 Nf3 Nf6 Nxe5 d6 Nxf7 Kxf7 d4 c5 Nc3 Nc6 Bc4+ Ke8 dxc5 dxc5 Bg5 Be7 O-O"
      ]
    ]
  },
  {
    "name": "King's Indian Attack",
    "eco": "A07–A08",
    "note": "White fianchettos and builds a compact setup before choosing a central break.",
    "lines": [
      [
        "French Setup",
        "White develops calmly, then challenges the center with e4-e5.",
        "Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2 c5 e4 Nc6 Re1 b6 e5 Nd7"
      ],
      [
        "Sicilian Setup",
        "White uses a kingside fianchetto and delays the central pawn push.",
        "Nf3 c5 g3 Nc6 Bg2 g6 O-O Bg7 d3 d6 Nbd2 e5 e4 Nge7 c3 O-O Re1 h6"
      ]
    ]
  },
  {
    "name": "Gruenfeld Defense",
    "eco": "D70–D99",
    "note": "Black allows a broad white center and attacks it with pieces and pawn breaks.",
    "lines": [
      [
        "Exchange Variation",
        "White builds a large center while Black immediately pressures it.",
        "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 O-O Qd2 Qa5 Rc1 cxd4 cxd4"
      ],
      [
        "Russian System",
        "White uses the queen to recover c4. Black gains time with ...a6 and ...b5 before challenging d4.",
        "d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6 Be2 b5 Qb3 c5 dxc5 Bb7 e5 Nfd7 Be3 Nxe5 Nxe5 Bxe5 O-O"
      ]
    ]
  },
  {
    "name": "Catalan Opening",
    "eco": "E00–E09",
    "note": "White combines a kingside fianchetto with pressure on the long diagonal from g2 toward the queenside.",
    "lines": [
      [
        "Open Catalan",
        "Black takes on c4. White exchanges on c5 before using the queen to recover the c4-pawn.",
        "d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 a4 c5 dxc5 Bxc5 Qxc4 Qe7 Rd1 Bd7"
      ],
      [
        "Closed Catalan",
        "Black keeps the center closed while both sides complete development.",
        "d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 Nbd7 Nbd2 b6 e4 Bb7 Re1"
      ]
    ]
  },
  {
    "name": "Modern Benoni",
    "eco": "A60–A79",
    "note": "Black gives White a space advantage in exchange for active, asymmetric play.",
    "lines": [
      [
        "Classical Variation",
        "White builds a broad center while Black puts the bishop on the long diagonal.",
        "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O Re8"
      ],
      [
        "Four Pawns Setup",
        "White plays f4 and pushes e5 before castling, driving the knight away and forcing open the center.",
        "d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 f4 Bg7 Nf3 O-O Be2 Re8 e5 Nfd7 e6 fxe6 dxe6 Nb6"
      ]
    ]
  },
  {
    "name": "Queen's Indian Defense",
    "eco": "E12–E19",
    "note": "Black fianchettos the queenside bishop and fights for control of e4.",
    "lines": [
      [
        "Classical Variation",
        "Black posts a knight on e4. White uses Qc2 to recapture on c3 without doubling the c-pawns.",
        "d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Nc3 Ne4 Qc2 Nxc3 Qxc3"
      ],
      [
        "Petrosian System",
        "White uses an early a3 to limit the pressure on the c4-pawn.",
        "d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 Be7 e3 O-O Bd3 d5 O-O c5 dxc5 bxc5 b3"
      ]
    ]
  },
  {
    "name": "Benko Gambit",
    "eco": "A57–A59",
    "note": "Black sacrifices a queenside pawn for open files and long-term pressure.",
    "lines": [
      [
        "Accepted Main Line",
        "Black gives up a pawn for pressure on the a- and b-files. White must develop before those files become dangerous.",
        "d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O Nbd7"
      ],
      [
        "Declined Setup",
        "White keeps the c-pawn and builds a compact center against the space gain.",
        "d4 Nf6 c4 c5 d5 b5 Nf3 g6 e3 b4 Nbd2 Bg7 Bd3 d6 O-O O-O e4 e6"
      ]
    ]
  },
  {
    "name": "Bird's Opening",
    "eco": "A02–A03",
    "note": "White opens with f4, takes control of e5, and prepares flexible development.",
    "lines": [
      [
        "From's Gambit",
        "Black immediately challenges the f-pawn with a sharp central gambit.",
        "f4 e5 fxe5 d6 exd6 Bxd6 Nf3 g5 g3 g4 Nh4 Be7 Ng2 h5 d4 h4 Bf4"
      ],
      [
        "Dutch Variation",
        "White fianchettos on the queenside. The bishop on b2 can join a kingside attack if the long diagonal opens.",
        "f4 d5 Nf3 Nf6 e3 e6 b3 Be7 Bb2 O-O Bd3 c5 O-O Nc6 Ne5 Qc7 Rf3 Nb4 Bf1 a6 Rg3 Rd8"
      ]
    ]
  },
  {
    "name": "Philidor Defense",
    "eco": "C41",
    "note": "Black supports the e-pawn with d6 and aims for a solid, flexible setup.",
    "lines": [
      [
        "Hanham Variation",
        "Black develops behind a compact center and prepares counterplay.",
        "e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O Re1 c6 a4 Qc7 h3 h6"
      ],
      [
        "Exchange Variation",
        "White opens the center early and develops pieces to active squares.",
        "e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Be2 O-O O-O Nc6 Be3 Re8 Qd2 Bf8"
      ],
      [
        "Legal's Mate Trap",
        "After the queen is left en prise, White's two knights and bishop deliver mate. The trap depends on Black accepting the queen sacrifice.",
        "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#",
        true,
        "w"
      ]
    ]
  },
  {
    "name": "Four Knights Game",
    "eco": "C46–C49",
    "note": "Both sides develop knights to natural squares before choosing a central plan.",
    "lines": [
      [
        "Spanish Variation",
        "White attacks the c6-knight with Bb5 and Black mirrors the move with ...Bb4.",
        "e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 h6 Bh4 Be6"
      ],
      [
        "Scotch Variation",
        "White opens the center with d4 and castles before trading on e4.",
        "e4 e5 Nf3 Nc6 Nc3 Nf6 d4 exd4 Nxd4 Bb4 Nxc6 bxc6 Bd3 O-O Bd2 d5 O-O Bxc3 Bxc3 Nxe4 Bxe4 dxe4 Re1 Bf5"
      ]
    ]
  },
  {
    "name": "Modern Defense",
    "eco": "B06–B07",
    "note": "Black delays central occupation and prepares a flexible kingside fianchetto.",
    "lines": [
      [
        "Standard Setup",
        "Black develops the bishop on the long diagonal before challenging the center.",
        "e4 g6 d4 Bg7 Nc3 d6 Nf3 a6 Be2 b5 O-O Bb7 Re1 Nd7 a3 e6 Be3 Ne7 Qd2 O-O"
      ],
      [
        "Pirc transposition · Be3",
        "After ...Nf6 the position has become a Pirc. White castles long and starts an attack on the kingside.",
        "e4 g6 d4 Bg7 Nc3 d6 Be3 Nf6 Qd2 O-O O-O-O c6 f3 b5 g4 Nbd7 h4"
      ]
    ]
  },
  {
    "name": "Englund Gambit",
    "eco": "A40",
    "note": "Black offers a pawn with 1...e5. Compare the queen trap on c1 with the defense that brings the b1-knight to c3.",
    "lines": [
      [
        "Accepted · Defending the trap",
        "After ...Qxb2, play Nc3 to block the b4–e1 diagonal. Chase the queen with Rb1 and Nd5.",
        "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Ba5 e4 Nge7 Be2 O-O"
      ],
      [
        "Hartlaub-Charlick Variation",
        "Black chooses 2...d6 instead of 2...Nc6, offering a different gambit structure with active piece play.",
        "d4 e5 dxe5 d6 exd6 Bxd6 Nf3 Nc6 e4 Nf6 Nc3 O-O Bd3 Re8 O-O Bg4 h3 Bh5 Be3 Qd7"
      ],
      [
        "Qc1 Mate Trap",
        "After ...Qxb2, White chases the queen with Bc3. Black deflects the queen from d2 and delivers mate on c1. Compare 6.Nc3 instead.",
        "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#",
        true,
        "b"
      ]
    ]
  }
];
