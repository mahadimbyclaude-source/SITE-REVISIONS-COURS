---
titre: Puissances d’un complexe et cosinus de 7π sur 12
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - nombres-complexes-geometrie
  - nombres-complexes-algebrique
  - Fonction logarithme (spé maths)
ordre: 3

enonce: |
  On pose $z = 1 + \mathrm{i}\sqrt{3}$.

  **Partie A. Puissances de $z$.**

  1. Écrire $z$ sous forme trigonométrique.
  2. Calculer $z^3$ et $z^6$ sous forme algébrique.
  3. Déterminer les entiers naturels $n$ pour lesquels $z^n$ est un réel, puis ceux pour lesquels $z^n$ est un réel strictement positif.
  4. Existe-t-il un entier naturel $n$ tel que $z^n$ soit imaginaire pur ? Justifier.
  5. Écrire $z^{2026}$ sous forme algébrique (on laissera $2^{2026}$ sous cette forme).
  6. Déterminer le plus petit entier $n$ tel que $|z^n| > 10^6$.

  **Partie B. Un cosinus.**

  7. Déterminer le module et un argument de $w = \dfrac{z}{1 - \mathrm{i}}$.
  8. Écrire $w$ sous forme algébrique, et en déduire les valeurs exactes de $\cos\dfrac{7\pi}{12}$ et de $\sin\dfrac{7\pi}{12}$.

indices:
  - |
    $|z^n| = |z|^n$ et $\arg\left(z^n\right) = n\arg z$. Un nombre non nul est réel si et seulement si son argument est un multiple de $\pi$, et imaginaire pur si et seulement si son argument est $\dfrac{\pi}{2}$ plus un multiple de $\pi$.
  - |
    Pour la question 5, cherche le reste de la division de $2026$ par $6$. Pour la question 6, résous $2^n > 10^6$ avec le logarithme.
  - |
    Pour la question 8, multiplie par le conjugué de $1 - \mathrm{i}$, puis identifie avec $|w|\left(\cos\dfrac{7\pi}{12} + \mathrm{i}\sin\dfrac{7\pi}{12}\right)$.

