#!/usr/bin/env bash
# Relance Claude Code avec le prompt tant que le travail n'est pas terminé.
# À lancer à la racine du projet du site :
#   bash run-until-done.sh PROMPT_CLAUDE_CODE_pdf_et_maths_expertes.md
#
# Le travail est terminé quand le fichier .TERMINE existe.
# Si Claude Code s'arrête (limite de quota, erreur, coupure), le script attend
# puis relance : Claude Code reprend grâce à AVANCEMENT.md.
#
# ATTENTION : je n'ai pas pu tester ce script. Vérifie les options avec `claude --help`
# et adapte la ligne "claude ..." à ta version.

PROMPT_FILE="${1:-PROMPT_CLAUDE_CODE_pdf_et_maths_expertes.md}"
ATTENTE_MIN=20        # minutes d'attente entre deux relances
MAX_TENTATIVES=60     # sécurité : arrêt après ce nombre de relances

if [ ! -f "$PROMPT_FILE" ]; then
  echo "Prompt introuvable : $PROMPT_FILE" >&2
  exit 1
fi

for i in $(seq 1 "$MAX_TENTATIVES"); do
  if [ -f .TERMINE ]; then
    echo "Terminé. Lis COMPTE_RENDU.md."
    exit 0
  fi

  echo "=== Tentative $i / $MAX_TENTATIVES ($(date '+%d/%m %H:%M')) ==="

  # Première fois : nouvelle session. Ensuite : on reprend la dernière session
  # et on lui demande de poursuivre à partir d'AVANCEMENT.md.
  if [ "$i" -eq 1 ]; then
    claude -p "$(cat "$PROMPT_FILE")" --permission-mode acceptEdits
  else
    claude -p "Reprends le travail décrit dans $PROMPT_FILE à partir d'AVANCEMENT.md. Ne refais pas ce qui est marqué vérifié." \
      --continue --permission-mode acceptEdits
  fi

  if [ -f .TERMINE ]; then
    echo "Terminé. Lis COMPTE_RENDU.md."
    exit 0
  fi

  echo "Claude Code s'est arrêté avant la fin. Attente de $ATTENTE_MIN min avant de relancer..."
  sleep $((ATTENTE_MIN * 60))
done

echo "Nombre maximal de tentatives atteint. Regarde AVANCEMENT.md pour voir où ça en est."
exit 1
