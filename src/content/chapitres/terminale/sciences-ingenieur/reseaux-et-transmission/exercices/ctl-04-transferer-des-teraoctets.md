---
titre: Transférer des téraoctets
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - reseaux-et-transmission
ordre: 4

enonce: |
  Un laboratoire doit envoyer $2,0$ To de données ($1$ To $= 10^{12}$ octets) à un centre de calcul situé à $10\,000$ km. Il dispose d’une liaison par fibre de $1,0$ Gbit/s, d’efficacité $94$ %. Le temps d’aller-retour (RTT) entre les deux sites vaut $100$ ms.

  **Partie A. Le débit seul**

  1. Calculer la durée du transfert si la liaison est utilisée en permanence à pleine capacité.
  2. Vérifier que la propagation sur $10\,000$ km de fibre ($v = 2,0 \times 10^{8}$ m/s) explique la moitié du RTT.

  **Partie B. Attendre les accusés de réception**

  Un protocole très simple envoie un paquet de $1\,500$ octets, puis attend l’accusé de réception avant d’envoyer le suivant.

  3. Calculer la durée d’émission d’un paquet. Comparer au RTT.
  4. Montrer que le débit effectif vaut environ $\dfrac{1\,500 \times 8}{\text{RTT}}$, et le calculer. Combien de temps durerait le transfert ?

  **Partie C. La fenêtre**

  TCP envoie plusieurs paquets sans attendre : il peut avoir jusqu’à $W$ octets « en vol » (la **fenêtre**) avant de recevoir le premier accusé de réception.

  5. Avec une fenêtre de $64$ ko ($65\,536$ octets), le débit effectif vaut environ $\dfrac{W \times 8}{\text{RTT}}$. Le calculer, ainsi que la durée du transfert.
  6. Quelle fenêtre faut-il pour exploiter toute la capacité de la liaison ? Interpréter ce nombre (on l’appelle le **produit débit × délai**).

  **Partie D. La camionnette**

  7. Un transporteur peut livrer un disque de $2$ To en $24$ h. Calculer le « débit » équivalent, en Mbit/s. Commenter la phrase d’un informaticien célèbre : « Ne sous-estimez jamais le débit d’une camionnette remplie de disques durs. »

indices:
  - |
    $t = \dfrac{Q}{\eta\,D}$, avec $Q = 1,6 \times 10^{13}$ bits.
  - |
    En attendant chaque accusé, on n’envoie qu’un paquet par RTT (plus sa durée d’émission, négligeable). Fenêtre nécessaire : $W = \dfrac{D \times \text{RTT}}{8}$.

correction: |
  > **1. Démarche.** $Q = 2,0 \times 10^{12} \times 8 = 1,6 \times 10^{13}$ bits, débit utile $0,94 \times 10^{9}$ bit/s.

  $t = \dfrac{1,6 \times 10^{13}}{9,4 \times 10^{8}} \approx 17\,000$ s, soit environ $4,7$ h.

  > **2. Démarche.** $t = \dfrac{d}{v}$ pour un aller.

  $\dfrac{10^{7}}{2,0 \times 10^{8}} = 0,050$ s $= 50$ ms : l’aller-retour de propagation fait $100$ ms, c’est bien le RTT.

  > **3. Démarche.** $t = \dfrac{1\,500 \times 8}{10^{9}}$.

  $12$ µs, plus de $8\,000$ fois moins que le RTT : la liaison reste presque toujours inactive, en attente.

  > **4. Démarche.** Un paquet par cycle de durée $\text{RTT} + 12$ µs $\approx \text{RTT}$.

  $D_\text{eff} \approx \dfrac{12\,000}{0,1} = 120\,000$ bit/s $= 0,12$ Mbit/s. Durée : $\dfrac{1,6 \times 10^{13}}{1,2 \times 10^{5}} \approx 1,3 \times 10^{8}$ s, soit plus de $1\,500$ jours (plus de $4$ ans) !

  > **5. Démarche.** $D_\text{eff} \approx \dfrac{65\,536 \times 8}{0,1}$.

  $D_\text{eff} \approx 5,2$ Mbit/s, et la durée vaut $\dfrac{1,6 \times 10^{13}}{5,2 \times 10^{6}} \approx 3,1 \times 10^{6}$ s, soit environ $35$ jours.

  > **6. Démarche.** $W = \dfrac{D \times \text{RTT}}{8}$.

  $W = \dfrac{10^{9} \times 0,1}{8} = 1,25 \times 10^{7}$ octets $= 12,5$ Mo. C’est la quantité de données « en transit » dans la fibre pendant un aller-retour : pour ne jamais laisser la liaison inactive, l’émetteur doit pouvoir envoyer tout ce volume avant de recevoir le premier accusé. Les systèmes modernes ajustent automatiquement leur fenêtre pour l’atteindre.

  > **7. Démarche.** $\dfrac{1,6 \times 10^{13}}{86\,400}$ bit/s.

  Environ $1,9 \times 10^{8}$ bit/s, soit $185$ Mbit/s : bien plus que les liaisons mal réglées des parties B et C, et seulement cinq fois moins que la fibre utilisée au mieux. Pour des volumes énormes, transporter les disques reste compétitif : c’est un très grand débit… avec une latence de $24$ h. Les grands fournisseurs de stockage en ligne proposent d’ailleurs ce service.

  **À retenir.** Le débit d’une liaison ne suffit pas : quand le protocole attend des accusés de réception, le débit effectif est limité par la fenêtre et le temps d’aller-retour ($\dfrac{W}{\text{RTT}}$). Débit et latence sont deux grandeurs différentes.
---
