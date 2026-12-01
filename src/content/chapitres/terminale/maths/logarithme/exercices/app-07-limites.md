---
titre: Calculer des limites avec un logarithme
type: application
notion: Limites et croissances comparées
difficulte: Moyen
ordre: 7

enonce: |
  Déterminer les limites suivantes.

  1. $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x^2}$
  2. $\lim\limits_{x \to +\infty} (x - 2\ln x)$
  3. $\lim\limits_{x \to 0^+} (x\ln x - x)$
  4. $\lim\limits_{x \to 0^+} \dfrac{\ln x}{x}$
  5. $\lim\limits_{x \to +\infty} \big(\ln(2x + 1) - \ln x\big)$
  6. $\lim\limits_{x \to 0} \dfrac{\ln(1 + 2x)}{x}$

indices:
  - |
    Commence par regarder si la limite est une forme indéterminée. Si oui, pense aux croissances comparées : $\dfrac{\ln x}{x^n} \to 0$ en $+\infty$ et $x\ln x \to 0$ en $0^+$.
  - |
    Pour la question 5, regroupe en un seul logarithme. Pour la question 6, pose $X = 2x$ et utilise $\lim\limits_{X \to 0} \dfrac{\ln(1 + X)}{X} = 1$.

correction: |
  > **Démarche générale.** On cherche d’abord la limite de chaque morceau. Si on obtient une forme indéterminée, on transforme l’expression pour faire apparaître une limite de référence : croissances comparées, ou $\dfrac{\ln(1 + X)}{X} \to 1$.

  **1.** C’est une forme « $\dfrac{\infty}{\infty}$ ». D’après les croissances comparées (avec $n = 2$), $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x^2} = 0$.

  **2.** C’est une forme « $\infty - \infty$ ». On factorise par $x$, le terme qui l’emporte :

  $$
  x - 2\ln x = x\left(1 - 2 \times \frac{\ln x}{x}\right).
  $$

  Comme $\dfrac{\ln x}{x} \to 0$, la parenthèse tend vers $1$, et par produit $\lim\limits_{x \to +\infty} (x - 2\ln x) = +\infty$.

  **3.** D’après les croissances comparées, $x\ln x \to 0$ quand $x \to 0^+$, et $x \to 0$. Par somme, $\lim\limits_{x \to 0^+} (x\ln x - x) = 0$.

  **4.** Ce n’est **pas** une forme indéterminée : $\ln x \to -\infty$ et $\dfrac{1}{x} \to +\infty$. Par produit, $\lim\limits_{x \to 0^+} \dfrac{\ln x}{x} = -\infty$.

  **5.** C’est une forme « $\infty - \infty$ ». Pour $x > 0$, on regroupe :

  $$
  \ln(2x + 1) - \ln x = \ln\left(\frac{2x + 1}{x}\right) = \ln\left(2 + \frac{1}{x}\right).
  $$

  Quand $x \to +\infty$, $2 + \dfrac{1}{x} \to 2$, donc par composition (la fonction $\ln$ est continue en $2$), la limite vaut $\ln 2$.

  **6.** C’est une forme « $\dfrac{0}{0}$ ». On fait apparaître la limite de référence en posant $X = 2x$, qui tend vers $0$ :

  $$
  \frac{\ln(1 + 2x)}{x} = 2 \times \frac{\ln(1 + 2x)}{2x} = 2 \times \frac{\ln(1 + X)}{X}.
  $$

  Comme $\dfrac{\ln(1 + X)}{X} \to 1$, la limite vaut $2$.

  **À retenir.** Avant toute transformation, on vérifie qu’il y a bien une forme indéterminée (la question 4 n’en est pas une). Pour une forme « $\infty - \infty$ », on factorise par le terme dominant ou on regroupe les logarithmes. En $+\infty$, $x$ l’emporte sur $\ln x$.
---
