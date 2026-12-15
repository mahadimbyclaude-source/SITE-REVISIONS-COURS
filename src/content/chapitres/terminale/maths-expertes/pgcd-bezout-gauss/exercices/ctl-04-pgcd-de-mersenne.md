---
titre: PGCD de deux nombres de la forme 2 puissance n moins 1
type: controle
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - pgcd-bezout-gauss
  - divisibilite-congruences
ordre: 4

enonce: |
  Pour tout entier naturel $n$, on pose $M_n = 2^n - 1$.

  **Partie A. Divisibilité.**

  1. Calculer $M_1, \dots, M_6$.
  2. Soit $a$ et $k$ deux entiers naturels non nuls. Montrer que $M_a$ divise $M_{ak}$. On pourra utiliser $2^a \equiv 1\;[M_a]$.
  3. En déduire que si $M_n$ est un nombre premier (c’est-à-dire s’il n’a pas d’autre diviseur positif que $1$ et lui-même, avec $M_n \geq 2$), alors $n$ n’a pas de diviseur $a$ tel que $1 < a < n$.
  4. Calculer $M_{11}$ et vérifier que $M_{11} = 23 \times 89$. Que peut-on dire de la réciproque de la question 3 ?

  **Partie B. Un PGCD.**

  5. Soit $n > m \geq 1$. Montrer que $M_n = 2^{n-m}M_m + M_{n-m}$.
  6. En déduire que $\operatorname{PGCD}(M_n\,;\,M_m) = \operatorname{PGCD}(M_m\,;\,M_{n-m})$.
  7. En appliquant plusieurs fois ce résultat, calculer $\operatorname{PGCD}(M_{18}\,;\,M_{12})$ sans calculer ces nombres en entier. Vérifier avec leurs valeurs.
  8. Énoncer, sans démonstration, la formule générale que suggère ce calcul, puis l’utiliser pour montrer que $M_{15}$ et $M_{8}$ sont premiers entre eux.

indices:
  - |
    Pour la question 2, élève $2^a \equiv 1\;[M_a]$ à la puissance $k$. Pour la question 3, si $n = ak$ avec $1 < a < n$, alors $M_a$ est un diviseur de $M_n$ strictement compris entre $1$ et $M_n$.
  - |
    Pour la question 6, utilise la propriété $\operatorname{PGCD}(x\,;\,y) = \operatorname{PGCD}(y\,;\,x - qy)$ avec $q = 2^{n-m}$.
  - |
    La question 6 transforme le couple d’exposants $(n\,;\,m)$ en $(m\,;\,n - m)$ : c’est l’algorithme d’Euclide « par soustractions » sur les exposants. Avec $M_0 = 0$, on s’arrête quand un exposant devient nul.

