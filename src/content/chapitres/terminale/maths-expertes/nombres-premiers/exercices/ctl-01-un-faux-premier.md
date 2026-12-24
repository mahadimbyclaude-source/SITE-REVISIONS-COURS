---
titre: Un nombre qui trompe le test de Fermat
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - nombres-premiers
  - divisibilite-congruences
ordre: 1

enonce: |
  On appelle **test de Fermat en base $a$** le calcul du reste de $a^{n-1}$ modulo $n$. D’après le petit théorème de Fermat, si $n$ est premier et ne divise pas $a$, ce reste vaut $1$.

  1. Calculer le reste de $2^{14}$ modulo $15$. Que peut-on en déduire sur $15$, sans chercher ses diviseurs ?
  2. On considère $n = 341$.
     - **a.** Montrer que $341$ n’est pas premier.
     - **b.** Vérifier que $2^{10} \equiv 1\;[341]$, puis en déduire le reste de $2^{340}$ modulo $341$.
     - **c.** Le test de Fermat en base $2$ permet-il de détecter que $341$ n’est pas premier ? Que dire de la réciproque du petit théorème de Fermat ?
  3. On fait maintenant le test en base $3$.
     - **a.** Déterminer le reste de $3^{340}$ modulo $11$.
     - **b.** Montrer que $3^{5} \equiv -5\;[31]$, puis déterminer le reste de $3^{340}$ modulo $31$.
     - **c.** En déduire que $3^{340} \not\equiv 1\;[341]$. Conclure.

indices:
  - |
    $2^4 = 16 \equiv 1\;[15]$. Si $n$ était premier, que vaudrait $2^{n-1}$ modulo $n$ ?
  - |
    $1024 = 3 \times 341 + 1$ et $340 = 10 \times 34$. Pour le modulo $11$, utilise Fermat : $3^{10} \equiv 1\;[11]$ ; pour le modulo $31$, $3^{30} \equiv 1\;[31]$ et $340 = 30 \times 11 + 10$.
  - |
    Si $3^{340} \equiv 1\;[341]$, alors $3^{340} \equiv 1\;[31]$, puisque $31$ divise $341$.

correction: |
  > **1. Démarche.** On calcule le reste, puis on utilise la contraposée du petit théorème de Fermat.

  **Étape 1 : reste.** $2^4 = 16 \equiv 1\;[15]$ et $14 = 4 \times 3 + 2$ :

  $$
  \begin{aligned}
  2^{14} &= \left(2^4\right)^3 \times 2^2 \\
  &\equiv 1^3 \times 4\;[15] \\
  &\equiv 4\;[15].
  \end{aligned}
  $$

  **Étape 2 : contraposée du théorème de Fermat.** Si $15$ était premier, comme il ne divise pas $2$, on aurait $2^{14} \equiv 1\;[15]$. Ce n’est pas le cas.

  **Conclusion.** Le reste est $4$, donc $15$ n’est pas premier. On l’a montré sans le factoriser.

  > **2.a. Démarche.** On cherche un diviseur premier inférieur à $\sqrt{341} \approx 18{,}5$.

  $\sqrt{341} \approx 18{,}5$ : on teste les nombres premiers jusqu’à $17$. On trouve $341 = 11 \times 31$.

  **Conclusion.** $341$ n’est pas premier.

  > **2.b. Démarche.** On calcule $2^{10}$, puis on élève à la puissance $34$.

  **Étape 1 : puissance $10$.** $2^{10} = 1\,024 = 3 \times 341 + 1$, donc $2^{10} \equiv 1\;[341]$.

  **Étape 2 : puissance $340$.** $340 = 10 \times 34$ :

  $$
  2^{340} = \left(2^{10}\right)^{34} \equiv 1^{34} \equiv 1\;[341].
  $$

  **Conclusion.** Le reste de $2^{340}$ dans la division par $341$ est $1$.

  > **2.c. Démarche.** On compare le résultat à ce que donnerait un nombre premier.

  **Étape 1 : résultat du test.** Pour $n = 341$, le reste de $2^{n-1}$ est $1$, exactement comme pour un nombre premier.

  **Conclusion.** Le test en base $2$ ne détecte pas que $341$ n’est pas premier. La réciproque du petit théorème de Fermat (« si $a^{n-1} \equiv 1\;[n]$, alors $n$ est premier ») est donc **fausse**. On dit que $341$ est un **pseudo-premier** en base $2$.

  > **3.a. Démarche.** $11$ est premier et ne divise pas $3$ : Fermat donne $3^{10} \equiv 1\;[11]$.

  $11$ est premier et ne divise pas $3$, donc $3^{10} \equiv 1\;[11]$. Comme $340 = 10 \times 34$ :

  $$
  3^{340} = \left(3^{10}\right)^{34} \equiv 1^{34} \equiv 1\;[11].
  $$

  **Conclusion.** Le reste est $1$.

  > **3.b. Démarche.** Calcul direct, puis Fermat modulo $31$ ($31$ premier, ne divise pas $3$).

  **Étape 1 : puissance $5$.** $3^5 = 243 = 7 \times 31 + 26$, et $26 - 31 = -5$. Donc $3^5 \equiv 26 \equiv -5\;[31]$.

  **Étape 2 : puissance $10$.** $3^{10} = \left(3^5\right)^2 \equiv (-5)^2 = 25\;[31]$.

  **Étape 3 : puissance $340$.** $31$ est premier et ne divise pas $3$, donc $3^{30} \equiv 1\;[31]$. Comme $340 = 30 \times 11 + 10$ :

  $$
  3^{340} = \left(3^{30}\right)^{11} \times 3^{10} \equiv 25\;[31].
  $$

  **Conclusion.** Le reste est $25$.

  > **3.c. Démarche.** Par l’absurde, on « descend » la congruence modulo $341$ en une congruence modulo $31$.

  **Étape 1 : supposition.** On suppose que $3^{340} \equiv 1\;[341]$ : $341$ divise $3^{340} - 1$. Comme $31$ divise $341$, $31$ divise aussi $3^{340} - 1$, donc $3^{340} \equiv 1\;[31]$.

  **Étape 2 : contradiction.** D’après la question 3.b, $3^{340} \equiv 25\;[31]$, et $25 \not\equiv 1\;[31]$.

  **Conclusion.** $3^{340} \not\equiv 1\;[341]$. Le test de Fermat en base $3$ prouve que $341$ n’est pas premier, alors que le test en base $2$ échouait. Un test réussi ne prouve donc pas qu’un nombre est premier.

  **À retenir.** Le petit théorème de Fermat sert à prouver qu’un nombre **n’est pas** premier : s’il existe $a$ non multiple de $n$ avec $a^{n-1} \not\equiv 1\;[n]$, alors $n$ est composé. La réciproque est fausse.
---
