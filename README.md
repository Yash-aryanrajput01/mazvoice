# MazVoice — Your Voice, Your Rights

Every Worker Deserves to Be Heard.

MazVoice helps daily-wage workers in India describe a payment issue, check their figures and prepare a report they can keep or share themselves. A worker who knows their daily rate and days worked can document a short payment even without a wage slip.

## Try it with Docker

Install Docker with Compose, open a terminal in the repository root, and run:

```sh
docker compose up --build
```

Open [MazVoice on port 3000](http://localhost:3000). The multi-stage image builds the frontend with Node and serves its compiled files with unprivileged Nginx on `0.0.0.0:3000`. Compose maps host port 3000 to container port 3000. The build needs internet access to fetch images and dependencies. The typed workflow runs with no API keys, backend or environment file.

Stop the service with `docker compose down`. Stop any other process using port 3000 before launching the app.

## Local development

Use Node.js 22.18 or later in the 22.x series and npm.

```sh
npm install
npm run dev
```

Open [the local dashboard](http://localhost:3000). For the calculation checks and a production build:

```sh
npm test
npm run build
```

To serve the production files locally, stop the development server and run `npm run preview`. The preview also uses port 3000.

## Worker workflow

1. Choose English, हिन्दी or Hinglish. Tap the microphone or type an issue. Review the editable transcript before continuing.
2. Confirm one answer at a time. Enter whole days worked, days paid, and the agreed daily wage. Actual payment, location and work dates are optional. The speaker button reads the current prompt or result if a voice is available.
3. Review the estimate. Use **Edit details** to correct answers. **Try sample case** opens the worked example directly. A confirmation protects an existing draft before replacement.
4. Generate the report, review the evidence checklist, then download a UTF-8 text file or select **Print / Save PDF**. The report includes the date, description, calculation basis, entered work details and general next steps.
5. Reload to resume the local draft. Use **Reset draft** on shared devices. Downloads and printed copies are managed separately by the worker.

## Employee rights guides

The navigation includes Home, Help Desk, Labour Law, How to, Employees News, RTI Act and About. The guides cover salaried private employees, contract staff and daily-wage workers. Choose English, हिन्दी or Hinglish to switch the navigation, guide text and browser narration. Each guide can be bookmarked using its URL. Narration depends on the available browser voices, and Hinglish pronunciation can vary.

Employees News contains selected official notices with publication or reference dates and links to check for newer updates. The complaint and RTI guides explain where to look and what to prepare. Submissions take place through the relevant official channels.

## Prepare a wage complaint email

Generate a report, then open **Prepare a complaint email** on the report screen. Enter a name, review the suggested subject and optionally add an employer or contractor. Copy the subject and body into your own email. The draft uses the report’s calculation, dates and checked evidence. The name, employer and email subject stay in the open form rather than the saved wage draft. Use the official phone contacts and the **How to** guide to confirm which office handles the case and how to file.

## Hindi and English narration

Use the speaker buttons to hear the welcome, questions, wage calculation explanation, report, complaint form, phone contacts and rights guides in the selected language. English and Hindi use bundled ElevenLabs clips when present. Browser voices handle Hinglish and provide fallback when a clip is missing. Personal wage figures are spoken only by a matching on-device voice, when available.

To produce the public clips, set `ELEVENLABS_API_KEY` in the ignored local `.env` file or in the shell environment. You can optionally set `ELEVENLABS_VOICE_EN` and `ELEVENLABS_VOICE_HI` to your own voice IDs. Preview the list size or try just the Hindi welcome before generating every clip:

```sh
npm run narration:generate -- --dry-run
npm run narration:generate -- --clip welcome --language hi
npm run narration:generate
```

Generation sends only built-in narration scripts to ElevenLabs. It uses account credits and writes MP3 files under `public/narration/`. Check your ElevenLabs plan’s usage rights and attribution requirements before distributing clips. Rebuild the app or Docker image to include them. Changes to a script get a new audio filename, so app text falls back to browser narration until its new clip is ready. Running and deploying MazVoice requires no ElevenLabs key.

## How the estimate works

| Sample input or result | Value |
| --- | ---: |
| Days worked | 26 |
| Days paid | 20 |
| Agreed daily wage | ₹200 |
| Expected wages | ₹5,200 |
| Payment inferred from 20 paid days | ₹4,000 |
| Estimated unpaid wages for six days | **₹1,200** |

Expected wages equal days worked multiplied by the agreed daily wage. If the worker enters the actual payment, the estimate subtracts it from expected wages, with a minimum balance of zero. An explicit payment of ₹0 counts as zero. If the payment field is blank, the app uses unpaid days multiplied by the daily wage. It uses integer paise for arithmetic and rejects impossible day counts or values outside the supported range.

## Technology and deployment

React, TypeScript and Vite power the interface. The browser provides speech recognition, speech synthesis, local storage, file downloads and printing. Lucide provides the interface icons. Nginx serves the static production bundle.

Deploy the Dockerfile to a container host, expose port 3000 and terminate HTTPS at the host or reverse proxy. Alternatively, use a static host with `npm ci && npm run build` and publish the `dist/` directory at the domain root over HTTPS. No environment variables are used.

## Limitations and privacy

- Recognition depends on browser support, permission, language availability and sometimes a network connection to the browser vendor. English selects `en-IN`. Hindi and Hinglish select `hi-IN`. Mixed speech, names and spoken numbers can need correction. Type any answer when speech is unavailable. Devanagari digits are accepted.
- Only the browser's speech service handles microphone audio. A browser may send audio to its provider. MazVoice has no application server, telemetry or automatic complaint submission.
- The current case is saved in this browser's local storage. Anyone using the same browser profile can see it. Private browsing, blocked storage or clearing site data can prevent recovery. The app continues in memory when storage is unavailable.
- Use one browser tab per case. The app works with whole working days and a single agreed daily rate. Overtime, separate rates, minimum-wage rules, taxes and deductions need individual review.
- **Estimated amount — not a legal determination.** Figures reflect the worker's answers. Verify the procedure for the relevant state and employment arrangement with a labour office or worker-support organisation.

## Submission materials

- [Pitch deck (PDF)](submission/MazVoice-pitch.pdf)
- [Recorded product demo (MP4)](submission/MazVoice-demo.mp4)

The recording uses a fictional wage case. It shows the browser workflow available to judges from the Docker build.

