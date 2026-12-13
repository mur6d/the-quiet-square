[![The Quiet Square — chess openings, middlegame plans and endgames](docs/banner.png)](https://mur6d.github.io/the-quiet-square/)

<p align="center">
  <a href="https://mur6d.github.io/the-quiet-square/"><img src="docs/play.svg" alt="Play Online" width="150"></a>
  &nbsp;
  <a href="https://github.com/mur6d/the-quiet-square/archive/refs/tags/v16.0.0-beta.1.zip"><img src="docs/download.svg" alt="Download ZIP" width="150"></a>
</p>

<p align="center">
  <a href="https://github.com/mur6d/the-quiet-square/releases/tag/v16.0.0-beta.1"><img src="docs/version.svg" alt="Version v16 beta"></a>
  <a href="LICENSE"><img src="docs/license.svg" alt="License GPL-3.0"></a>
  <a href="#installation-and-saves"><img src="docs/offline.svg" alt="Offline ready"></a>
</p>

**The Quiet Square** is a free chess trainer that lets you keep playing when the opening lesson ends. Learn a variation as White or Black, recall it without hints, then try your middlegame plan against Stockfish. No account or ads.

**30 opening families** · **101 lines** including three mating traps · **22 guided endgames**

## Start playing

1. [Open the trainer](https://mur6d.github.io/the-quiet-square/) or jump straight into the [Evans Gambit as White](https://mur6d.github.io/the-quiet-square/trainer.html?family=0&line=1&side=w).
2. Follow the arrows. Open **Middlegame plan** to compare both sides’ goals and see the key square.
3. Choose **Play from here** to face Stockfish. You can preview up to three continuations and save your favorite as a repertoire branch.

![Home with the Evans Gambit, review progress and training modes](docs/home.png)

The app includes the engine, pieces, fonts and lessons. You can use the extracted copy without a server or an internet connection. The hosted version caches the app on first load.

## Installation and saves

[Download v16 beta](https://github.com/mur6d/the-quiet-square/archive/refs/tags/v16.0.0-beta.1.zip), extract the ZIP and open **index.html** inside the extracted folder in a recent browser. No build step is needed. Stockfish needs WebAssembly and web workers. The same ZIP is listed as **Source code (zip)** on the [GitHub release](https://github.com/mur6d/the-quiet-square/releases/tag/v16.0.0-beta.1).

On Windows, **start-chess-trainer.bat** starts a local server with Python 3. Use this option for installation as a web app and offline caching. The launcher looks for an existing Studio server first. It uses port 8766 when available, then 8767 or another available local port. Browser storage depends on the address and browser profile. Use the same address to keep your saved lines, board choices and memory reviews. A direct file and a local server may use separate storage.

Your data stays in this browser. There is no account or cloud sync. Use **Repertoire → Backup** before changing browsers or clearing site storage. Backups cover saved repertoire entries and their reviews. Unsaved lines, general preferences, starred bookmarks, Home resume state and endgame progress stay local.

## Home and progress

**Continue learning** restores your last opening session, including a middlegame played from that opening. You can move through history and preview suggestions without overwriting the live position.

- **Accuracy** measures the share of moves you found on the first try without a hint in completed recall sessions since v16. Repeated mistakes on the same move count once.
- **Mastered** counts lines with three consecutive clean recalls. White and Black count separately.
- **Next reviews** combines library and personal lines without counting identical lines twice. The interval grows from 1 to 3, 7 and 14 days. A mistake or hint brings a line back in a day.

## Endgames

- Choose a lesson. On smaller screens use **Browse endgames**. You always play the side at the bottom unless you flip the board.
- Follow the arrow by clicking or dragging. Read the reason beside the move. The other side follows an illustrative response. Other legal moves can work too. **Try … vs bot** lets you see how an alternative plays out.
- **Watch** plays the example. Pause to take over. **Recall** starts again with the move and arrow hidden. Use **Hint** when you need help.
- **Play vs bot** hands the current position to Stockfish. Select a played move to review it or practice from an earlier position. **Retry bot** returns to the point where live play started.
- The 22 worked examples finish in checkmate, a draw or a safe promotion. A promotion completes a lesson, not the game. Choose **Play from here** to finish it. Optional result popups are in Settings.

## Personal repertoire

Choose White or Black in Openings and select **Add to repertoire**. Stars remain simple bookmarks. Open **Repertoire** for your saved lines, notes and review schedule. To create a line, use **New line** and play both sides or paste a single standard-start PGN. Step back to an earlier move and try a different continuation to save a new branch alongside the original. The reply buttons show the next moves you have saved from that move order. To stop a line earlier, select a move, choose **Trim to here** and save the shorter line.

**Study** follows one line. **Recall** hides answers until completion and schedules future reviews. **Train branches** combines your repertoire for the selected side. **Play this position** starts a bot game at the selected move. Lines are private to this browser and origin. **Export PGN** downloads the selected line and its note.

Choose **Backup** beside the Repertoire heading to download a JSON file containing both colors, notes and review schedules. On smaller screens, use the up and down arrows beside the heading. To move your repertoire, open the same menu in the other browser and choose **Choose backup to restore**. Existing lines and their notes are kept. A backup contains saved lines only, so save your current draft first.

## Opening analysis

![Stockfish suggests three continuations after the Evans Gambit](docs/stockfish.png)

The Stockfish panel shows up to three distinct continuations calculated locally for the side to move. Scores favor White when positive. During live practice, the panel clears while the bot thinks. Once it replies, the highlighted move in each line is your candidate move. A number followed by an ellipsis marks a Black move. Select a move to preview a sequence. Step through it using the arrows, save the branch through the previewed move, play against Stockfish or return to the original position. The eye button toggles analysis, and recall keeps the suggestions hidden until the line is complete. A guided line can differ from the engine's top choices.

Open **Plan** from the library or **Middlegame plan** in the trainer to see the final position with its key square highlighted. These notes describe each side's goals at the indicated point. A custom extension can show the plan for its last matching library line. For a custom line with no match, use your notes and the live engine.

## Openings and practice

Select a side, a family and a variation. **Study line** follows the selected variation. **Train family** allows branches. In Memory, choose a variation and play from recall. Reviews are tracked separately for each side.

Choose **Play from here** after completing a live line or choose **Play this position** in the library. Clicking a move in the preview sets the starting position. Checkmating traps are already over. Select an earlier move to try a different continuation.

## Play

**New game** offers the bot or a local two-player game. Timed games start after the first move. The board supports castling, en passant and all four promotions. Use arrow keys in history or the controls below it to review the board. Undo returns to your last decision against the bot. The clock continues while reviewing a timed game.

The optional bar shows Stockfish’s estimate from White’s perspective during live play. Positive values favor White. M indicates a predicted mate. The three bot settings vary the search and playing strength. The engine is time-limited, not a tablebase. The app automatically ends games at threefold repetition and the fifty-move threshold.

## Report a correction

Use the speech bubble in the top bar. Copy or download the draft. On the project’s GitHub Pages site you can also open it in GitHub Issues for review. Nothing is posted automatically. For chess corrections, please include the side, variation, move number, suggested improvement and a source if available.

## Development

The browser app is plain HTML, CSS and JavaScript. No package installation or bundling is required. With Node 20 or later and Python 3.9 or later, run these checks from the project root.

```sh
node tools/check.cjs
node tools/cache.cjs --check
python tools/stockfish.py
```

The first check replays the library, checks the plans and catches duplicate lines. The second verifies the offline manifest. Run `node tools/cache.cjs` after changing app assets. The last check verifies the bundled engine. See [release and hosting notes](docs/release.md).

## Study references

Opening names and move orders were checked against the [Lichess opening collection](https://github.com/lichess-org/chess-openings). These are illustrative continuations, including some deliberately poor replies in the traps. Other legal moves can also be strong.

The annotations are written for these examples. Some of the standard lines and positions were checked against these references.

- [Lucena bridge](https://en.wikipedia.org/wiki/Lucena_position) and [Philidor defense](https://en.wikipedia.org/wiki/Philidor_position)
- [Bishop and knight mate](https://en.wikipedia.org/wiki/Bishop_and_knight_checkmate)
- [Réti’s pawn study](https://datafield.dev/chess-analytics/part-03/chapter-15/) and [Saavedra’s rook underpromotion](https://chessvg.com/endgames/saavedra-position)

## License and included components

Original project code and lesson text are distributed under [GNU GPL version 3](LICENSE). Third-party components retain their own terms. See [attribution, hashes and reproduction instructions](THIRD_PARTY.md) and the [corresponding Stockfish.js source](https://github.com/nmrugg/stockfish.js/tree/602fd7e1a571a2be71f242942db90483731f2a1f).

- Stockfish.js 17.1.0, lite single-threaded build, GPLv3. See vendor/stockfish-Copying.txt, vendor/stockfish-AUTHORS and vendor/stockfish-README.md. [Upstream project and build source](https://github.com/nmrugg/stockfish.js) and [package](https://www.npmjs.com/package/stockfish/v/17.1.0). The file vendor/engine.js packages the upstream loader and WebAssembly as data. The local engine adapter provides wasmBinary to the worker so file opening works offline.
- chess.js 1.4.0, with the CommonJS build wrapped for a browser. See vendor/chess-LICENSE.txt.
- DM Sans, DM Mono and Newsreader from Fontsource, and Lucide icons. Licenses are in vendor/.
- Chess artwork and credits are in assets/pieces/README.md and the accompanying license files.
