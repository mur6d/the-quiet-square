# Third-party software and artwork

The Quiet Square ships these components locally. Their own licenses and notices accompany the files.

## Stockfish.js 17.1.0

**[Corresponding source code for the bundled engine](https://github.com/nmrugg/stockfish.js/tree/602fd7e1a571a2be71f242942db90483731f2a1f)** · [Download that source as ZIP](https://github.com/nmrugg/stockfish.js/archive/602fd7e1a571a2be71f242942db90483731f2a1f.zip) · [GNU GPL version 3](vendor/stockfish-Copying.txt)

The lite single-threaded browser build is by Nathan Rugg for Chess.com, LLC, © 2025. It builds on [Stockfish](https://github.com/official-stockfish/Stockfish) by Tord Romstad, Marco Costalba, Joona Kiiski, Gary Linscott and the [Stockfish contributors](vendor/stockfish-AUTHORS). Linmiao Xu (linrock) supplied the evaluation network `nn-9067e33176e8.nnue`. See the [upstream README](vendor/stockfish-README.md).

The [npm release archive](https://registry.npmjs.org/stockfish/-/stockfish-17.1.0.tgz) contains the exact loader and WebAssembly used here. In [vendor/engine.js](vendor/engine.js), the loader is stored as a JSON string and the WebAssembly as base64. Both decode to the original files under `package/src/`.

| Original file | SHA-256 |
| --- | --- |
| `stockfish-17.1-lite-single-03e3232.js` | `1c8265e52fdaef797684b4979b42c5dcfe0350df3e11a87e48e4ec5f86e0ca5c` |
| `stockfish-17.1-lite-single-03e3232.wasm` | `7ca31bedd166148931a1cc84dbd8dd9cf001744e9994caf23a3c6ff4988d7086` |

The local [worker adapter](engine.js) decodes the embedded bytes in a Web Worker. Before starting the worker, it inserts `wasmBinary:self.engineBytes` into the loader's options so the engine also works when the app is opened from disk. The public source for this integration is included in the app. The WebAssembly is unchanged.

### Verify or reproduce the offline bundle

Use Python 3.9 or newer from the directory containing `index.html`. The first command works offline. It decodes both files, checks their hashes and verifies that repackaging them gives the shipped file byte for byte.

```sh
python tools/stockfish.py
```

To compare with the npm release, download the archive linked above or use the first command below. The second command checks the archive's SHA-512 integrity, reads the two release files and compares the bundled notices. The final command regenerates `vendor/engine.js` if needed. The script only writes the verified bundle when given `--write`.

```sh
npm pack stockfish@17.1.0 --ignore-scripts
python tools/stockfish.py --package stockfish-17.1.0.tgz
python tools/stockfish.py --package stockfish-17.1.0.tgz --write
```

To compile the engine independently, use the pinned source above and the [upstream build script](https://github.com/nmrugg/stockfish.js/blob/602fd7e1a571a2be71f242942db90483731f2a1f/build.js). The project specifies Emscripten 3.1.7. With Node.js, Make and that toolchain available, run `node build.js --all --only-lite-single` from the upstream source directory. The verification hashes above refer to the published npm binaries. An independent compiler build may differ.

## Chess rules, interface and fonts

| Component | Use and attribution | License in this distribution |
| --- | --- | --- |
| [chess.js 1.4.0](https://www.npmjs.com/package/chess.js/v/1.4.0) | Jeff Hlywa, © 2025. [vendor/chess.js](vendor/chess.js) wraps the CommonJS release to expose `window.Chess`. | [BSD-2-Clause](vendor/chess-LICENSE.txt) |
| [Lucide Static 1.91.0](https://www.npmjs.com/package/lucide-static/v/1.91.0) | Lucide Icons and Contributors. Some icons derive from Feather by Cole Bemis. [icons.js](icons.js) uses the SVG geometry with a shared renderer. The `house` and `feedback` paths were drawn for this app. | [ISC and MIT notices](vendor/lucide-LICENSE.txt) |
| [DM Sans 5.3.1](https://www.npmjs.com/package/@fontsource-variable/dm-sans/v/5.3.1) | DM Sans Project Authors. Fontsource Latin variable-weight subset. | [SIL OFL 1.1](vendor/dm-sans-LICENSE.txt) |
| [DM Mono 5.3.1](https://www.npmjs.com/package/@fontsource/dm-mono/v/5.3.1) | DM Mono Project Authors. Fontsource Latin regular subset. | [SIL OFL 1.1](vendor/dm-mono-LICENSE.txt) |
| [Newsreader 5.3.1](https://www.npmjs.com/package/@fontsource-variable/newsreader/v/5.3.1) | Newsreader Project Authors. Fontsource Latin variable-weight subset. | [SIL OFL 1.1](vendor/newsreader-LICENSE.txt) |

## Chess pieces

The local [piece set credits](assets/pieces/README.md) identify the authors, source and license of every SVG set. The knight in the navigation bar and the board illustrations in the README banner and social preview use Colin M. L. Burnett's pieces. The original SVGs are included in [assets/pieces/cburnett](assets/pieces/cburnett). The [banner source](tools/brand.html) includes the layout for both images.
