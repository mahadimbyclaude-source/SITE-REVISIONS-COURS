---
titre: Compter des entités avec la mole
type: application
notion: Mole et nombre d’entités
difficulte: Facile
ordre: 1

enonce: |
  Donnée : constante d’Avogadro $N_\mathrm{A} = 6,02 \times 10^{23}$ mol⁻¹.

  1. Un clou en fer contient $N = 9,0 \times 10^{22}$ atomes de fer. Calculer la quantité de matière de fer qu’il contient.
  2. Une goutte d’eau contient $n = 2,8 \times 10^{-3}$ mol de molécules d’eau $\mathrm{H_2O}$.
     1. Combien de molécules d’eau contient-elle ?
     2. Combien d’atomes d’hydrogène contient-elle ? Quelle quantité de matière d’atomes d’hydrogène cela représente-t-il ?
  3. Un flacon A contient $0,50$ mol de molécules de dioxygène $\mathrm{O_2}$. Un flacon B contient $4,0 \times 10^{23}$ atomes d’oxygène, regroupés en molécules $\mathrm{O_2}$. Lequel des deux flacons contient le plus d’atomes d’oxygène ?

indices:
  - |
    Une mole est un paquet de $N_\mathrm{A}$ entités. Pour passer d’un nombre d’entités à un nombre de paquets (de moles), on divise par $N_\mathrm{A}$ ; dans l’autre sens, on multiplie.
  - |
    Chaque molécule $\mathrm{H_2O}$ contient deux atomes d’hydrogène, et chaque molécule $\mathrm{O_2}$ deux atomes d’oxygène : le nombre d’atomes est le double du nombre de molécules. Pour la question 3, exprime le contenu des deux flacons avec la même grandeur, par exemple le nombre d’atomes d’oxygène.

correction: |
  > **1. Démarche.** On connaît un nombre d’entités et on cherche un nombre de paquets, c’est-à-dire de moles : on divise par la taille d’un paquet, $N_\mathrm{A}$.

  $$
  n = \frac{N}{N_\mathrm{A}} = \frac{9,0 \times 10^{22}}{6,02 \times 10^{23}} \approx 0,15\ \text{mol}.
  $$

  Le clou contient environ $0,15$ mol d’atomes de fer. Le résultat a deux chiffres significatifs, comme la donnée $9,0 \times 10^{22}$.

  > **2.a. Démarche.** Cette fois, on connaît le nombre de paquets et on cherche le nombre d’entités : on multiplie par $N_\mathrm{A}$.

  $$
  N = n \times N_\mathrm{A} = 2,8 \times 10^{-3} \times 6,02 \times 10^{23} \approx 1,7 \times 10^{21}.
  $$

  La goutte contient environ $1,7 \times 10^{21}$ molécules d’eau.

  > **2.b. Démarche.** On compte les atomes à partir des molécules : chaque molécule d’eau contient deux atomes d’hydrogène, donc il y a deux fois plus d’atomes d’hydrogène que de molécules d’eau.

  - Nombre d’atomes : $N(\mathrm{H}) = 2 \times 1,69 \times 10^{21} \approx 3,4 \times 10^{21}$ atomes.
  - Quantité de matière : $n(\mathrm{H}) = 2 \times 2,8 \times 10^{-3} = 5,6 \times 10^{-3}$ mol.

  On peut vérifier que $\dfrac{3,4 \times 10^{21}}{6,02 \times 10^{23}} \approx 5,6 \times 10^{-3}$ : doubler le nombre d’entités double aussi le nombre de paquets.

  > **3. Démarche.** On ne peut pas comparer directement « $0,50$ mol de molécules » et « $4,0 \times 10^{23}$ atomes » : ce ne sont ni les mêmes entités, ni la même grandeur. On exprime donc le contenu du flacon A en nombre d’atomes d’oxygène.

  Une molécule $\mathrm{O_2}$ contient deux atomes d’oxygène, donc $0,50$ mol de molécules $\mathrm{O_2}$ contiennent $2 \times 0,50 = 1,0$ mol d’atomes d’oxygène. Le nombre d’atomes d’oxygène du flacon A est donc :

  $$
  N(\mathrm{O}) = 1,0 \times 6,02 \times 10^{23} \approx 6,0 \times 10^{23}\ \text{atomes}.
  $$

  Comme $6,0 \times 10^{23} > 4,0 \times 10^{23}$, c’est le flacon A qui contient le plus d’atomes d’oxygène.

  **À retenir.** $N = n \times N_\mathrm{A}$ et $n = \dfrac{N}{N_\mathrm{A}}$ : on multiplie pour passer des moles aux entités, on divise pour revenir aux moles. Il faut toujours préciser de quelles entités on parle : une mole de molécules $\mathrm{O_2}$ contient deux moles d’atomes $\mathrm{O}$.
---
