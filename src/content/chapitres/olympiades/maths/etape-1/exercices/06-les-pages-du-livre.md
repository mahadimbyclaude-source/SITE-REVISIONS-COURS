---
titre: Les pages du livre
type: olympiade
theme: Dénombrement
difficulte: Facile
duree_estimee: 15
ordre: 6
enonce: |
  Une imprimerie numérote les pages d’un livre à partir de $1$. Pour écrire le numéro $12$, elle utilise deux caractères : un $1$ et un $2$.

  1. Combien de caractères faut-il pour numéroter les pages de $1$ à $9$ ? de $10$ à $99$ ?
  2. Pour numéroter tout le livre, il a fallu $1\,002$ caractères. Combien le livre a-t-il de pages ?
  3. Combien de fois a-t-on utilisé le caractère $1$ pour numéroter ce livre ?
indices:
  - |
    Piste générale : sépare les pages selon le nombre de chiffres de leur numéro : un chiffre, deux chiffres, puis trois chiffres.
  - |
    Plus précis : pour la question 2, retire de $1\,002$ les caractères des pages $1$ à $99$, puis divise par $3$. Pour la question 3, compte séparément les $1$ placés aux unités, aux dizaines et aux centaines.
correction: |
  > **1. Démarche.** On compte les pages de chaque sorte, puis on multiplie par le nombre de chiffres.

  - De $1$ à $9$ : $9$ pages à un chiffre, donc $9$ caractères.
  - De $10$ à $99$ : $90$ pages à deux chiffres, donc $90 \times 2 = 180$ caractères.

  > **2. Démarche.** On retire les caractères des pages $1$ à $99$. Ceux qui restent servent pour les pages à trois chiffres.

  **Étape 1 : ce qui reste après la page $99$.** Les pages $1$ à $99$ utilisent $9 + 180 = 189$ caractères. Il en reste $1\,002 - 189 = 813$.

  **Étape 2 : les pages à trois chiffres.** Chacune utilise $3$ caractères, et $\dfrac{813}{3} = 271$. Il y a donc $271$ pages à trois chiffres. C’est moins que $900$ : le livre n’a pas de page à quatre chiffres.

  **Étape 3 : le total.** $99 + 271 = 370$.

  **Conclusion.** Le livre a $370$ pages.

  > **3. Démarche.** On compte les $1$ selon leur place : aux unités, aux dizaines, puis aux centaines.

  **Étape 1 : les unités.** Les numéros qui se terminent par $1$ sont $1$, $11$, $21$, …, $361$. Il y en a un par dizaine, et il y a $37$ dizaines de $1$ à $370$ : cela fait $37$.

  **Étape 2 : les dizaines.** Ce sont les numéros de $10$ à $19$, de $110$ à $119$, de $210$ à $219$ et de $310$ à $319$ : cela fait $4 \times 10 = 40$.

  **Étape 3 : les centaines.** Ce sont les numéros de $100$ à $199$ : cela fait $100$.

  $$
  37 + 40 + 100 = 177
  $$

  **Conclusion.** Le caractère $1$ a été utilisé $177$ fois.

  **À retenir.** Pour compter sans se tromper, on sépare en familles qui ne se mélangent pas, et on additionne. Ici, compter « place par place » évite d’oublier le deuxième $1$ de $11$ ou de $110$.
---
