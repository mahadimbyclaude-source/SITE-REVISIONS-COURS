---
titre: L’atténuation d’une fibre optique
type: application
notion: Supports de transmission
difficulte: Moyen
ordre: 9

enonce: |
  Une fibre optique atténue le signal de $0,20$ dB par kilomètre. Un émetteur injecte une puissance de $2,0$ mW. Le récepteur fonctionne tant que la puissance reçue dépasse $10$ µW.

  1. Calculer l’atténuation totale sur $80$ km, puis la puissance reçue.
  2. Quelle atténuation maximale le récepteur tolère-t-il ? En déduire la longueur maximale de la liaison.
  3. Un câble de cuivre atténue le même signal de $20$ dB par kilomètre. Quelle longueur maximale permettrait-il ?
  4. Que place-t-on le long d’une liaison transatlantique de $6\,000$ km ?

indices:
  - |
    $A = 10\,\log\dfrac{P_e}{P_s}$, donc $P_s = P_e \times 10^{-\frac{A}{10}}$.
  - |
    Atténuation maximale : $10\,\log\dfrac{2,0 \times 10^{-3}}{10 \times 10^{-6}}$.

correction: |
  > **1. Démarche.** $A = 0,20 \times 80$, puis $P_s = P_e \times 10^{-\frac{A}{10}}$.

  $A = 16$ dB et $P_s = 2,0 \times 10^{-1,6} \approx 0,050$ mW $= 50$ µW.

  > **2. Démarche.** Rapport des puissances, en dB.

  $A_\text{max} = 10\,\log\dfrac{2\,000}{10} = 10\,\log 200 \approx 23$ dB, soit $\dfrac{23}{0,20} \approx 115$ km.

  > **3. Démarche.** $\dfrac{23}{20}$.

  Environ $1,15$ km : cent fois moins.

  > **4. Démarche.** On compare à la portée calculée.

  Des **répéteurs** (amplificateurs optiques) régulièrement espacés, tous les $50$ à $100$ km environ, qui redonnent de la puissance au signal.

  **À retenir.** L’atténuation en dB est proportionnelle à la longueur ; la fibre optique, très peu atténuante, permet des liaisons de plusieurs dizaines de kilomètres sans amplification.
---
