# Fait reconnaître des WAV par Windows (fr-FR) : une ligne « fichier<TAB>confiance<TAB>mode<TAB>texte entendu ».
# La phrase attendue est en concurrence avec toutes les autres et avec des variantes où un nom de
# point est remplacé par un autre (mode « liste »). Si rien n'est reconnu, une dictée libre dit ce qui
# est entendu (mode « dictee »). La note est calculée par enregistrer.py.
param([string]$liste)
[Console]::OutputEncoding = [Text.Encoding]::UTF8
Add-Type -AssemblyName System.Speech
$r = New-Object System.Speech.Recognition.SpeechRecognitionEngine ([Globalization.CultureInfo]'fr-FR')
$donnees = Get-Content $liste -Raw -Encoding UTF8 | ConvertFrom-Json
$choix = New-Object System.Speech.Recognition.Choices
$choix.Add([string[]]$donnees.phrases)
$g = New-Object System.Speech.Recognition.GrammarBuilder
$g.Culture = [Globalization.CultureInfo]'fr-FR'
$g.Append($choix)
$r.LoadGrammar((New-Object System.Speech.Recognition.Grammar $g))
$r.EndSilenceTimeout = [TimeSpan]::FromSeconds(3)
$r.EndSilenceTimeoutAmbiguous = [TimeSpan]::FromSeconds(3)
foreach ($p in $donnees.prises) {
  $x = $null
  try { $r.SetInputToWaveFile($p.fichier); $x = $r.Recognize() } catch {}
  if ($null -ne $x) { "$($p.fichier)`t$([Math]::Round($x.Confidence, 3))`tliste`t$($x.Text)"; continue }
  if ($null -eq $d) {
    $d = New-Object System.Speech.Recognition.SpeechRecognitionEngine ([Globalization.CultureInfo]'fr-FR')
    $d.LoadGrammar((New-Object System.Speech.Recognition.DictationGrammar))
  }
  $texte = @()
  try {
    $d.SetInputToWaveFile($p.fichier)
    while ($null -ne ($y = $d.Recognize())) { $texte += $y.Text }
  } catch {}
  "$($p.fichier)`t0`tdictee`t$($texte -join ' ')"
}