correction: |
  **Partie A.**

  > **1. Démarche.** Module, puis cosinus et sinus.

  **Étape 1 : module.** $|z| = \sqrt{1^2 + \left(\sqrt{3}\right)^2} = \sqrt{4} = 2$.

  **Étape 2 : argument.** $\cos\theta = \dfrac{1}{2}$ et $\sin\theta = \dfrac{\sqrt{3}}{2}$, donc $\theta = \dfrac{\pi}{3}$.

  **Conclusion.** $z = 2\left(\cos\dfrac{\pi}{3} + \mathrm{i}\sin\dfrac{\pi}{3}\right)$.

  > **2. Démarche.** Avec la forme trigonométrique, on multiplie l’argument et on élève le module à la puissance.

  **Calcul de $z^3$.** Son module est $2^3 = 8$ et un argument est $3 \times \dfrac{\pi}{3} = \pi$ :

  $$
  z^3 = 8(\cos\pi + \mathrm{i}\sin\pi) = -8.
  $$

  **Calcul de $z^6$.** $z^6 = \left(z^3\right)^2 = (-8)^2 = 64$.

  > **3. Démarche.** $z^n$ est non nul, de module $2^n$ et d’argument $\dfrac{n\pi}{3}$. On traduit « réel » et « réel positif » sur l’argument.

  $z^n$ n’est pas nul, et un argument de $z^n$ est $\dfrac{n\pi}{3}$.

  **Étape 1 : $z^n$ réel.** L’argument doit être un multiple de $\pi$ :

  $$
  \frac{n\pi}{3} = k\pi \iff n = 3k.
  $$

  **Étape 2 : $z^n$ réel strictement positif.** L’argument doit être un multiple de $2\pi$ :

  $$
  \frac{n\pi}{3} = 2k\pi \iff n = 6k.
  $$

  **Conclusion.** $z^n$ est réel si et seulement si $n$ est un multiple de $3$, et réel strictement positif si et seulement si $n$ est un multiple de $6$.

  > **4. Démarche.** On écrit la condition sur l’argument et on cherche une contradiction.

  **Étape 1 : condition.** $z^n$ est imaginaire pur si et seulement s’il existe un entier $k$ tel que :

  $$
  \begin{aligned}
  \frac{n\pi}{3} = \frac{\pi}{2} + k\pi &\iff \frac{n}{3} = \frac{1}{2} + k \\
  &\iff 2n = 3 + 6k.
  \end{aligned}
  $$

  **Étape 2 : contradiction.** $2n$ est pair, alors que $3 + 6k$ est impair.

  **Conclusion.** Non : aucune puissance de $z$ n’est imaginaire pure.

  > **5. Démarche.** L’argument $\dfrac{2026\pi}{3}$ se réduit modulo $2\pi$, c’est-à-dire qu’on retire des multiples de $6$ à $2026$.

  **Étape 1 : réduction de l’argument.** $2026 = 6 \times 337 + 4$ :

  $$
  \frac{2026\pi}{3} = 337 \times 2\pi + \frac{4\pi}{3}.
  $$

  Un argument de $z^{2026}$ est donc $\dfrac{4\pi}{3}$.

  **Étape 2 : forme algébrique.**

  $$
  \begin{aligned}
  z^{2026} &= 2^{2026}\left(\cos\frac{4\pi}{3} + \mathrm{i}\sin\frac{4\pi}{3}\right) \\
  &= 2^{2026}\left(-\frac{1}{2} - \frac{\sqrt{3}}{2}\mathrm{i}\right) \\
  &= -2^{2025} - 2^{2025}\sqrt{3}\,\mathrm{i}.
  \end{aligned}
  $$

  > **6. Démarche.** $|z^n| = 2^n$ : on résout l’inéquation avec $\ln$, qui est strictement croissante.

  **Étape 1 : inéquation.** $|z^n| = |z|^n = 2^n$, et $\ln$ est strictement croissante :

  $$
  \begin{aligned}
  2^n > 10^6 &\iff n\ln 2 > 6\ln 10 \\
  &\iff n > \frac{6\ln 10}{\ln 2}.
  \end{aligned}
  $$

  **Étape 2 : valeur approchée.** Ce quotient est environ égal à $19{,}93$.

  **Conclusion.** Le plus petit entier est $n = 20$.

  *Vérification :* $2^{19} = 524\,288 < 10^6$ et $2^{20} = 1\,048\,576 > 10^6$.

  **Partie B.**

  > **7. Démarche.** On applique les règles sur le quotient : modules divisés, arguments soustraits.

  **Étape 1 : dénominateur.** $|1 - \mathrm{i}| = \sqrt{2}$ et $\arg(1 - \mathrm{i}) = -\dfrac{\pi}{4}\;[2\pi]$.

  **Étape 2 : quotient.**

  $$
  \begin{aligned}
  |w| &= \frac{2}{\sqrt{2}} = \sqrt{2} \\
  \arg w &= \frac{\pi}{3} - \left(-\frac{\pi}{4}\right) = \frac{7\pi}{12}\;[2\pi]
  \end{aligned}
  $$

  > **8. Démarche.** On calcule la forme algébrique avec le conjugué $1 + \mathrm{i}$, puis on identifie avec la forme trigonométrique.

  **Étape 1 : forme algébrique.** On multiplie par $1 + \mathrm{i}$, conjugué du dénominateur :

  $$
  \begin{aligned}
  w &= \frac{\left(1 + \mathrm{i}\sqrt{3}\right)(1 + \mathrm{i})}{2} \\
  &= \frac{1 + \mathrm{i} + \mathrm{i}\sqrt{3} - \sqrt{3}}{2} \\
  &= \frac{1 - \sqrt{3}}{2} + \frac{1 + \sqrt{3}}{2}\,\mathrm{i}.
  \end{aligned}
  $$

  **Étape 2 : identification.** D’après la question 7, $w = \sqrt{2}\left(\cos\dfrac{7\pi}{12} + \mathrm{i}\sin\dfrac{7\pi}{12}\right)$. On compare les parties réelles, puis les parties imaginaires :

  $$
  \begin{aligned}
  \cos\frac{7\pi}{12} &= \frac{1 - \sqrt{3}}{2\sqrt{2}} = \frac{\sqrt{2} - \sqrt{6}}{4} \\
  \sin\frac{7\pi}{12} &= \frac{1 + \sqrt{3}}{2\sqrt{2}} = \frac{\sqrt{2} + \sqrt{6}}{4}
  \end{aligned}
  $$

  *Vérification :* $\dfrac{7\pi}{12}$ est entre $\dfrac{\pi}{2}$ et $\pi$, donc son cosinus doit être négatif. C’est bien le cas : $\dfrac{\sqrt{2} - \sqrt{6}}{4} \approx -0{,}259$.

  **À retenir.** La forme trigonométrique transforme les questions sur les puissances en questions sur des multiples d’angles : « réel » se traduit par « argument multiple de $\pi$ », « imaginaire pur » par « argument égal à $\dfrac{\pi}{2}$ modulo $\pi$ ».
---
