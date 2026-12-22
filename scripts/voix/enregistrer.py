"""Enregistre les phrases d'une animation avec Pocket TTS (voir enregistrer.mjs, qui lance ce script).

Chaque phrase est dite plusieurs fois ; on garde la prise la mieux reconnue par Windows, au débit le
plus régulier. Les prises sont gardées dans l'outil : seules les phrases modifiées sont refaites.
"""
import difflib
import hashlib
import json
import re
import subprocess
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import soundfile as sf

PRISES = 6
PROCESSUS = 3
REGLAGES = {'temp': 0.5, 'sampler_decode_steps': 4}
VOIX = 'estelle'
# Silences, en secondes : avant la première phrase d'une étape, entre deux phrases, après la dernière.
AVANT, ENTRE, APRES = 0.5, 0.5, 0.9
# Débit : 0.9 = 10 % plus lent que la prise, à la même hauteur (plus facile à suivre dans un cours).
DEBIT = 0.9

modele = etat = None


def charger():
    global modele, etat
    import torch
    from pocket_tts import TTSModel

    torch.set_num_threads(2)
    modele = TTSModel.load_model(language='french', **REGLAGES)
    etat = modele.get_state_for_audio_prompt(VOIX)


def dire(tache):
    import torch

    dit, prise, fichier = tache
    torch.manual_seed(1000 + prise)
    son = modele.generate_audio(etat, dit).numpy()
    sf.write(fichier, son, modele.sample_rate, subtype='PCM_16')


