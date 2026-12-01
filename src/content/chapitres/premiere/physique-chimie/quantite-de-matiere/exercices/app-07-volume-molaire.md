---
titre: Utiliser le volume molaire
type: application
notion: Gaz et volume molaire
difficulte: Facile
ordre: 7

enonce: |
  Données : volume molaire des gaz $V_\mathrm{m} = 24,0$ L·mol⁻¹ à $20$ °C et $V_\mathrm{m} = 22,4$ L·mol⁻¹ à $0$ °C (sous la pression atmosphérique normale) ; masses molaires atomiques, en g·mol⁻¹ : $\mathrm{He} : 4,0$ ; $\mathrm{C} : 12,0$ ; $\mathrm{O} : 16,0$.

  1. Un ballon de baudruche contient $3,6$ L d’hélium $\mathrm{He}$ à $20$ °C. Calculer la quantité de matière d’hélium, puis sa masse.
  2. Quel volume occupent $0,40$ mol de dioxyde de carbone $\mathrm{CO_2}$ à $0$ °C ?
  3. Un second ballon contient $6,6$ g de dioxyde de carbone à $20$ °C.
     1. Calculer la quantité de matière de dioxyde de carbone, puis le volume du ballon.
     2. Comparer avec le ballon d’hélium de la question 1 : que remarque-t-on ? Les deux ballons ont-ils la même masse de gaz ?

indices:
  - |
    Une mole de gaz occupe $V_\mathrm{m}$, donc $n$ moles occupent $V = n \times V_\mathrm{m}$, et $n = \dfrac{V}{V_\mathrm{m}}$. Attention à prendre le volume molaire qui correspond à la bonne température.
  - |
    Pour la question 3, on ne peut pas passer directement de la masse au volume : calcule d’abord $n = \dfrac{m}{M}$, puis $V = n \times V_\mathrm{m}$. Pour comparer les ballons, regarde les quantités de matière.

correction: |
  > **1. Démarche.** Pour un gaz, le volume molaire joue le même rôle que la masse molaire pour une masse : on divise le volume par le volume d’une mole. Puis on passe à la masse avec $m = n \times M$.

  $$
  n = \frac{V}{V_\mathrm{m}} = \frac{3,6}{24,0} = 0,15\ \text{mol}
  $$

  $$
  m = n \times M = 0,15 \times 4,0 = 0,60\ \text{g}.
  $$

  > **2. Démarche.** On connaît $n$, on cherche $V$ : $V = n \times V_\mathrm{m}$, avec le volume molaire à $0$ °C.

  $$
  V = n \times V_\mathrm{m} = 0,40 \times 22,4 \approx 9,0\ \text{L}.
  $$

  > **3.a. Démarche.** On passe par le « carrefour » $n$ : la masse donne $n$, puis $n$ donne le volume.

  $M(\mathrm{CO_2}) = 12,0 + 2 \times 16,0 = 44,0$ g·mol⁻¹, donc :

  $$
  n = \frac{m}{M} = \frac{6,6}{44,0} = 0,15\ \text{mol}
  $$

  $$
  V = n \times V_\mathrm{m} = 0,15 \times 24,0 = 3,6\ \text{L}.
  $$

  > **3.b. Démarche.** On compare les deux ballons grandeur par grandeur : quantité de matière, volume, masse.

  Les deux ballons contiennent la même quantité de matière ($0,15$ mol) et ont le même volume ($3,6$ L), à la même température : c’est la loi d’Avogadro-Ampère, puisqu’ils contiennent le même nombre de molécules. En revanche, leurs masses sont très différentes : $0,60$ g d’hélium contre $6,6$ g de dioxyde de carbone, soit $11$ fois plus. Le volume d’un gaz dépend du nombre de molécules, pas de leur masse.

  **À retenir.** Pour un gaz, $n = \dfrac{V}{V_\mathrm{m}}$ et $V = n \times V_\mathrm{m}$, avec le volume molaire qui correspond aux conditions de température et de pression. Pour passer d’une masse à un volume de gaz, on calcule d’abord $n$.
---
