import functools
import http.server
import sys

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8890
directory = sys.argv[2] if len(sys.argv) > 2 else "."

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=directory)
server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
print(f"Serving {directory} on http://127.0.0.1:{port}/", flush=True)
server.serve_forever()
