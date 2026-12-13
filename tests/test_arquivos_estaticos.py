"""Testes de acesso estático usando arquivos sintéticos e sem abrir porta de rede."""
import ast
import io
import mimetypes
import tempfile
import unittest
from http import HTTPStatus
from pathlib import Path
from urllib.parse import unquote


def carregar_serve_static(root):
    source = Path(__file__).resolve().parents[1] / "portal_server.py"
    arvore = ast.parse(source.read_text(encoding="utf-8-sig"))
    classe = next(n for n in arvore.body if isinstance(n, ast.ClassDef) and n.name == "PortalHandler")
    metodo = next(n for n in classe.body if isinstance(n, ast.FunctionDef) and n.name == "serve_static")
    scope = {"ROOT": root, "Path": Path, "HTTPStatus": HTTPStatus, "unquote": unquote, "mimetypes": mimetypes}
    exec(compile(ast.Module(body=[metodo], type_ignores=[]), str(source), "exec"), scope)
    return scope["serve_static"]


class Resposta:
    def __init__(self):
        self.status = None
        self.wfile = io.BytesIO()

    def send_error(self, status, *args):
        self.status = status

    def send_response(self, status):
        self.status = status

    def send_header(self, *args):
        pass

    def end_headers(self):
        pass


class TestArquivosEstaticos(unittest.TestCase):
    def test_bloqueia_arquivos_privados_e_permite_interface(self):
        with tempfile.TemporaryDirectory() as pasta:
            root = Path(pasta).resolve()
            privados = [".env", ".git/config", "portal.config.json", "portal.config.local.json",
                        "dados/local.sqlite3", "chaves/teste.pem", "mes/data/backups/teste.json"]
            for nome in privados + ["index.html", "style.css", "portal.config.example.json"]:
                arquivo = root / nome
                arquivo.parent.mkdir(parents=True, exist_ok=True)
                arquivo.write_text("exemplo", encoding="utf-8")
            servir = carregar_serve_static(root)
            for nome in privados:
                with self.subTest(nome=nome):
                    resposta = Resposta()
                    servir(resposta, "/" + nome)
                    self.assertIn(resposta.status, (HTTPStatus.FORBIDDEN, HTTPStatus.NOT_FOUND))
                    self.assertEqual(resposta.wfile.getvalue(), b"")
            for nome in ("/", "/style.css", "/portal.config.example.json"):
                with self.subTest(nome=nome):
                    resposta = Resposta()
                    servir(resposta, nome)
                    self.assertEqual(resposta.status, HTTPStatus.OK)
                    self.assertEqual(resposta.wfile.getvalue(), b"exemplo")


if __name__ == "__main__":
    unittest.main()
