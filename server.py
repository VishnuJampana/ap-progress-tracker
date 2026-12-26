"""AP Progress Tracker: small local server. No installs needed (Python 3.8+).

Run:  python server.py      then open http://127.0.0.1:8000
"""
import json
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "data" / "projects.json"


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map,
                      ".js": "text/javascript", ".css": "text/css", ".json": "application/json"}

    def do_GET(self):
        path = urlparse(self.path).path
        if not path.startswith("/api/"):
            return super().do_GET()
        try:
            db = json.loads(DATA.read_text(encoding="utf-8"))  # re-read so edits show on refresh
        except (OSError, ValueError) as err:
            return self.send_json({"error": f"Could not read data file: {err}"}, 500)
        if path == "/api/summary":
            return self.send_json(db["summary"])
        if path == "/api/projects":
            return self.send_json(db["projects"])
        if path.startswith("/api/projects/"):
            wanted = path.rsplit("/", 1)[-1]
            for project in db["projects"]:
                if project["id"] == wanted:
                    return self.send_json(project)
        return self.send_json({"error": "Not found"}, 404)

    def send_json(self, body, status=200):
        raw = json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    handler = partial(Handler, directory=str(ROOT / "static"))
    print(f"Open http://127.0.0.1:{port}  (Ctrl+C to stop)")
    try:
        ThreadingHTTPServer(("127.0.0.1", port), handler).serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
