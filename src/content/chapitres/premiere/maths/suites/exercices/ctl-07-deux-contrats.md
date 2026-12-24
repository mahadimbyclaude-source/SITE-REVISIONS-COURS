---
titre: Choisir entre deux contrats de travail
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - suites
ordre: 7

enonce: |
  Une entreprise propose deux contrats, avec le même salaire annuel de $24\,000$ euros la première année :

  - **contrat A** : le salaire annuel augmente de $900$ euros chaque année ;
  - **contrat B** : le salaire annuel augmente de $3\,\%$ chaque année.

  On note $a_n$ et $b_n$ les salaires annuels (en euros) de l’année $n$ avec chaque contrat, l’année $0$ étant la première année. Ainsi $a_0 = b_0 = 24\,000$.

  1. Calculer $a_1$, $a_2$, $b_1$ et $b_2$.
  2. Déterminer la nature de chacune des suites $(a_n)$ et $(b_n)$, puis exprimer $a_n$ et $b_n$ en fonction de $n$.
  3. Calculer $a_{10}$ et $b_{10}$ (arrondi à l’euro). Quel contrat offre le meilleur salaire l’année $10$ ?
  4. On cherche la première année où le salaire du contrat B dépasse strictement celui du contrat A. Compléter le programme suivant, puis donner la valeur affichée.

     ```python
     n = 0
     a = 24000
     b = 24000
     while ...:
         n = n + 1
         a = ...
         b = ...
     print(n)
     ```

  5. Un salarié reste $10$ ans dans l’entreprise (années $0$ à $9$). Calculer le total des salaires perçus avec chaque contrat (arrondi à l’euro).
  6. Même question pour un salarié qui reste $20$ ans, puis $30$ ans. Quel conseil donner à une personne qui hésite entre les deux contrats ?

indices:
  - |
    Une augmentation d’un **même montant** chaque année donne une suite arithmétique ; une augmentation d’un **même pourcentage** donne une suite géométrique.
  - |
    Pour le programme, la boucle doit continuer tant que le contrat B ne dépasse pas strictement le contrat A. Pour trouver la valeur affichée, calcule $a_n$ et $b_n$ à la calculatrice autour de $n = 15$.
  - |
    De l’année $0$ à l’année $9$, il y a $10$ termes. Utilise (nombre de termes) $\times \dfrac{\text{premier} + \text{dernier}}{2}$ pour A, et $b_0 \times \dfrac{1 - q^{N}}{1 - q}$ pour $N$ termes de B.

