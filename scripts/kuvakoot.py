"""Tekee sivuston kuvista 480, 960 ja 1600 px:n versiot ja luettelon src/data/kuvakoot.ts (käyttää src/components/Kuva.tsx).
Aja, kun lisäät kuvan:  python scripts/kuvakoot.py
Lukee kuvien polut koodista, joten versio tehdään vain kuvasta, joka on käytössä. Alkuperäinen haetaan gitistä, jos sitä ei ole levyllä."""
import io, re, subprocess
from pathlib import Path
from PIL import Image

JUURI = Path(__file__).resolve().parent.parent
KOOT = {480: 74, 960: 78, 1600: 74}
# Näillä on omat kokonsa tai ne ovat jo pieniä.
OHI = re.compile(r'/(app-promo|partners|news)/|-(480|960|1600)\.webp')

koodi = '\n'.join(p.read_text('utf8') for p in (JUURI / 'src').rglob('*.ts*') if 'shared' not in p.parts and p.name not in ('photoCredits.ts', 'kuvakoot.ts'))
polut = sorted({m for m in re.findall(r"/images/[\w./-]+?\.webp", koodi) if not OHI.search(m)})
# Retkien kuvat ovat omassa tiedostossaan.
polut += sorted(set(re.findall(r'/images/gyg/[\w-]+\.webp', (JUURI / 'src/data/gygMedia.json').read_text('utf8'))))

rivit, uusia = [], 0
for p in dict.fromkeys(polut):
    f = JUURI / 'public' / p.lstrip('/')
    data = f.read_bytes() if f.exists() else subprocess.run(['git', '-C', str(JUURI), 'show', f'HEAD:public{p}'], capture_output=True, check=True).stdout
    kuva = Image.open(io.BytesIO(data)).convert('RGB')
    rivit.append((p.removeprefix('/images/').removesuffix('.webp'), kuva.width))
    for w, laatu in KOOT.items():
        ulos = f.with_name(f'{f.stem}-{w}.webp')
        if w >= kuva.width or ulos.exists(): continue
        ulos.parent.mkdir(parents=True, exist_ok=True)
        kuva.resize((w, round(kuva.height * w / kuva.width)), Image.LANCZOS).save(ulos, quality=laatu, method=6)
        uusia += 1
(JUURI / 'src/data/kuvakoot.ts').write_text(
    '/** Kuvan alkuperäinen leveys. Näistä on myös 480, 960 ja 1600 px:n versiot, jos kuva on leveämpi. Tiedoston tekee scripts/kuvakoot.py, älä muokkaa käsin. */\n'
    'export const LEVEYDET: Record<string, number> = {\n' + ''.join(f"  '{n}': {w},\n" for n, w in rivit) + '}\n', 'utf8', newline='\n')
print(f'{len(rivit)} kuvaa, {uusia} uutta versiota')
