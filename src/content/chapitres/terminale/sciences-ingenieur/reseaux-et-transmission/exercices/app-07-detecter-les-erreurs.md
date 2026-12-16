---
titre: Détecter les erreurs
type: application
notion: Détection des erreurs
difficulte: Moyen
ordre: 7

enonce: |
  **Bit de parité.** On transmet des mots de $7$ bits suivis d’un bit de parité paire.

  1. Ajouter le bit de parité aux mots $1011\,001$ et $0110\,110$.
  2. Le récepteur reçoit $1011\,0011$ (parité comprise). Y a-t-il une erreur ?
  3. Montrer, sur un exemple, qu’une erreur portant sur deux bits n’est pas détectée.

  **Somme de contrôle.** Un protocole envoie quatre nombres (entre $0$ et $255$), suivis d’une somme de contrôle égale au reste de la division de leur somme par $256$.

  4. Calculer la somme de contrôle de $120$, $45$, $200$, $17$.
  5. Le récepteur reçoit $120$, $45$, $201$, $17$ et la somme de contrôle calculée à la question 4. Détecte-t-il l’erreur ?

indices:
  - |
    Parité paire : le nombre total de $1$ (données et parité) doit être pair.
  - |
    $120 + 45 + 200 + 17 = 382$, et $382 = 256 + 126$.

correction: |
  > **1. Démarche.** On compte les $1$.

  $1011\,001$ contient quatre $1$ : parité $0$, d’où $1011\,0010$. $0110\,110$ contient quatre $1$ : parité $0$, d’où $0110\,1100$.

  > **2. Démarche.** On compte tous les $1$ reçus.

  $1011\,0011$ contient cinq $1$ : nombre impair, il y a une erreur.

  > **3. Démarche.** On inverse deux bits d’un mot correct.

  $1011\,0010$ (correct) devient $0111\,0010$ si les deux premiers bits sont inversés : il contient toujours quatre $1$, la parité est respectée et l’erreur passe inaperçue.

  > **4. Démarche.** Somme, puis reste de la division par $256$.

  $382 - 256 = 126$ : la somme de contrôle vaut $126$.

  > **5. Démarche.** Le récepteur refait le calcul.

  $120 + 45 + 201 + 17 = 383$, de reste $127 \neq 126$ : l’erreur est détectée, et le message sera réémis.

  **À retenir.** L’émetteur ajoute des informations calculées à partir des données ; le récepteur refait le calcul pour détecter les erreurs. La parité ne détecte que les erreurs portant sur un nombre impair de bits.
---
