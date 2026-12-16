---
titre: Le tramway à supercondensateurs
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - circuit-rc
ordre: 2

enonce: |
  Certains tramways roulent sans caténaire entre les stations : ils se rechargent à chaque arrêt grâce à des supercondensateurs. Une cellule a une capacité de $3\,000$ F, une tension maximale de $2,7$ V et une masse de $0,55$ kg.

  **Partie A. Une cellule**

  1. Calculer la charge et l’énergie stockée par une cellule chargée, en joules et en Wh.
  2. On charge la cellule avec un courant constant de $100$ A. Montrer que $u_C$ augmente linéairement avec le temps et calculer la durée de charge complète.
  3. Calculer l’énergie massique de la cellule, en Wh·kg⁻¹. La comparer à celle d’une batterie lithium-ion ($150$ Wh·kg⁻¹).

  **Partie B. Le tramway**

  4. Entre deux stations, le tramway consomme $1,0$ MJ. Combien de cellules faut-il au minimum ? Quelle est leur masse totale ?
  5. Le tramway s’arrête $20$ s en station. Calculer la puissance moyenne de recharge nécessaire.
  6. Pourquoi utilise-t-on des supercondensateurs plutôt que des batteries pour cet usage ?

indices:
  - |
    $q = C\,u$ ; avec $i$ constant, $q = i\,t$.
  - |
    $1$ Wh $= 3\,600$ J.

correction: |
  > **1. Démarche.** $q = 3\,000 \times 2,7$ ; $\mathcal E = \tfrac12\,C\,u^2$.

  $q = 8,1 \times 10^{3}$ C ; $\mathcal E = \tfrac12 \times 3\,000 \times 2,7^2 \approx 1,1 \times 10^{4}$ J, soit $3,0$ Wh.

  > **2. Démarche.** $C\,\dfrac{\mathrm{d}u_C}{\mathrm{d}t} = i$ constant.

  $u_C = \dfrac{i}{C}\,t$ : fonction linéaire du temps. Durée : $t = \dfrac{C\,U}{i} = \dfrac{8\,100}{100} = 81$ s.

  > **3. Démarche.** $\dfrac{3,0}{0,55}$.

  Environ $5,5$ Wh·kg⁻¹ : près de $30$ fois moins qu’une batterie.

  > **4. Démarche.** $\dfrac{1,0 \times 10^{6}}{1,09 \times 10^{4}}$.

  $92$ cellules au minimum, soit environ $51$ kg.

  > **5. Démarche.** $P = \dfrac{1,0 \times 10^{6}}{20}$.

  $P = 5,0 \times 10^{4}$ W $= 50$ kW.

  > **6. Démarche.** Puissance plutôt qu’énergie.

  Les supercondensateurs stockent peu d’énergie, mais se chargent et se déchargent très vite, sous forte puissance, et supportent des centaines de milliers de cycles : idéal pour une recharge de quelques secondes à chaque station.

  **À retenir.** Un condensateur stocke $\tfrac12\,C\,u^2$ ; il échange son énergie bien plus vite qu’une batterie, mais en stocke moins par kilogramme.
---
