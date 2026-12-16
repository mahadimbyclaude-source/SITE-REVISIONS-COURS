---
titre: Choisir un masque
type: application
notion: Masque de sous-réseau
difficulte: Moyen
ordre: 3

enonce: |
  1. Calculer le nombre d’hôtes possibles dans un réseau $/24$, $/26$ et $/16$.
  2. Une salle de classe compte $50$ appareils. Quel est le plus grand masque (le réseau le plus petit) qui convient ?
  3. Une entreprise doit connecter $1\,000$ appareils dans un seul réseau. Quel masque choisir ?
  4. Pourquoi retire-t-on $2$ dans la formule du nombre d’hôtes ?

indices:
  - |
    Nombre d’hôtes : $2^{32 - n} - 2$.
  - |
    On cherche le plus petit nombre $h$ de bits d’hôte tel que $2^h - 2$ soit au moins égal au nombre d’appareils.

correction: |
  > **1. Démarche.** $2^{32 - n} - 2$.

  $/24$ : $2^8 - 2 = 254$ ; $/26$ : $2^6 - 2 = 62$ ; $/16$ : $2^{16} - 2 = 65\,534$.

  > **2. Démarche.** $2^5 - 2 = 30$ ne suffit pas, $2^6 - 2 = 62$ suffit.

  $6$ bits d’hôte : masque $/26$ (`255.255.255.192`).

  > **3. Démarche.** $2^{10} - 2 = 1\,022 \geq 1\,000$.

  $10$ bits d’hôte : masque $/22$ (`255.255.252.0`).

  > **4. Démarche.** Deux adresses sont réservées.

  L’adresse dont la partie hôte ne contient que des $0$ désigne le réseau lui-même ; celle dont la partie hôte ne contient que des $1$ est l’adresse de diffusion (un message envoyé à tous les appareils du réseau).

  **À retenir.** Pour $N$ appareils, on prend le plus petit nombre $h$ de bits d’hôte tel que $2^h - 2 \geq N$, et le masque $/(32 - h)$.
---
