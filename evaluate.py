"""Run a program on the official MetRec test set.   python evaluate.py [program.py]

A program gets one verse in `s` (hemistichs separated by '#') and must leave the label id in `p`.
"""
import io, os, sys, urllib.request, warnings, zipfile
from multiprocessing import Pool

warnings.simplefilter("ignore")
URL = "https://raw.githubusercontent.com/ARBML/MetRec/master/baits.zip"
path = sys.argv[1] if len(sys.argv) > 1 else "bahr1k.py"
raw = open(path, "rb").read()
code = compile(raw, path, "exec")


def predict(s):
    d = {"s": s}
    exec(code, d)
    return int(d["p"])


if __name__ == "__main__":
    if not os.path.exists("baits.zip"):
        urllib.request.urlretrieve(URL, "baits.zip")
    z = zipfile.ZipFile("baits.zip")
    names = z.read("final_baits/labels.txt").decode().split()
    rows = [l.split(" ", 1) for l in z.read("final_baits/test.txt").decode("utf8").rstrip("\n").split("\n")]
    y = [int(a) for a, _ in rows]
    with Pool() as pool:
        p = pool.map(predict, [b.rstrip("\r") for _, b in rows], chunksize=64)
    for i, n in enumerate(names):
        k = [a == b for a, b in zip(p, y) if b == i]
        print(f"{n:10} {sum(k) / len(k):6.1%}  ({len(k)})")
    print(f"\n{path}: {len(raw)} bytes, accuracy {sum(a == b for a, b in zip(p, y)) / len(y):.2%} on {len(y)} verses")
