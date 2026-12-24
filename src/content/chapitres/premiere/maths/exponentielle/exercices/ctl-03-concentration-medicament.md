---
titre: Concentration d’un médicament
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - exponentielle
  - suites
ordre: 3

enonce: |
  La concentration d’un médicament dans le sang, en mg/L, est modélisée en fonction du temps $t$ (en heures, $t \geq 0$) par $C(t) = 5\,\mathrm{e}^{-0{,}4t}$.

  1. Calculer $C(0)$. Calculer $C'(t)$ et en déduire le sens de variation de $C$.
  2. On note $c_n = C(n)$ pour tout entier $n$. Montrer que $(c_n)$ est une suite géométrique dont on précisera la raison et le premier terme.
  3. Donner une valeur approchée de $C(5)$ à $10^{-2}$ près (on admet que $\mathrm{e}^{-2} \approx 0{,}135$).
  4. On cherche le premier entier $n$ à partir duquel la concentration devient inférieure à $1$ mg/L. Compléter le programme suivant puis donner la valeur affichée.

  ```python
  from math import exp
  n = 0
  while ...:
      n = n + 1
  print(n)
  ```

indices:
  - |
    Piste générale : $C(t) = 5\,\mathrm{e}^{at}$ avec $a = -0{,}4$ et la dérivée de $\mathrm{e}^{at}$ est $a\,\mathrm{e}^{at}$.
  - |
    Plus précis : $c_{n+1} = 5\,\mathrm{e}^{-0{,}4(n+1)} = 5\,\mathrm{e}^{-0{,}4n} \times \mathrm{e}^{-0{,}4}$.
  - |
    Pour le programme, la boucle doit continuer tant que la concentration est supérieure ou égale à $1$ : la condition utilise $5 \times \exp(-0{,}4 \times n)$.

correction: |
  > **1. Démarche.** On remplace $t$ par $0$, puis on dérive avec $\left(\mathrm{e}^{at}\right)' = a\,\mathrm{e}^{at}$. Le signe de $C'(t)$ donne le sens de variation.

  **Étape 1 : valeur initiale.** $C(0) = 5\,\mathrm{e}^{-0{,}4 \times 0} = 5\,\mathrm{e}^0 = 5$. La concentration au départ est de $5$ mg/L.

  **Étape 2 : dérivée.** $C$ est dérivable sur $\interfo{0}{+\infty}$ et, avec $a = -0{,}4$ :

  $$
  C'(t) = 5 \times (-0{,}4)\,\mathrm{e}^{-0{,}4t} = -2\,\mathrm{e}^{-0{,}4t}.
  $$

  **Étape 3 : signe.** Une exponentielle est strictement positive et $-2 < 0$, donc $C'(t) < 0$ pour tout $t \geq 0$.

  **Conclusion.** $C$ est strictement décroissante sur $\interfo{0}{+\infty}$ : le médicament est éliminé peu à peu.

  > **2. Démarche.** On exprime $c_{n+1}$ en fonction de $c_n$, en séparant l’exposant.

  Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  c_{n+1} &= 5\,\mathrm{e}^{-0{,}4(n + 1)} \\
  &= 5\,\mathrm{e}^{-0{,}4n - 0{,}4} \\
  &= 5\,\mathrm{e}^{-0{,}4n} \times \mathrm{e}^{-0{,}4} \\
  &= \mathrm{e}^{-0{,}4}\,c_n.
  \end{aligned}
  $$

  **Conclusion.** $(c_n)$ est géométrique, de raison $\mathrm{e}^{-0{,}4}$ (environ $0{,}67$) et de premier terme $c_0 = C(0) = 5$. À chaque heure, il reste environ $67\ \%$ de la concentration de l’heure précédente.

  > **3. Démarche.** On remplace $t$ par $5$ et on utilise la valeur approchée donnée.

  $$
  \begin{aligned}
  C(5) &= 5\,\mathrm{e}^{-0{,}4 \times 5} \\
  &= 5\,\mathrm{e}^{-2} \approx 5 \times 0{,}135 \\
  &= 0{,}675.
  \end{aligned}
  $$

  **Conclusion.** Au bout de $5$ heures, la concentration est d’environ $0{,}68$ mg/L.

  > **4. Démarche.** On veut s’arrêter dès que $C(n) < 1$. La boucle continue donc **tant que** $C(n) \geq 1$.

  ```python
  from math import exp
  n = 0
  while 5 * exp(-0.4 * n) >= 1:
      n = n + 1
  print(n)
  ```

  Pour trouver la valeur affichée, on calcule les termes autour du seuil :

  - pour $n = 4$ : $C(4) = 5\,\mathrm{e}^{-1{,}6} \approx 1{,}01$, encore supérieur ou égal à $1$ : la boucle continue ;
  - pour $n = 5$ : $C(5) \approx 0{,}68$, inférieur à $1$ : la boucle s’arrête.

  Comme $C$ est décroissante, les valeurs précédentes sont toutes supérieures à $1$.

  **Conclusion.** Le programme affiche **5** : la concentration est inférieure à $1$ mg/L à partir de la $5^{\text{e}}$ heure.

  **À retenir.** Une fonction de la forme $k\,\mathrm{e}^{at}$, regardée aux instants entiers, donne une suite géométrique de raison $\mathrm{e}^a$. C’est le lien entre l’évolution continue et l’évolution étape par étape.
---
