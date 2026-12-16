---
titre: La pile de concentration
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - sens-d-evolution-et-piles
ordre: 4

enonce: |
  On relie par un pont salin deux demi-piles identiques, sauf leur concentration : dans le bécher 1, une lame de cuivre plonge dans $100$ mL de solution de sulfate de cuivre(II) à $c_1 = 1,0$ mol·L⁻¹ ; dans le bécher 2, une lame de cuivre plonge dans $100$ mL de solution à $c_2 = 1,0 \times 10^{-2}$ mol·L⁻¹. Un voltmètre indique une tension d’environ $60$ mV. $F = 96\,500$ C·mol⁻¹.

  **Partie A. Le sens d’évolution**

  On écrit la réaction de fonctionnement $\mathrm{Cu^{2+}_{(1)} + Cu_{(2)} \rightleftarrows Cu_{(1)} + Cu^{2+}_{(2)}}$, où les indices désignent les béchers.

  1. Expliquer pourquoi la constante d’équilibre de cette réaction vaut $K = 1$.
  2. Calculer $Q_{r,i}$ et prévoir le sens d’évolution spontanée.
  3. En déduire, dans chaque bécher, la réaction à l’électrode. Quelle lame est le pôle $+$ ?

  **Partie B. L’état final**

  4. Quand la pile est-elle usée ? Calculer alors les concentrations dans les deux béchers.
  5. Calculer la quantité d’électrons échangée et la capacité de la pile.
  6. Calculer la variation de masse de chaque lame de cuivre ($M = 63,5$ g·mol⁻¹).

  **Partie C. Interprétation**

  7. Cette pile ne consomme aucune « réaction chimique » au sens habituel : les espèces sont les mêmes des deux côtés. D’où vient l’énergie électrique fournie ?
  8. On dilue le bécher 1 jusqu’à $c_1 = 1,0 \times 10^{-3}$ mol·L⁻¹ avant de fermer le circuit. Que change-t-on ?

indices:
  - |
    Les deux couples sont identiques : à l’équilibre, les concentrations sont égales.
  - |
    $Q_{r,i} = \dfrac{[\mathrm{Cu^{2+}}]_2}{[\mathrm{Cu^{2+}}]_1}$. À l’état final, $c_1 - \dfrac{x}{V} = c_2 + \dfrac{x}{V}$.

correction: |
  > **1. Démarche.** Équilibre : même composition des deux côtés.

  À l’équilibre, rien ne distingue les deux béchers : $[\mathrm{Cu^{2+}}]_1 = [\mathrm{Cu^{2+}}]_2$, donc $Q_{r,\text{éq}} = \dfrac{[\mathrm{Cu^{2+}}]_2}{[\mathrm{Cu^{2+}}]_1} = 1 = K$.

  > **2. Démarche.** $Q_{r,i} = \dfrac{c_2}{c_1}$.

  $Q_{r,i} = 1,0 \times 10^{-2} < K$ : sens direct.

  > **3. Démarche.** Sens direct : réduction des ions cuivre(II) dans le bécher 1, oxydation du cuivre dans le bécher 2.

  Bécher 1 : $\mathrm{Cu^{2+} + 2\,e^- \longrightarrow Cu}$ (cathode, pôle $+$). Bécher 2 : $\mathrm{Cu \longrightarrow Cu^{2+} + 2\,e^-}$ (anode, pôle $-$). La lame du bécher concentré est le pôle $+$.

  > **4. Démarche.** Usée quand $Q_r = K$, donc concentrations égales ; la quantité totale d’ions est conservée.

  $[\mathrm{Cu^{2+}}]_1 = [\mathrm{Cu^{2+}}]_2 = \dfrac{1,0 + 0,010}{2} \approx 0,505$ mol·L⁻¹.

  > **5. Démarche.** Ions réduits dans le bécher 1 : $n = (1,0 - 0,505) \times 0,100 \approx 4,95 \times 10^{-2}$ mol.

  $n(\mathrm{e^-}) = 2 \times 4,95 \times 10^{-2} \approx 9,9 \times 10^{-2}$ mol et $Q \approx 9,9 \times 10^{-2} \times 96\,500 \approx 9,6 \times 10^{3}$ C.

  > **6. Démarche.** $m = n \times M$.

  La lame du bécher 1 gagne $4,95 \times 10^{-2} \times 63,5 \approx 3,1$ g ; celle du bécher 2 perd $3,1$ g.

  > **7. Démarche.** Ce qui « tend » à s’égaliser.

  L’énergie vient de la différence de concentrations : le système évolue spontanément vers l’uniformisation des concentrations, comme deux solutions qui se mélangent. La pile récupère sous forme électrique une partie de l’énergie de ce « mélange ».

  > **8. Démarche.** Nouveau $Q_{r,i} = \dfrac{0,010}{0,0010} = 10 > K$.

  Le sens d’évolution s’inverse : le bécher 1 devient l’anode (pôle $-$), et la polarité de la pile change.

  **À retenir.** Une pile peut fonctionner avec deux fois le même couple : c’est $Q_{r,i}$, comparé à $K = 1$, qui fixe le sens d’évolution. La pile s’use quand les concentrations s’égalisent.
---
