"""Verify the offline engine, or reproduce it from stockfish@17.1.0. Python 3.9+."""

import argparse
import base64
import hashlib
import json
from pathlib import Path
import tarfile


VENDOR = Path(__file__).resolve().parents[1] / "vendor"
BUNDLE = VENDOR / "engine.js"
STEM = "package/src/stockfish-17.1-lite-single-03e3232"
PACKAGE_SHA512 = "LvxdOzngaMjwdDKkZML4riABX9EWUkIE2ZJUsNvR2yFnM4WLiM6ggEXcBY8v53dK7uAfbxdJFcBiKTIQyGg6Zg=="
HASHES = {
    "loader": "1c8265e52fdaef797684b4979b42c5dcfe0350df3e11a87e48e4ec5f86e0ca5c",
    "wasm": "7ca31bedd166148931a1cc84dbd8dd9cf001744e9994caf23a3c6ff4988d7086",
    "engine.js": "e079c5264a5de10bc69458d58986c7b53b6a72ca1248bcaf92f6441aaa5dbd15",
}
NOTICES = {
    "package/README.md": "stockfish-README.md",
    "package/AUTHORS": "stockfish-AUTHORS",
    "package/Copying.txt": "stockfish-Copying.txt",
}


def check(name, data):
    digest = hashlib.sha256(data).hexdigest()
    if digest != HASHES[name]:
        raise ValueError(f"Unexpected {name} SHA-256: {digest}")
    print(f"OK  {name:10}  {digest}")


def unpack(package):
    """Read five known members without running npm scripts or extracting files."""
    wanted = {STEM + ".js", STEM + ".wasm", *NOTICES}
    files = {}
    with package.open("rb") as stream:
        sha = hashlib.sha512()
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            sha.update(block)
        if base64.b64encode(sha.digest()).decode("ascii") != PACKAGE_SHA512:
            raise ValueError("Expected the original stockfish-17.1.0.tgz from npm.")
        stream.seek(0)
        with tarfile.open(fileobj=stream, mode="r|gz") as tar:
            for member in tar:
                if member.name in wanted and member.isfile():
                    files[member.name] = tar.extractfile(member).read()
    if wanted != files.keys():
        raise ValueError("The release archive is missing required files.")
    for name, local in NOTICES.items():
        # Git can normalize line endings in plain-text notices.
        if (VENDOR / local).read_bytes().replace(b"\r\n", b"\n") != files[name].replace(b"\r\n", b"\n"):
            raise ValueError(f"Bundled notice {local} differs from the release.")
    print("OK  npm archive and upstream notices")
    return files[STEM + ".js"], files[STEM + ".wasm"]


def parse_bundle():
    """Read the JSON arguments without executing any JavaScript."""
    payload = BUNDLE.read_bytes()
    start = b"window.startFish("
    if not payload.startswith(start) or not payload.endswith(b");"):
        raise ValueError("Unexpected engine.js wrapper.")
    loader, encoded = json.loads(b"[" + payload[len(start):-2] + b"]")
    if not isinstance(loader, str) or not isinstance(encoded, str):
        raise ValueError("Expected two string arguments.")
    return loader.encode("utf-8"), base64.b64decode(encoded, validate=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--package", type=Path, help="Path to stockfish-17.1.0.tgz")
    parser.add_argument("--write", action="store_true", help="Recreate vendor/engine.js from --package")
    args = parser.parse_args()
    if args.write and not args.package:
        parser.error("--write requires --package")
    try:
        loader, wasm = unpack(args.package) if args.package else parse_bundle()
        check("loader", loader)
        check("wasm", wasm)
        params = json.dumps([loader.decode("utf-8"), base64.b64encode(wasm).decode("ascii")])
        rebuilt = b"window.startFish(" + params[1:-1].encode("ascii") + b");"
        check("engine.js", rebuilt)
        if args.write:
            BUNDLE.write_bytes(rebuilt)
        if BUNDLE.read_bytes() != rebuilt:
            raise ValueError("vendor/engine.js differs from the verified bundle.")
    except (OSError, ValueError, tarfile.TarError) as error:
        parser.error(str(error))
    print("OK  vendor/engine.js matches Stockfish.js 17.1.0 lite single-threaded.")


if __name__ == "__main__":
    main()
