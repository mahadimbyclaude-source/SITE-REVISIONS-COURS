---
titre: Le code ASCII
type: application
notion: Codage binaire
difficulte: Facile
ordre: 3

enonce: |
  Dans le code ASCII, les lettres majuscules de « A » à « Z » ont les codes $65$ à $90$, et les minuscules de « a » à « z » les codes $97$ à $122$.

  1. Écrire en binaire, sur un octet, les codes de « A » et de « a ». Quel bit les distingue ?
  2. Écrire en hexadécimal le message « SI ». (Code de « S » : $83$ ; code de « I » : $73$.)
  3. Combien de bits faut-il au minimum pour coder les $26$ lettres majuscules seules ? Les $26$ lettres et les $10$ chiffres ?
  4. Un texte de $2\,000$ caractères est codé en ASCII, à raison d’un octet par caractère. Quelle est sa taille, en octets et en bits ?

indices:
  - |
    $65 = 64 + 1$ et $97 = 64 + 32 + 1$.
  - |
    Avec $n$ bits, on code $2^n$ caractères différents.

correction: |
  > **1. Démarche.** Décomposition en puissances de $2$.

  $65 = 64 + 1 = (0100\,0001)_2$ et $97 = 64 + 32 + 1 = (0110\,0001)_2$. Ils ne diffèrent que par le bit de poids $32$ : passer de majuscule à minuscule, c’est mettre ce bit à $1$.

  > **2. Démarche.** On convertit chaque code en hexadécimal.

  $83 = 5 \times 16 + 3 = (53)_{16}$ et $73 = 4 \times 16 + 9 = (49)_{16}$ : « SI » s’écrit $53\ 49$ en hexadécimal.

  > **3. Démarche.** On cherche le plus petit $n$ tel que $2^n$ soit au moins le nombre de caractères.

  $26$ lettres : $2^4 = 16$ ne suffit pas, $2^5 = 32$ suffit : $5$ bits. $36$ caractères : $2^5 = 32$ ne suffit plus, il faut $6$ bits ($64$ valeurs).

  > **4. Démarche.** Un octet par caractère, $8$ bits par octet.

  $2\,000$ octets, soit $16\,000$ bits.

  **À retenir.** Un texte est stocké comme une suite de nombres : un code par caractère. Pour coder $M$ objets différents, il faut $n$ bits avec $2^n \geq M$.
---
