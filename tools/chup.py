#!/usr/bin/env python3
"""Chụp một đề trên web để soát: python3 tools/chup.py <tên> [thứ tự từ 0] [-o anh.png]"""
import argparse, functools, http.server, pathlib, threading
from playwright.sync_api import sync_playwright

a = argparse.ArgumentParser(description=__doc__)
a.add_argument('name'); a.add_argument('index', nargs='?', default=0, type=int); a.add_argument('-o', default='de.png')
a = a.parse_args()

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_): pass

root = str(pathlib.Path(__file__).resolve().parent.parent)
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=root))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch()
    g = b.new_page(viewport={'width': 1100, 'height': 1200})
    g.goto(f'http://127.0.0.1:{srv.server_port}/dethi.html#/de/{a.name}/{a.index}')
    g.wait_for_selector('.giay, .loi'); g.wait_for_load_state('networkidle')
    g.screenshot(path=a.o, full_page=True)
    b.close()
print(a.o)
