# Guida Pratica ai Comandi Git

Questa guida raccoglie i comandi Git più utili per la gestione quotidiana di branch, sincronizzazione con il repository remoto e ripristino della cronologia, accompagnati da esempi verosimili di utilizzo in un team di sviluppo.

---

## 1. `git fetch` (senza flag, `--all` e `--prune`)

`git fetch` scarica dal repository remoto tutti i nuovi commit, i branch e i tag, **senza modificare** i file su cui stai lavorando né unire automaticamente le modifiche ai tuoi branch locali. È un comando "sicuro" che serve per aggiornare la propria visione di ciò che accade sul server.

### Senza flag: `git fetch`
Scarica gli aggiornamenti solo dal repository remoto predefinito (solitamente chiamato `origin`).

```bash
git fetch
```

### Con flag `--all`: `git fetch --all`
Scarica gli aggiornamenti da **tutti** i repository remoti configurati nel tuo progetto (utile, ad esempio, se lavori con un fork e hai sia `origin` che `upstream`).

```bash
git fetch --all
```

### Con flag `--prune` (o `-p`): `git fetch --prune`
Oltre a scaricare le novità, **pulisce i riferimenti remoti locali** (`origin/nome-branch`) relativi a branch che nel frattempo sono stati cancellati sul server (ad esempio dopo il merge di una Pull Request).

```bash
git fetch --prune
```

> **Consiglio pratico:** Nella routine quotidiana è molto comune combinare i due flag: `git fetch --all --prune`.

### Esempio verosimile
Un tuo collega ha appena fatto il merge della Pull Request `fix/login-bug` su GitHub (cancellando il branch remoto) e ha aperto un nuovo branch `feature/profilo-utente`. Vuoi vedere la situazione aggiornata senza toccare il codice che stai scrivendo:

```bash
git fetch --all --prune
# Output tipico:
#  - [deleted]         (none)     -> origin/fix/login-bug
#  * [new branch]      feature/profilo-utente -> origin/feature/profilo-utente
```

---

## 2. `git pull`

`git pull` aggiorna il tuo branch locale corrente scaricando le modifiche dal remoto e integrandole subito. Dietro le quinte equivale a eseguire `git fetch` seguito da `git merge` (oppure `git rebase`, se configurato così).

```bash
git pull
# Oppure specificando remoto e branch:
git pull origin main
```

### Esempio verosimile
È lunedì mattina e vuoi iniziare a lavorare su una nuova funzionalità partendo dall'ultima versione stabile del progetto:

```bash
git switch main
git pull origin main
```

---

## 3. `git push`

`git push` invia i commit che hai creato in locale verso il repository remoto, rendendoli visibili al resto del team.

```bash
# Se il branch locale è già collegato a uno remoto:
git push

# Se è la prima volta che pubblichi un nuovo branch locale:
git push -u origin nome-branch
```
*(Il flag `-u`, abbreviazione di `--set-upstream`, collega il branch locale a quello remoto così che in futuro basti scrivere solo `git push` o `git pull`.)*

### Esempio verosimile
Hai appena completato lo sviluppo della pagina dei contatti sul tuo branch locale `feature/pagina-contatti` e hai fatto il commit. Ora vuoi inviarlo su GitHub per aprire una Pull Request:

```bash
git push -u origin feature/pagina-contatti
```

---

## 4. `git switch`

`git switch` è il comando moderno (introdotto per sostituire `git checkout` nella gestione dei branch) che serve per spostarsi da un branch all'altro o per crearne uno nuovo.

```bash
# Spostarsi su un branch esistente:
git switch nome-branch

# Creare un nuovo branch e spostarcisi subito (equivalente a git checkout -b):
git switch -c nuovo-branch
```

### Esempio verosimile
Sei su `main` aggiornato e devi creare un branch dedicato per aggiungere la modalità scura all'applicazione:

```bash
git switch -c feature/dark-mode
# Ora stai lavorando sul nuovo branch feature/dark-mode
```

---

## 5. `git merge`

`git merge` unisce la cronologia di un altro branch all'interno del branch **in cui ti trovi attualmente**.

```bash
git merge nome-branch-da-unire
```

### Esempio verosimile
Hai finito di sviluppare `feature/dark-mode` e vuoi integrare le modifiche dentro `main` in locale:

```bash
# 1. Ti sposti sul branch di destinazione
git switch main

# 2. Unisci il branch della feature dentro main
git merge feature/dark-mode
```

*Se nessuno ha modificato le stesse righe di codice nel frattempo, Git unirà tutto automaticamente (spesso con un "Fast-forward" o creando un commit di merge). Altrimenti, ti chiederà di risolvere i conflitti.*

---

## 6. `git sync`

**Nota importante:** `git sync` **non è un comando nativo** di Git standard. Se lo digiti in un terminale non configurato, Git restituirà un errore. Tuttavia, il concetto di "sync" è diffusissimo in tre contesti:

1. **VS Code (Pulsante "Sync Changes"):** Esegue semplicemente un `git pull` seguito da un `git push`.
2. **GitHub CLI (`gh repo sync`):** Sincronizza un repository forkato con il repository originale (*upstream*).
3. **Alias Git personalizzato:** Molti sviluppatori creano un alias per automatizzare `fetch` + `pull` + `push`.

### Esempio verosimile (creare un proprio `git sync`)
Se vuoi avere il comando `git sync` nel tuo terminale per fare `pull` (con rebase) e `push` in un colpo solo, puoi configurare un alias globale:

