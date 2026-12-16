---
titre: De l’écran à l’imprimante
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - couleurs-et-vision
ordre: 2
enonce: |
  Sur un écran, la couleur de chaque pixel est codée par trois nombres $(R\,;\,V\,;\,B)$, compris entre $0$ et $255$, qui indiquent l’intensité des sources rouge, verte et bleue. Une imprimante, elle, dépose sur du papier blanc des encres cyan, magenta et jaune, plus ou moins concentrées.

  On admet que l’intensité perçue de chaque lumière colorée est proportionnelle au nombre qui la code, et qu’une encre cyan de « concentration » $c$ (entre $0$ et $255$) absorbe une quantité $c$ de lumière rouge (sur $255$) ; de même, le magenta absorbe le vert, et le jaune absorbe le bleu.

  **Partie A. Le codage RVB**

  1. Combien de couleurs différentes peut-on coder ainsi ?
  2. Quelle couleur correspond à $(255\,;\,0\,;\,255)$ ? À $(128\,;\,128\,;\,128)$ ? À $(255\,;\,128\,;\,0)$ ?
  3. Montrer que les pixels pour lesquels $R = V = B$ donnent des gris. Combien de niveaux de gris peut-on coder, noir et blanc compris ?
  4. On dit que deux couleurs sont complémentaires si leur superposition donne du blanc. Exprimer le code de la couleur complémentaire de $(R\,;\,V\,;\,B)$. Quelle est la complémentaire de l’orange $(255\,;\,128\,;\,0)$ ?

  **Partie B. L’imprimante**

  5. On veut imprimer, sur du papier blanc, un rouge pur $(255\,;\,0\,;\,0)$. Quelles encres faut-il déposer, et en quelles concentrations ? Justifier.
  6. Montrer que, de façon générale, pour imprimer la couleur $(R\,;\,V\,;\,B)$, il faut déposer les concentrations $c = 255 - R$ en cyan, $m = 255 - V$ en magenta et $j = 255 - B$ en jaune. Calculer ces concentrations pour l’orange de la question 2.
  7. Pour imprimer du noir, il faudrait déposer les trois encres à concentration maximale. Pourquoi les imprimantes ont-elles quand même une cartouche d’encre noire ?

  **Partie C. Sous les projecteurs**

  8. Une affiche imprimée en orange $(255\,;\,128\,;\,0)$ est éclairée par une lumière verte pure. Quelle couleur perçoit-on ? Et éclairée par une lumière bleue pure ?
indices:
  - |
    Piste générale : à l’écran, on **ajoute** des lumières (synthèse additive) ; sur papier, chaque encre **retire** une lumière à la lumière blanche diffusée par le papier (synthèse soustractive). Une couleur complémentaire contient exactement ce qui manque pour faire du blanc.
  - |
    Plus précis : $256^3$ couleurs. Complémentaire : $(255 - R\,;\,255 - V\,;\,255 - B)$. Pour le rouge pur, il faut retirer tout le vert et tout le bleu : magenta et jaune à $255$, pas de cyan. Sous éclairage vert, une surface ne peut diffuser que du vert, en proportion de ce qu’elle en diffuse en lumière blanche.
correction: |
  > **1. Démarche.** Chaque nombre peut prendre $256$ valeurs, et les trois sont indépendants.

  $256 \times 256 \times 256 = 256^3 = 16\,777\,216$ couleurs, soit environ $16,8$ millions.

  > **2. Démarche.** Synthèse additive : on additionne les lumières allumées.

  - $(255\,;\,0\,;\,255)$ : rouge $+$ bleu $=$ **magenta**.
  - $(128\,;\,128\,;\,128)$ : les trois couleurs à demi-intensité donnent du blanc atténué, c’est-à-dire du **gris** moyen.
  - $(255\,;\,128\,;\,0)$ : rouge à fond et vert à moitié : un jaune tirant vers le rouge, c’est-à-dire de l’**orange**.

  > **3. Démarche.** Trois lumières de même intensité donnent du blanc plus ou moins lumineux.

  Si $R = V = B$, les trois sources ont la même intensité : leur superposition est du blanc, plus ou moins intense, c’est-à-dire un gris (noir pour $0$, blanc pour $255$). Il y a $256$ niveaux de gris, de $(0\,;\,0\,;\,0)$ à $(255\,;\,255\,;\,255)$.

  > **4. Démarche.** Pour obtenir du blanc $(255\,;\,255\,;\,255)$ en ajoutant les deux couleurs, il faut compléter chaque composante jusqu’à $255$.

  La complémentaire de $(R\,;\,V\,;\,B)$ est $(255 - R\,;\,255 - V\,;\,255 - B)$. Celle de l’orange $(255\,;\,128\,;\,0)$ est $(0\,;\,127\,;\,255)$ : un bleu tirant vers le cyan (bleu azur).

  > **5. Démarche.** Le papier diffuse du blanc ; il faut retirer le vert et le bleu, et garder tout le rouge.

  Le magenta absorbe le vert, le jaune absorbe le bleu : on dépose du magenta et du jaune à concentration maximale ($255$), et pas de cyan, qui absorberait le rouge. On vérifie : magenta $+$ jaune donne du rouge en synthèse soustractive.

  > **6. Démarche.** Le papier diffuse $255$ de chaque lumière ; chaque encre retire sa quantité. On veut qu’il reste $R$, $V$ et $B$.

  La lumière rouge diffusée vaut $255 - c$ ; on veut $255 - c = R$, donc $c = 255 - R$. De même $m = 255 - V$ et $j = 255 - B$. Pour l’orange $(255\,;\,128\,;\,0)$ : $c = 0$, $m = 127$, $j = 255$. L’orange s’imprime avec du jaune à fond et du magenta à moitié.

  > **7. Démarche.** On s’interroge sur la qualité du noir obtenu avec trois encres réelles, et sur leur coût.

  Les encres réelles ne sont pas parfaites : leur superposition donne un brun très sombre plutôt qu’un noir franc. De plus, déposer trois couches d’encre coûte cher, mouille beaucoup le papier et sèche lentement, alors que le texte, très souvent imprimé, est noir. On ajoute donc une encre noire : c’est le système CMJN (N pour noir).

  > **8. Démarche.** Sous un éclairage d’une seule couleur, une surface paraît de cette couleur si elle la diffuse, et noire sinon.

  L’affiche orange diffuse le rouge à $255$ et le vert à $128$, et pas le bleu.

  - En lumière verte : elle diffuse la moitié du vert reçu : elle paraît **vert sombre**.
  - En lumière bleue : elle ne diffuse pas de bleu : elle paraît **noire**.

  **À retenir.** À l’écran, on ajoute des lumières rouge, verte et bleue (synthèse additive) ; sur papier, les encres cyan, magenta et jaune retirent chacune une lumière à la lumière blanche (synthèse soustractive). Chaque encre retire la couleur complémentaire de la sienne.
---
