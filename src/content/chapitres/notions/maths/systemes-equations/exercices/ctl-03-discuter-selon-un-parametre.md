---
titre: Discuter selon un paramètre
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - systemes-equations
  - Second degré (Première)
ordre: 3

enonce: |
  **Partie A. Les formules de résolution**

  On considère un système $\begin{cases} ax + by = e \\ cx + dy = f \end{cases}$ dont le déterminant $ad - bc$ n’est pas nul.

  1. En calculant $dL_1 - bL_2$ et $aL_2 - cL_1$, montrer que si $(x\,;\,y)$ est solution, alors $x = \dfrac{ed - bf}{ad - bc}$ et $y = \dfrac{af - ce}{ad - bc}$.
  2. Vérifier que ce couple est bien solution (on pourra se contenter de la première équation).

  **Partie B. Un système avec un paramètre**

  Soit $m$ un réel. On considère le système $(S_m) : \begin{cases} (m - 1)x + 2y = 1 \\ 3x + (m - 2)y = 1 \end{cases}$.

  3. Montrer que le déterminant de $(S_m)$ vaut $(m - 4)(m + 1)$.
  4. Pour $m \neq 4$ et $m \neq -1$, montrer que $(S_m)$ a pour unique solution le couple $\left(\dfrac{1}{m + 1}\,;\,\dfrac{1}{m + 1}\right)$.
  5. Résoudre $(S_4)$.
  6. Résoudre $(S_{-1})$.
  7. Interpréter graphiquement les questions 4 à 6.
  8. Pour quelle valeur de $m$ la solution de $(S_m)$ est-elle un point de la droite d’équation $x + y = 1$ ?

indices:
  - |
    Partie A : dans $dL_1 - bL_2$, les termes en $y$ s’éliminent ($bdy - bdy = 0$). Question 3 : développe $(m - 1)(m - 2) - 6$ et factorise le trinôme obtenu.
  - |
    Question 4 : avec les formules, le numérateur de $x$ est $(m - 2) - 2 = m - 4$, et celui de $y$ est $(m - 1) - 3 = m - 4$. Questions 5 et 6 : remplace $m$ par sa valeur et compare les deux équations.

correction: |
  > **1. Démarche.** On fait deux combinaisons, chacune éliminant une inconnue.

  $dL_1 - bL_2$ : $(ad - bc)x + (bd - bd)y = ed - bf$, soit $(ad - bc)x = ed - bf$. Comme $ad - bc \neq 0$, $x = \dfrac{ed - bf}{ad - bc}$.

  $aL_2 - cL_1$ : $(ad - bc)y = af - ce$, d’où $y = \dfrac{af - ce}{ad - bc}$.

  > **2. Démarche.** On remplace dans $ax + by$ et on vérifie qu’on trouve $e$.

  $a \times \dfrac{ed - bf}{ad - bc} + b \times \dfrac{af - ce}{ad - bc} = \dfrac{aed - abf + abf - bce}{ad - bc} = \dfrac{e(ad - bc)}{ad - bc} = e$. (Le calcul est le même pour la seconde équation.)

  > **3. Démarche.** On calcule $ad - bc$, puis on factorise le trinôme.

  $(m - 1)(m - 2) - 2 \times 3 = m^2 - 3m + 2 - 6 = m^2 - 3m - 4$. Ses racines sont $-1$ et $4$ ($\Delta = 9 + 16 = 25$), donc $m^2 - 3m - 4 = (m - 4)(m + 1)$.

  > **4. Démarche.** Le déterminant est non nul : on applique les formules de la partie A, puis on simplifie par $m - 4$.

  $$
  x = \frac{1 \times (m - 2) - 2 \times 1}{(m - 4)(m + 1)} = \frac{m - 4}{(m - 4)(m + 1)} = \frac{1}{m + 1}, \qquad y = \frac{(m - 1) \times 1 - 3 \times 1}{(m - 4)(m + 1)} = \frac{1}{m + 1}.
  $$

  Vérification pour $m = 0$ : $\begin{cases} -x + 2y = 1 \\ 3x - 2y = 1 \end{cases}$ a pour solution $(1\,;\,1)$, et $\dfrac{1}{0 + 1} = 1$.

  > **5. Démarche.** On remplace $m$ par $4$ et on compare les équations.

  $(S_4) : \begin{cases} 3x + 2y = 1 \\ 3x + 2y = 1 \end{cases}$ : les deux équations sont identiques. Les solutions sont les couples $\left(t\,;\,\dfrac{1 - 3t}{2}\right)$ avec $t \in \R$ : il y en a une infinité.

  > **6. Démarche.** On remplace $m$ par $-1$.

  $(S_{-1}) : \begin{cases} -2x + 2y = 1 \\ 3x - 3y = 1 \end{cases}$, c’est-à-dire $x - y = -\dfrac{1}{2}$ et $x - y = \dfrac{1}{3}$ : c’est impossible. $(S_{-1})$ n’a aucune solution.

  > **7. Démarche.** Chaque équation est celle d’une droite : on traduit le nombre de solutions en position relative.

  Pour $m \notin \{-1\,;\,4\}$, les deux droites sont sécantes, au point $\left(\dfrac{1}{m + 1}\,;\,\dfrac{1}{m + 1}\right)$, qui est sur la droite d’équation $y = x$. Pour $m = 4$, elles sont confondues. Pour $m = -1$, elles sont parallèles et distinctes.

  > **8. Démarche.** On écrit la condition $x + y = 1$ avec la solution trouvée à la question 4 (pour $m = 4$, il y a une infinité de solutions, donc on l’exclut).

  $\dfrac{2}{m + 1} = 1 \iff m + 1 = 2 \iff m = 1$. Vérification : $(S_1) : \begin{cases} 2y = 1 \\ 3x - y = 1 \end{cases}$ donne $y = \dfrac{1}{2}$ et $x = \dfrac{1}{2}$, et $x + y = 1$.

  **À retenir.** Pour discuter un système avec paramètre : on factorise le déterminant, on résout le cas général avec les formules, puis on traite à part chaque valeur qui annule le déterminant.
---
