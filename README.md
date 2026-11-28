# ONEHUB AI — Voice Privacy Assistant

A small voice-first prototype for the India-focused "Everyday Access for All" theme.

## Run it
1. Extract the ZIP.
2. Open `index.html` in Google Chrome.
3. Allow microphone access when prompted.
4. Choose English (India) or Hindi.
5. Tap the microphone and try: "Which apps have location access?"

If voice recognition is unavailable, use the command box. Speech recognition support depends on browser and network availability. The app has no server and requires no API key.

## Demo commands
- Which apps have location access?
- Show all app permissions
- Explain camera access
- Revoke location access for SocialChat
- Reset demo data

## Important prototype limitation
The app uses fictional sample permission data stored in the browser. Revoking access changes only this demo dataset. It does not inspect or change actual Android, Windows, or third-party app permissions. Do not present simulated actions as real device control.

## Tech
HTML, CSS, JavaScript, Web Speech API, SpeechSynthesis API, localStorage.

## Suggested GitHub description
A voice-first privacy assistant prototype that helps users understand and manage a sample set of app permissions in English and Hindi.
