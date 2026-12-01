---
titre: Logarithme décimal, pH et décibels
type: application
notion: Logarithme décimal
difficulte: Facile
ordre: 11

enonce: |
  On rappelle que $\log x = \dfrac{\ln x}{\ln 10}$, que $\log$ a les mêmes propriétés algébriques que $\ln$, et que $\log\left(10^n\right) = n$.

  1. Le pH d’une solution est $\mathrm{pH} = -\log c$, où $c$ est la concentration en ions $\mathrm{H_3O^+}$ (en mol/L).
     1. Calculer le pH d’une solution de concentration $c = 2,5 \times 10^{-4}$ mol/L (arrondi au dixième).
     2. Quelle est la concentration d’une solution de pH égal à $7$ ?
     3. On dilue une solution dix fois : sa concentration est divisée par $10$. Comment varie son pH ?
  2. Le niveau sonore d’un son d’intensité $I$ est $L = 10\log\left(\dfrac{I}{I_0}\right)$ décibels (dB), où $I_0$ est une intensité de référence.
     1. Montrer que, si l’intensité est multipliée par $2$, le niveau sonore augmente d’environ $3$ dB.
     2. Un haut-parleur produit $60$ dB. Quel est le niveau sonore de deux haut-parleurs identiques fonctionnant ensemble (les intensités s’ajoutent) ?
     3. De combien augmente le niveau sonore si l’intensité est multipliée par $100$ ?

indices:
  - |
    Utilise $\log(ab) = \log a + \log b$ et $\log\left(10^n\right) = n$. Par exemple, $\log\left(2,5 \times 10^{-4}\right) = \log 2,5 - 4$.
  - |
    $\mathrm{pH} = 7$ signifie $\log c = -7$, c’est-à-dire $c = 10^{-7}$. Pour les décibels, calcule $10\log\left(\dfrac{2I}{I_0}\right)$ et sépare le logarithme du produit.

correction: |
  > **1.a. Démarche.** On écrit la concentration comme un produit par une puissance de $10$ : le logarithme d’un produit est une somme, et $\log\left(10^n\right) = n$.

  $$
  \mathrm{pH} = -\log\left(2,5 \times 10^{-4}\right) = -\left(\log 2,5 + \log 10^{-4}\right) = -\log 2,5 + 4 \approx 3,6.
  $$

  > **1.b. Démarche.** On résout une équation : la fonction $\log$ « défait » la puissance de $10$.

  $\mathrm{pH} = 7 \iff -\log c = 7 \iff \log c = -7 \iff c = 10^{-7}$ mol/L.

  > **1.c. Démarche.** On compare le pH avant et après la dilution, en utilisant $\log\left(\dfrac{c}{10}\right) = \log c - \log 10$.

  Le nouveau pH vaut $-\log\left(\dfrac{c}{10}\right) = -\left(\log c - 1\right) = -\log c + 1$. Le pH augmente de $1$.

  > **2.a. Démarche.** On calcule le nouveau niveau sonore avec $2I$, puis on sépare le logarithme du produit pour faire apparaître l’ancien niveau $L$.

  $$
  10\log\left(\frac{2I}{I_0}\right) = 10\left(\log 2 + \log\frac{I}{I_0}\right) = 10\log 2 + L.
  $$

  Le niveau augmente de $10\log 2 \approx 3,0$ dB.

  > **2.b. Démarche.** Deux haut-parleurs identiques produisent une intensité double : on applique le résultat précédent. Les décibels ne s’additionnent pas.

  Le niveau sonore vaut environ $60 + 3 = 63$ dB, et non $120$ dB.

  > **2.c. Démarche.** Même raisonnement avec le facteur $100 = 10^2$.

  Le niveau augmente de $10\log 100 = 10 \times 2 = 20$ dB.

  **À retenir.** Le logarithme décimal transforme une multiplication par $10$ en une addition de $1$. C’est pourquoi on l’utilise pour des grandeurs qui varient sur de nombreuses puissances de $10$ (concentrations, intensités sonores) : multiplier l’intensité ajoute un nombre fixe de décibels.
---