correction: |
  **Partie A.**

  > **1. Démarche.** Calcul direct.

  $M_1 = 1$, $M_2 = 3$, $M_3 = 7$, $M_4 = 15$, $M_5 = 31$, $M_6 = 63$.

  > **2. Démarche.** On travaille modulo $M_a$, où $2^a \equiv 1$ (puisque $2^a - 1 = M_a$).

  $2^a = M_a + 1 \equiv 1\;[M_a]$, donc $2^{ak} = \left(2^a\right)^k \equiv 1^k = 1\;[M_a]$. Ainsi $M_{ak} = 2^{ak} - 1 \equiv 0\;[M_a]$ : $M_a \mid M_{ak}$.

  > **3. Démarche.** On raisonne par contraposée : si $n$ a un diviseur $a$ avec $1 < a < n$, on exhibe un diviseur de $M_n$ autre que $1$ et $M_n$.

  Supposons $n = ak$ avec $1 < a < n$. D’après la question 2, $M_a \mid M_n$. Or $a > 1$ donne $M_a \geq 3 > 1$, et $a < n$ donne $M_a < M_n$. Donc $M_n$ a un diviseur strictement compris entre $1$ et lui-même : il n’est pas premier. Par contraposée, si $M_n$ est premier, $n$ n’a pas de diviseur strict autre que $1$ (et $n \geq 2$ car $M_1 = 1$ n’est pas premier) : $n$ est premier.

  > **4. Démarche.** On calcule et on vérifie le produit.

  $M_{11} = 2048 - 1 = 2047$ et $23 \times 89 = 2047$. Donc $M_{11}$ n’est pas premier, bien que $11$ soit premier : la réciproque de la question 3 est fausse.

  **Partie B.**

  > **5. Démarche.** On développe le membre de droite.

  $2^{n-m}M_m + M_{n-m} = 2^{n-m}\left(2^m - 1\right) + 2^{n-m} - 1 = 2^n - 2^{n-m} + 2^{n-m} - 1 = 2^n - 1 = M_n$.

  > **6. Démarche.** On reconnaît $M_{n-m} = M_n - qM_m$ avec $q = 2^{n-m}$ entier, et on applique la propriété du PGCD vue en cours.

  $\operatorname{PGCD}(M_n\,;\,M_m) = \operatorname{PGCD}\left(M_m\,;\,M_n - 2^{n-m}M_m\right) = \operatorname{PGCD}(M_m\,;\,M_{n-m})$.

  > **7. Démarche.** On applique la question 6 en remplaçant à chaque fois le plus grand exposant par la différence, jusqu’à obtenir $M_0 = 0$.

  $$
  \operatorname{PGCD}(M_{18}\,;\,M_{12}) = \operatorname{PGCD}(M_{12}\,;\,M_6) = \operatorname{PGCD}(M_6\,;\,M_6) = M_6 = 63.
  $$

  (À la deuxième étape, $\operatorname{PGCD}(M_{12}\,;\,M_6) = \operatorname{PGCD}(M_6\,;\,M_6)$ en appliquant la question 6 avec $n = 12$, $m = 6$.)

  Vérification : $M_{12} = 4095 = 63 \times 65$ et $M_{18} = 262\,143 = 63 \times 4161$ ; et $\operatorname{PGCD}(65\,;\,4161) = 1$, car $4161 = 65 \times 64 + 1$.

  > **8. Démarche.** Les exposants suivent l’algorithme d’Euclide : on conjecture la formule, puis on l’applique.

  Formule conjecturée : $\operatorname{PGCD}(M_n\,;\,M_m) = M_{\operatorname{PGCD}(n\,;\,m)}$. Ici $\operatorname{PGCD}(18\,;\,12) = 6$ et on a bien trouvé $M_6$.

  Pour $15$ et $8$ : $\operatorname{PGCD}(15\,;\,8) = 1$, donc $\operatorname{PGCD}(M_{15}\,;\,M_8) = M_1 = 1$. On peut le confirmer avec la question 6 : les exposants passent par $(15\,;\,8)$, $(8\,;\,7)$, $(7\,;\,1)$, $(6\,;\,1)$, …, $(1\,;\,1)$, et le PGCD vaut $M_1 = 1$. Les nombres $M_{15} = 32\,767$ et $M_8 = 255$ sont premiers entre eux.

  Conclusion : $M_a \mid M_{ak}$, donc $M_n$ premier impose $n$ premier (la réciproque est fausse, $M_{11} = 23 \times 89$) ; et $\operatorname{PGCD}(M_n\,;\,M_m) = \operatorname{PGCD}(M_m\,;\,M_{n-m})$, ce qui donne $\operatorname{PGCD}(M_{18}\,;\,M_{12}) = 63$ et $\operatorname{PGCD}(M_{15}\,;\,M_8) = 1$.

  **À retenir.** La propriété $\operatorname{PGCD}(a\,;\,b) = \operatorname{PGCD}(b\,;\,a - qb)$ s’applique à des expressions, pas seulement à des nombres : bien choisir $q$ permet de transformer un PGCD compliqué en un PGCD plus simple. Les nombres $M_n$ premiers sont les **nombres de Mersenne** premiers.
---