def niveaux(son, hz):
    """Niveau sonore de chaque centième de seconde."""
    pas = int(0.01 * hz)
    return np.sqrt(np.mean(son[: len(son) // pas * pas].reshape(-1, pas) ** 2, axis=1))


def couper(son, hz):
    """Enlève les silences du début et de la fin, avec un fondu très court."""
    pas = int(0.01 * hz)
    niveau = niveaux(son, hz)
    fort = np.where(niveau > 0.012)[0]
    a, b = max(0, fort[0] * pas - int(0.04 * hz)), min(len(son), (fort[-1] + 1) * pas + int(0.12 * hz))
    son = son[a:b].copy()
    n = int(0.02 * hz)
    son[:n] *= np.linspace(0, 1, n)
    son[-n:] *= np.linspace(1, 0, n)
    return son


def force(son, hz):
    """Niveau sonore moyen, sans compter les silences."""
    niveau = niveaux(son, hz)
    return float(np.sqrt(np.mean(niveau[niveau > 0.02] ** 2)))


def ralentir(son, hz, debit):
    """Change la durée sans changer la hauteur : fenêtres de 40 ms recollées là où elles se ressemblent (WSOLA)."""
    fen = int(0.04 * hz) // 2 * 2
    pas, jeu = fen // 2, int(0.01 * hz)
    poids = np.hanning(fen + 1)[:fen].astype('float32')
    n = int(len(son) / debit) // pas
    source = np.concatenate([np.zeros(jeu, 'float32'), son, np.zeros(2 * fen + jeu, 'float32')])
    sortie = np.zeros((n + 2) * pas, 'float32')
    suite = None
    for k in range(n):
        centre = jeu + int(k * pas * debit)
        if suite is None:
            debut = centre
        else:
            zone = source[centre - jeu : centre + jeu + fen]
            vues = np.lib.stride_tricks.sliding_window_view(zone, fen)
            debut = centre - jeu + int(np.argmax(vues @ suite / (np.linalg.norm(vues, axis=1) + 1e-3)))
        sortie[k * pas : k * pas + fen] += source[debut : debut + fen] * poids
        suite = source[debut + pas : debut + pas + fen]
    return sortie[: int(len(son) / debit)]


def nu(texte):
    """Texte sans ponctuation, comme Windows l'attend."""
    return re.sub(r'\s+', ' ', re.sub(r'[.,;:?!]', ' ', texte)).strip().replace('’', "'")


def main():
    demande = json.loads(Path(sys.argv[1]).read_text('utf-8'))
    outil = Path(demande['outil'])
    phrases = [p for etape in demande['etapes'] for p in etape]
    for p in phrases:
        cle = hashlib.sha256(json.dumps([p['dit'], REGLAGES, VOIX]).encode()).hexdigest()[:16]
        p['prises'] = [outil / 'prises' / f'{cle}-{i}.wav' for i in range(PRISES)]
    taches = [(p['dit'], i, str(f)) for p in phrases for i, f in enumerate(p['prises']) if not f.exists()]
    if taches:
        print(f'{len(taches)} prises à enregistrer…', flush=True)
        with ProcessPoolExecutor(PROCESSUS, initializer=charger) as groupe:
            list(groupe.map(dire, taches, chunksize=4))

    # Mise au propre (silences, débit), puis écoute par Windows, en trois parts.
    hz = sf.info(str(phrases[0]['prises'][0])).samplerate
    sons, prises = {}, []
    propres = outil / 'propres'
    propres.mkdir(exist_ok=True)
    for p in phrases:
        for f in p['prises']:
            propre = propres / f'{DEBIT}-{f.name}'
            marge = np.zeros(int(0.4 * hz), 'float32')
            if not propre.exists():
                son = ralentir(couper(sf.read(str(f), dtype='float32')[0], hz), hz, DEBIT)
                sf.write(propre, np.concatenate([marge, son, marge]), hz, subtype='PCM_16')
            sons[f.name] = sf.read(str(propre), dtype='float32')[0][len(marge) : -len(marge)]
            prises.append({'fichier': str(propre), 'phrase': nu(p['dit'])})
    ecoutes = []
    for n in range(PROCESSUS):
        liste = outil / f'ecoute-{n}.json'
        liste.write_text(json.dumps({'phrases': [nu(v) for v in variantes(phrases)], 'prises': prises[n::PROCESSUS]}, ensure_ascii=False), 'utf-8')
        ecoutes.append(subprocess.Popen(
            ['powershell.exe', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', str(Path(__file__).with_name('ecouter.ps1')), str(liste)],
            stdout=subprocess.PIPE, encoding='utf-8'))
    notes = {}
    for e in ecoutes:
        for ligne in e.communicate()[0].splitlines():
            if ligne.count('\t') == 3:
                fichier, confiance, mode, entendu = ligne.split('\t')
                notes[Path(fichier).name.split('-', 1)[1]] = (float(confiance.replace(',', '.')), mode, entendu)

    def juger(p, f):
        """Note d'une prise (0 à 1) et texte entendu, s'il diffère."""
        confiance, mode, entendu = notes.get(f.name, (0, '', ''))
        if mode == 'liste' and entendu == nu(p['dit']):
            return confiance, ''
        # Une seule lettre d'écart : Windows distingue mal « bé » et « dé ». Bonne phrase, note un peu plus basse.
        if mode == 'liste' and entendu in map(nu, variantes([p])):
            return 0.8 * confiance, f'(lettre) {entendu}'
        # Dictée libre : ressemblance avec la phrase attendue.
        return 0.6 * difflib.SequenceMatcher(None, nu(p['dit']).lower(), entendu.lower()).ratio(), f'({mode}) {entendu}'

    morceaux, resultat, bilan, temps = [], [], [], 0.0
    # Débit habituel (caractères par seconde), pour écarter une prise trop pressée ou qui traîne.
    debit = lambda p, f: len(p['dit']) / (len(sons[f.name]) / hz)
    normal = float(np.median([debit(p, f) for p in phrases for f in p['prises']]))

    def silence(duree):
        nonlocal temps
        morceaux.append(np.zeros(int(duree * hz), dtype='float32'))
        temps += len(morceaux[-1]) / hz

    for etape in demande['etapes']:
        debut, reperes = temps, []
        if etape:
            silence(AVANT)
        for k, p in enumerate(etape):
            if k:
                silence(ENTRE)
            valeur = lambda f: juger(p, f)[0] - 1.2 * abs(np.log(debit(p, f) / normal))
            f = max(p['prises'], key=valeur)
            note, entendu = juger(p, f)
            bilan.append((round(note, 2), round(debit(p, f) / normal, 2), p['dit'], entendu))
            son = sons[f.name]
            son = son * min(0.14 / force(son, hz), 0.89 / np.abs(son).max())
            reperes.append({'texte': p['texte'], 'debut': round(temps - debut, 2), 'fin': round(temps - debut + len(son) / hz, 2)})
            morceaux.append(son)
            temps += len(son) / hz
        if etape:
            silence(APRES)
        resultat.append({'duree': round(temps - debut, 3), 'phrases': reperes})

    with sf.SoundFile(demande['mp3'], 'w', hz, 1, format='MP3', bitrate_mode='CONSTANT', compression_level=0.6) as mp3:
        mp3.write(np.concatenate(morceaux))
    Path(demande['json']).write_text(json.dumps({'etapes': resultat}, ensure_ascii=False, indent=1) + '\n', 'utf-8', newline='\n')
    print(f'{temps:.1f} s, {Path(demande["mp3"]).stat().st_size / 1000:.0f} Ko. Débit : {normal:.1f} caractères par seconde.')
    print('Phrases les moins bien reconnues (note, débit relatif) :')
    for b in sorted(bilan)[:8]:
        print('  ', *b)


def variantes(phrases):
    """Toutes les phrases, et chacune avec un nom de point échangé (ème → ène, té → bé…)."""
    pieges = {
        'ème': ['ène', 'elle'], 'ène': ['ème', 'elle'], 'té': ['pé', 'dé'], 'dé': ['bé', 'té'], 'bé': ['dé', 'vé'], 'cé': ['dé', 'gé'],
        'gé': ['cé', 'ji'], 'vé': ['bé', 'dé'], 'ka': ['a', 'cu'], 'ixe': ['i grec', 'six'], 'ji': ['i', 'gé'], 'i': ['ji', 'o'], 'ache': ['a', 'ka'],
    }
    toutes = []
    for p in phrases:
        toutes.append(p['dit'])
        mots = p['dit'].split(' ')
        for i, mot in enumerate(mots):
            nu = mot.rstrip('.,?!')
            for autre in pieges.get(nu, []):
                toutes.append(' '.join([*mots[:i], autre + mot[len(nu) :], *mots[i + 1 :]]))
    return list(dict.fromkeys(toutes))


if __name__ == '__main__':
    main()
