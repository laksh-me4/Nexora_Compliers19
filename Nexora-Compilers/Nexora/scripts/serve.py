"""Serve the standalone Nexora build, including client-side product routes."""

from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
from urllib.parse import urlsplit


class StorefrontHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        path = urlsplit(self.path).path
        if re.fullmatch(r"/products/[^/]+/?", path):
            self.path = "/index.html"
        return super().send_head()


if __name__ == "__main__":
    parser = ArgumentParser()
    parser.add_argument("--port", type=int, default=3000)
    args = parser.parse_args()
    dist = Path(__file__).resolve().parents[1] / "dist"
    handler = partial(StorefrontHandler, directory=str(dist))
    with ThreadingHTTPServer(("0.0.0.0", args.port), handler) as server:
        server.serve_forever()
