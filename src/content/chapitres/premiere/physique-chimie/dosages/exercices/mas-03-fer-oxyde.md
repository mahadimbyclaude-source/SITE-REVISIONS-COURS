---
titre: Une solution de fer qui a vieilli
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - dosages
  - oxydo-reduction
  - quantite-de-matiere
ordre: 3
enonce: |
  Un technicien a préparé, il y a plusieurs semaines, $100,0$ mL d’une solution d’ions fer II $\mathrm{Fe^{2+}}$ de concentration $0,100$ mol·L⁻¹, en dissolvant du sel de Mohr. La solution, d’abord vert très pâle, est devenue jaune-orangé : une partie des ions fer II a été oxydée par le dioxygène de l’air en ions fer III $\mathrm{Fe^{3+}}$. On veut savoir quelle proportion.

  **Dosage 1 : les ions fer II.** On titre $V_0 = 10,0$ mL de solution par une solution acidifiée de permanganate de potassium de concentration $C = 2,00 \times 10^{-2}$ mol·L⁻¹. L’équivalence est obtenue pour $V_\mathrm{E} = 7,0$ mL.

  **Dosage 2 : le fer total.** On prélève $2,00$ mL de solution, que l’on complète à $100,0$ mL dans une fiole jaugée. On ajoute de l’eau oxygénée en excès, qui oxyde tous les ions fer II en ions fer III, puis des ions thiocyanate en excès, qui forment avec les ions fer III une espèce rouge. On mesure l’absorbance de cette solution : $A = 0,40$. Des solutions étalons, traitées de la même façon, ont donné :

  | Concentration en fer (mmol·L⁻¹) | $0,50$ | $1,0$ | $1,5$ | $2,0$ | $2,5$ |
  | --- | --- | --- | --- | --- | --- |
  | Absorbance $A$ | $0,10$ | $0,20$ | $0,30$ | $0,40$ | $0,50$ |

  Données : couples $\couple{MnO_4^-}{Mn^{2+}}$, $\couple{Fe^{3+}}{Fe^{2+}}$, $\couple{O_2}{H_2O}$, $\couple{H_2O_2}{H_2O}$ ; $M(\text{sel de Mohr}) = 392,1$ g·mol⁻¹ ; $V_\mathrm{m} = 24,0$ L·mol⁻¹ ; l’air contient $21$ % de dioxygène en volume. Seul l’ion permanganate est coloré (violet) parmi les espèces du dosage 1.

  **Partie A. La préparation**

  1. Quelle masse de sel de Mohr (qui apporte un ion fer II par « unité ») le technicien a-t-il pesée ?

  **Partie B. Le titrage des ions fer II**

  2. Écrire l’équation de la réaction de titrage. Pourquoi les ions fer III ne gênent-ils pas ce titrage ?
  3. Comment repère-t-on l’équivalence ?
  4. Calculer la concentration actuelle en ions fer II.

  **Partie C. Le dosage du fer total**

  5. Pourquoi faut-il oxyder tous les ions fer II avant d’ajouter les ions thiocyanate ? Pourquoi a-t-on dilué la solution ?
  6. Vérifier que la loi de Beer-Lambert est respectée par les étalons, puis déterminer la concentration totale en ions fer dans la solution du technicien. Commenter.

  **Partie D. Le bilan**

  7. Calculer la concentration en ions fer III et le pourcentage d’ions fer II qui ont été oxydés.
  8. Écrire l’équation de l’oxydation des ions fer II par le dioxygène en milieu acide. Quel volume d’air a fourni le dioxygène nécessaire, pour les $100,0$ mL de solution ?
indices:
  - |
    Piste générale : dosage 1 : à l’équivalence, $\dfrac{n(\mathrm{Fe^{2+}})}{5} = \dfrac{C\,V_\mathrm{E}}{1}$. Dosage 2 : on lit la concentration sur la droite d’étalonnage, puis on tient compte de la dilution. Le fer ne disparaît pas : il passe seulement de la forme $\mathrm{Fe^{2+}}$ à la forme $\mathrm{Fe^{3+}}$.
  - |
    Plus précis : $\mathrm{MnO_4^-} + 5\,\mathrm{Fe^{2+}} + 8\,\mathrm{H^+} \longrightarrow \mathrm{Mn^{2+}} + 5\,\mathrm{Fe^{3+}} + 4\,\mathrm{H_2O}$. La droite d’étalonnage a pour coefficient $k = 200$ L·mol⁻¹, et le facteur de dilution vaut $\dfrac{100,0}{2,00} = 50$. Pour la question 8 : $4\,\mathrm{Fe^{2+}} + \mathrm{O_2} + 4\,\mathrm{H^+} \longrightarrow 4\,\mathrm{Fe^{3+}} + 2\,\mathrm{H_2O}$.
