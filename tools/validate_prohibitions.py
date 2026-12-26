import argparse
import re
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")

FONT_SIZE_PX_RE = re.compile(r"font-size\s*:\s*(\d+(?:\.\d+)?)px", re.IGNORECASE)
IMG_TAG_RE = re.compile(r"<img\b([^>]*)>", re.IGNORECASE | re.DOTALL)
ATTR_WIDTH_RE = re.compile(r"\bwidth\s*=", re.IGNORECASE)
ATTR_HEIGHT_RE = re.compile(r"\bheight\s*=", re.IGNORECASE)
GRADIENT_RE = re.compile(
    r"(?:linear|radial|conic)-gradient\s*\(([^;{}]+)\)", re.IGNORECASE
)
PURPLE_BLUE_TOKENS = (
    r"(?:purple|violet|indigo|fuchsia|#6366f1|#8b5cf6|#7c3aed|#a855f7|#4f46e5)"
    r".*?"
    r"(?:blue|cyan|sky|#3b82f6|#2563eb|#0ea5e9|#06b6d4|#60a5fa)"
)
BLUE_PURPLE_TOKENS = (
    r"(?:blue|cyan|sky|#3b82f6|#2563eb|#0ea5e9|#06b6d4|#60a5fa)"
    r".*?"
    r"(?:purple|violet|indigo|fuchsia|#6366f1|#8b5cf6|#7c3aed|#a855f7|#4f46e5)"
)
PURPLE_BLUE_RE = re.compile(
    f"(?:{PURPLE_BLUE_TOKENS})|(?:{BLUE_PURPLE_TOKENS})", re.IGNORECASE | re.DOTALL
)


def collect_files(root: Path) -> tuple[list[Path], list[Path]]:
    html_files = sorted(root.rglob("*.html")) + sorted(root.rglob("*.htm"))
    css_files = sorted(root.rglob("*.css"))
    return html_files, css_files


def check_directory(root: Path) -> list[str]:
    violations: list[str] = []
    html_files, css_files = collect_files(root)
    all_files = html_files + css_files

    if not all_files:
        return [f"Nenhum arquivo HTML/CSS encontrado em: {root}"]

    has_reduced_motion = False
    has_cubic_bezier = False

    for path in all_files:
        text = path.read_text(encoding="utf-8", errors="replace")
        rel = path.relative_to(root)

        if "prefers-reduced-motion" in text:
            has_reduced_motion = True
        if "cubic-bezier(" in text:
            has_cubic_bezier = True

        for match in FONT_SIZE_PX_RE.finditer(text):
            size = float(match.group(1))
            if size < 11.0:
                violations.append(
                    f"[FONT < 11px] {rel}: font-size: {match.group(1)}px"
                )

        for match in GRADIENT_RE.finditer(text):
            if PURPLE_BLUE_RE.search(match.group(1)):
                violations.append(
                    f"[GRADIENTE ROXO-AZUL] {rel}: {match.group(0)[:80]}"
                )

    for path in html_files:
        text = path.read_text(encoding="utf-8", errors="replace")
        rel = path.relative_to(root)
        for match in IMG_TAG_RE.finditer(text):
            attrs = match.group(1)
            if not (ATTR_WIDTH_RE.search(attrs) and ATTR_HEIGHT_RE.search(attrs)):
                violations.append(
                    f"[IMG SEM WIDTH/HEIGHT] {rel}: <img {attrs.strip()[:60]}>"
                )

    if not has_reduced_motion:
        violations.append(
            "[ACESSIBILIDADE] Nenhuma regra @media (prefers-reduced-motion) encontrada."
        )
    if not has_cubic_bezier:
        violations.append(
            "[MOTION] Nenhuma curva cubic-bezier(...) encontrada no projeto."
        )

    return violations


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Valida violações de PROIBICOES-DE-DESIGN.md em um diretório HTML/CSS."
    )
    parser.add_argument("directory", type=Path, help="Diretório alvo com HTML/CSS")
    args = parser.parse_args()

    if not args.directory.is_dir():
        print(f"Erro: diretório inválido: {args.directory}")
        return 2

    violations = check_directory(args.directory)
    if violations:
        print(f"FAIL — {len(violations)} violação(ões) encontrada(s):")
        for item in violations:
            print(f"  - {item}")
        return 1

    print("PASS — Nenhuma violação de PROIBICOES-DE-DESIGN.md encontrada.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
