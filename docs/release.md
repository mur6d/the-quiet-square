# Release and hosting notes

## Local use

Extract the full ZIP before opening index.html. For a local installation on Windows, run start-chess-trainer.bat with Python 3 installed. The server binds only to 127.0.0.1. The desktop launcher stores its chosen port in a local file, which is excluded from Git.

## GitHub Pages

The folder containing index.html is the repository root. It includes .nojekyll, a GitHub issue template and a workflow for verifying the chess data, offline files and engine. The workflow runs checks only.

1. Use the project files at the repository root, including the hidden files. Exclude private games, exported backups, local server state and old builds.
2. When ready to publish, enable Pages under repository Settings. Choose **Deploy from a branch**, your intended branch and **/(root)**. See [GitHub’s publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
3. Open the HTTPS project link GitHub generates. Test **Study as White**, **Play from here**, **Repertoire** and an offline reload. Put the working URL in the repository About field and at the top of the README.
4. Enable Issues if you want visitors to submit feedback directly. On standard github.io project URLs the app derives the repository from the host and the first path component. For a custom domain, set the project URL in projectURL() in common.js and rebuild the offline manifest. A local copy always offers a text file and clipboard draft.

The app has no remote account service. GitHub Pages projects under the same hostname share browser storage. Use a dedicated origin if you host multiple variants with different study records.

## v16 beta changes

- Home restores the last opening, including a Stockfish continuation. Standalone play is in play.html.
- The catalog has distinct Nimzo-Indian Classical and Rubinstein lines, separate Caro-Kann Tartakower and Two Knights entries, and Pirc Kholmov and Byrne lessons. Older bookmarks move to their matching lessons.
- If a line’s moves changed, a saved personal copy retains its own moves, notes and previous review history. For corrected library lines without a saved copy, previous sessions are retained and a new recall is due. Existing duplicate Nimzo-Indian histories are merged into Rubinstein.
- On phones the current move and branch choices appear directly below the board. History navigation brings the reviewed position back into view.
- Reports stay local until you share them. Review the description before posting it publicly.

## Releasing a new version

After editing app assets, run the commands in the [development instructions](../README.md#development). Rebuild the offline manifest before running its check. Publish the corresponding sources, credits and license alongside each binary download. Include [the exact Stockfish.js source revision](https://github.com/nmrugg/stockfish.js/tree/602fd7e1a571a2be71f242942db90483731f2a1f) and [third-party notices](../THIRD_PARTY.md).

Legal-move validation does not prove that every example is optimal. The engine is time limited. Test new content from both colors, plus narrow phone screens, browser storage and offline reloads.
