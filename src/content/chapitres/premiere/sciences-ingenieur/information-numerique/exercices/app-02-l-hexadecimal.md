---
titre: L’hexadécimal
type: application
notion: Codage binaire
difficulte: Facile
ordre: 2

enonce: |
  1. Convertir $(3\mathrm{F})_{16}$ en décimal, puis en binaire.
  2. Convertir $200$ en hexadécimal.
  3. Convertir $(1010\,0111)_2$ en hexadécimal.
  4. Sur une page web, une couleur est notée `#FF8000`. Donner les valeurs (entre $0$ et $255$) de ses composantes rouge, verte et bleue. De quelle couleur s’agit-il ?

indices:
  - |
    En hexadécimal, $A = 10$, $B = 11$, …, $F = 15$, et chaque chiffre vaut une puissance de $16$ : $(3\mathrm{F})_{16} = 3 \times 16 + 15$.
  - |
    Un chiffre hexadécimal correspond à $4$ bits : on découpe le nombre binaire en paquets de $4$.

correction: |
  > **1. Démarche.** Puissances de $16$, puis chaque chiffre sur $4$ bits.

  $(3\mathrm{F})_{16} = 3 \times 16 + 15 = 63$, et $3 = (0011)_2$, $F = (1111)_2$, donc $63 = (0011\,1111)_2$.

  > **2. Démarche.** On divise par $16$ : quotient et reste.

  $200 = 12 \times 16 + 8$, et $12 = C$ : $200 = (\mathrm{C8})_{16}$.

  > **3. Démarche.** Paquets de $4$ bits.

  $(1010)_2 = 10 = A$ et $(0111)_2 = 7$, donc $(1010\,0111)_2 = (\mathrm{A7})_{16}$ $(= 167)$.

  > **4. Démarche.** Les trois octets sont, dans l’ordre, rouge, vert et bleu.

  $(\mathrm{FF})_{16} = 255$, $(80)_{16} = 128$, $(00)_{16} = 0$ : $(255\ ;\ 128\ ;\ 0)$, du rouge à fond et du vert à moitié, c’est-à-dire un **orange**.

  **À retenir.** L’hexadécimal est une écriture compacte du binaire : chaque chiffre code $4$ bits, et un octet s’écrit avec deux chiffres.
---
