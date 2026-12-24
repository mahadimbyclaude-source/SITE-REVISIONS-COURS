---
titre: Une divisibilité pour tout entier n
type: application
notion: Congruences
difficulte: Moyen
ordre: 8

enonce: |
  On veut montrer que, pour tout entier naturel $n$, $7$ divise $3^{2n+1} + 2^{n+2}$.

  1. Vérifier la propriété pour $n = 0$, $n = 1$ et $n = 2$.
  2. Montrer que $3^{2n+1} \equiv 3 \times 2^n\;[7]$.
  3. Conclure.
  4. Retrouver ce résultat par récurrence.

indices:
  - |
    $3^{2n+1} = 3 \times 9^n$ et $9 \equiv 2\;[7]$.
  - |
    Pour la récurrence, écris $3^{2(n+1)+1} = 9 \times 3^{2n+1}$ et $2^{(n+1)+2} = 2 \times 2^{n+2}$, puis fais apparaître l’hypothèse de récurrence.

correction: |
  > **1. Démarche.** On calcule directement.

  | $n$ | $3^{2n+1}$ | $2^{n+2}$ | Somme |
  | --- | --- | --- | --- |
  | $0$ | $3$ | $4$ | $7 = 1 \times 7$ |
  | $1$ | $27$ | $8$ | $35 = 5 \times 7$ |
  | $2$ | $243$ | $16$ | $259 = 37 \times 7$ |

  **Conclusion.** La propriété est vraie pour ces trois valeurs. Cela ne la démontre pas pour tout $n$.

  > **2. Démarche.** On écrit la puissance impaire de $3$ comme $3$ fois une puissance de $9$, puis on remplace $9$ par $2$ modulo $7$.

  **Étape 1 : faire apparaître $9$.** $3^{2n+1} = 3 \times 3^{2n} = 3 \times \left(3^2\right)^n = 3 \times 9^n$.

  **Étape 2 : congruence.** $9 - 2 = 7$, donc $9 \equiv 2\;[7]$ et $9^n \equiv 2^n\;[7]$.

  **Conclusion.** $3^{2n+1} \equiv 3 \times 2^n\;[7]$.

  > **3. Démarche.** On ajoute $2^{n+2} = 4 \times 2^n$ et on factorise.

  On écrit $2^{n+2} = 2^2 \times 2^n = 4 \times 2^n$ :

  $$
  \begin{aligned}
  3^{2n+1} + 2^{n+2} &\equiv 3 \times 2^n + 4 \times 2^n\;[7] \\
  &\equiv 7 \times 2^n\;[7] \\
  &\equiv 0\;[7].
  \end{aligned}
  $$

  **Conclusion.** Pour tout entier naturel $n$, $7$ divise $3^{2n+1} + 2^{n+2}$.

  > **4. Démarche.** On note $u_n = 3^{2n+1} + 2^{n+2}$ et $\mathcal{P}(n)$ : « $7 \mid u_n$ ». On exprime $u_{n+1}$ en fonction de $u_n$ à un multiple de $7$ près.

  On note $u_n = 3^{2n+1} + 2^{n+2}$ et $\mathcal{P}(n)$ la propriété « $7 \mid u_n$ ».

  **Étape 1 : initialisation.** $u_0 = 3 + 4 = 7$, donc $\mathcal{P}(0)$ est vraie.

  **Étape 2 : hérédité.** On suppose que $7 \mid u_n$ pour un certain entier $n$. On utilise $3^{2n+3} = 9 \times 3^{2n+1}$ et $2^{n+3} = 2 \times 2^{n+2}$ :

  $$
  \begin{aligned}
  u_{n+1} &= 9 \times 3^{2n+1} + 2 \times 2^{n+2} \\
  &= 9\left(3^{2n+1} + 2^{n+2}\right) - 9 \times 2^{n+2} + 2 \times 2^{n+2} \\
  &= 9u_n - 7 \times 2^{n+2}.
  \end{aligned}
  $$

  $7$ divise $u_n$ et $7 \times 2^{n+2}$, donc il divise leur combinaison linéaire $u_{n+1}$ : $\mathcal{P}(n + 1)$ est vraie.

  **Conclusion.** Par récurrence, $7$ divise $3^{2n+1} + 2^{n+2}$ pour tout entier naturel $n$.

  **À retenir.** Pour une divisibilité « pour tout $n$ » avec des puissances, les congruences sont souvent le plus rapide : on remplace les bases par des nombres plus simples qui leur sont congrus. La récurrence reste une méthode sûre.
---
