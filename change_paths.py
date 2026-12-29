from pathlib import Path
from urllib.parse import unquote, urlsplit
import os
import re

DOCS = Path("docs")
WIKI_PREFIX = "https://github.com/scrooch-project/Scrooch3/wiki/"

# Index local Markdown files
pages = {}

for file in DOCS.rglob("*.md"):
    relative = file.relative_to(DOCS).with_suffix("")
    pages[relative.as_posix().replace("?", "").lower()] = relative


def convert_url(url, current_file):
    # Only accept URLs from the exact wiki URL prefix
    if not url.startswith(WIKI_PREFIX):
        return None

    parsed = urlsplit(url)

    # Reject query strings and fragments are handled separately
    if parsed.netloc != "github.com":
        return None

    if parsed.path.startswith("/scrooch-project/Scrooch3/wiki/") is False:
        return None

    slug = unquote(parsed.path.split("/wiki/", 1)[1])
    slug = slug.replace("?", "").removesuffix(".md")

    target_page = pages.get(slug.lower())

    if target_page is None:
        print(f"[UNMATCHED] {url}")
        return None

    target = DOCS / target_page
    relative = Path(os.path.relpath(target, current_file.parent)).as_posix()

    if not relative.startswith("."):
        relative = "./" + relative

    return relative


pattern = re.compile(
    r'(!?\[[^\]]*\]\()<?(https://github\.com/scrooch-project/Scrooch3/wiki/[^)\s>]+)>?(\s+[^)]*)?\)'
)

for file in DOCS.rglob("*.md"):
    content = file.read_text(encoding="utf-8")

    def replace(match):
        old_url = match.group(2)
        new_url = convert_url(old_url, file)

        if new_url is None:
            return match.group(0)

        return f"{match.group(1)}{new_url}{match.group(3) or ''})"

    updated = pattern.sub(replace, content)

    if updated != content:
        file.write_text(updated, encoding="utf-8")
        print(f"[UPDATED] {file}")

print("\nFinished! Only Scrooch3 Wiki links were converted.")
