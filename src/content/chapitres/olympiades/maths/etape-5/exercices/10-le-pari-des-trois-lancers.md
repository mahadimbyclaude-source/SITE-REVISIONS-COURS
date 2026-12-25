---
titre: Le pari des trois lancers
type: olympiade
theme: Probabilités
difficulte: Très difficile
duree_estimee: 60
ordre: 10
enonce: |
  On lance une pièce équilibrée autant de fois qu’il le faut, et on note la suite des résultats : P pour pile, F pour face. Chaque joueur a choisi un **mot** à l’avance. Le premier mot qui apparaît, dans des lancers consécutifs, fait gagner son joueur. On admet que l’un des deux mots finit toujours par apparaître.

  1. Alix choisit PF et Bao choisit PP. Montrer que chacun a une chance sur deux de gagner.
  2. Alix choisit FP et Bao choisit PP. Montrer que Bao gagne si et seulement si les deux premiers lancers donnent PP. Quelle est la probabilité qu’Alix gagne ?
  3. Alix choisit FPP et Bao choisit PPF. Montrer qu’Alix gagne avec la probabilité $\dfrac{3}{4}$.
  4. Alix choisit FFP et Bao choisit FPP. On note $p$ la probabilité qu’Alix gagne, sachant que l’on vient d’obtenir le premier F. Montrer que $p = \dfrac{1}{2} + \dfrac{1}{4}p$ et conclure.
  5. Un joueur te propose de choisir ton mot de trois lettres **en premier**. Il choisira le sien ensuite. Tu hésites entre FFP, FPP, PPF et PFF. Montrer que, pour chacun de ces quatre choix, il peut prendre un mot qui lui donne au moins deux chances sur trois de gagner.
indices:
  - |
    Piste générale : dans les questions 1 à 3, cherche le moment où le résultat est déjà décidé, même si la partie n’est pas finie. Par exemple, dans la question 2, que se passe-t-il dès qu’un F apparaît ?
  - |
    Plus précis : pour la question 4, après le premier F, étudie le lancer suivant : F ou P. Si c’est P, étudie encore le suivant. Pour la question 5, échanger les rôles de pile et de face ne change pas les probabilités.
correction: |
  > **1. Démarche.** Les deux mots commencent par P. Tout se joue juste après le premier P.

  Avant le premier P, il n’y a que des F : aucun mot n’est apparu. Au lancer qui suit le premier P, on obtient F ou P. Dans le premier cas, Alix gagne tout de suite ; dans le second, c’est Bao.

  **Conclusion.** Chacun gagne avec la probabilité $\dfrac{1}{2}$.

  > **2. Démarche.** On montre que, dès qu’un F apparaît, Bao ne peut plus gagner.

  **Étape 1 : si les deux premiers lancers sont PP.** Bao gagne immédiatement.

  **Étape 2 : sinon.** Il y a un F parmi les deux premiers lancers, et Bao n’a pas encore gagné. À partir de ce F, le prochain P qui apparaît est précédé d’un F. Le mot FP apparaît donc à cet instant. Pour obtenir PP, il faudrait un P de plus : ce serait trop tard.

  **Étape 3 : la probabilité.** Bao gagne avec la probabilité $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$.

  **Conclusion.** Alix gagne avec la probabilité $1 - \dfrac{1}{4} = \dfrac{3}{4}$.

  > **3. Démarche.** On regarde encore les deux premiers lancers.

  **Étape 1 : si les deux premiers lancers sont PP.** Tant que l’on obtient des P, il ne se passe rien. Dès que le premier F arrive, il suit deux P : le mot PPF apparaît et Bao gagne. Alix, dont le mot commence par F, n’a pas pu gagner avant.

  **Étape 2 : sinon.** Il y a un F parmi les deux premiers lancers. Pour que PPF apparaisse, il faut d’abord deux P de suite. Regardons la première fois que deux P de suite apparaissent. Ils viennent après au moins un F, et le lancer qui les précède n’est pas un P, sinon deux P de suite seraient apparus plus tôt. C’est donc un F : le mot FPP vient d’apparaître, et Alix gagne.

  **Conclusion.** Bao gagne seulement si la partie commence par PP, avec la probabilité $\dfrac{1}{4}$. Alix gagne avec la probabilité $\dfrac{3}{4}$.

  > **4. Démarche.** Les deux mots commencent par F : rien ne se passe avant le premier F. On étudie ensuite les lancers un par un, jusqu’à retrouver la situation de départ.

  **Étape 1 : le lancer suivant est F.** On a FF. Tant que l’on obtient des F, il ne se passe rien, et le premier P donne FFP : Alix gagne à coup sûr. Cela arrive avec la probabilité $\dfrac{1}{2}$.

  **Étape 2 : le lancer suivant est P.** On a FP. Il y a deux possibilités, chacune de probabilité $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$ :

  - on obtient P : le mot FPP apparaît, et Bao gagne ;
  - on obtient F : le dernier lancer est un F, et les lancers précédents ne servent plus à rien. On est revenu à la situation de départ, où Alix gagne avec la probabilité $p$.

  **Étape 3 : l’équation.**

  $$
  \begin{aligned}
  & p = \frac{1}{2} + \frac{1}{4}p \\
  \iff\ & \frac{3}{4}p = \frac{1}{2} \\
  \iff\ & p = \frac{2}{3}
  \end{aligned}
  $$

  **Conclusion.** Alix gagne avec la probabilité $\dfrac{2}{3}$.

  > **5. Démarche.** On utilise les questions 3 et 4, puis on échange les rôles de P et de F.

  **Étape 1 : les résultats connus.**

  - Si tu choisis PPF, il prend FPP et gagne avec la probabilité $\dfrac{3}{4}$ (question 3).
  - Si tu choisis FPP, il prend FFP et gagne avec la probabilité $\dfrac{2}{3}$ (question 4).

  **Étape 2 : échanger pile et face.** La pièce est équilibrée, donc on peut remplacer P par F et F par P dans les deux mots sans changer les probabilités.

  - La question 3 devient : si tu choisis FFP, il prend PFF et gagne avec la probabilité $\dfrac{3}{4}$.
  - La question 4 devient : si tu choisis PFF, il prend PPF et gagne avec la probabilité $\dfrac{2}{3}$.

  **Conclusion.** Pour chacun des quatre mots, le second joueur a une réponse qui gagne au moins deux fois sur trois. Il n’existe pas de « meilleur » mot : chacun est battu par un autre, comme à pierre-feuille-ciseaux.

  **À retenir.** Pour comparer deux événements qui se font la course, on cherche le moment où tout est **déjà décidé**. Et si l’on retombe sur une situation connue, on écrit une équation avec la probabilité cherchée.
---
