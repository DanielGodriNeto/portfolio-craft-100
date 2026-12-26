import functools
import http.server
import sys

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8890
directory = sys.argv[2] if len(sys.argv) > 2 else "."

handler = functools.partial(NoCacheHandler, directory=directory)
server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
print(f"Serving {directory} on http://127.0.0.1:{port}/ (no-store)", flush=True)
server.serve_forever()
