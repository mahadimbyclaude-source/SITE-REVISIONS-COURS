---
titre: Utiliser les propriétés algébriques du logarithme
type: application
notion: Propriétés algébriques
difficulte: Facile
ordre: 1

enonce: |
  1. Exprimer en fonction de $\ln 2$ et $\ln 3$ les nombres suivants :

     $$
     A = \ln 36, \qquad B = \ln\left(\frac{8}{9}\right), \qquad C = \ln\left(\sqrt{6}\right), \qquad D = \ln\left(\frac{1}{12}\right).
     $$

  2. Simplifier les nombres suivants :

     $$
     E = \ln\left(\mathrm{e}^3\right) - \ln\left(\sqrt{\mathrm{e}}\right), \qquad F = 3\ln 2 + \ln 5 - \ln 4, \qquad G = \mathrm{e}^{2\ln 3}, \qquad H = \mathrm{e}^{-\ln 4}.
     $$

  3. Montrer que $\ln\left(\sqrt{2} + 1\right) + \ln\left(\sqrt{2} - 1\right) = 0$.

indices:
  - |
    Décompose chaque nombre en produit de puissances de $2$ et de $3$ : par exemple $36 = 2^2 \times 3^2$. Puis utilise $\ln(ab) = \ln a + \ln b$ et $\ln\left(a^n\right) = n\ln a$.
  - |
    Pour $G$ et $H$, écris d’abord l’exposant comme un seul logarithme : $2\ln 3 = \ln 9$. Pour la question 3, regroupe les deux logarithmes en un seul et pense à l’identité $(a + b)(a - b) = a^2 - b^2$.

correction: |
  > **1. Démarche.** Pour exprimer un logarithme en fonction de $\ln 2$ et $\ln 3$, on décompose le nombre en produit de puissances de $2$ et de $3$. Les propriétés transforment ensuite les produits en sommes et les puissances en facteurs.

  **Nombre $A$.** On décompose $36 = 4 \times 9 = 2^2 \times 3^2$ :

  $$
  \begin{aligned}
  A &= \ln\left(2^2\right) + \ln\left(3^2\right) \\
  &= 2\ln 2 + 2\ln 3.
  \end{aligned}
  $$

  **Nombre $B$.** On écrit $\dfrac{8}{9} = \dfrac{2^3}{3^2}$. Le logarithme d’un quotient est une différence :

  $$
  \begin{aligned}
  B &= \ln\left(2^3\right) - \ln\left(3^2\right) \\
  &= 3\ln 2 - 2\ln 3.
  \end{aligned}
  $$

  **Nombre $C$.** Le logarithme d’une racine carrée est la moitié du logarithme :

  $$
  \begin{aligned}
  C &= \frac{1}{2}\ln 6 \\
  &= \frac{1}{2}\ln(2 \times 3) \\
  &= \frac{1}{2}\ln 2 + \frac{1}{2}\ln 3.
  \end{aligned}
  $$

  **Nombre $D$.** On utilise $\ln\left(\dfrac{1}{a}\right) = -\ln a$, puis $12 = 2^2 \times 3$ :

  $$
  \begin{aligned}
  D &= -\ln 12 \\
  &= -\left(2\ln 2 + \ln 3\right) \\
  &= -2\ln 2 - \ln 3.
  \end{aligned}
  $$

  > **2. Démarche.** Pour $E$ et $F$, on utilise les propriétés dans l’autre sens : on regroupe en un seul logarithme, ou on utilise $\ln\left(\mathrm{e}^x\right) = x$. Pour $G$ et $H$, on fait apparaître $\mathrm{e}^{\ln a} = a$.

  **Nombre $E$.** $\ln\left(\mathrm{e}^3\right) = 3$ et $\ln\left(\sqrt{\mathrm{e}}\right) = \dfrac{1}{2}\ln \mathrm{e} = \dfrac{1}{2}$. Donc :

  $$
  E = 3 - \frac{1}{2} = \frac{5}{2}.
  $$

  **Nombre $F$.** On rentre le facteur $3$ dans le logarithme ($3\ln 2 = \ln\left(2^3\right) = \ln 8$), puis on regroupe :

  $$
  \begin{aligned}
  F &= \ln 8 + \ln 5 - \ln 4 \\
  &= \ln\left(\frac{8 \times 5}{4}\right) \\
  &= \ln 10.
  \end{aligned}
  $$

  **Nombre $G$.** On rentre le facteur $2$ dans le logarithme :

  $$
  \begin{aligned}
  G &= \mathrm{e}^{2\ln 3} \\
  &= \mathrm{e}^{\ln 9} \\
  &= 9.
  \end{aligned}
  $$

  **Nombre $H$.** $-\ln 4 = \ln\left(\dfrac{1}{4}\right)$, donc :

  $$
  H = \mathrm{e}^{\ln\frac{1}{4}} = \frac{1}{4}.
  $$

  *Attention :* $\mathrm{e}^{2\ln 3}$ ne vaut pas $2 \times 3$. Il faut d’abord rentrer le $2$ en exposant.

  > **3. Démarche.** Une somme de deux logarithmes est le logarithme d’un produit. On calcule donc le produit $\left(\sqrt{2} + 1\right)\left(\sqrt{2} - 1\right)$, qui se simplifie grâce à une identité remarquable.

  **Étape 1 : existence.** $\sqrt{2} > 1$, donc $\sqrt{2} + 1$ et $\sqrt{2} - 1$ sont strictement positifs : leurs logarithmes existent.

  **Étape 2 : regroupement.** On utilise ensuite $(a + b)(a - b) = a^2 - b^2$ :

  $$
  \begin{aligned}
  & \ln\left(\sqrt{2} + 1\right) + \ln\left(\sqrt{2} - 1\right) \\
  =\ & \ln\Big(\left(\sqrt{2} + 1\right)\left(\sqrt{2} - 1\right)\Big) \\
  =\ & \ln\left(2 - 1\right) \\
  =\ & \ln 1 \\
  =\ & 0.
  \end{aligned}
  $$

  **Conclusion.** La somme est nulle : les deux logarithmes sont opposés.

  **À retenir.** Pour calculer avec des logarithmes, on décompose en produits et en puissances : le logarithme transforme les produits en sommes, les quotients en différences et les puissances en facteurs. Avant de regrouper, on vérifie que les nombres sont strictement positifs.
---
