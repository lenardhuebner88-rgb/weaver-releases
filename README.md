<div align="center">

# Weaver

**Start agents on your PC. Steer them from your phone.**<br>
**Starte Agenten am PC. Steuere sie vom Handy.**

[**Website**](https://lenardhuebner88-rgb.github.io/weaver-releases/) ·
[**Download for Windows 11**](https://github.com/lenardhuebner88-rgb/weaver-releases/releases/latest) ·
[Deutsch](#deutsch) · [English](#english)

`Private Preview` · `Windows 11 (64-bit)` · `Android optional`

</div>

---

## Deutsch

Weaver bringt Claude, Codex & Co. in einen ruhigen Arbeitsplatz unter Windows 11. Es läuft auf deinem
eigenen Rechner, mit den Abos, die du schon bezahlst, und kommt über dein privates Tailnet mit aufs
Android-Handy.

### Was Weaver anders macht

- **Dein PC, deine Abos, 0 € Plattformgebühr.** Kein Cloud-Workspace-Abo, keine Bindung. Du meldest
  Claude (Claude Pro oder Max) und Codex (ChatGPT Plus oder Pro) direkt im Browser an, ohne
  API-Schlüssel. Grok, Devin und Antigravity laufen mit deinen eigenen Konten.
- **Echte Fernsteuerung vom Handy.** Die Einrichtung öffnet eine HTTPS-Freigabe in deinem Tailnet und
  zeigt einen QR-Code für die Android-App, ausgeliefert direkt von deinem Windows-PC. Keine
  Portfreigabe, kein Cloud-Relay eines Dritten.
- **Zum Dirigieren und Lesen gebaut.** Strukturierte Agenten-Threads statt roher Terminal-Streams,
  Plan und laufende Arbeit im Blick, eine Seitenleiste für alle Umgebungen (dein PC, optional ein
  Linux-Server). Terminal und geteilter Ordner lassen sich einschalten.
- **Ein Update für alles, mit Sicherheitsnetz.** Ein Ed25519-signiertes Update hebt Windows-App,
  WSL2-Server und Android-APK gemeinsam an. Vorher sichert Weaver die SQLite-Datenbank, und ein Klick
  auf **Restore previous version** bringt dich zurück.

| | Terminal-Chaos | Cloud-Wrapper | **Weaver** |
| --- | --- | --- | --- |
| Wo es läuft | Dein PC | Deren Server | **Dein PC, eigene WSL2-Umgebung** |
| Kosten zusätzlich zu deinen KI-Abos | 0 € | Noch ein Abo | **0 €, keine Plattformgebühr** |
| Anmeldung | Jedes CLI für sich | Deren Konto, oft API-Schlüssel | **Browser-Anmeldung mit deinen Abos** |
| Vom Handy aus | Kaum | Über deren Cloud | **Android-App über dein Tailnet** |
| Was du liest | Rohe Terminal-Streams | Je nach Produkt | **Strukturierte Threads mit Plan** |
| Updates | Tool für Tool, von Hand | Nicht in deiner Hand | **Ein signiertes Update mit Rollback** |

### Download

**[Neueste Version für Windows 11 laden](https://github.com/lenardhuebner88-rgb/weaver-releases/releases/latest)**
(Datei `Weaver_<Version>_x64-setup.exe`). Alle Versionen stehen unter
[Releases](https://github.com/lenardhuebner88-rgb/weaver-releases/releases).

### Voraussetzungen

- Windows 11, 64-Bit
- Dein eigenes KI-Abo, zum Beispiel Claude oder ChatGPT
- Optional: ein Android-Handy und ein kostenloses Tailscale-Konto

> Das Handy funktioniert, solange dein PC wach ist und du bei Windows angemeldet bist. Im Standby
> wartet es.

### In 4 Schritten startklar

1. **Installer laden und starten.** Die `.exe` installiert nur für dich, ohne Adminrechte.
   > **Windows SmartScreen fragt einmal nach.** Die Early Preview trägt noch kein Windows-Zertifikat,
   > deshalb zeigt Windows „Der Computer wurde durch Windows geschützt“. Das ist erwartet: Klicke auf
   > **Weitere Informationen** und dann auf **Trotzdem ausführen**.
2. **Die Einrichtung bereitet WSL2 und den Server vor.** Agenten anhaken, auf **Install and start**
   klicken, etwa 2 Minuten warten. Muss WSL2 erst eingeschaltet werden, fragt Windows einmal nach und
   startet neu. Die Einrichtung ist vorerst auf Englisch.
   > **Schon ein älteres WSL auf dem PC?** Dann vorher im Terminal `wsl --update` ausführen.
3. **Claude- oder ChatGPT-Abo verbinden**, direkt in Weaver:
   `Settings → Agents → Sign in with browser`. Der Browser öffnet sich, du bestätigst, fertig. Codex
   läuft über dein ChatGPT-Abo. Nirgends ein API-Schlüssel.
4. **Optional: Android-Handy koppeln.** Tailscale auf PC und Handy mit demselben Konto installieren,
   MagicDNS und HTTPS einschalten. Weaver zeigt dann einen QR-Code: scannen, App installieren,
   koppeln. Später findest du ihn im Tray-Menü unter **Phone access…**.

### Updates

Rechtsklick auf das Weaver-Symbol im Infobereich der Taskleiste, dann **Check for updates…**.
Installiert wird erst, wenn die Signatur stimmt. Vor jedem Server-Update sichert Weaver die Datenbank.
Scheitert ein Update, bringt dich **Restore previous version** mit einem Klick zurück.

### Fehler melden

Eröffne ein [Issue](https://github.com/lenardhuebner88-rgb/weaver-releases/issues/new) und häng die
Logdateien aus diesem Ordner an (in die Explorer-Adresszeile oder `Win` + `R` einfügen):

```text
%LOCALAPPDATA%\io.github.lenardhuebner88-rgb.desk\logs\
```

### Private Preview

Weaver ist eine frühe Vorschau mit Ecken und Kanten. Funktionen und Ablageorte können sich noch
ändern.

**Als Nächstes:** lokale Modelle (LM Studio, Ollama, llama.cpp) und Feinschliff für die
iPhone-Web-App.

---

## English

Weaver puts Claude, Codex and friends into one calm workspace on Windows 11. It runs on your own
machine, on the subscriptions you already pay for, and follows you to your Android phone over your
private tailnet.

### Why Weaver is different

- **Your PC, your subscriptions, $0 platform fee.** No cloud workspace subscription, no lock-in. You
  sign in to Claude (Claude Pro or Max) and Codex (ChatGPT Plus or Pro) right in the browser, with no
  API key. Grok, Devin and Antigravity run on your own accounts.
- **Real remote control from your phone.** Setup opens an HTTPS share inside your tailnet and shows a
  QR code for the Android app, served straight from your Windows PC. No port forwarding, no
  third-party cloud relay.
- **Built for directing and reading.** Structured agent threads instead of raw terminal streams, plan
  and live work in view, one sidebar for every environment (your PC, plus a Linux server if you have
  one). A terminal and a shared folder are there once you switch them on.
- **One update for everything, with a safety net.** One Ed25519-signed update moves the Windows app,
  the WSL2 server and the Android APK forward together. Weaver backs up its SQLite database first, and
  one click on **Restore previous version** takes you back.

| | Terminal chaos | Cloud wrappers | **Weaver** |
| --- | --- | --- | --- |
| Where it runs | Your PC | Their servers | **Your PC, its own WSL2 environment** |
| Cost on top of your AI plans | $0 | Another subscription | **$0, no platform fee** |
| Sign-in | Every CLI on its own | Their account, often API keys | **Browser sign-in with your plans** |
| From your phone | Hardly | Through their cloud | **Android app over your tailnet** |
| What you read | Raw terminal streams | Depends on the product | **Structured threads with a plan** |
| Updates | Tool by tool, by hand | Out of your hands | **One signed update with rollback** |

### Download

**[Download the latest version for Windows 11](https://github.com/lenardhuebner88-rgb/weaver-releases/releases/latest)**
(file `Weaver_<version>_x64-setup.exe`). Every version is listed under
[Releases](https://github.com/lenardhuebner88-rgb/weaver-releases/releases).

### Requirements

- Windows 11, 64-bit
- Your own AI subscription, for example Claude or ChatGPT
- Optional: an Android phone and a free Tailscale account

> The phone works while your PC is awake and you are signed in to Windows. In standby, it waits.

### Up and running in 4 steps

1. **Download the installer and run it.** The `.exe` installs just for you, without admin rights.
   > **Windows SmartScreen will ask once.** The Early Preview carries no Windows code-signing
   > certificate yet, so Windows shows "Windows protected your PC". That is expected: click
   > **More info**, then **Run anyway**.
2. **Let setup prepare WSL2 and the server.** Tick your agents, click **Install and start**, and give
   it about 2 minutes. If WSL2 has to be switched on first, Windows asks once and restarts. The setup
   screens are in English for now.
   > **Already have an older WSL on this PC?** Run `wsl --update` in a terminal first.
3. **Connect your Claude or ChatGPT plan**, right inside Weaver:
   `Settings → Agents → Sign in with browser`. Your browser opens, you confirm, done. Codex runs on
   your ChatGPT plan. No API key anywhere.
4. **Optional: pair your Android phone.** Install Tailscale on PC and phone with the same account and
   turn on MagicDNS and HTTPS. Weaver then shows a QR code: scan it, install the app, pair. Later you
   find it in the tray menu under **Phone access…**.

### Updates

Right-click the Weaver icon in the taskbar notification area, then **Check for updates…**. Nothing
installs before the signature checks out. Weaver backs up its database before every server update. If
an update fails, **Restore previous version** takes you back in one click.

### Report a bug

Open an [issue](https://github.com/lenardhuebner88-rgb/weaver-releases/issues/new) and attach the log
files from this folder (paste it into the Explorer address bar or `Win` + `R`):

```text
%LOCALAPPDATA%\io.github.lenardhuebner88-rgb.desk\logs\
```

### Private Preview

Weaver is an early preview with rough edges. Features and file locations may still change.

**Coming next:** local models (LM Studio, Ollama, llama.cpp) and polish for the iPhone web app.

---

<sub>Claude, ChatGPT, Codex, Grok, Devin, Antigravity, Tailscale, Android and Windows are trademarks of
their respective owners.</sub>
