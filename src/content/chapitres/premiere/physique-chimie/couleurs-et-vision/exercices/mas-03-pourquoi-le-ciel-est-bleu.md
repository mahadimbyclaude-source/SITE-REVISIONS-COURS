---
titre: Pourquoi le ciel est bleu et le couchant rouge
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - couleurs-et-vision
  - lumiere-ondes-et-photons
  - Suites géométriques (spé maths)
ordre: 3
enonce: |
  Les molécules de l’air diffusent une petite partie de la lumière du Soleil dans toutes les directions. On admet que la proportion de lumière diffusée est proportionnelle à $\dfrac{1}{\lambda^4}$, où $\lambda$ est la longueur d’onde (loi de Rayleigh).

  On prend $\lambda_\text{B} = 450$ nm pour le bleu et $\lambda_\text{R} = 700$ nm pour le rouge.

  **Partie A. Le ciel bleu**

  1. Combien de fois le bleu est-il plus diffusé que le rouge ?
  2. Expliquer pourquoi le ciel paraît bleu quand on regarde loin du Soleil.
  3. Le violet ($400$ nm) est encore plus diffusé que le bleu. Proposer deux raisons pour lesquelles le ciel ne paraît pas violet. On pourra penser au spectre de la lumière solaire et à la sensibilité de l’œil.
  4. Sur la Lune, il n’y a pas d’atmosphère. De quelle couleur y est le ciel, en plein jour ?

  **Partie B. Le couchant rouge**

  Quand le Soleil est au zénith, la traversée de l’atmosphère diffuse, hors du faisceau, $10$ % de la lumière bleue. Quand il est à l’horizon, la lumière traverse l’équivalent de $38$ fois cette épaisseur d’air. On découpe ce trajet en $38$ couches identiques, qui diffusent chacune la même proportion de la lumière qu’elles reçoivent.

  5. Quelle proportion de la lumière rouge une couche diffuse-t-elle ?
  6. Quelle fraction de la lumière bleue, puis de la lumière rouge, traverse les $38$ couches ? On pourra utiliser une suite géométrique.
  7. En déduire pourquoi le Soleil couchant paraît rouge-orangé.

  **Partie C. Les nuages**

  8. Les gouttelettes d’eau des nuages, bien plus grosses que les molécules, diffusent toutes les longueurs d’onde visibles de la même façon. Expliquer la couleur des nuages.
indices:
  - |
    Piste générale : le rapport des proportions diffusées est $\left(\dfrac{\lambda_\text{R}}{\lambda_\text{B}}\right)^4$. Une lumière qui traverse $n$ couches, qui en retirent chacune une proportion $p$, est multipliée par $(1 - p)$ à chaque couche.
  - |
    Plus précis : $\left(\dfrac{700}{450}\right)^4 \approx 5,9$ ; une couche diffuse $10$ % du bleu et $\dfrac{10}{5,9} \approx 1,7$ % du rouge. Fractions transmises : $0,90^{38}$ et $0,983^{38}$.
correction: |
  > **1. Démarche.** On fait le rapport des proportions diffusées, chacune proportionnelle à $\dfrac{1}{\lambda^4}$.

  $$
  \frac{\lambda_\text{B}^{-4}}{\lambda_\text{R}^{-4}} = \left(\frac{\lambda_\text{R}}{\lambda_\text{B}}\right)^4 = \left(\frac{700}{450}\right)^4 \approx 5,9.
  $$

  Le bleu est environ $6$ fois plus diffusé que le rouge.

  > **2. Démarche.** On se demande d’où vient la lumière qui arrive à l’œil quand on ne regarde pas le Soleil.

  Loin du Soleil, la lumière que l’on reçoit du ciel est uniquement de la lumière diffusée par les molécules de l’air. Elle est bien plus riche en bleu qu’en rouge, puisque le bleu est beaucoup plus diffusé : le ciel paraît bleu.

  > **3. Démarche.** La couleur perçue dépend de la lumière reçue et de la façon dont l’œil y répond.

  - Le Soleil émet moins de violet que de bleu, et une partie du violet est absorbée dans la haute atmosphère.
  - L’œil est peu sensible au violet : les cônes « bleus » sont peu nombreux et répondent surtout vers $450$ nm. De plus, la lumière diffusée contient aussi un peu de vert et de rouge, qui « blanchissent » la teinte.

  La lumière diffusée, bien que riche en violet, est donc perçue comme bleue (un peu pâle).

  > **4. Démarche.** Sans atmosphère, il n’y a rien pour diffuser la lumière.

  Sans air, aucune lumière n’est diffusée vers l’observateur depuis les directions éloignées du Soleil : le ciel lunaire est **noir**, même en plein jour. On voit le Soleil et les étoiles en même temps.

  > **5. Démarche.** La proportion diffusée est $5,9$ fois plus faible pour le rouge.

  Une couche diffuse $10$ % du bleu, donc $\dfrac{10}{5,86} \approx 1,7$ % du rouge.

  > **6. Démarche.** Après chaque couche, il reste la fraction $(1 - p)$ de la lumière : après $38$ couches, $(1 - p)^{38}$.

  - Bleu : $0,90^{38} \approx 0,018$ : moins de $2$ % du bleu traverse.
  - Rouge : $(1 - 0,017)^{38} \approx 0,983^{38} \approx 0,52$ : environ la moitié du rouge traverse.

  > **7. Démarche.** On compare la composition de la lumière transmise à celle de la lumière blanche.

  À l’horizon, la lumière directe du Soleil a perdu presque tout son bleu, mais garde environ la moitié de son rouge (et une partie de son vert et de son jaune, de longueurs d’onde intermédiaires). Elle est donc très appauvrie en bleu : le Soleil paraît rouge-orangé, et il éclaire les nuages de la même couleur.

  > **8. Démarche.** Si toutes les couleurs sont diffusées de la même façon, la lumière diffusée a la même composition que la lumière reçue.

  Les gouttelettes diffusent toutes les couleurs dans les mêmes proportions : la lumière diffusée par un nuage éclairé par le Soleil est blanche, comme la lumière solaire. Un nuage épais paraît gris, car peu de lumière le traverse ; au coucher du Soleil, il paraît rouge-orangé, car il diffuse la lumière rouge-orangée qu’il reçoit.

  **À retenir.** La couleur du ciel s’explique par une diffusion qui dépend fortement de la longueur d’onde : le bleu est diffusé dans toutes les directions, le rouge traverse mieux l’atmosphère. Une lumière qui traverse plusieurs couches identiques est multipliée par le même facteur à chaque couche : son intensité décroît selon une suite géométrique.
---
