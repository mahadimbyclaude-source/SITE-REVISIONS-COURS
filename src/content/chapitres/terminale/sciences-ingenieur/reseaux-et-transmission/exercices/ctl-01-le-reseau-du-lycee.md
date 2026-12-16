---
titre: Le réseau du lycée
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - reseaux-et-transmission
ordre: 1

enonce: |
  Un lycée veut séparer son réseau en trois sous-réseaux, reliés par un routeur : l’administration ($20$ postes), la salle informatique ($60$ postes) et le Wi-Fi des élèves (jusqu’à $200$ appareils). Il dispose des adresses `10.20.0.0` à `10.20.255.255`.

  **Partie A. Le plan d’adressage**

  1. Pour chaque sous-réseau, déterminer le plus petit réseau (le masque le plus grand) qui convient. Donner le masque en notation $/n$ et en décimal pointé.
  2. On attribue les réseaux `10.20.1.0` (Wi-Fi), `10.20.2.0` (salle informatique) et `10.20.3.0` (administration). Pour chacun, donner l’adresse de diffusion et la plage des adresses d’hôtes.
  3. Le routeur a une adresse dans chaque sous-réseau ; on lui donne la première adresse d’hôte. Écrire ses trois adresses.

  **Partie B. Vérifications**

  4. Un poste de l’administration a l’adresse `10.20.3.29`. Est-elle valide ? Et `10.20.3.31` ?
  5. Un élève connecté au Wi-Fi (`10.20.1.150`) envoie un fichier à l’imprimante de la salle informatique (`10.20.2.40`). Le message passe-t-il par le routeur ? Justifier par le calcul.
  6. Pourquoi l’établissement sépare-t-il l’administration du Wi-Fi des élèves ?

  **Partie C. Le débit**

  7. La liaison entre le routeur et Internet a un débit de $1$ Gbit/s. Pendant un cours, $30$ élèves téléchargent en même temps une vidéo de $500$ Mo. En supposant le débit partagé équitablement, avec une efficacité de $95$ %, calculer la durée du téléchargement.

indices:
  - |
    Pour $N$ appareils : le plus petit $h$ tel que $2^h - 2 \geq N$, et le masque $/(32 - h)$. Penser aussi à l’adresse du routeur dans chaque réseau.
  - |
    Avec un masque $/27$, le dernier octet du masque vaut $(1110\,0000)_2 = 224$ : le réseau `10.20.3.0/27` va de `10.20.3.0` à `10.20.3.31`.

correction: |
  > **1. Démarche.** On ajoute $1$ adresse pour le routeur, puis on cherche $h$.

  - Administration ($21$ adresses) : $2^5 - 2 = 30$ suffit : $/27$, soit `255.255.255.224`.
  - Salle informatique ($61$ adresses) : $2^6 - 2 = 62$ : $/26$, soit `255.255.255.192`.
  - Wi-Fi ($201$ adresses) : $2^8 - 2 = 254$ : $/24$, soit `255.255.255.0`.

  > **2. Démarche.** La partie hôte compte $8$, $6$ ou $5$ bits.

  - Wi-Fi `10.20.1.0/24` : diffusion `10.20.1.255`, hôtes de `10.20.1.1` à `10.20.1.254`.
  - Salle `10.20.2.0/26` : diffusion `10.20.2.63`, hôtes de `10.20.2.1` à `10.20.2.62`.
  - Administration `10.20.3.0/27` : diffusion `10.20.3.31`, hôtes de `10.20.3.1` à `10.20.3.30`.

  > **3. Démarche.** Première adresse d’hôte de chaque réseau.

  `10.20.1.1`, `10.20.2.1` et `10.20.3.1`.

  > **4. Démarche.** On compare à la plage de la question 2.

  `10.20.3.29` est valide. `10.20.3.31` est l’adresse de diffusion : elle ne peut pas être attribuée à un poste.

  > **5. Démarche.** On calcule les adresses de réseau.

  `10.20.1.150` ET `255.255.255.0` donne `10.20.1.0` ; `10.20.2.40` ET `255.255.255.192` donne `10.20.2.0` ($40 < 64$). Les réseaux sont différents : le message passe par le routeur.

  > **6. Démarche.** On pense à la sécurité.

  Le routeur peut filtrer le trafic entre sous-réseaux : les appareils des élèves, non maîtrisés par l’établissement, n’accèdent pas directement aux postes de l’administration, qui contiennent des données sensibles (notes, dossiers).

  > **7. Démarche.** Débit utile par élève, puis $t = \dfrac{Q}{D}$.

  Débit utile par élève : $\dfrac{0,95 \times 1\,000}{30} \approx 31,7$ Mbit/s. $t = \dfrac{500 \times 8}{31,7} \approx 126$ s, soit environ $2$ min.

  **À retenir.** Un plan d’adressage choisit, pour chaque sous-réseau, un masque adapté au nombre d’appareils ; l’adresse du réseau, obtenue par le ET avec le masque, indique si un message doit passer par le routeur.
---
