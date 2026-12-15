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

  $n = 0$ : $3 + 4 = 7$. $n = 1$ : $27 + 8 = 35 = 5 \times 7$. $n = 2$ : $243 + 16 = 259 = 37 \times 7$. La propriété est vraie dans ces trois cas.

  > **2. Démarche.** On écrit la puissance impaire de $3$ comme $3$ fois une puissance de $9$, puis on remplace $9$ par $2$ modulo $7$.

  $3^{2n+1} = 3 \times \left(3^2\right)^n = 3 \times 9^n$. Comme $9 \equiv 2\;[7]$, on a $9^n \equiv 2^n\;[7]$, donc $3^{2n+1} \equiv 3 \times 2^n\;[7]$.

  > **3. Démarche.** On ajoute $2^{n+2} = 4 \times 2^n$ et on factorise.

  $3^{2n+1} + 2^{n+2} \equiv 3 \times 2^n + 4 \times 2^n = 7 \times 2^n \equiv 0\;[7]$.

  Donc $7$ divise $3^{2n+1} + 2^{n+2}$ pour tout entier naturel $n$.

  > **4. Démarche.** On note $u_n = 3^{2n+1} + 2^{n+2}$ et $\mathcal{P}(n)$ : « $7 \mid u_n$ ». On exprime $u_{n+1}$ en fonction de $u_n$ à un multiple de $7$ près.

  Initialisation : $u_0 = 7$, donc $\mathcal{P}(0)$ est vraie.

  Hérédité : supposons $7 \mid u_n$. Alors

  $$
  u_{n+1} = 9 \times 3^{2n+1} + 2 \times 2^{n+2} = 9\left(3^{2n+1} + 2^{n+2}\right) - 7 \times 2^{n+2} = 9u_n - 7 \times 2^{n+2}.
  $$

  $7$ divise $u_n$ et $7 \times 2^{n+2}$, donc il divise la combinaison linéaire $u_{n+1}$.

  Conclusion : par récurrence, $7$ divise $3^{2n+1} + 2^{n+2}$ pour tout entier naturel $n$.

  **À retenir.** Pour une divisibilité « pour tout $n$ » avec des puissances, les congruences sont souvent le plus rapide : on remplace les bases par des nombres plus simples qui leur sont congrus. La récurrence reste une méthode sûre.
---
