# BriefReady

Team Neutron · CodeWarriors India 2026 · Round 3

[Live project](https://briefreaddyy.netlify.app/) 
[Project Report (PDF)]([BriefReady-Team-Neutron.pdf])
)

BriefReady helps freelancers turn a short English or Roman-script Hinglish client message into an editable website brief. It keeps quotes alongside findings so you can check the wording before you commit to a scope or deadline. Open the demo directly without creating an account.

## Try it in two minutes

1. Choose **Website redesign** and select **Review request**. Check the three-page website and contact form in Checklist. The client supplies the photos.
2. Open **Changes → Client update** and enter “Make it five pages.” Compare the messages and approve. Check the updated page count. Open **Changes → Versions** to undo.
3. Review a fresh request with “Review 18 Jan. Launch 15 Jan.” Choose 20 Jan for launch to resolve the warning.
4. Review “Build a three-page website with a contact form.” Approve “Budget is INR 45,000.” through Client update. The budget question disappears. Open **Questions** to edit or copy the full draft.
5. For image import, download [the synthetic Hinglish chat](samples/hinglish.png) and select **WhatsApp screenshot**. Check the extracted text before creating a brief. Expect five pages, INR 25,000, 15 March and a blog exclusion.

## Run locally

From the directory that contains index.html, use Python 3 to serve the project.

```sh
python3 -m http.server 3295 --bind 127.0.0.1
```

On Windows use `py -m http.server 3295 --bind 127.0.0.1`. Open http://127.0.0.1:3295/ in a current browser. Use HTTPS or localhost for screenshot reading and offline support. No installation, API key or server-side processing is required to use the included build.

## Tests

Run `node --test test.cjs round3.test.cjs` with Node 20 or newer. These 42 cases cover language rules, evidence, exclusions, dates and changes. Open [reader-check.html](reader-check.html) on the running site for a sample image test.

For optional Chromium checks, keep the local server running on port 3295 and use a second terminal.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node screenshot-test.cjs
```

The script imports synthetic English and Hinglish screenshots at desktop and mobile viewport sizes. It checks the extracted amount, date, exclusion and review interface. It sends no messages.

## Source and builds

- `engine.js`, `language.js` and `brief.js` handle extraction, evidence offsets, bilingual output, dates and change reconciliation.
- `app.js` and `workflow.js` provide the editable review, local history and reply composer. `offline.js` caches the static app shell.
- `effects/` contains the React source for TechText and SpotlightCard. To rebuild, run `npm ci` and `npm run build` inside that directory. The compiled CSS and JavaScript are included.
- `scan.js` prepares the image. `reader25.js` is the self-contained worker loaded on demand. It contains the OCR runtime, WebAssembly and English data. Keep it beside index.html when deploying.
- `ocr-src/` holds the original Tesseract assets and worker logic for rebuilding. Run `python3 build_reader.py` at the project root to regenerate the worker. The build script replaces the separate model and runtime requests with embedded data. The deployed app needs no separate OCR directory.

## Privacy and limitations

Use short website requests up to 4,000 characters. Rules may miss unusual wording, long conversations or indirect answers. Check the source, checklist and questions separately. The draft includes all open questions together. The original five-question split was dropped.

Crop to the client's messages. Use a clear PNG, JPEG or WebP up to 12 MB. A current browser with WebAssembly, workers and DecompressionStream is required. OCR runs locally and can misread speakers, dates or amounts. The screenshot is kept out of History. Saved briefs stay in this browser profile until removed or site data is cleared. Selecting WhatsApp passes the draft in a URL for review before sending.

## Team roles

| Team Neutron | Area |
| --- | --- |
| ABHAY KUMAR - Frontend and NLP | Interface and rule-based language processing |
| RISHU KUMAR - Backend | Application logic running in the browser |
| ANAND RAJ KUMAR - Backend and documentation | Application logic and project documentation |
| SHIVAM KUMAR -  Frontend | User interface and interactions |

## Credits and disclosure

This builds on Team Neutron’s Round 2 project. ChatGPT assisted with research, design and writing. OpenAI Codex assisted with implementation, rule design, testing, documentation and packaging. Text analysis uses local rules. Work on the follow-up, timeline, reply and screenshot flows began before the final-round window. Later work included interface refinements, packaging the reader as a single script and verifying the public deployment.

Third-party notices cover [Inter](Inter-LICENSE.txt), [Lucide](Lucide-LICENSE.txt), [React](React-LICENSE.txt), [React Bits](ReactBits-LICENSE.md) and [Tesseract with English data](NOTICE.txt). The Apache license in LICENSE.txt accompanies the OCR components. Individual components retain their own licenses.
