#!/usr/bin/env python3
"""Portal V98.10: arquivos estáticos e verificação de disponibilidade. Sem edição de dados."""
from __future__ import annotations
import argparse,json,mimetypes,socket,sys,threading,time,webbrowser
from pathlib import Path
from typing import Any
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.error import HTTPError,URLError
from urllib.parse import parse_qs,unquote,urlparse
from urllib.request import Request,urlopen
ROOT=Path(__file__).resolve().parent
CONFIG_PATH=ROOT/'portal.config.json'
if not CONFIG_PATH.exists():
    CONFIG_PATH=ROOT/'portal.config.example.json'
CONFIG=json.loads(CONFIG_PATH.read_text(encoding='utf-8'))

def health_check(target: str) -> dict[str, Any]:
    targets = CONFIG.get("healthTargets", {}) or {}
    url = str(targets.get(target) or "").strip()
    measured_at = int(time.time() * 1000)

    if not url:
        return {
            "state": "inconclusive",
            "target": target,
            "reason": "Destino nao configurado",
            "diagnostic": "Nao existe URL de verificacao configurada para este sistema.",
            "measured_at": measured_at,
        }

    parsed = urlparse(url)
    host = str(parsed.hostname or "").strip()
    scheme = str(parsed.scheme or "http").lower()
    port = int(parsed.port or (443 if scheme == "https" else 80))
    timeout = float(CONFIG.get("healthTimeoutSeconds", 4))
    dns_ms: int | None = None
    tcp_ms: int | None = None

    if not host:
        return {
            "state": "inconclusive",
            "target": target,
            "url": url,
            "reason": "URL invalida",
            "diagnostic": "O endereco configurado para o sistema nao possui um host valido.",
            "measured_at": measured_at,
        }

    try:
        dns_started = time.perf_counter()
        addresses = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
        dns_ms = max(0, round((time.perf_counter() - dns_started) * 1000))
        if not addresses:
            raise socket.gaierror("Nenhum endereco encontrado")
    except Exception as exc:
        return {
            "state": "inconclusive",
            "target": target,
            "url": url,
            "reason": "Falha DNS",
            "dns_ms": dns_ms,
            "diagnostic": f"Nao foi possivel resolver {host}: {exc}",
            "measured_at": measured_at,
        }

    try:
        tcp_started = time.perf_counter()
        with socket.create_connection((host, port), timeout=timeout):
            pass
        tcp_ms = max(0, round((time.perf_counter() - tcp_started) * 1000))
    except socket.timeout:
        return {
            "state": "inconclusive",
            "target": target,
            "url": url,
            "reason": "Timeout TCP",
            "dns_ms": dns_ms,
            "tcp_ms": tcp_ms,
            "diagnostic": f"DNS respondeu em {dns_ms} ms, mas a conexao TCP com {host}:{port} excedeu {timeout:g} s.",
            "measured_at": measured_at,
        }
    except Exception as exc:
        return {
            "state": "inconclusive",
            "target": target,
            "url": url,
            "reason": "Falha TCP",
            "dns_ms": dns_ms,
            "tcp_ms": tcp_ms,
            "diagnostic": f"DNS {dns_ms} ms; nao foi possivel conectar a {host}:{port}: {exc}",
            "measured_at": measured_at,
        }

    http_started = time.perf_counter()
    request = Request(
        url,
        headers={"User-Agent": "EngineeringPortfolioDemo/1.0"},
        method="GET",
    )

    try:
        with urlopen(request, timeout=timeout) as response:
            response.read(256)
            status = int(getattr(response, "status", 200))
        http_ms = max(0, round((time.perf_counter() - http_started) * 1000))
        if 200 <= status < 500:
            return {
                "state": "online",
                "target": target,
                "url": url,
                "dns_ms": dns_ms,
                "tcp_ms": tcp_ms,
                "http_ms": http_ms,
                "status_code": status,
                "diagnostic": f"DNS {dns_ms} ms | TCP {tcp_ms} ms | HTTP {http_ms} ms | Status HTTP {status}",
                "measured_at": measured_at,
            }
        return {
            "state": "inconclusive",
            "target": target,
            "url": url,
            "dns_ms": dns_ms,
            "tcp_ms": tcp_ms,
            "http_ms": http_ms,
            "status_code": status,
            "reason": f"HTTP {status}",
            "diagnostic": f"DNS {dns_ms} ms | TCP {tcp_ms} ms | HTTP {http_ms} ms | Status HTTP {status}",
            "measured_at": measured_at,
        }
    except HTTPError as exc:
        http_ms = max(0, round((time.perf_counter() - http_started) * 1000))
        status = int(exc.code)
        if 200 <= status < 500:
            return {
                "state": "online",
                "target": target,
                "url": url,
                "dns_ms": dns_ms,
                "tcp_ms": tcp_ms,
                "http_ms": http_ms,
                "status_code": status,
                "diagnostic": f"DNS {dns_ms} ms | TCP {tcp_ms} ms | HTTP {http_ms} ms | Status HTTP {status}",
                "measured_at": measured_at,
            }
        return {
            "state": "inconclusive",
            "target": target,
            "url": url,
            "dns_ms": dns_ms,
            "tcp_ms": tcp_ms,
            "http_ms": http_ms,
            "status_code": status,
            "reason": f"HTTP {status}",
            "diagnostic": f"DNS {dns_ms} ms | TCP {tcp_ms} ms | HTTP {http_ms} ms | Status HTTP {status}",
            "measured_at": measured_at,
        }
    except socket.timeout:
        http_ms = max(0, round((time.perf_counter() - http_started) * 1000))
        return {
            "state": "inconclusive",
            "target": target,
            "url": url,
            "dns_ms": dns_ms,
            "tcp_ms": tcp_ms,
            "http_ms": http_ms,
            "reason": "Timeout HTTP",
            "diagnostic": f"DNS {dns_ms} ms | TCP {tcp_ms} ms | HTTP excedeu {timeout:g} s.",
            "measured_at": measured_at,
        }
    except URLError as exc:
        http_ms = max(0, round((time.perf_counter() - http_started) * 1000))
        return {
            "state": "inconclusive",
            "target": target,
            "url": url,
            "dns_ms": dns_ms,
            "tcp_ms": tcp_ms,
            "http_ms": http_ms,
            "reason": "Falha HTTP",
            "diagnostic": f"DNS {dns_ms} ms | TCP {tcp_ms} ms | a camada HTTP nao concluiu: {getattr(exc, 'reason', exc)}",
            "measured_at": measured_at,
        }
    except Exception as exc:
        http_ms = max(0, round((time.perf_counter() - http_started) * 1000))
        return {
            "state": "inconclusive",
            "target": target,
            "url": url,
            "dns_ms": dns_ms,
            "tcp_ms": tcp_ms,
            "http_ms": http_ms,
            "reason": "Falha HTTP",
            "diagnostic": f"DNS {dns_ms} ms | TCP {tcp_ms} ms | erro HTTP: {exc}",
            "measured_at": measured_at,
        }


