"""Serve local modules on systems that map .mjs to plain text."""
import http.server
import mimetypes
from pathlib import Path
from functools import partial

if __name__ == '__main__':
    mimetypes.add_type('text/javascript', '.mjs')
    handler = partial(http.server.SimpleHTTPRequestHandler, directory=str(Path(__file__).resolve().parent))
    with http.server.ThreadingHTTPServer(('127.0.0.1', 8000), handler) as server:
        print('Open http://127.0.0.1:8000/', flush=True)
        server.serve_forever()
