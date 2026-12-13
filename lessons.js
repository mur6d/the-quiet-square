// Each row contains one decision, the illustrative response, and the reason for the move.
// The starting side is always the learner. Check SAN and results with the release validator.
const lessons = [];
function study(id, group, title, level, fen, goal, finish, rows) {
  lessons.push({ id, group, title, level, fen: fen + ' - - 0 1', goal, finish, rows });
}
study(
  'rook',
  'Checkmates',
  'King and rook',
  'Essential',
  '8/4k3/8/3K4/8/8/8/7R w',
  'Force the king onto the back rank, then cover its exits with your king.',
  'The rook checks across rank eight. Your king takes a7, b7 and c7, so Black cannot step forward.',
  [
    [
      'Rf1 Kd7',
      'Make a wall on the f-file. The king on e7 must stay to the left of it. An immediate rook check would still leave the f-file open.',
    ],
    [
      'Rf7+ Ke8',
      'The kings face each other on the d-file. Your king covers c6, d6 and e6, so this check pushes Black back a rank.',
    ],
    [
      'Ke6 Kd8',
      'Keep the rook on the seventh rank and bring your king up to defend it. Black is trapped on the last row.',
    ],
    [
      'Rh7 Kc8',
      'Wait with the rook. It still guards the entire seventh rank, but now Black has to step toward a corner.',
    ],
    [
      'Kd6 Kb8',
      'Follow one file behind. A rook check now would let the king step down on the far side.',
    ],
    [
      'Kc6 Ka8',
      'Keep closing the gap. Your king takes b7, c7 and d7 while the rook keeps the rest of the rank sealed.',
    ],
    [
      'Kb6 Kb8',
      'Stand two ranks below the corner. Black has just one legal move, straight into opposition.',
    ],
    ['Rh8#', 'Now check from a distance. Black cannot run down to rank seven or reach the rook.'],
  ],
);
study(
  'queen',
  'Checkmates',
  'King and queen',
  'Essential',
  '8/8/5k2/8/3K4/8/8/7Q w',
  'Reduce the king’s space, bring your king closer and finish without stalemate.',
  'The queen on e7 is protected by the king on d6. It checks e8 and covers both neighboring back-rank squares.',
  [
    [
      'Qh5 Ke6',
      'Cut off the fifth rank. From h5 the queen also guards g6, keeping the king away from her.',
    ],
    [
      'Kc5 Ke7',
      'Bring your king to the edge of the box. On c5 it denies d6 and keeps the queen free to move.',
    ],
    ['Kd5 Kf8', 'Take e6 with your king. Black gives ground and heads for the back rank.'],
    [
      'Qg6 Ke7',
      'Make the box smaller. The queen takes the sixth rank and g-file while leaving Black room to move.',
    ],
    ['Qg7+ Kd8', 'Check along rank seven. Your king covers the nearby escape squares on rank six.'],
    [
      'Kd6 Ke8',
      'Bring the king up before checking again. From d6 it can protect the queen when she lands on e7.',
    ],
    [
      'Qe7#',
      'Put the queen one square in front of the king. The queen covers every exit and your king prevents capture.',
    ],
  ],
);
study(
  'ladder',
  'Checkmates',
  'Two-rook ladder',
  'Essential',
  '8/8/4k3/8/8/8/8/R2K3R w',
  'Use one rook to block retreat while the other gives check.',
  'The rook on a7 seals the seventh rank. The rook on h8 checks across the eighth.',
  [
    ['Ra5 Kf6', 'Build the first barrier one rank below the king. It cannot cross back to rank five.'],
    [
      'Rh6+ Ke7',
      'Check with the other rook. The first rook still covers the retreat, so the king must go up.',
    ],
    ['Ra7+ Kf8', 'Leapfrog the first rook over the second. Black has to leave rank seven.'],
    ['Rh8#', 'The edge of the board finishes the ladder. Both rooks are well outside the king’s reach.'],
  ],
);
study(
  'escort',
  'King and pawn',
  'Escort the pawn',
  'Essential',
  '4k3/8/4K3/4P3/8/8/8/8 w',
  'Get your king alongside the pawn and protect the square where it will become a queen.',
  'The king on f7 guards e8. The pawn promotes safely. Try finishing the queen ending against the bot.',
  [
    ['Kf6 Kf8', 'Step off the e-file. Your pawn can move again, and the king still guards e6 and e7.'],
    [
      'e6 Ke8',
      'Advance under cover. The pawn takes d7 and f7 away while your king keeps Black out of e7.',
    ],
    [
      'e7 Kd7',
      'The pawn attacks d8 and f8. Black must step away from e8. Watch which square you need to defend next.',
    ],
    [
      'Kf7 Kd6',
      'Protect e8 before promoting. If you queen immediately, the king on d7 could take your new queen.',
    ],
    ['e8=Q', 'Promote to a queen. The king on f7 guards the new piece, so the escort is complete.'],
  ],
);
study(
  'square',
  'King and pawn',
  'Rule of the square',
  'Essential',
  '7k/8/8/8/8/2K5/P7/8 w',
  'Count the race without calculating every reply. The pawn can use its double step.',
  'Black is still three files away. Count the double step when you picture the square of a starting pawn.',
  [
    [
      'a4 Kg7',
      'From a4 there are four pushes left. Picture a square with corners a4, e4, e8 and a8. Black cannot enter it this turn.',
    ],
    ['a5 Kf6', 'The square shrinks to the d-file. Black has reached g7, still too far away.'],
    [
      'a6 Ke7',
      'Two pushes remain. Even the shortest diagonal route to a8 takes Black five king moves from f6.',
    ],
    ['a7 Kd7', 'Black cannot catch you. There is no reason to spend a turn moving your king.'],
    ['a8=Q', 'Choose a queen on the last rank. You have turned a pawn race into a queen ending.'],
  ],
);
study(
  'opposition',
  'King and pawn',
  'Defend with opposition',
  'Core',
  '4k3/8/8/4K3/4P3/8/8/8 b',
  'As Black, stay in front of the pawn and make White push it with check.',
  'Your king has no legal square and is not in check. White needed the pawn to reach e7 without check to have winning chances.',
  [
    [
      'Ke7 Kd5',
      'Stand two squares in front of the attacking king. This is opposition. White has to step aside or spend a pawn move.',
    ],
    [
      'Kd7 e5',
      'Mirror White on the d-file. You control e6 and keep the white king from getting ahead of the pawn.',
    ],
    [
      'Ke7 e6',
      'Return to the pawn’s file. You block its route while the white king is still alongside it.',
    ],
    [
      'Ke8 Kd6',
      'Retreat straight back to the promotion square. White can advance the king, but you can meet it again.',
    ],
    [
      'Kd8 e7+',
      'Take opposition again. Now the pawn reaches the seventh rank with check, giving you time to return to e8.',
    ],
    [
      'Ke8 Ke6',
      'Block the pawn. After the white king comes to e6, every escape is covered and you are stalemated.',
    ],
  ],
);
study(
  'outside',
  'Pawn structures',
  'Outside passed pawn',
  'Core',
  '5k2/7p/8/8/P1K5/8/8/8 w',
  'Use the distant a-pawn before Black can bring the king across.',
  'The a-pawn queens first. Black’s h-pawn is still far from promotion, and your queen can stop it from a distance.',
  [
    [
      'a5 Ke7',
      'The black king needs five moves to reach a8. Your pawn only needs four. Begin the race now.',
    ],
    ['a6 Kd7', 'The king is chasing from e7. From a6, the pawn is already outside its reach.'],
    ['a7 h5', 'Advance again. If Black changes plans and pushes the h-pawn, you still promote first.'],
    ['a8=Q', 'Take the queen. From a8 it already controls h1, the other pawn’s promotion square.'],
  ],
);
study(
  'pair',
  'Pawn structures',
  'Connected passers',
  'Core',
  '7k/8/4PP2/8/8/8/8/K7 w',
  'Let one pawn protect the leading pawn, then use the promotion to mate.',
  'The queen delivers mate on g7, protected by the pawn that stayed behind on f6.',
  [
    ['e7 Kh7', 'The f6-pawn protects e7. Even with your king far away the two pawns work together.'],
    ['e8=Q Kh6', 'Queen the front pawn. The f-pawn can now help your queen make a mating net.'],
    ['Qg8 Kh5', 'Cut off the g-file. The black king has to head down the h-file.'],
    ['Qg3 Kh6', 'Stop the king from reaching h4. Your queen still controls every square on the g-file.'],
    ['Qg4 Kh7', 'Move the barrier one step up. Black is forced back to h7.'],
    ['Qg7#', 'Use the pawn on f6 to support the final check. The king cannot capture your queen.'],
  ],
);
study(
  'break',
  'Pawn structures',
  'Three-pawn breakthrough',
  'Advanced',
  '7k/ppp5/8/PPP5/8/8/8/7K w',
  'Create a passed pawn from three blocked files by pulling two defenders off their posts.',
  'Two sacrifices opened the a-file. Your queen arrives with check before either black pawn can promote.',
  [
    [
      'b6 axb6',
      'Offer the middle pawn first. Whichever outside pawn takes, it leaves its original file. Here the a-pawn captures.',
    ],
    [
      'c6 bxc6',
      'Offer the pawn on the opposite wing. This pulls the last defender away from b7, where it could have captured on a6.',
    ],
    ['a6 c5', 'The a-file is clear. The black pawn on b6 attacks a5, so push past it now.'],
    ['a7 c4', 'Only one push remains. Black can start a race but cannot stop your promotion.'],
    ['a8=Q+', 'Promote with check. Black must answer it before pushing another pawn.'],
  ],
);
study(
  'behind',
  'Rook endings',
  'Rook behind a passer',
  'Core',
  '8/5k2/8/2PK4/8/8/8/7R w',
  'Put the rook behind the c-pawn and use it to protect the promotion square.',
  'The rook covered c8 the moment the pawn left c7. Even a king beside the promotion square cannot capture the new queen.',
  [
    [
      'Rc1 Ke7',
      'Line up behind the pawn. As the pawn moves up the board, the rook automatically gains control of the squares it leaves.',
    ],
    ['c6 Kd8', 'Your king guards c6, so Black cannot approach from the side and win the pawn.'],
    [
      'c7+ Kc8',
      'Push with check. Black blocks c8, but the rook already protects c7. You can bring up your king.',
    ],
    [
      'Kd6 Kb7',
      'Hold the pawn with your king as well. Black has to leave the promotion square in this line.',
    ],
    [
      'c8=Q+',
      'The king on b7 is beside c8, but your rook protects the new queen along the entire c-file.',
    ],
  ],
);
study(
  'lucena',
  'Rook endings',
  'Lucena bridge',
  'Advanced',
  '1K1k4/1P6/8/8/8/8/r7/2R5 w',
  'Free b8 for your pawn and use your rook to block checks from behind.',
  'The rook on b4 cut off the checks. Trading it gave you a clear path to b8.',
  [
    [
      'Rd1+ Ke7',
      'Check first to push the black king farther from the b-pawn. Your king will need room on c7.',
    ],
    [
      'Rd4 Ra1',
      'Lift the rook to the fourth rank. Later it will slide across to b4, where your king can protect it.',
    ],
    [
      'Kc7 Rc1+',
      'Step off b8 and stay close to b7. Black starts checking along the file your king occupies.',
    ],
    [
      'Kb6 Rb1+',
      'Walk toward your rook. Your king still guards b7 while Black changes files to keep checking.',
    ],
    [
      'Kc6 Rc1+',
      'Leave the b-file. Taking the pawn would lose the rook to your king, so Black checks again.',
    ],
    ['Kb5 Rb1+', 'Step within reach of b4. Your king is now close enough to defend the blocking rook.'],
    [
      'Rb4 Rxb4+',
      'Block the check on the square you prepared. Black can trade rooks, but the pawn is too fast.',
    ],
    [
      'Kxb4 Kd7',
      'Recapture. Compare the distances to b8. The black king needs three moves and your pawn needs one.',
    ],
    [
      'b8=Q',
      'Promote. Even though your king walked away from the pawn, the bridge bought the one move you needed.',
    ],
  ],
);
study(
  'philidor',
  'Rook endings',
  'Philidor defense',
  'Advanced',
  '4k3/R7/1r6/4PK2/8/8/8/8 b',
  'As Black, keep the king out of rank six. Switch to rear checks once the pawn advances.',
  'The same position has appeared three times. Moving the rook behind the king made a draw possible without sacrificing it.',
  [
    [
      'Rc6 e6',
      'Wait along the sixth rank. The rook cuts off the white king, so White tries to cross the barrier with the pawn instead.',
    ],
    [
      'Rc1 Kf6',
      'Now the pawn occupies e6. The white king cannot hide on e6 behind its pawn any more. Go to the first rank to check from behind.',
    ],
    [
      'Rf1+ Ke5',
      'Check from a distance. Your own king protects e7, and the checking rook is far too remote for a quick capture.',
    ],
    [
      'Re1+ Kf6',
      'Follow the king one file over. The e6-pawn is in front of its king, so it cannot block this check.',
    ],
    ['Rf1+ Ke5', 'Check again before White can move the pawn. Watch the same position return.'],
    ['Re1+ Kf6', 'Keep the rook on the first rank. The king returns to f6 for another attempt.'],
    [
      'Rf1+',
      'Repeat the checking position for a third time. In a game White could change course, but these checks prevent progress here.',
    ],
  ],
);
study(
  'wrong',
  'Fortresses',
  'Wrong bishop and rook pawn',
  'Core',
  '3k4/8/PK6/8/8/8/1B6/8 b',
  'Defend as Black. Get to a8 before the pawn does. The bishop on b2 can never attack that corner.',
  'Stalemate. The pawn covers b8, the white king covers a7 and b7, and the bishop cannot check a8. Neither side needed to lose a pawn.',
  [
    [
      'Kc8 Bc3',
      'Head for a8. White’s pawn is on the a-file, also called the rook file. Its promotion square is light and the bishop runs on dark squares.',
    ],
    [
      'Kb8 a7+',
      'Get beside the corner before the pawn reaches a7. The next pawn push will check you, but it will leave a8 open.',
    ],
    [
      'Ka8 Be5',
      'Go into the corner. Kc8 would allow a8=Q+ immediately. White tries moving the bishop, but it cannot give check on a8.',
    ],
  ],
);
study(
  'right',
  'Fortresses',
  'When the bishop matches',
  'Core',
  '3k4/8/PK6/8/8/8/2B5/8 w',
  'Compare the same a-pawn with a light-square bishop. Guard the corner before advancing the pawn.',
  'This time the bishop guards a8. The king cannot enter the corner and the pawn promotes with check.',
  [
    [
      'Be4 Kc8',
      'Place the bishop on the long light diagonal toward a8. Black can try racing to the corner, but this bishop can reach it.',
    ],
    [
      'Bf3 Kb8',
      'Keep the diagonal. Your bishop can move back along it without giving up its control of a8. Black steps into b8.',
    ],
    ['a7+ Kc8', 'The pawn attacks b8. The bishop already covers a8, so Black must step the other way.'],
    ['a8=Q+', 'Promote with check. The bishop protected the corner before the pawn arrived.'],
  ],
);
study(
  'opposite',
  'Fortresses',
  'Opposite-colored bishops',
  'Core',
  '6k1/8/2K1P3/8/7b/8/2B5/8 b',
  'Give up the bishop for the last pawn. Even two extra pieces on the board can lead to a draw.',
  'After the recapture only a king and bishop face a bare king. The pawn was the only winning chance.',
  [
    [
      'Kg7 Kd7',
      'Bring the king closer. Your dark-square bishop can reach e7 and the light-square bishop can never chase it off that square.',
    ],
    [
      'Bf6 e7',
      'Guard e7 from f6, where your king protects the bishop. The white bishop cannot interrupt the diagonal.',
    ],
    [
      'Bxe7 Kxe7',
      'Trade the bishop for the pawn. White can take your bishop, but has no second pawn to promote.',
    ],
  ],
);
study(
  'block',
  'Minor pieces',
  'Knight blockade',
  'Core',
  '8/6k1/8/3p4/3N4/5K2/8/8 w',
  'Use the knight to stop the d-pawn while your king approaches. A lone knight cannot force mate.',
  'The last pawn is gone. The remaining king and knight cannot give mate against a bare king, so the game is drawn.',
  [
    [
      'Ke3 Kf6',
      'Protect the knight on d4. Black’s pawn cannot move through it. Your king can now approach without chasing the pawn from behind.',
    ],
    ['Kf4 Ke7', 'Go around the blockader. Your knight stays on d4 while the king moves toward e5.'],
    ['Ke5 Kd7', 'Attack d5 with your king. The black king is a move too far away to defend the pawn.'],
    [
      'Kxd5',
      'Remove the pawn. Once the last pawn goes, neither side has enough material for checkmate.',
    ],
  ],
);
study(
  'bishops',
  'Minor pieces',
  'Two bishops',
  'Advanced',
  '3k4/8/2K5/8/8/3BB3/8/8 w',
  'Use the bishops on neighboring diagonals to steer the king toward a8.',
  'One bishop checks on the long diagonal, the other guards b8, and your king takes away a7 and b7.',
  [
    [
      'Bc5 Ke8',
      'Take away d6 and e7. Your king already covers c7 and d7, so Black must stay on the edge.',
    ],
    ['Bg6+ Kd8', 'Check on the g6–e8 diagonal. The other bishop still controls e7.'],
    [
      'Bh5 Kc8',
      'Slide back on the same diagonal. You are waiting for Black to move while keeping e8 covered.',
    ],
    [
      'Be7 Kb8',
      'Cover d8 with the dark-square bishop. This shuts the door behind Black and pushes the king toward a8.',
    ],
    ['Kb6 Ka8', 'Your king takes a7 and b7. Black heads to the corner.'],
    ['Bg4 Kb8', 'Leave b8 open for one move. Your bishop is lining up with f3 for the final check.'],
    ['Bd6+ Ka8', 'Now check on the d6–b8 diagonal. The king must return to a8.'],
    ['Bf3#', 'Cross the other bishop’s diagonal and check a8. Both square colors are covered.'],
  ],
);
study(
  'knight',
  'Minor pieces',
  'Bishop and knight',
  'Advanced',
  '7k/8/5K2/4N3/8/3B4/8/8 w',
  'Guide the king from h8 to a8, the corner your bishop controls. Watch the knight trace a W across the board.',
  'The knight on c6 covers a7 and b8. Your king on c7 guards the bishop as it delivers check on b7.',
  [
    [
      'Nf7+ Kg8',
      'Drive Black out of the dark corner. The knight also covers h8 after the king leaves. Your target is the light corner on a8.',
    ],
    [
      'Bf5 Kf8',
      'Give Black a turn without moving the king or knight. Your bishop is heading for h7 to control g8.',
    ],
    ['Bh7 Ke8', 'Seal g8. With h8 and g8 taken away, the king heads left.'],
    [
      'Ne5 Kd8',
      'Return the knight to e5. It covers d7, so the king cannot run forward through that square.',
    ],
    [
      'Ke6 Kc7',
      'Follow with your king. You need it near the center to prevent a break toward e7 or d6.',
    ],
    [
      'Nd7 Kb7',
      'The next bend of the W covers c5 and b6. The king may leave the back rank briefly but cannot get far.',
    ],
    [
      'Bd3 Kc6',
      'Guard b5 and c4 from a distance. The king is running toward the fence your pieces have made.',
    ],
    ['Be2 Kc7', 'Keep b5 covered. Black cannot pass through c5 because the knight on d7 controls it.'],
    ['Bf3 Kd8', 'Take c6 with the bishop. This pushes the king back toward rank eight.'],
    [
      'Kd6 Ke8',
      'Move the king up to take c7 and e7. It will support the knight as the net shifts left.',
    ],
    [
      'Bh5+ Kd8',
      'Check along the h5–e8 diagonal. Your king and knight keep the defender on the back rank.',
    ],
    ['Bf7 Kc8', 'Cover e8. The knight controls f8 and b8, so Black steps left.'],
    [
      'Nc5 Kd8',
      'Bring the knight nearer a8. From c5 it covers b7 and d7, preventing a run down the board.',
    ],
    [
      'Bh5 Kc8',
      'Keep e8 sealed while gaining a move. Your knight and king still keep the defender out of rank seven.',
    ],
    ['Be8 Kd8', 'Place the bishop across the escape route. It can now reach c6 in one move.'],
    ['Bc6 Kc8', 'Control b7 with the bishop and stand ready to check on d7.'],
    [
      'Bd7+ Kb8',
      'Give the diagonal check. Your king protects the bishop on d7, forcing Black toward the corner.',
    ],
    [
      'Bh3 Ka7',
      'Leave the back rank to Black for a moment. The bishop keeps c8 covered while the knight guards b7.',
    ],
    ['Kc7 Ka8', 'Bring your king up. It now controls b6, b7 and b8, confining Black to the a-file.'],
    [
      'Bc8 Ka7',
      'Guard a6. The black king can only shuttle between a7 and a8 while you bring up the knight.',
    ],
    ['Nd3 Ka8', 'Reroute the knight to b4. The king and bishop hold the defender in place.'],
    ['Nb4 Ka7', 'Control a6 with the knight too. Your next knight check will force Black into a8.'],
    ['Nc6+ Ka8', 'Check a7 and cover b8. The bishop is ready to land on b7.'],
    ['Bb7#', 'Give the protected diagonal check. The knight covers b8 and the bishop covers a8.'],
  ],
);
study(
  'extra',
  'Minor pieces',
  'Two bishops and a knight',
  'Advanced',
  '5k2/8/4K3/8/2N5/3BB3/8/8 w',
  'Use the knight to close the king’s route, then bring the bishops into the attack.',
  'The dark bishop checks d8. The light bishop covers e8, the knight covers c8, and your king and bishop cover rank seven.',
  [
    [
      'Ne5 Kg7',
      'Centralize the knight. From e5 it can reach g6 and control two squares on the back rank.',
    ],
    ['Ng6 Kg8', 'Take away f8 and h8. The bishops already restrict the king’s route down the board.'],
    ['Ne7+ Kf8', 'Check g8. The knight also covers c8, a square that matters in the final position.'],
    ['Bc2 Ke8', 'Move the light bishop toward g6, where it can check the king on e8.'],
    ['Bg6+ Kd8', 'Check e8 and keep it covered. Your knight on e7 is protected by the king.'],
    ['Bb6#', 'Check along b6–d8. The knight seals c8 and the other bishop seals e8.'],
  ],
);
study(
  'queen-rook',
  'Major pieces',
  'Queen against rook',
  'Advanced',
  '1k6/1r6/2K5/8/8/8/8/4Q3 w',
  'Separate the rook from its king, win it with check and finish the queen mate.',
  'The queen gives a protected check on d7. The sequence began with a quiet move that made the rook leave its king.',
  [
    [
      'Qa5 Rb1',
      'Control a7 and a8 while your king covers b7 and c7. In this line Black sends the rook away to look for checks.',
    ],
    [
      'Qd8+ Ka7',
      'Check along the back rank. Keep checking until you can attack the rook at the same time.',
    ],
    [
      'Qd4+ Ka8',
      'Check on the d4–a7 diagonal. Your king still controls b7, keeping Black away from the center.',
    ],
    ['Qh8+ Ka7', 'Change the angle. Your queen can now reach h7, where it will line up with b1.'],
    [
      'Qh7+ Kb8',
      'Check the seventh rank and attack the rook on b1 along the diagonal. This is the fork you were looking for.',
    ],
    ['Qxb1+ Kc8', 'Take the rook with check. The queen is on the same file as the black king.'],
    [
      'Qb7+ Kd8',
      'Bring the queen to a square your king protects. The check pushes Black along the back rank.',
    ],
    ['Qd7#', 'Finish beside your king. Black cannot capture the queen or escape to either side.'],
  ],
);

