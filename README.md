# بحر في كيلوبايت · Arabic poetry meter in 1 KB

<div dir="rtl">

برنامج Python كامل بحجم **1011 بايت** يعرف بحر بيت الشعر العربي من بين 14 بحرًا، بدقة **90.93%** على بيانات الاختبار الرسمية لـ [MetRec](https://github.com/ARBML/MetRec) (8316 بيتًا).

**الفكرة:** كل بحر نمط من المتحرك والساكن. البرنامج يحوّل كل حرف إلى احتمالات (متحرك، ساكن، الاثنين، أو لا يُنطق)، ثم يحسب أي نمط يناسب الشطرين أكثر مع السماح بالزحافات.

**[جرّب بيتك في المتصفح](https://thecodby.github.io/bahr-1kb/)**

</div>

```python
s = "الخَيلُ وَاللَيلُ وَالبَيداءُ تَعرِفُني#وَالسَيفُ وَالرُمحُ وَالقِرطاسُ وَالقَلَمُ"
exec(open("bahr1k.py", encoding="utf8").read())
print(p)  # 8 = baseet
```

Needs numpy. Tested on Python 3.13. Reproduce the number:

```sh
pip install numpy
python evaluate.py
```

## How it works

A verse is scored by a tiny finite-state model, one row of states per meter.

- Each meter is a template of moving (1) and quiescent (0) positions. One byte per position holds what it accepts, how cheaply it can be skipped (*zihaf*) and how likely a hemistich is to end there.
- Each character has four weights: silent, `0`, `01`, `10`. The fifth option, `1`, is the reference.
- Three spelling rules do a lot of the work: a letter that carries a diacritic is represented by the diacritic; a word-initial consonant always moves, since Arabic never starts on a quiescent letter; a long vowel before "ال" is dropped, as in speech.
- Weights were trained discriminatively, then rounded to printable bytes in stages while the rest kept training.

## Results

| Model | Accuracy on MetRec | Size |
|---|---:|---:|
| **bahr1k.py** | **90.93%** | **1011 bytes** + numpy |
| [MetRec](https://github.com/ARBML/MetRec) BiGRU, as reported | 94.32% | 5 recurrent layers |

Larger models are more accurate. This is about how much fits in 1 KB.

## Limits

- **Diacritics matter.** On our validation split (not the test set), accuracy is 91.6%. With every diacritic removed from the same verses it is 74.5%.
- Weakest meters on the test set: madeed 69%, rajaz 76%. Strongest: taweel 98%.
- It knows the 14 meters in MetRec, so not mudari or muqtadab, and always answers with one of them, even for prose.
- The program was frozen before its first run on the test set. Choices were made on a validation split of the training data.
- 63 test verses also appear in the training file, ignoring diacritics. Without them accuracy is 90.96%.

## Challenge

Beat 90.93% in 1024 bytes. Python and numpy, no other files or network: read `s`, set `p`, check with `evaluate.py`, and open an issue with your program. Please tune on the training file, not the test set.

Download `bahr1k.py` rather than copying its text: it contains control characters that copy and paste can damage.

`engine.js` is the same calculation for the browser. It matched the Python program on all 9,029 verses compared. `scan.js` draws the most likely reading of each word on the [demo page](https://thecodby.github.io/bahr-1kb/); it does not affect the answer.

Label ids: 0 saree, 1 kamel, 2 mutakareb, 3 mutadarak, 4 munsareh, 5 madeed, 6 mujtath, 7 ramal, 8 baseet, 9 khafeef, 10 taweel, 11 wafer, 12 hazaj, 13 rajaz.

Data: [ARBML/MetRec](https://github.com/ARBML/MetRec) (MIT).

Code: MIT.
