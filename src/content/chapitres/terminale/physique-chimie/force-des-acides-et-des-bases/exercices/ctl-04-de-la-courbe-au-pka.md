---
titre: De la courbe de titrage au pKa
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - force-des-acides-et-des-bases
  - titrages
ordre: 4

enonce: |
  On titre $V_A = 10,0$ mL d’une solution d’acide éthanoïque de concentration $c_A = 0,120$ mol·L⁻¹ par une solution d’hydroxyde de sodium à $c_B = 0,100$ mol·L⁻¹. Données : $\mathrm{p}K_A = 4,76$ ; $K_e = 1,0 \times 10^{-14}$.

  **Partie A. Avant le titrage**

  1. Calculer le volume équivalent $V_E$.
  2. Calculer le pH initial de la solution d’acide éthanoïque.

  **Partie B. Avant l’équivalence**

  3. Pour un volume versé $V_B < V_E$, montrer que $\mathrm{pH} = \mathrm{p}K_A + \log\dfrac{V_B}{V_E - V_B}$.
  4. Calculer le pH pour $V_B = 3,0$ mL, $6,0$ mL et $9,0$ mL. Que remarque-t-on pour $V_B = \dfrac{V_E}{2}$ ?
  5. Pourquoi la solution varie-t-elle peu de pH autour de la demi-équivalence ?

  **Partie C. À l’équivalence et après**

  6. À l’équivalence, la solution contient de l’ion éthanoate. Calculer sa concentration. L’ion éthanoate réagit faiblement avec l’eau : $\mathrm{CH_3COO^- + H_2O \rightleftarrows CH_3COOH + HO^-}$. Montrer que la constante de cette réaction est $\dfrac{K_e}{K_A}$, et en déduire, en négligeant l’avancement devant la concentration, le pH à l’équivalence.
  7. Calculer le pH pour $V_B = 16,0$ mL.
  8. Quel indicateur choisir : hélianthine (zone $3,1$–$4,4$), BBT ($6,0$–$7,6$) ou phénolphtaléine ($8,2$–$10$) ?

indices:
  - |
    Avant l’équivalence : $n(\mathrm{A^-}) = c_B\,V_B$ et $n(\mathrm{AH}) = c_B\,(V_E - V_B)$, puisque $c_A\,V_A = c_B\,V_E$.
  - |
    À l’équivalence : $[\mathrm{HO^-}] \approx \sqrt{\dfrac{K_e}{K_A}\,c}$. Après : $[\mathrm{HO^-}] = \dfrac{c_B\,(V_B - V_E)}{V_A + V_B}$.

correction: |
  > **1. Démarche.** $c_A\,V_A = c_B\,V_E$.

  $V_E = \dfrac{0,120 \times 10,0}{0,100} = 12,0$ mL.

  > **2. Démarche.** $x^2 + K_A\,x - K_A\,c_A = 0$.

  $K_A = 10^{-4,76} \approx 1,74 \times 10^{-5}$, $x \approx 1,44 \times 10^{-3}$ mol·L⁻¹, $\mathrm{pH} \approx 2,84$.

  > **3. Démarche.** Réaction totale $\mathrm{CH_3COOH + HO^- \longrightarrow CH_3COO^- + H_2O}$.

  Il s’est formé $c_B\,V_B$ d’ion éthanoate et il reste $c_A\,V_A - c_B\,V_B = c_B\,(V_E - V_B)$ d’acide. Le volume se simplifie dans le rapport : $\mathrm{pH} = \mathrm{p}K_A + \log\dfrac{V_B}{V_E - V_B}$.

  > **4. Démarche.** On calcule.

  $V_B = 3,0$ : $4,76 + \log\dfrac{3}{9} \approx 4,28$ ; $V_B = 6,0$ : $4,76$ ; $V_B = 9,0$ : $4,76 + \log 3 \approx 5,24$. À la demi-équivalence, $\mathrm{pH} = \mathrm{p}K_A$ : c’est une méthode de mesure du $\mathrm{p}K_A$.

  > **5. Démarche.** Composition du mélange.

  Le mélange contient l’acide et sa base en quantités voisines : c’est une solution tampon.

  > **6. Démarche.** $c = \dfrac{c_A\,V_A}{V_A + V_E}$ ; $K = \dfrac{[\mathrm{CH_3COOH}]\,[\mathrm{HO^-}]}{[\mathrm{CH_3COO^-}]} \times \dfrac{[\mathrm{H_3O^+}]}{[\mathrm{H_3O^+}]} = \dfrac{K_e}{K_A}$.

  $c = \dfrac{1,2 \times 10^{-3}}{0,022} \approx 5,5 \times 10^{-2}$ mol·L⁻¹. Avec $[\mathrm{CH_3COOH}] = [\mathrm{HO^-}] = w$ : $w^2 \approx \dfrac{K_e}{K_A}\,c$, d’où $w \approx 5,6 \times 10^{-6}$ mol·L⁻¹ et $\mathrm{pH} = 14 + \log w \approx 8,7$.

  > **7. Démarche.** Excès d’ions $\mathrm{HO^-}$ : $0,100 \times 4,0 \times 10^{-3} = 4,0 \times 10^{-4}$ mol dans $26,0$ mL.

  $[\mathrm{HO^-}] \approx 1,54 \times 10^{-2}$ mol·L⁻¹, $\mathrm{pH} \approx 12,2$.

  > **8. Démarche.** La zone de virage doit contenir le pH à l’équivalence.

  La phénolphtaléine ($8,2$–$10$), qui contient $8,7$.

  **À retenir.** Lors du titrage d’un acide faible par une base forte, $\mathrm{pH} = \mathrm{p}K_A$ à la demi-équivalence et le pH à l’équivalence est supérieur à $7$.
---