correction: |
  > **1. Démarche.** $m = n \times M$, avec $n = C \times V$.

  $n = 0,100 \times 0,1000 = 1,00 \times 10^{-2}$ mol, donc $m = 1,00 \times 10^{-2} \times 392,1 \approx 3,92$ g.

  > **2. Démarche.** Combinaison des demi-équations : $\mathrm{MnO_4^-}$ capte $5$ électrons, chaque ion $\mathrm{Fe^{2+}}$ en cède un.

  $$
  \mathrm{MnO_4^-} + 5\,\mathrm{Fe^{2+}} + 8\,\mathrm{H^+} \longrightarrow \mathrm{Mn^{2+}} + 5\,\mathrm{Fe^{3+}} + 4\,\mathrm{H_2O}.
  $$

  Les ions fer III sont déjà la forme oxydée du couple $\couple{Fe^{3+}}{Fe^{2+}}$ : ils ne peuvent pas être oxydés par le permanganate. Ils ne réagissent pas, et le titrage ne mesure que les ions fer II.

  > **3. Démarche.** On repère l’espèce colorée qui apparaît ou disparaît.

  Avant l’équivalence, les ions permanganate versés sont consommés : la solution reste presque incolore (la teinte jaune pâle des ions fer III ne gêne pas beaucoup). Dès que tous les ions fer II ont réagi, les ions permanganate s’accumulent : une teinte violette persistante apparaît. C’est l’équivalence.

  > **4. Démarche.** Relation à l’équivalence avec les coefficients $1$ et $5$.

  $$
  \frac{n(\mathrm{Fe^{2+}})}{5} = C\,V_\mathrm{E} \iff n(\mathrm{Fe^{2+}}) = 5 \times 2,00 \times 10^{-2} \times 7,0 \times 10^{-3} = 7,0 \times 10^{-4}\ \text{mol},
  $$

  donc $[\mathrm{Fe^{2+}}] = \dfrac{7,0 \times 10^{-4}}{10,0 \times 10^{-3}} = 7,0 \times 10^{-2}$ mol·L⁻¹.

  > **5. Démarche.** On se demande ce qui serait mesuré sans l’oxydation, et dans quel domaine la loi de Beer-Lambert est valable.

  Seuls les ions fer III forment l’espèce rouge avec les ions thiocyanate. Pour mesurer **tout** le fer, il faut d’abord le mettre entièrement sous la forme $\mathrm{Fe^{3+}}$. On dilue car la loi de Beer-Lambert n’est valable que pour des solutions diluées, et pour que l’absorbance reste dans le domaine couvert par les étalons ($A \leq 0,50$).

  > **6. Démarche.** On vérifie la proportionnalité de $A$ et $C$, puis on lit la concentration et on multiplie par le facteur de dilution.

  Le rapport $\dfrac{A}{C}$ vaut $\dfrac{0,10}{0,50 \times 10^{-3}} = 200$ L·mol⁻¹ pour tous les étalons : $A$ est proportionnelle à $C$, la loi de Beer-Lambert est vérifiée avec $k = 200$ L·mol⁻¹. Pour $A = 0,40$ : $C_\text{dilué} = \dfrac{0,40}{200} = 2,0 \times 10^{-3}$ mol·L⁻¹. Le facteur de dilution vaut $\dfrac{100,0}{2,00} = 50$, donc

  $$
  C_\text{fer total} = 50 \times 2,0 \times 10^{-3} = 0,100\ \text{mol·L}^{-1}.
  $$

  On retrouve la concentration de la préparation : aucun ion fer n’a été perdu (pas de précipité, par exemple). Le fer a seulement changé de forme.

  > **7. Démarche.** Le fer III est la différence entre le fer total et le fer II.

  $[\mathrm{Fe^{3+}}] = 0,100 - 0,070 = 3,0 \times 10^{-2}$ mol·L⁻¹. La proportion d’ions fer II oxydés est $\dfrac{0,030}{0,100} = 30$ %.

  > **8. Démarche.** Demi-équations $\mathrm{O_2} + 4\,\mathrm{H^+} + 4\,\mathrm{e^-} = 2\,\mathrm{H_2O}$ et $\mathrm{Fe^{2+}} = \mathrm{Fe^{3+}} + \mathrm{e^-}$ ; puis $n(\mathrm{O_2}) = \dfrac{n(\mathrm{Fe^{3+}})}{4}$.

  $$
  4\,\mathrm{Fe^{2+}} + \mathrm{O_2} + 4\,\mathrm{H^+} \longrightarrow 4\,\mathrm{Fe^{3+}} + 2\,\mathrm{H_2O}.
  $$

  Dans $100,0$ mL : $n(\mathrm{Fe^{3+}}) = 3,0 \times 10^{-2} \times 0,1000 = 3,0 \times 10^{-3}$ mol, donc $n(\mathrm{O_2}) = 7,5 \times 10^{-4}$ mol, soit $V(\mathrm{O_2}) = 7,5 \times 10^{-4} \times 24,0 = 1,8 \times 10^{-2}$ L $= 18$ mL. Cela correspond à $\dfrac{18}{0,21} \approx 86$ mL d’air : il suffit de l’air contenu dans le haut du flacon, renouvelé à chaque ouverture.

  **À retenir.** Un titrage ne dose qu’une forme d’un élément (celle qui réagit) ; pour doser l’élément entier, on transforme d’abord toutes ses formes en une seule. En combinant un titrage et un dosage par étalonnage, on obtient la répartition entre les deux formes d’un couple.
---
