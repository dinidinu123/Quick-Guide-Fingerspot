"""Build the site with Tailwind CSS CLI v4.1.18 and Python 3.

Run: python3 assets/tailwind/build.py --cli /path/to/tailwindcss
Use --check in CI to compare the checked-in build without writing files.
"""
from argparse import ArgumentParser
from pathlib import Path
import json
import re
import subprocess
import tempfile

source_dir = Path(__file__).resolve().parent
root = source_dir.parent.parent
css_dir = root / "assets" / "css"
layout_source = root / "assets" / "js" / "shared-layout.js"
responsive_source = source_dir / "guide-responsive.input.css"
shared_sources = {"shared-layout.input.css", "guide-background.input.css", responsive_source.name}
inline = re.compile(rb'(<style id="compiled-guide-tailwind">).*?(</style>)', re.S)


def compile_css(cli, source, output):
    subprocess.run(
        [cli, "-i", str(source), "-o", str(output), "--minify"],
        cwd=root,
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )
    return output.read_bytes()


def build(cli, check):
    changes = {}
    layout = layout_source.read_bytes().strip()
    font = (source_dir / "inter-offline.css").read_bytes().strip()
    if b"</script" in layout.lower() or b"</style" in font.lower():
        raise ValueError("Invalid standalone layout or font")
    with tempfile.TemporaryDirectory() as tmp:
        input_file = Path(tmp) / "input.css"
        output_file = Path(tmp) / "output.css"
        changes[css_dir / "quick-guide-tailwind.css"] = compile_css(
            cli, css_dir / "quick-guide-tailwind.input.css", output_file
        )
        for source_file in sorted(source_dir.glob("*.input.css")):
            if source_file.name in shared_sources:
                continue
            page = root / (source_file.name.removesuffix(".input.css") + ".html")
            source = re.sub(
                r"/\* include ([a-z-]+\.input\.css) \*/",
                lambda match: (source_dir / match[1]).read_text(),
                source_file.read_text(),
            )
            source = source.replace(
                "/* source current page */",
                "@source " + json.dumps(str(page)) + ";",
            )
            html = page.read_bytes()
            if b'id="guide-page-layout"' in html:
                source += "\n" + responsive_source.read_text()
            input_file.write_text(source)
            css = compile_css(cli, input_file, output_file).strip()
            if b"</style" in css.lower():
                raise ValueError(f"{page.name}: invalid inline CSS")
            if b'id="guide-page-layout"' in html:
                css += b"\n" + font + b"\n" + (source_dir / "guide-screen.css").read_bytes()
                html, slots = re.subn(
                    rb'(<script id="guide-page-layout" data-page="[^"]+">).*?(</script>)',
                    lambda match: match[1] + layout + match[2],
                    html,
                    flags=re.S,
                )
                if slots != 1:
                    raise ValueError(f"{page.name}: expected one standalone layout slot")
            html, count = inline.subn(
                lambda match: match[1] + css + match[2], html
            )
            if count != 1:
                raise ValueError(f"{page.name}: expected one Tailwind output slot")
            changes[page] = html
    stale = [path for path, data in changes.items() if path.read_bytes() != data]
    if check and stale:
        raise SystemExit("Rebuild required: " + ", ".join(path.name for path in stale))
    if not check:
        for path in stale:
            path.write_bytes(changes[path])
    print(f"Tailwind build verified for {len(changes) - 1} HTML files and the site stylesheet.")


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--cli", default="tailwindcss", help="Tailwind CSS v4 CLI executable")
    parser.add_argument("--check", action="store_true", help="Verify committed output")
    args = parser.parse_args()
    try:
        build(args.cli, args.check)
    except subprocess.CalledProcessError as error:
        raise SystemExit(error.stderr.decode(errors="replace")) from error
