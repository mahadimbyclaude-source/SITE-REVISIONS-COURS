---
titre: La chaîne de puissance d’un portail
type: application
notion: Chaîne de puissance
difficulte: Facile
ordre: 10

enonce: |
  Un portail battant automatique fonctionne ainsi. Le réseau électrique ($230$ V) alimente un transformateur qui fournit du $24$ V. Une carte électronique reçoit l’ordre de la télécommande et commande des relais, qui mettent sous tension un moteur électrique de $24$ V, dans un sens ou dans l’autre. Le moteur entraîne un réducteur à roue et vis sans fin, dont l’arbre de sortie fait tourner un bras articulé qui pousse le vantail.

  1. Classer les éléments suivants selon la fonction qu’ils assurent dans la chaîne de puissance (alimenter, distribuer, convertir, transmettre) : réseau et transformateur ; relais ; moteur ; réducteur ; bras articulé.
  2. Quel élément reçoit les ordres de la chaîne d’information ? Quel est l’effecteur ?
  3. Préciser la forme d’énergie transportée par chaque liaison, et les grandeurs effort et flux correspondantes.
  4. Le moteur tourne à $3\,000$ tr/min alors que le bras tourne d’un quart de tour en $15$ s environ. Pourquoi utilise-t-on un réducteur ?

indices:
  - |
    Alimenter : fournir l’énergie ; distribuer : doser l’énergie selon les ordres ; convertir : changer sa forme ; transmettre : l’adapter et l’amener jusqu’à l’effecteur.
  - |
    Entre le transformateur, les relais et le moteur, l’énergie est électrique ($U$, $I$) ; après le moteur, elle est mécanique de rotation ($C$, $\omega$).

correction: |
  > **1. Démarche.** Pour chaque élément, on se demande ce qu’il fait de l’énergie : la fournir, la doser, changer sa forme, ou l’amener jusqu’à l’effecteur.

  | Fonction | Éléments |
  | --- | --- |
  | Alimenter | réseau électrique et transformateur ($230$ V vers $24$ V) |
  | Distribuer | relais (commandés par la carte électronique) |
  | Convertir | moteur électrique |
  | Transmettre | réducteur à roue et vis sans fin, bras articulé |

  > **2. Démarche.** Les ordres arrivent là où l’on décide si l’énergie passe ou non ; l’effecteur est l’élément qui agit sur la matière d’œuvre.

  Ce sont les relais (fonction distribuer) qui reçoivent les ordres de la carte électronique, elle-même commandée par la télécommande (chaîne d’information). L’effecteur est le vantail, mis en mouvement par le bras.

  > **3. Démarche.** Sur chaque liaison, on identifie le domaine physique, puis son couple effort-flux.

  - Transformateur vers relais : énergie électrique ($U = 24$ V, intensité $I$).
  - Relais vers moteur : énergie électrique distribuée ($U$, $I$), présente seulement quand l’ordre est donné.
  - Moteur vers réducteur : énergie mécanique de rotation (couple $C$, vitesse angulaire $\omega$ élevée).
  - Réducteur vers bras : énergie mécanique de rotation (grand couple, faible vitesse).
  - Bras vers vantail : énergie mécanique (force exercée sur le vantail, vitesse du vantail).

  > **4. Démarche.** On compare les vitesses de rotation du moteur et du bras, en se rappelant que le réducteur échange de la vitesse contre du couple.

  Un quart de tour en $15$ s correspond à $1$ tour par minute environ : le bras tourne à peu près $3\,000$ fois moins vite que le moteur. Le réducteur divise donc fortement la vitesse et multiplie d’autant le couple (au rendement près) : un petit moteur rapide peut ainsi pousser un vantail lourd, lentement et en sécurité.

  **À retenir.** Une chaîne de puissance se lit dans l’ordre alimenter, distribuer, convertir, transmettre. La fonction distribuer reçoit les ordres de la chaîne d’information. Le réducteur adapte la vitesse et le couple du moteur aux besoins de l’effecteur.
---
