# UYAN'ı açar: küçük yerel sunucu + Chrome penceresi. Pencere kapanınca sunucu da kapanır.
import http.server, os, socket, subprocess, sys, tempfile, threading, webbrowser
KOK = os.path.dirname(os.path.abspath(__file__))
class S(http.server.SimpleHTTPRequestHandler):
    extensions_map = {'': 'application/octet-stream', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.wasm': 'application/wasm'}
    def __init__(s, *a, **k): super().__init__(*a, directory=KOK, **k)
    def log_message(s, *a): pass
    def end_headers(s): s.send_header('Cache-Control', 'no-cache'); super().end_headers()
with socket.socket() as q: q.bind(('127.0.0.1', 0)); port = q.getsockname()[1]
srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), S); threading.Thread(target=srv.serve_forever, daemon=True).start()
adres = f'http://127.0.0.1:{port}/' + (sys.argv[1] if len(sys.argv) > 1 else '')
yol = next((p for p in (os.path.expandvars(x) for x in (r'%ProgramFiles%\Google\Chrome\Application\chrome.exe', r'%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe', r'%LocalAppData%\Google\Chrome\Application\chrome.exe', r'%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe')) if os.path.exists(p)), None)
if yol: subprocess.run([yol, f'--app={adres}', '--user-data-dir=' + os.path.join(tempfile.gettempdir(), 'uyan-tarayici'), '--no-first-run', '--no-default-browser-check', '--autoplay-policy=no-user-gesture-required', '--force_high_performance_gpu', '--start-maximized', '--disable-backgrounding-occluded-windows', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', *os.environ.get('UYAN_EK', '').split()])
else: webbrowser.open(adres); input('Kapatmak için Enter')