correction: |
  > **1. Démarche.** On traduit chaque phrase de l’énoncé : « augmenter de $900$ euros » signifie **ajouter** $900$ ; « augmenter de $3\,\%$ » signifie **multiplier** par $1 + \dfrac{3}{100} = 1{,}03$.

  **Étape 1 : contrat A.** On ajoute $900$ chaque année :

  - $a_1 = 24\,000 + 900 = 24\,900$ ;
  - $a_2 = 24\,900 + 900 = 25\,800$.

  **Étape 2 : contrat B.** On multiplie par $1{,}03$ chaque année :

  - $b_1 = 24\,000 \times 1{,}03 = 24\,720$ ;
  - $b_2 = 24\,720 \times 1{,}03 = 25\,461{,}6$.

  > **2. Démarche.** On écrit la relation qui permet de passer d’une année à la suivante, puis on reconnaît une définition du cours.

  **Étape 1 : la suite $(a_n)$.** Pour tout $n \in \N$, $a_{n+1} = a_n + 900$. On ajoute toujours le même nombre : $(a_n)$ est **arithmétique** de raison $900$ et de premier terme $a_0 = 24\,000$. Donc, pour tout $n \in \N$,

  $$
  a_n = a_0 + nr = 24\,000 + 900n.
  $$

  **Étape 2 : la suite $(b_n)$.** Pour tout $n \in \N$, $b_{n+1} = 1{,}03\,b_n$. On multiplie toujours par le même nombre : $(b_n)$ est **géométrique** de raison $1{,}03$ et de premier terme $b_0 = 24\,000$. Donc, pour tout $n \in \N$,

  $$
  b_n = b_0 \times q^n = 24\,000 \times 1{,}03^n.
  $$

  > **3. Démarche.** Avec les formules explicites, on calcule directement les termes de rang $10$, sans passer par les précédents.

  $$
  a_{10} = 24\,000 + 900 \times 10 = 33\,000,
  $$

  $$
  b_{10} = 24\,000 \times 1{,}03^{10} \approx 32\,254.
  $$

  **Conclusion.** L’année $10$, le contrat A offre encore le meilleur salaire : l’écart est de $33\,000 - 32\,254 = 746$ euros environ.

  > **4. Démarche.** La boucle `while` doit tourner tant que la condition cherchée n’est **pas** atteinte. On cherche « $b > a$ », donc on continue tant que $b \leq a$. À chaque tour, on passe à l’année suivante en appliquant les deux relations de récurrence.

  **Étape 1 : le programme.** On continue tant que B n’a pas dépassé A, c’est-à-dire tant que `b <= a` :

  ```python
  n = 0
  a = 24000
  b = 24000
  while b <= a:
      n = n + 1
      a = a + 900
      b = 1.03 * b
  print(n)
  ```

  Au départ $a = b$ : la condition `b <= a` est vraie, donc la boucle démarre bien. Avec `b < a`, elle s’arrêterait tout de suite.

  **Étape 2 : valeur affichée.** On compare les termes à la calculatrice :

  | $n$ | $14$ | $15$ | $16$ |
  | --- | --- | --- | --- |
  | $a_n$ | $36\,600$ | $37\,500$ | $38\,400$ |
  | $b_n$ (arrondi) | $36\,302$ | $37\,391$ | $38\,513$ |

  On a $b_{15} \leq a_{15}$, donc la boucle continue, puis $b_{16} > a_{16}$, donc elle s’arrête avec $n = 16$.

  **Conclusion.** Le programme affiche $16$ : c’est l’année $16$ que le salaire annuel du contrat B dépasse pour la première fois celui du contrat A.

  > **5. Démarche.** Le total perçu est une somme de termes consécutifs. On compte d’abord les termes (de l’année $0$ à l’année $9$, il y en a $10$), puis on applique la formule adaptée à chaque type de suite.

  De l’année $0$ à l’année $9$, il y a $10$ termes.

  **Étape 1 : contrat A.** La suite est arithmétique et son dernier terme est $a_9 = 24\,000 + 900 \times 9 = 32\,100$ :

  $$
  \begin{aligned}
  a_0 + a_1 + \cdots + a_9 &= 10 \times \frac{a_0 + a_9}{2} \\
  &= 10 \times \frac{24\,000 + 32\,100}{2} \\
  &= 10 \times 28\,050 \\
  &= 280\,500.
  \end{aligned}
  $$

  **Étape 2 : contrat B.** La suite est géométrique de raison $1{,}03$ :

  $$
  \begin{aligned}
  b_0 + b_1 + \cdots + b_9 &= 24\,000 \times \frac{1 - 1{,}03^{10}}{1 - 1{,}03} \\
  &\approx 275\,133.
  \end{aligned}
  $$

  **Conclusion.** Sur $10$ ans, le contrat A rapporte $280\,500$ euros et le contrat B environ $275\,133$ euros : A rapporte environ $5\,367$ euros de plus.

  > **6. Démarche.** On refait le même calcul avec $20$ puis $30$ termes. Il faut à chaque fois recalculer le dernier terme pour A, et changer l’exposant pour B.

  **Étape 1 : $20$ ans (années $0$ à $19$).** On a $a_{19} = 24\,000 + 900 \times 19 = 41\,100$ :

  $$
  \begin{aligned}
  a_0 + \cdots + a_{19} &= 20 \times \frac{24\,000 + 41\,100}{2} \\
  &= 651\,000,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  b_0 + \cdots + b_{19} &= 24\,000 \times \frac{1 - 1{,}03^{20}}{1 - 1{,}03} \\
  &\approx 644\,889.
  \end{aligned}
  $$

  Le contrat A rapporte encore plus au total, même si B donne un meilleur salaire annuel depuis l’année $16$ : B n’a pas encore rattrapé son retard.

  **Étape 2 : $30$ ans (années $0$ à $29$).** On a $a_{29} = 24\,000 + 900 \times 29 = 50\,100$ :

  $$
  \begin{aligned}
  a_0 + \cdots + a_{29} &= 30 \times \frac{24\,000 + 50\,100}{2} \\
  &= 1\,111\,500,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  b_0 + \cdots + b_{29} &= 24\,000 \times \frac{1 - 1{,}03^{30}}{1 - 1{,}03} \\
  &\approx 1\,141\,810.
  \end{aligned}
  $$

  Cette fois, le contrat B est plus avantageux, d’environ $30\,000$ euros.

  **Conclusion.** Tout dépend de la durée pendant laquelle la personne pense rester dans l’entreprise. En refaisant le calcul pour d’autres durées, on trouve que le contrat A rapporte plus au total jusqu’à $23$ ans, et le contrat B à partir de $24$ ans. Pour quelques années, ou même une vingtaine, il vaut mieux choisir A ; pour une très longue carrière, B.

  **À retenir.** Une croissance arithmétique (on ajoute) peut être en avance au début, mais une croissance géométrique de raison $q > 1$ (on multiplie) finit toujours par la dépasser. Pour comparer des totaux, on utilise les formules de somme, en comptant bien les termes.
---
