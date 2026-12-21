"""Build zero-install standalone index.html from modular React/Tailwind src/ files.

Works directly via file:// or any static HTTP server with NO Node.js required.
Run: python build_standalone.py
"""
from pathlib import Path
import re

ROOT = Path(__file__).parent
SRC = ROOT / "src"

FILES_IN_ORDER = [
    SRC / "utils" / "colorTheory.js",
    SRC / "data" / "mockData.js",
    SRC / "components" / "UI.jsx",
    SRC / "components" / "Navbar.jsx",
    SRC / "components" / "HeroSection.jsx",
    SRC / "components" / "OutfitStudio.jsx",
    SRC / "components" / "ColorMatcher.jsx",
    SRC / "components" / "HairstyleGuide.jsx",
    SRC / "components" / "AccessoriesSection.jsx",
    SRC / "components" / "CompleteLookSection.jsx",
    SRC / "components" / "SavedLooksSection.jsx",
    SRC / "components" / "Footer.jsx",
    SRC / "App.jsx",
]

ICON_NAMES = [
    "Sparkles", "Zap", "RefreshCw", "Bookmark", "ArrowRight", "Copy", "Check",
    "X", "Menu", "Palette", "Scissors", "ShoppingBag", "Trash2", "Star", "Heart",
    "RotateCcw", "Shirt", "Footprints", "Lightbulb", "SlidersHorizontal", "Plus",
    "Loader2", "ExternalLink"
]

def strip_module_syntax(code: str) -> str:
    # Remove single-line and multi-line import statements
    code = re.sub(r"^\s*import\s+[\s\S]*?from\s+['\"][^'\"]+['\"];?\s*$", "", code, flags=re.MULTILINE)
    # Remove export default / export keywords
    code = re.sub(r"\bexport\s+default\s+", "", code)
    code = re.sub(r"\bexport\s+(?=(const|let|var|function|class)\b)", "", code)
    return code.strip()

def build():
    chunks = []
    # React hooks & Lucide runtime shim
    shim = [
        "const { useState, useEffect, useMemo, useRef } = React;",
        """function renderLucideNode(node, key) {
  if (!Array.isArray(node)) return null;
  const [tag, attrs, children] = node;
  const clean = {};
  if (attrs && typeof attrs === "object") {
    for (const k of Object.keys(attrs)) {
      const rk = k === "stroke-width" ? "strokeWidth"
        : k === "stroke-linecap" ? "strokeLinecap"
        : k === "stroke-linejoin" ? "strokeLinejoin"
        : k === "class" ? "className"
        : k;
      clean[rk] = attrs[k];
    }
  }
  return React.createElement(
    tag,
    { ...clean, key },
    Array.isArray(children) ? children.map(renderLucideNode) : null
  );
}

function makeLucideIcon(name) {
  return function LucideIcon({ className = "w-5 h-5", strokeWidth = 2.25, ...rest }) {
    const raw = (window.lucide && window.lucide.icons && window.lucide.icons[name]) || [];
    const nodes = Array.isArray(raw[0]) ? raw : (Array.isArray(raw[2]) ? raw[2] : []);
    return React.createElement(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className,
        "aria-hidden": "true",
        ...rest
      },
      nodes.map(renderLucideNode)
    );
  };
}""",
    ]
    for name in ICON_NAMES:
        shim.append(f'const {name} = makeLucideIcon("{name}");')
    chunks.append("\n".join(shim))

    for fp in FILES_IN_ORDER:
        raw = fp.read_text(encoding="utf-8")
        cleaned = strip_module_syntax(raw)
        chunks.append(f"/* === {fp.relative_to(ROOT).as_posix()} === */\n{cleaned}")

    chunks.append('ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));')
    bundle_jsx = "\n\n".join(chunks)

    # Escape accidental closing script tags inside JS strings
    bundle_jsx = bundle_jsx.replace("</script>", "<\\/script>")

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>STYLE BUDDY — Your Style. Your Rules.</title>
  <meta name="description" content="STYLE BUDDY is a bold, interactive Neubrutalist personal fashion assistant helping you discover outfits, match colors, pick hairstyles, and accessorize every look." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;600;700;800&family=JetBrains+Mono:wght@500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />

  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {{
      theme: {{
        extend: {{
          colors: {{
            cream: "#FFFDF5",
            ink: "#111111",
            "pop-yellow": "#FFE600",
            "pop-lavender": "#C9A7FF",
            "pop-pink": "#FF4FA3",
            "pop-sky": "#57C7FF",
            "pop-lime": "#B8FF4A",
            "pop-coral": "#FF7A45",
            "tint-yellow": "#FFF8CC",
            "tint-lavender": "#F2EBFF",
            "tint-sky": "#E3F5FF",
            "tint-pink": "#FFE8F3",
            "tint-lime": "#F0FFD4"
          }},
          fontFamily: {{
            display: ['"Archivo Black"', '"Arial Black"', "Impact", "sans-serif"],
            sans: ['"Space Grotesk"', "Inter", "system-ui", "sans-serif"],
            mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"]
          }},
          boxShadow: {{
            "nb-xs": "2px 2px 0 #111111",
            "nb-sm": "3px 3px 0 #111111",
            nb: "5px 5px 0 #111111",
            "nb-lg": "8px 8px 0 #111111",
            "nb-pink": "4px 4px 0 #FF4FA3",
            "nb-sky": "4px 4px 0 #57C7FF",
            "nb-yellow": "5px 5px 0 #FFE600"
          }}
        }}
      }}
    }};
  </script>

  <style>
    html {{
      scroll-behavior: smooth;
      overflow-x: clip;
    }}
    body {{
      overflow-x: clip;
      background: #FFFDF5;
      color: #111111;
    }}
    .nb-grid-bg {{
      background-image:
        linear-gradient(to right, rgba(17, 17, 17, 0.055) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(17, 17, 17, 0.055) 1px, transparent 1px);
      background-size: 38px 38px;
    }}
    @keyframes nbMarquee {{
      from {{ transform: translateX(0); }}
      to {{ transform: translateX(-50%); }}
    }}
    .nb-marquee {{
      animation: nbMarquee 22s linear infinite;
    }}
    :focus-visible {{
      outline: 3px solid #FF4FA3;
      outline-offset: 2px;
    }}
  </style>

  <script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone@7.26.4/babel.min.js"></script>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
{bundle_jsx}
  </script>
</body>
</html>
"""
    (ROOT / "index.html").write_text(html, encoding="utf-8")
    print(f"Built index.html ({len(html):,} bytes)")

if __name__ == "__main__":
    build()
