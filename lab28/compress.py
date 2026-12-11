"""Create compressed representations of large, read-only game scripts and manifests."""
from pathlib import Path
import gzip

for asset in Path("public").rglob("*"):
    if asset.suffix in {".html", ".css", ".js", ".json"} and asset.stat().st_size >= 8192:
        raw = asset.read_bytes()
        compressed = gzip.compress(raw, compresslevel=5, mtime=0)
        if len(compressed) < len(raw):
            asset.with_name(asset.name + ".gz").write_bytes(compressed)