study(
  'reti',
  'Studies',
  'Réti’s pawn race',
  'Advanced',
  '7K/8/k1P5/7p/8/8/8/8 w',
  'Save a draw by walking toward both pawns at once. Black’s king will have to spend time capturing yours.',
  'You caught a pawn that looked too far away. Every diagonal step toward the center also threatened to help the c-pawn.',
  [
    [
      'Kg7 h4',
      'The h-pawn has a head start. Walk diagonally toward the c-pawn. You get just as close to rank one as you would by going straight down.',
    ],
    [
      'Kf6 Kb6',
      'Keep two options open. If Black keeps pushing, you can head toward e6 and help the c-pawn queen. Here the king turns to stop you.',
    ],
    [
      'Ke5 Kxc6',
      'Approach both pawns again. By taking on c6 Black spends another move away from the race on the h-file.',
    ],
    [
      'Kf4 h3',
      'The diversion worked. You can now enter the square of the h-pawn. From f4 you are three moves from h1.',
    ],
    ['Kg3 h2', 'Get in front of the pawn’s next step. If Black pushes, your king can take it.'],
    ['Kxh2', 'Take the last pawn. Only the kings remain.'],
  ],
);
study(
  'saavedra',
  'Studies',
  'Saavedra’s underpromotion',
  'Advanced',
  '8/8/1KP5/3r4/8/8/8/k7 w',
  'Escape the rook checks and choose the right promotion. A queen would allow a stalemate trick.',
  'The rook kept a2 available at the critical moment. You won the other rook, then used opposition to mate on the edge.',
  [
    [
      'c7 Rd6+',
      'Put the pawn one step from promotion. Black cannot capture it immediately, so the rook checks from the side.',
    ],
    [
      'Kb5 Rd5+',
      'Walk down the b-file. Stay off the c-file for now so the rook cannot check and then take your pawn.',
    ],
    ['Kb4 Rd4+', 'Stay on the b-file again. Each check is bringing the rook closer to the black king.'],
    [
      'Kb3 Rd3+',
      'One more step. Now you are close enough to attack the rook when you leave the b-file.',
    ],
    [
      'Kc2 Rd4',
      'Attack the rook on d3. Black retreats to d4, setting a trap against the natural queen promotion.',
    ],
    [
      'c8=R Ra4',
      'Choose a rook. A queen would allow Rc4+ and Qxc4 stalemate, because a queen on c4 covers a2. A rook on c4 would leave a2 free.',
    ],
    ['Kb3 Rb4+', 'Attack the rook on a4 while threatening Rc1 mate. Black tries a final check.'],
    [
      'Kxb4 Kb2',
      'Take the rook. The study has become a king and rook mate, with the defending king near the edge.',
    ],
    ['Rc6 Ka2', 'Cut off the c-file from a safe distance. Black has to stay on the a- and b-files.'],
    ['Kc3 Ka1', 'Move your king closer. It covers b2 and b3, keeping the black king near the corner.'],
    ['Kc2 Ka2', 'Take b1 as well. Black must move to a2, directly opposite your king.'],
    ['Ra6#', 'Check down the a-file. Your king takes b1, b2 and b3, so there is no escape.'],
  ],
);
