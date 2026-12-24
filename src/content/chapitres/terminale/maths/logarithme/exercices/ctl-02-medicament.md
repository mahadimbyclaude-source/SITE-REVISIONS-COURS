---
titre: Injections répétées d’un médicament
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - logarithme
  - suites
ordre: 2

enonce: |
  **Partie A. Une seule injection.** On injecte à un patient $10$ mL d’un médicament. Chaque heure, $20\,\%$ de la quantité présente dans le sang est éliminée. On note $q_n$ la quantité (en mL) présente au bout de $n$ heures, avec $q_0 = 10$.

  1. Justifier que $(q_n)$ est géométrique et exprimer $q_n$ en fonction de $n$.
  2. Au bout de combien d’heures entières la quantité devient-elle inférieure à $1$ mL ?
  3. On appelle demi-vie le temps au bout duquel la quantité a diminué de moitié. Montrer que la quantité devient inférieure ou égale à la moitié de la quantité initiale au bout de $4$ heures, mais pas avant.

  **Partie B. Des injections répétées.** Un autre patient reçoit une première injection de $4$ mL. Ensuite, chaque heure, $20\,\%$ de la quantité présente est éliminée, puis on injecte $2$ mL. On note $u_n$ la quantité (en mL) présente juste après la $n$-ième heure, avec $u_0 = 4$.

  4. Justifier que $u_{n+1} = 0,8\,u_n + 2$, et calculer $u_1$ et $u_2$.
  5. On pose $v_n = u_n - 10$. Montrer que $(v_n)$ est géométrique, puis que $u_n = 10 - 6 \times 0,8^n$.
  6. Déterminer la limite de $(u_n)$ et interpréter.
  7. Le traitement est efficace quand la quantité dépasse $9,5$ mL. À partir de combien d’heures le traitement est-il efficace ?
  8. Compléter le programme suivant pour qu’il affiche la réponse de la question 7.

     ```python
     n = 0
     u = 4
     while ...:
         u = ...
         n = n + 1
     print(n)
     ```

indices:
  - |
    Perdre $20\,\%$, c’est multiplier par $0,8$. Pour les seuils, isole $0,8^n$, applique $\ln$, et change le sens en divisant par $\ln 0,8 < 0$.
  - |
    Pour la question 5, exprime $v_{n+1}$ en fonction de $u_n$, puis fais apparaître $v_n$ : $v_{n+1} = 0,8u_n - 8 = 0,8(u_n - 10)$.
  - |
    Pour la question 6, utilise la limite de $q^n$ quand $0 < q < 1$. Pour la question 7, résous $10 - 6 \times 0,8^n > 9,5$.

