"""Free voiceover for the 3D stories. Usage: python3 say.py lines.txt out.wav [voice] [speed]
lines.txt: one short sentence per line, with | between captions ("In 1999,|NASA lost|a spaceship.").
^word^ marks a yellow word, as in capLine(). Writes out.wav (48 kHz) and out.json: [[start, end, caption], ...], ready to paste as CAP.
First run downloads the Kokoro voice model (Apache-2.0) from GitHub; needs: pip install --break-system-packages kokoro-onnx soundfile
"""
import sys, os, re, json, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
U = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
D = os.path.expanduser("~/.cache/kokoro"); GAP = 0.12

SAY = {"Chesbrough": "Cheezbro"}  # spelled the way it sounds; captions keep the real spelling
TENS = "- - twenty thirty forty fifty sixty seventy eighty ninety".split()
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
two = lambda n: ONES[n] if n < 20 else TENS[n // 10] + ("-" + ONES[n % 10] if n % 10 else "")
def year(m):
    """1856 -> eighteen fifty-six, 1850s -> eighteen fifties, 1900 -> nineteen hundred (the voice model reads digits as a plain number)"""
    a, b = int(m[1]), int(m[2]); w = two(a) + " " + ("hundred" if b == 0 else "oh " + ONES[b] if b < 10 else two(b))
    return (w[:-1] + "ies" if w.endswith("y") else w + "s") if m[3] else w
def spoken(t):
    for k, v in SAY.items(): t = t.replace(k, v)
    return re.sub(r"(?<![\d,.$])(1[1-9])(\d\d)(s?)(?![\d,]\d|\d)", year, t.replace("^", ""))
assert spoken("In 1856, the 1850s, 1900, 1905. 1,850") == "In eighteen fifty-six, the eighteen fifties, nineteen hundred, nineteen oh five. 1,850"

def model():
    os.makedirs(D, exist_ok=True)
    for f in ("kokoro-v1.0.int8.onnx", "voices-v1.0.bin"):
        p = f"{D}/{f}"
        if not os.path.exists(p):
            subprocess.run(["curl", "-fsSL", "-o", p + ".part", U + f], check=True); os.replace(p + ".part", p)
    return Kokoro(f"{D}/kokoro-v1.0.int8.onnx", f"{D}/voices-v1.0.bin")

def trim(a, th=0.01):
    i = np.flatnonzero(np.abs(a) > th)
    return a[max(i[0] - 240, 0): i[-1] + 1200]

def main(src, out, voice="am_michael", speed=1.1):
    k = model(); parts = []; caps = []; t = 0.0
    for line in filter(None, (l.strip() for l in open(src, encoding="utf-8"))):
        chunks = [c.strip() for c in line.split("|")]
        a, sr = k.create(spoken(" ".join(chunks)), voice=voice, speed=float(speed), lang="en-us")
        a = trim(a); dur = len(a) / sr
        # shortcut: caption times split by phoneme count (about 0.1 s off), use a speech aligner if they drift
        n = [len(k.tokenizer.phonemize(spoken(c), "en-us")) + 1 for c in chunks]; c0 = t
        for c, w in zip(chunks, n):
            e = c0 + dur * w / sum(n); caps.append([round(c0, 3), round(e, 3), c]); c0 = e
        parts += [a, np.zeros(int(GAP * sr), a.dtype)]; t += dur + int(GAP * sr) / sr
    a = np.concatenate(parts)
    assert abs(len(a) / sr - t) < 0.05 and all(x[1] > x[0] for x in caps)
    sf.write(out + ".24k.wav", a, sr)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", out + ".24k.wav", "-ar", "48000", out], check=True)
    os.remove(out + ".24k.wav"); json.dump(caps, open(os.path.splitext(out)[0] + ".json", "w"), ensure_ascii=False)
    print(f"{t:.1f}s, {len(caps)} captions")

if __name__ == "__main__": main(*sys.argv[1:])
