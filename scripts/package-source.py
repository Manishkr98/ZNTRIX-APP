"""Package an explicit, secret-free standalone source distribution."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import json

root = Path(__file__).resolve().parent.parent
destination = root / "public" / "EM_Test_Zig_GUI-source.zip"
destination.parent.mkdir(exist_ok=True)
package = json.loads((root / "package.json").read_text())
package["name"] = "em-test-zig-gui"

with ZipFile(destination, "w", ZIP_DEFLATED) as archive:
    for file in sorted((root / "src").rglob("*")):
        if file.is_file():
            archive.write(file, str(file.relative_to(root)))
    for filename in ("tsconfig.json", "pnpm-lock.yaml", "README.md", "scripts/package-source.py"):
        archive.write(root / filename, filename)
    archive.writestr("package.json", json.dumps(package, indent=2))
    archive.writestr("vite.config.ts", """import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ plugins: [react(), tailwindcss()], server: { host: '0.0.0.0' } })
""")
    archive.writestr("index.html", """<!doctype html>
<html lang="en"><head><meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>EM_Test_Zig_GUI — C&amp;S Electric</title></head>
<body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>
""")
    archive.writestr(".gitignore", "node_modules/\ndist/\n.env*\n")
    # Run this script in an extracted copy to regenerate its source download.
    archive.writestr("public/.gitkeep", "")

print(f"Packaged {destination.name} ({destination.stat().st_size:,} bytes)")
