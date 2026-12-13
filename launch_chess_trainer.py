from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import urlopen
import os
import re
import webbrowser

APP_DIR = Path(__file__).resolve().parent
PORT_FILE = APP_DIR / ".quiet-square-port"
PREFERRED_PORT = 8766
os.chdir(APP_DIR)
cache_text = (APP_DIR / "service-worker.js").read_text(encoding="utf-8")
expected_cache = re.search(r"CACHE='([^']+)'", cache_text).group(1)


class StudioServer(ThreadingHTTPServer):
    # The offline install can open several connections while another tab loads.
    request_queue_size = 96


class StudioHandler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_request(self, code="-", size="-"):
        if isinstance(code, int) and code >= 400:
            super().log_request(code, size)


def serves_this_build(port):
    try:
        with urlopen(f"http://127.0.0.1:{port}/service-worker.js", timeout=0.7) as response:
            return expected_cache in response.read().decode("utf-8", errors="replace")
    except Exception:
        return False


candidates = []
try:
    saved_port = int(PORT_FILE.read_text(encoding="ascii").strip())
    if 1024 <= saved_port <= 65535:
        candidates.append(saved_port)
except (OSError, ValueError):
    pass
candidates.extend([PREFERRED_PORT, 8767, 0])

server = None
for candidate in dict.fromkeys(candidates):
    try:
        server = StudioServer(("127.0.0.1", candidate), StudioHandler)
        port = server.server_address[1]
        break
    except OSError:
        if candidate and serves_this_build(candidate):
            port = candidate
            break
else:
    raise RuntimeError("Could not start the local chess trainer server.")
PORT_FILE.write_text(str(port), encoding="ascii")

url = f"http://127.0.0.1:{port}/studio-start.html"
if os.environ.get("CHESS_TRAINER_NO_OPEN") != "1":
    webbrowser.open_new_tab(url)
if server is not None:
    server.serve_forever()