```bash
git config --global alias.sync '!git pull --rebase && git push'
```

Da questo momento in poi, quando hai fatto un commit e vuoi allinearti con il remoto:

```bash
git sync
```

Se invece usi la GitHub CLI per aggiornare un fork:

```bash
gh repo sync
```

---

## 7. Cancellazione di Branch

### Cancellazione di un branch locale
Per eliminare un branch sul tuo computer devi prima spostarti su un altro branch (non puoi cancellare il branch su cui ti trovi).

* **Cancellazione sicura (`-d`):** Cancella il branch **solo se** le sue modifiche sono già state unite (mergiate). Ti protegge dalla perdita accidentale di codice.
  ```bash
  git branch -d feature/dark-mode
  ```
* **Cancellazione forzata (`-D`):** Cancella il branch in ogni caso, **anche se contiene commit non ancora uniti**.
  ```bash
  git branch -D esperimento-fallito
  ```

### Cancellazione di un branch remoto
Per rimuovere un branch dal server (es. GitHub, GitLab, Bitbucket):

```bash
git push origin --delete nome-branch
```

### Esempio verosimile
Hai unito `feature/dark-mode` in `main` e ora vuoi fare pulizia sia in locale che sul server:

```bash
git switch main
git branch -d feature/dark-mode
git push origin --delete feature/dark-mode
```

---

## 8. Cancellazione di branch locali che non esistono più in remoto

Quando lavori in team, capita spesso che le Pull Request vengano unite e i relativi branch vengano cancellati automaticamente su GitHub/GitLab. Sul tuo PC, però, quei branch locali restano finché non li elimini.

### Passo 1: Aggiorna i riferimenti e individua i branch "orfani"
```bash
git fetch --prune
git branch -vv
```
Vedrai un output simile a questo, dove i branch eliminati sul remoto sono marcati con `: gone]`:
```text
* main                  a1b2c3d [origin/main] Aggiornato README
  feature/carrello      9f8e7d6 [origin/feature/carrello: gone] Aggiunto sconto
  fix/header-mobile     4c5d6e7 [origin/fix/header-mobile: gone] Fix padding
```

### Passo 2: Cancella automaticamente tutti i branch `[gone]`

**Su Linux / macOS / Git Bash (Windows):**
```bash
# Cancellazione sicura (-d):
git fetch -p && git branch -vv | awk '/: gone]/{print $1}' | xargs -r git branch -d

# Cancellazione forzata (-D, utile se su GitHub è stato usato "Squash and merge"):
git fetch -p && git branch -vv | awk '/: gone]/{print $1}' | xargs -r git branch -D
```

**Su Windows PowerShell:**
```powershell
git fetch -p
git branch -vv | Select-String ": gone]" | ForEach-Object { ($_ -split "\s+")[1] } | ForEach-Object { git branch -D $_ }
```

### Esempio verosimile
A fine sprint hai 12 vecchi branch locali delle tue PR già approvate e chiuse tramite *Squash and merge* su GitHub. Invece di cancellarli uno a uno a mano, ti sposti su `main` e lanci il comando:

```bash
git switch main
git fetch -p && git branch -vv | awk '/: gone]/{print $1}' | xargs -r git branch -D
# Output:
# Deleted branch feature/carrello (was 9f8e7d6).
# Deleted branch fix/header-mobile (was 4c5d6e7).
```

---

## 9. `git reset` (`--soft` e `--hard`) con `HEAD~N`

`git reset` sposta indietro il puntatore del branch corrente (`HEAD`) a un commit precedente.
La sintassi `HEAD~N` indica **"N commit prima del commit attuale"**:
* `HEAD~1` = l'ultimo commit (1 passo indietro)
* `HEAD~3` = 3 commit indietro

### `git reset --soft HEAD~N`
Sposta indietro la cronologia di `N` commit, ma **mantiene tutte le modifiche dei file nell'area di staging** (pronte per essere committate di nuovo). Non perdi nulla del codice scritto.

```bash
git reset --soft HEAD~1
```

#### Esempio verosimile (`--soft`)
Hai fatto 3 piccoli commit disordinati in locale (`"wip"`, `"fix typo"`, `"altro fix"`) prima di fare il push. Vuoi accorparli in un unico commit pulito:

```bash
# Torna indietro di 3 commit tenendo tutte le modifiche pronte allo staging
git reset --soft HEAD~3

# Ora crei un unico commit pulito con tutto il lavoro svolto
git commit -m "feat: implementata validazione form di registrazione"
```

### `git reset --hard HEAD~N`
Sposta indietro la cronologia di `N` commit e **cancella definitivamente** sia l'area di staging sia tutte le modifiche presenti nei file della tua cartella di lavoro. Il progetto torna esattamente com'era a quel commit.

> **Attenzione:** È un comando distruttivo! Usalo solo su commit locali non ancora condivisi con il team, oppure quando sei assolutamente certo di voler buttare via tutto il lavoro recente.

```bash
git reset --hard HEAD~2
```

#### Esempio verosimile (`--hard`)
Hai provato a fare un refactoring drastico del database facendo 2 commit locali, ma ti rendi conto che l'approccio è completamente sbagliato e vuoi buttare via tutto per ripartire esattamente da dove eri 2 commit fa:

```bash
git reset --hard HEAD~2
# I 2 commit e tutte le modifiche ai file associati vengono eliminati definitivamente.
```