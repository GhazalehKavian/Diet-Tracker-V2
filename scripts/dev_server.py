"""Zero-cache local development server for Diet Tracker V2 (no external packages)."""

from __future__ import annotations

import functools
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

SRC_DIR = Path(__file__).resolve().parent.parent / "src"


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


def main() -> None:
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8120
    handler = functools.partial(NoCacheHandler, directory=str(SRC_DIR))
    server = ThreadingHTTPServer(("127.0.0.1", port), handler)
    print(f"Serving {SRC_DIR} on http://localhost:{port} with no-store cache headers")
    server.serve_forever()


if __name__ == "__main__":
    main()
