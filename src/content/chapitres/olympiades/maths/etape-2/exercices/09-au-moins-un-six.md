---
titre: Au moins un six
type: olympiade
theme: Probabilités
difficulte: Moyen
duree_estimee: 20
ordre: 9
enonce: |
  Au dix-septième siècle, le chevalier de Méré jouait à deux jeux de dés. Les dés sont équilibrés, à six faces.

  - **Jeu 1 :** on lance un dé $4$ fois. On gagne si l’on obtient au moins un six.
  - **Jeu 2 :** on lance deux dés $24$ fois. On gagne si l’on obtient au moins un double six.

  1. On lance un dé deux fois. Calculer la probabilité de n’obtenir aucun six, puis celle d’obtenir au moins un six. Est-ce $\dfrac{2}{6}$ ?
  2. Calculer la probabilité de gagner au jeu 1.
  3. Calculer la probabilité de gagner au jeu 2.
  4. Le chevalier pensait que les deux jeux étaient équivalents, car $\dfrac{4}{6} = \dfrac{24}{36}$. Que peut-on lui répondre ?
indices:
  - |
    Piste générale : « au moins un six » est difficile à calculer directement, mais son contraire, « aucun six », est très simple.
  - |
    Plus précis : à chaque lancer, la probabilité de ne pas faire six est $\dfrac{5}{6}$. Les lancers sont indépendants : on multiplie. Avec deux dés, la probabilité de ne pas faire un double six est $\dfrac{35}{36}$.
correction: |
  > **1. Démarche.** On calcule d’abord la probabilité du contraire. Les lancers sont indépendants, donc on multiplie les probabilités.

  **Étape 1 : aucun six.** À chaque lancer, la probabilité de ne pas obtenir six est $\dfrac{5}{6}$.

  $$
  \frac{5}{6} \times \frac{5}{6} = \frac{25}{36}
  $$

  **Étape 2 : au moins un six.**

  $$
  1 - \frac{25}{36} = \frac{11}{36}
  $$

  **Conclusion.** La probabilité est $\dfrac{11}{36}$, et non $\dfrac{2}{6} = \dfrac{12}{36}$. On ne peut pas additionner les probabilités : le cas « six aux deux lancers » serait compté deux fois.

  > **2. Démarche.** On applique la même méthode avec $4$ lancers.

  $$
  \begin{aligned}
  1 - \left(\frac{5}{6}\right)^4 &= 1 - \frac{625}{1\,296} \\
  &= \frac{671}{1\,296} \\
  &\approx 0{,}518
  \end{aligned}
  $$

  **Conclusion.** Au jeu 1, on gagne avec une probabilité d’environ $0{,}518$ : un peu plus d’une chance sur deux.

  > **3. Démarche.** Avec deux dés, il y a $36$ résultats possibles, et un seul est un double six.

  À chaque lancer, la probabilité de ne pas obtenir de double six est $\dfrac{35}{36}$. Après $24$ lancers indépendants :

  $$
  1 - \left(\frac{35}{36}\right)^{24} \approx 0{,}491
  $$

  **Conclusion.** Au jeu 2, on gagne avec une probabilité d’environ $0{,}491$ : un peu moins d’une chance sur deux.

  > **4. Démarche.** On compare les deux probabilités, et on cherche l’erreur dans le raisonnement du chevalier.

  La quantité $\dfrac{4}{6}$ est obtenue en additionnant quatre fois $\dfrac{1}{6}$. Ce n’est pas une probabilité de gagner : avec $6$ lancers, on trouverait $1$, donc on serait certain d’avoir un six, ce qui est faux.

  **Conclusion.** Les deux jeux ne sont pas équivalents : le premier est favorable au joueur, le second est défavorable.

  **À retenir.** Dès que tu lis « **au moins un** », pense au contraire : « aucun ». Pour des essais indépendants, la probabilité de « aucun » est une simple puissance.
---
