---
titre: Suivre une réaction avec une balance
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - oxydo-reduction
  - evolution-systeme-chimique
  - quantite-de-matiere
ordre: 3
enonce: |
  On plonge un fil de cuivre de masse $5,00$ g dans $V = 100,0$ mL d’une solution de nitrate d’argent ($\mathrm{Ag^+} + \mathrm{NO_3^-}$) de concentration $C = 0,100$ mol·L⁻¹. Des cristaux d’argent brillants se déposent sur le fil (on parle d’« arbre de Diane ») et la solution bleuit peu à peu. De temps en temps, on sort le fil, on le rince, on le sèche et on le pèse **avec le dépôt d’argent**.

  Données : $M(\mathrm{Cu}) = 63,5$ g·mol⁻¹ ; $M(\mathrm{Ag}) = 107,9$ g·mol⁻¹ ; $M(\mathrm{Zn}) = 65,4$ g·mol⁻¹ ; couples $\couple{Ag^+}{Ag}$ et $\couple{Cu^{2+}}{Cu}$.

  **Partie A. La réaction**

  1. Écrire l’équation de la réaction. Pourquoi la solution bleuit-elle ? Quel est le rôle des ions nitrate ?
  2. Déterminer le réactif limitant et l’avancement maximal.

  **Partie B. La masse du fil, un indicateur d’avancement**

  3. Montrer que la masse du fil (avec le dépôt) s’écrit, pour un avancement $x$ (en mol) :
  $$
  m(x) = 5,00 + 152,3\,x \quad (m \text{ en g}).
  $$
  4. Quelle masse le fil aura-t-il à la fin de la réaction ?
  5. Au bout de $20$ minutes, le fil pèse $5,38$ g. Déterminer l’avancement, puis les concentrations des ions argent et cuivre II dans la solution à cet instant.
  6. Quelle masse de cuivre a été consommée à cet instant ? Quelle masse d’argent s’est déposée ? Vérifier la cohérence avec la question 5.

  **Partie C. La même idée avec du zinc ?**

  7. On voudrait suivre de la même façon la réaction entre une lame de zinc et une solution de sulfate de cuivre II, qui forme des ions zinc II et un dépôt de cuivre. Écrire l’équation, puis exprimer la variation de masse de la lame pour un avancement $x$.
  8. Expliquer pourquoi cette méthode de suivi serait ici très peu précise.
indices:
  - |
    Piste générale : à l’avancement $x$, le fil a perdu $x$ mol de cuivre et gagné un dépôt de $2x$ mol d’argent. Le réactif limitant est celui qui donne le plus petit avancement maximal, compte tenu des coefficients.
  - |
    Plus précis : $m(x) = 5,00 - 63,5\,x + 2 \times 107,9\,x$. Avancement maximal : $x_\text{max} = \dfrac{n(\mathrm{Ag^+})}{2} = 5,00 \times 10^{-3}$ mol. Pour le zinc, $1$ mol de zinc dissous est remplacée par $1$ mol de cuivre déposé : la masse varie de $63,5 - 65,4$ g par mole d’avancement.
correction: |
  > **1. Démarche.** On combine les demi-équations : le cuivre cède $2$ électrons, chaque ion argent en capte un.

  $$
  \mathrm{Cu} + 2\,\mathrm{Ag^+} \longrightarrow \mathrm{Cu^{2+}} + 2\,\mathrm{Ag}.
  $$

  La solution bleuit car il se forme des ions cuivre II, de couleur bleue. Les ions nitrate ne réagissent pas : ce sont des ions spectateurs, qui assurent l’électroneutralité de la solution.

  > **2. Démarche.** On calcule l’avancement maximal pour chaque réactif ; le plus petit l’emporte.

  $n(\mathrm{Cu}) = \dfrac{5,00}{63,5} \approx 7,87 \times 10^{-2}$ mol et $n(\mathrm{Ag^+}) = 0,100 \times 0,1000 = 1,00 \times 10^{-2}$ mol.

  - Si le cuivre est limitant : $x_\text{max} = 7,87 \times 10^{-2}$ mol.
  - Si les ions argent sont limitants : $1,00 \times 10^{-2} - 2x_\text{max} = 0$, donc $x_\text{max} = 5,00 \times 10^{-3}$ mol.

  Les ions argent sont limitants et $x_\text{max} = 5,00 \times 10^{-3}$ mol.

  > **3. Démarche.** On fait le bilan de matière solide sur le fil : du cuivre part, de l’argent arrive.

  À l’avancement $x$, le fil a perdu $x$ mol de cuivre, de masse $63,5\,x$, et a reçu $2x$ mol d’argent, de masse $2 \times 107,9\,x = 215,8\,x$. Donc

  $$
  m(x) = 5,00 - 63,5\,x + 215,8\,x = 5,00 + 152,3\,x.
  $$

  > **4. Démarche.** On remplace $x$ par $x_\text{max}$.

  $m_\text{finale} = 5,00 + 152,3 \times 5,00 \times 10^{-3} \approx 5,76$ g.

  > **5. Démarche.** On inverse la relation de la question 3, puis on utilise le tableau d’avancement pour les quantités en solution.

  $$
  x = \frac{5,38 - 5,00}{152,3} \approx 2,5 \times 10^{-3}\ \text{mol}.
  $$

  $n(\mathrm{Ag^+}) = 1,00 \times 10^{-2} - 2 \times 2,5 \times 10^{-3} = 5,0 \times 10^{-3}$ mol, donc $[\mathrm{Ag^+}] = \dfrac{5,0 \times 10^{-3}}{0,1000} = 5,0 \times 10^{-2}$ mol·L⁻¹ ; $n(\mathrm{Cu^{2+}}) = x$, donc $[\mathrm{Cu^{2+}}] = 2,5 \times 10^{-2}$ mol·L⁻¹. La réaction est à moitié faite.

  > **6. Démarche.** On calcule chaque masse séparément avec $m = n \times M$.

  Cuivre consommé : $2,5 \times 10^{-3} \times 63,5 \approx 0,16$ g. Argent déposé : $5,0 \times 10^{-3} \times 107,9 \approx 0,54$ g. La masse du fil a varié de $0,54 - 0,16 = 0,38$ g : on retrouve bien $5,38 - 5,00$.

  > **7. Démarche.** Le zinc cède $2$ électrons et l’ion cuivre II en capte $2$ ; bilan de masse sur la lame comme à la question 3.

  $$
  \mathrm{Zn} + \mathrm{Cu^{2+}} \longrightarrow \mathrm{Zn^{2+}} + \mathrm{Cu}.
  $$

  À l’avancement $x$, la lame perd $65,4\,x$ de zinc et gagne $63,5\,x$ de cuivre : $\Delta m = 63,5\,x - 65,4\,x = -1,9\,x$ (en g, $x$ en mol).

  > **8. Démarche.** On compare les variations de masse dans les deux cas pour un même avancement.

  Pour le cuivre et l’argent, $1$ mmol d’avancement fait varier la masse de $0,15$ g, facile à mesurer. Pour le zinc et le cuivre, $1$ mmol d’avancement ne la fait varier que de $1,9$ mg : il faudrait une balance très précise, et la moindre trace d’eau ou de dépôt mal accroché fausserait complètement la mesure. Les masses molaires du zinc et du cuivre sont trop proches.

  **À retenir.** Une grandeur mesurable qui dépend de l’avancement (masse, volume de gaz, couleur…) permet de suivre une transformation : on l’exprime en fonction de $x$ grâce au tableau d’avancement, puis on inverse la relation. La méthode est d’autant plus précise que la grandeur varie beaucoup avec $x$.
---
