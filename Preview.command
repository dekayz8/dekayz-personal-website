#!/bin/zsh
cd "${0:A:h}" || exit 1
python3 - <<'PY'
import http.server, webbrowser
with http.server.ThreadingHTTPServer(("127.0.0.1",0),http.server.SimpleHTTPRequestHandler) as server:
    url=f"http://127.0.0.1:{server.server_port}/"
    print("Preview at",url,"— press Control-C to stop.")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
PY
