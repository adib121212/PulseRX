# PulseRX

**Prescription audit and smart medicine price comparison for Bangladesh.**

> **Aethermind 2026: The National Innovation Challenge** (BRAC University Computer Club)
> **Category:** 2.2 Medical and Healthcare
> **SDG:** Goal 3, **Target 3.8** (access to safe, effective, quality and affordable essential medicines)

---

## Current Status (Round 1: Static Frontend Mockup)

This repository currently contains **only the static frontend mockup and documentation**, as allowed for the Round 1 preliminary submission.

- There is **no backend, no database, no AI/ML model and no live API call** in this version.
- The prescription "audit" runs on **pre-written sample data** (3 sample prescriptions). The loading steps are simulated with timers to show the intended user flow.
- Uploading a prescription image only **previews it in the browser**. The image is not sent anywhere and is not analysed.
- Medicine prices in the comparison table are **sample values** for demonstration, not live prices.
- BMDC verification results are **sample data**, not a live lookup.

The real backend, database and AI logic will be written **only after the build phase opens on December 11, 2026 at 12:00 PM**, in line with the rulebook (Section 5.3).

## The Problem

Medicine buyers in Bangladesh often cannot tell whether a prescription contains unnecessary extra medicines, whether a cheaper generic alternative exists, or which pharmacy sells a medicine at the best price. Local pharmacies are also not connected, so live stock and fair price comparison are hard to find (Rulebook example, Section 2.2: *Disconnected Pharmacies and Emergency Supply*).

## What PulseRX Does

| Page | What it does |
|---|---|
| **Home** | Introduces the platform and links to the main tools. |
| **Verify** | Upload a prescription image or pick a sample. Shows the doctor's BMDC status, essential vs. extra medicines, a second-opinion alert and generic alternatives. |
| **Price Compare** | Search and filter a medicine catalog (Fever and Pain, Gastric and Allergy, Antibiotic). Compares the **per-unit price** across Arogga, MedEasy and Chaldal. The category filter supports selecting several categories at once. |
| **Ads** | Sponsored offers section and a detail popup. |

**Neutral by design:** PulseRX does not sell medicine directly, so the audit has no brand or pharmacy bias.

> **Medical disclaimer:** PulseRX is an information and price-comparison helper. It does not replace the direct advice or treatment of a registered doctor and does not issue or change prescriptions.

## SDG Alignment

- **Goal 3: Good Health and Well-being**
- **Target 3.8:** access to safe, effective, quality and affordable essential medicines.
- **How the product helps:** it shows the lowest per-unit price across pharmacies and suggests cheaper generic alternatives, which lowers the cost of essential medicines for patients.

## Tech Stack

- HTML, CSS and vanilla JavaScript (no framework, no build tool needed to run)
- [Tailwind CSS](https://tailwindcss.com) via CDN
- Google Fonts: Hind Siliguri, Inter, JetBrains Mono
- Python 3 (only for the optional `build.py` helper)

An internet connection is needed because Tailwind and the fonts load from CDNs.

## How to Run

1. Download or clone this repository.
2. Open `index.html` in any modern browser (double-click is enough).

No installation is required.

## Project Structure

```
pulserx/
├── index.html                 Full site (generated from src/ by build.py)
├── build.py                   Joins src/partials into index.html
├── css/
│   ├── style.css              Base custom CSS (colors, animations)
│   ├── polish.css             Shadows, hover effects, typography, header, hero texture
│   └── theme.css              Blue theme and PulseRX wordmark styling
├── js/                        Loaded in this order (do not reorder)
│   ├── data-samples.js        3 sample prescriptions
│   ├── data-catalog.js        Sample medicine price catalog
│   ├── state-router.js        App state and view switching
│   ├── upload.js              Image upload, drag and drop
│   ├── audit.js               Simulated audit steps and report
│   ├── compare.js             Search, multi-select filter, price table
│   ├── ads-modal.js           Ad detail popup
│   ├── header-autohide.js     Header menu show/hide
│   └── main.js                Startup
├── src/
│   ├── index.template.html    Page skeleton
│   └── partials/              Header, views, ads strip, footer
└── assets/
    ├── logo/                  logo.png, favicon.png
    └── images/                Texture and theme reference images
```

## Editing the Site

Two ways to work (pick one and stay with it):

1. **Edit `index.html` directly.** Simple, no Python needed.
2. **Edit the files in `src/` and run `python3 build.py`.** This regenerates `index.html`. Any manual changes made inside `index.html` are overwritten.

CSS and JS files in `css/` and `js/` are edited directly and are not touched by `build.py`.

## Planned for Round 3 (Build Phase, Dec 11 to 20, 2026)

These are plans and are **not implemented yet**:

- Real prescription image reading (Bangla and English OCR) instead of sample data
- Live BMDC registration check
- Real generic-alternative and per-unit price data in a database
- Meaningful AI logic (beyond a basic prompt wrapper), as required by the rulebook

## AI and Third-Party Tool Disclosure

As required by Rulebook Section 7.2:

**AI tools used**

- **Claude (Anthropic):** used to help write and modify the HTML, CSS and JavaScript of this project. The team gave step-by-step instructions, reviewed the results and asked for changes repeatedly until the final code was reached.
- **FOR VIDEO AND PRESENTATION  CLAUDE WAS USED TO HELP AND MODDIFY THE CONTENT**

**AI-generated assets**

- **LOGO IS GENERATED WITH GEMINI**

**Third-party tools and libraries**

- Tailwind CSS (CDN)
- Google Fonts

**Data note:** all prescription, doctor and price data in this version are **made-up sample data** for demonstration. No real patient data is used.

## Rules Compliance Checklist (Aethermind 2026)

- [x] Public GitHub repository
- [x] Round 1 contains only a static frontend mockup and documentation (no backend, database or AI code)
- [x] Open-source license (MIT)
- [x] AI and outside tools listed in this README
- [x] Repository created on or after **November 25, 2026** 

## Team

**Team name:** Team Syntax Surgeons

| Name | University | Role |
|---|---|---|
| Abu Sufian Siam | BRAC University | Team Leader |
| Syed Ashab Jawad Adib | Ahsanullah University of Science and Technology | Member |
| Shahanawaz Shatil | Ahsanullah University of Science and Technology | Member |
| Akib Al Muyeed | Ahsanullah University of Science and Technology | Member |

## License

This project is released under the **MIT License**.

MIT License

Copyright (c) 2026 Team Syntax Surgeons

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.


MIT License

Copyright (c) 2026 Team Syntax Surgeons

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

*Built for Aethermind 2026, hosted by the BRAC University Computer Club (BUCC).*
