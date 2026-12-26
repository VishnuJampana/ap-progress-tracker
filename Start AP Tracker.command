#!/bin/bash
# Double-click to start the site. Close this window or press Ctrl+C to stop it.
cd "$(dirname "$0")" || exit 1
(sleep 2; open "http://127.0.0.1:8000") &
python3 server.py