correction: |
  **Partie A.**

  > **1. Démarche.** Une perte d’un même pourcentage à chaque étape se traduit par une multiplication par un même coefficient : c’est une suite géométrique.

  **Étape 1 : coefficient.** Perdre $20\,\%$, c’est garder $80\,\%$, donc multiplier par $1 - 0{,}2 = 0{,}8$ :

  $$
  q_{n+1} = 0{,}8\,q_n.
  $$

  **Conclusion.** $(q_n)$ est géométrique de raison $0{,}8$ et de premier terme $q_0 = 10$, donc $q_n = 10 \times 0{,}8^n$.

  > **2. Démarche.** On traduit la question par une inéquation, on isole $0{,}8^n$, puis on applique $\ln$ pour obtenir $n$. On divise par $\ln 0{,}8$, qui est négatif : le sens change.

  $$
  \begin{aligned}
  10 \times 0{,}8^n < 1 &\iff 0{,}8^n < 0{,}1 \\
  &\iff n\ln 0{,}8 < \ln 0{,}1 \\
  &\iff n > \frac{\ln 0{,}1}{\ln 0{,}8}.
  \end{aligned}
  $$

  Or $\dfrac{\ln 0{,}1}{\ln 0{,}8} \approx 10{,}3$.

  **Conclusion.** La quantité devient inférieure à $1$ mL au bout de $11$ heures.

  > **3. Démarche.** On résout $q_n \leq 5$ de la même façon, puis on vérifie avec les termes $q_3$ et $q_4$.

  **Étape 1 : inéquation.** La moitié de $10$ mL est $5$ mL :

  $$
  \begin{aligned}
  q_n \leq 5 &\iff 0{,}8^n \leq 0{,}5 \\
  &\iff n \geq \frac{\ln 0{,}5}{\ln 0{,}8}.
  \end{aligned}
  $$

  Or $\dfrac{\ln 0{,}5}{\ln 0{,}8} \approx 3{,}1$ : le plus petit entier est $4$.

  **Étape 2 : vérification.**

  $$
  \begin{aligned}
  q_3 &= 10 \times 0{,}512 = 5{,}12 > 5 \\
  q_4 &= 10 \times 0{,}4096 = 4{,}096 \leq 5
  \end{aligned}
  $$

  **Conclusion.** La quantité est inférieure ou égale à la moitié de la quantité initiale au bout de $4$ heures, mais pas avant.

  **Partie B.**

  > **4. Démarche.** On décrit ce qui se passe pendant une heure, dans l’ordre de l’énoncé : d’abord l’élimination (multiplication par $0{,}8$), puis l’injection (ajout de $2$).

  **Étape 1 : une heure de traitement.** On part de $u_n$. Après l’élimination de $20\,\%$, il reste $0{,}8\,u_n$. Après l’injection de $2$ mL, il y a $0{,}8\,u_n + 2$.

  **Étape 2 : premiers termes.**

  $$
  \begin{aligned}
  u_1 &= 0{,}8 \times 4 + 2 = 5{,}2 \\
  u_2 &= 0{,}8 \times 5{,}2 + 2 = 6{,}16
  \end{aligned}
  $$

  **Conclusion.** $u_{n+1} = 0{,}8\,u_n + 2$, $u_1 = 5{,}2$ et $u_2 = 6{,}16$.

  > **5. Démarche.** Pour montrer que $(v_n)$ est géométrique, on exprime $v_{n+1}$ en fonction de $v_n$. On termine en revenant à $u_n = v_n + 10$.

  **Étape 1 : $(v_n)$ est géométrique.** Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  v_{n+1} &= u_{n+1} - 10 \\
  &= 0{,}8\,u_n + 2 - 10 \\
  &= 0{,}8\,u_n - 8 \\
  &= 0{,}8\,(u_n - 10) \\
  &= 0{,}8\,v_n.
  \end{aligned}
  $$

  **Étape 2 : expression de $v_n$.** La raison est $0{,}8$ et le premier terme est $v_0 = 4 - 10 = -6$, donc $v_n = -6 \times 0{,}8^n$.

  **Conclusion.** Comme $u_n = v_n + 10$, on a $u_n = 10 - 6 \times 0{,}8^n$.

  *Vérification :* $10 - 6 \times 0{,}8 = 5{,}2 = u_1$.

  > **6. Démarche.** On utilise la limite de référence : $q^n \to 0$ quand $-1 < q < 1$. Puis on applique les opérations sur les limites.

  **Étape 1 : limite.** $0 < 0{,}8 < 1$, donc $0{,}8^n$ tend vers $0$. Alors $6 \times 0{,}8^n$ tend aussi vers $0$.

  **Conclusion.** $\lim\limits_{n \to +\infty} u_n = 10$. À long terme, la quantité de médicament dans le sang se stabilise autour de $10$ mL : chaque heure, l’injection de $2$ mL compense alors exactement les $20\,\%$ éliminés.

  > **7. Démarche.** On résout l’inéquation $u_n > 9{,}5$ en isolant $0{,}8^n$, puis en appliquant $\ln$.

  $$
  \begin{aligned}
  u_n > 9{,}5 &\iff 10 - 6 \times 0{,}8^n > 9{,}5 \\
  &\iff 6 \times 0{,}8^n < 0{,}5 \\
  &\iff 0{,}8^n < \frac{1}{12} \\
  &\iff n\ln 0{,}8 < -\ln 12 \\
  &\iff n > \frac{-\ln 12}{\ln 0{,}8}.
  \end{aligned}
  $$

  Or $\dfrac{-\ln 12}{\ln 0{,}8} \approx 11{,}1$.

  **Conclusion.** Le traitement est efficace à partir de $12$ heures.

  > **8. Démarche.** La boucle tourne tant que le traitement n’est pas efficace, c’est-à-dire tant que $u \leq 9{,}5$. À chaque tour, on applique la relation de récurrence.

  ```python
  n = 0
  u = 4
  while u <= 9.5:
      u = 0.8 * u + 2
      n = n + 1
  print(n)
  ```

  Le programme affiche $12$.

  **À retenir.** Une suite géométrique de raison $q \in \interoo{0}{1}$ tend vers $0$ ; les seuils se calculent avec $\ln$, en changeant le sens de l’inégalité car $\ln q < 0$. Pour une suite $u_{n+1} = au_n + b$, on passe par une suite auxiliaire géométrique $v_n = u_n - \ell$, où $\ell$ est la limite.
---
