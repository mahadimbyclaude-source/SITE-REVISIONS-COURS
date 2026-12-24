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

  **1.** **Étape 1 : forme.** $\ln x$ tend vers $+\infty$ et $x^2$ aussi : c’est une forme indéterminée « $\dfrac{\infty}{\infty}$ ».

  **Étape 2 : limite de référence.** Les croissances comparées donnent $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x^n} = 0$ pour tout entier $n \geq 1$. On prend $n = 2$.

  **Conclusion.** $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x^2} = 0$.

  **2.** **Étape 1 : forme.** $x$ et $2\ln x$ tendent vers $+\infty$ : c’est une forme « $\infty - \infty$ ».

  **Étape 2 : factorisation.** On factorise par $x$, le terme qui l’emporte :

  $$
  x - 2\ln x = x\left(1 - 2 \times \frac{\ln x}{x}\right).
  $$

  **Étape 3 : limites.** $\dfrac{\ln x}{x}$ tend vers $0$ (croissances comparées), donc la parenthèse tend vers $1$. Et $x$ tend vers $+\infty$.

  **Conclusion.** Par produit, $\lim\limits_{x \to +\infty} (x - 2\ln x) = +\infty$.

  **3.** **Étape 1 : forme.** $x\ln x$ est une forme « $0 \times (-\infty)$ ».

  **Étape 2 : limite de référence.** Les croissances comparées donnent $\lim\limits_{x \to 0^+} x\ln x = 0$. Et $x$ tend vers $0$.

  **Conclusion.** Par somme, $\lim\limits_{x \to 0^+} (x\ln x - x) = 0 - 0 = 0$.

  **4.** **Étape 1 : forme.** On écrit $\dfrac{\ln x}{x} = \ln x \times \dfrac{1}{x}$. Quand $x$ tend vers $0^+$, $\ln x$ tend vers $-\infty$ et $\dfrac{1}{x}$ tend vers $+\infty$. Ce n’est **pas** une forme indéterminée.

  **Conclusion.** Par produit, $\lim\limits_{x \to 0^+} \dfrac{\ln x}{x} = -\infty$.

  **5.** **Étape 1 : forme.** Les deux logarithmes tendent vers $+\infty$ : c’est une forme « $\infty - \infty$ ».

  **Étape 2 : regroupement.** Pour $x > 0$ :

  $$
  \begin{aligned}
  \ln(2x + 1) - \ln x &= \ln\left(\frac{2x + 1}{x}\right) \\
  &= \ln\left(2 + \frac{1}{x}\right).
  \end{aligned}
  $$

  **Étape 3 : limite.** $2 + \dfrac{1}{x}$ tend vers $2$, et $\ln$ est continue en $2$.

  **Conclusion.** Par composition, $\lim\limits_{x \to +\infty} \big(\ln(2x + 1) - \ln x\big) = \ln 2$.

  **6.** **Étape 1 : forme.** $\ln(1 + 2x)$ tend vers $\ln 1 = 0$ et $x$ tend vers $0$ : c’est une forme « $\dfrac{0}{0}$ ».

  **Étape 2 : limite de référence.** On pose $X = 2x$, qui tend vers $0$. On fait apparaître $2x$ au dénominateur :

  $$
  \begin{aligned}
  \frac{\ln(1 + 2x)}{x} &= 2 \times \frac{\ln(1 + 2x)}{2x} \\
  &= 2 \times \frac{\ln(1 + X)}{X}.
  \end{aligned}
  $$

  **Étape 3 : limite.** $\dfrac{\ln(1 + X)}{X}$ tend vers $1$.

  **Conclusion.** $\lim\limits_{x \to 0} \dfrac{\ln(1 + 2x)}{x} = 2 \times 1 = 2$.

  **À retenir.** Avant toute transformation, on vérifie qu’il y a bien une forme indéterminée (la question 4 n’en est pas une). Pour une forme « $\infty - \infty$ », on factorise par le terme dominant ou on regroupe les logarithmes. En $+\infty$, $x$ l’emporte sur $\ln x$.
---