class PortalHandler(BaseHTTPRequestHandler):
    server_version="EngineeringPortfolioDemo/1.0"
    def send_json(self,status,payload):
        data=json.dumps(payload,ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type','application/json; charset=utf-8')
        self.send_header('Content-Length',str(len(data)))
        self.send_header('Cache-Control','no-store')
        self.end_headers()
        self.wfile.write(data)
    def do_GET(self):
        parsed=urlparse(self.path)
        if parsed.path=='/api/health':
            return self.send_json(200,health_check((parse_qs(parsed.query).get('target') or [''])[0]))
        if parsed.path=='/api/runtime':
            return self.send_json(200,{'portalVersion':'98.10.0','mode':'local-search','readOnly':True})
        if parsed.path.startswith('/api/'):
            return self.send_json(404,{'error':'Rota não encontrada'})
        self.serve_static(parsed.path)
    def do_POST(self):
        self.send_json(405,{'error':'Portal somente para consulta. Dados atualizados a partir do Excel.'})
    def serve_static(self, request_path: str) -> None:
        clean = unquote(request_path or "/")
        if clean == "/":
            clean = "/index.html"
        relative = clean.lstrip("/").replace("\\", "/")
        if relative.startswith("mes/data/backups/") or relative.endswith(".tmp"):
            self.send_error(HTTPStatus.FORBIDDEN);return
        candidate = (ROOT / relative).resolve()
        try:
            resolved_relative = candidate.relative_to(ROOT)
        except ValueError:
            self.send_error(HTTPStatus.FORBIDDEN)
            return
        # A raiz pode conter arquivos locais que nunca devem ser servidos por HTTP.
        private_names = {"portal.config.json", "portal.config.local.json"}
        private_suffixes = {".pem", ".key", ".p12", ".pfx", ".sqlite", ".sqlite3", ".db", ".log", ".tmp"}
        for path in (Path(relative), resolved_relative):
            parts = tuple(part.casefold() for part in path.parts)
            if (
                any(part.startswith(".") or part == "backups" for part in parts)
                or path.name.casefold() in private_names
                or path.suffix.casefold() in private_suffixes
            ):
                self.send_error(HTTPStatus.FORBIDDEN)
                return
        if candidate.is_relative_to((ROOT / "mes/data/backups").resolve()):
            self.send_error(404)
            return
        if not candidate.is_file():
            self.send_error(HTTPStatus.NOT_FOUND, "File not found")
            return
        content_type, _ = mimetypes.guess_type(str(candidate))
        if not content_type:
            content_type = "application/octet-stream"
        try:
            data = candidate.read_bytes()
        except OSError:
            self.send_error(HTTPStatus.INTERNAL_SERVER_ERROR)
            return
        self.send_response(HTTPStatus.OK)
        if content_type.startswith("text/") or content_type in {"application/javascript", "application/json"}:
            content_type += "; charset=utf-8"
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "same-origin")
        if candidate.suffix.lower() in {".html", ".js", ".css", ".json"}:
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
            self.send_header("Pragma", "no-cache")
            self.send_header("Expires", "0")
        else:
            self.send_header("Cache-Control", "public, max-age=3600")
        self.end_headers()
        self.wfile.write(data)


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--bind',default='127.0.0.1')
    parser.add_argument('--port',type=int,default=8000)
    parser.add_argument('--display-ip',default='127.0.0.1')
    parser.add_argument('--open-browser',action='store_true')
    parser.add_argument('--cache-token',default='')
    args=parser.parse_args()
    try:
        with ThreadingHTTPServer((args.bind,args.port),PortalHandler) as server:
            server.daemon_threads=True
            print(f'Portal de Engenharia - http://{args.display_ip}:{args.port}/ - consulta local',flush=True)
            if args.open_browser:
                threading.Timer(.55,lambda:webbrowser.open(f'http://127.0.0.1:{args.port}/?fresh={args.cache_token or int(time.time())}')).start()
            server.serve_forever()
    except KeyboardInterrupt: pass
    except OSError as exc:
        print(f'Não foi possível iniciar o servidor: {exc}');return 1
    return 0
if __name__=='__main__':raise SystemExit(main())
