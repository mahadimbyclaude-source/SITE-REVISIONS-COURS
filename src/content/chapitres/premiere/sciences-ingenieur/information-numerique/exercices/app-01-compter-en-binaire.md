---
titre: Compter en binaire
type: application
notion: Codage binaire
difficulte: Facile
ordre: 1

enonce: |
  1. Convertir en décimal le nombre binaire $(1011\,0110)_2$.
  2. Écrire $45$ en binaire, sur un octet.
  3. Quelle est la plus grande valeur qu’on peut coder sur $8$ bits ? Sur $10$ bits ? Sur $12$ bits ?
  4. Combien faut-il de bits, au minimum, pour coder un nombre entre $0$ et $1\,000$ ?

indices:
  - |
    Les bits valent, de droite à gauche, $1$, $2$, $4$, $8$, $16$, $32$, $64$, $128$.
  - |
    Avec $n$ bits, on code les entiers de $0$ à $2^n - 1$ ; on cherche le plus petit $n$ tel que $2^n - 1 \geq 1\,000$.

correction: |
  > **1. Démarche.** On additionne les puissances de $2$ des bits qui valent $1$.

  $(1011\,0110)_2 = 128 + 32 + 16 + 4 + 2 = 182$.

  > **2. Démarche.** On retire successivement les plus grandes puissances de $2$ possibles.

  $45 = 32 + 8 + 4 + 1$, donc $45 = (0010\,1101)_2$.

  > **3. Démarche.** La plus grande valeur sur $n$ bits est $2^n - 1$.

  $2^8 - 1 = 255$ ; $2^{10} - 1 = 1\,023$ ; $2^{12} - 1 = 4\,095$.

  > **4. Démarche.** On compare $1\,000$ aux plus grandes valeurs codables.

  Sur $9$ bits, on va jusqu’à $511$ : insuffisant. Sur $10$ bits, jusqu’à $1\,023$ : il faut $10$ bits.

  **À retenir.** En binaire, chaque bit vaut une puissance de $2$. Avec $n$ bits, on code $2^n$ valeurs, de $0$ à $2^n - 1$.
---
