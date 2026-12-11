"""Recover the intact pixel rows of the test repository's truncated RGBA texture."""
from pathlib import Path
import hashlib
import struct
import zlib

texture = next(Path("public/1727711").rglob("d35c10a0-*.png"))
original = texture.read_bytes()
if hashlib.sha256(original).hexdigest() == "2cc2a6aa9552337c7772417dd15647eca35623b1bda4b36f6e89f944f18ba6da":
    width, height = struct.unpack(">II", original[16:24])
    assert original[24:29] == bytes((8, 6, 0, 0, 0))
    pixels = zlib.decompressobj().decompress(original[41:])
    stride = width * 4 + 1
    complete_rows = len(pixels) // stride
    assert 0 < complete_rows < height
    pixels = pixels[:complete_rows * stride] + bytes((height - complete_rows) * stride)
    def chunk(kind, content):
        checksum = zlib.crc32(kind + content)
        return struct.pack(">I", len(content)) + kind + content + struct.pack(">I", checksum)
    texture.write_bytes(original[:33] + chunk(b"IDAT", zlib.compress(pixels)) + chunk(b"IEND", b""))
    print(f"Recovered {complete_rows}/{height} source rows in {texture.name}")
