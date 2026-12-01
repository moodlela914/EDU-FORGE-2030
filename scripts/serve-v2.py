from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parents[1])
class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if path.startswith('/EDU-FORGE-2030/'):
            path='/docs/'+path[len('/EDU-FORGE-2030/'):]
        return super().translate_path(path)
ThreadingHTTPServer(('127.0.0.1',8766),Handler).serve_forever()
