#!/usr/bin/env python3
"""Download the migrated posts' imagery off Squarespace and re-point the posts at local copies.

Run from the repo root:  python3 scripts/migrate-blog-images.py

Safe to re-run: already-downloaded files are skipped, and posts already
pointing at /images/blog are left alone. Run it while the Squarespace site is
still live — these URLs die when the subscription lapses.
"""
import pathlib, re, subprocess, sys, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
POSTS = ROOT / "src/content/blog/posts"
OUT_ROOT = ROOT / "public/images/blog"
PATTERN = re.compile(r'"(https://(?:images\.squarespace-cdn\.com|static1\.squarespace\.com)[^"]+)"')
MAX_EDGE = 1800  # px; blog images never render larger than this

def filename_for(url, slug, index):
    tail = urllib.parse.unquote(urllib.parse.urlparse(url).path.rstrip("/").split("/")[-1])
    tail = re.sub(r"[^A-Za-z0-9._-]+", "-", tail).strip("-.")
    if not tail or "." not in tail:
        tail = f"{slug}-{index:02d}.jpg"
    return f"{index:02d}-{tail}"

def main():
    posts = sorted(POSTS.glob("*.ts"))
    if not posts:
        sys.exit(f"No posts found in {POSTS}")

    downloaded = skipped = failed = 0
    for path in posts:
        source = path.read_text()
        slug_match = re.search(r'slug: "([^"]+)"', source)
        if not slug_match:
            continue
        slug = slug_match.group(1)

        urls = []
        for url in PATTERN.findall(source):
            if url not in urls:
                urls.append(url)
        if not urls:
            continue

        out_dir = OUT_ROOT / slug
        out_dir.mkdir(parents=True, exist_ok=True)
        print(f"\n{slug} — {len(urls)} image(s)")

        for index, url in enumerate(urls, start=1):
            name = filename_for(url, slug, index)
            dest = out_dir / name
            local = f"/images/blog/{slug}/{name}"

            if dest.exists() and dest.stat().st_size > 0:
                print(f"  = {name} (already have it)")
                skipped += 1
            else:
                try:
                    request = urllib.request.Request(
                        url, headers={"User-Agent": "Mozilla/5.0 (Macintosh)"}
                    )
                    with urllib.request.urlopen(request, timeout=60) as response:
                        dest.write_bytes(response.read())
                    # sips ships with macOS; downscale in place, ignore failures.
                    subprocess.run(
                        ["sips", "-Z", str(MAX_EDGE), str(dest)],
                        capture_output=True, check=False,
                    )
                    kb = dest.stat().st_size // 1024
                    print(f"  + {name} ({kb} KB)")
                    downloaded += 1
                except Exception as error:
                    print(f"  ! FAILED {url}\n      {error}")
                    failed += 1
                    continue

            source = source.replace(f'"{url}"', f'"{local}"')

        path.write_text(source)

    print(f"\nDownloaded {downloaded}, already had {skipped}, failed {failed}.")
    remaining = sum(len(PATTERN.findall(p.read_text())) for p in posts)
    print(f"Squarespace URLs still referenced in posts: {remaining}")
    if remaining == 0 and failed == 0:
        print("\nAll clear. Next: `npm run build`, then tell Claude so the "
              "Squarespace entries can come out of next.config.ts.")
    else:
        print("\nSome URLs did not resolve — re-run while Squarespace is still live.")

if __name__ == "__main__":
    main()
