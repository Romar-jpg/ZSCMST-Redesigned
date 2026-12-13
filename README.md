# ZSCMST Research, Innovation, and Extension — UI/UX Redesign (HCI Project)

> **ACADEMIC DISCLAIMER:**  
> This project is developed **solely as an academic requirement for our Human-Computer Interaction (HCI) course**. It is a student-created UI/UX design study and **is not affiliated with, endorsed by, or officially connected to Zamboanga State College of Marine Sciences and Technology (ZSCMST)**.  
>  
> This redesign is intended purely for educational practice in information architecture, usability, and responsive frontend design, and is **in no way an attack, criticism, or disparagement** of ZSCMST, its administration, its offices, or its official web development team. All institutional names, official seals, and public program references belong to ZSCMST and are used strictly for non-commercial, educational demonstration purposes.

---

## GitHub Repository "About" Description

*(Copy and paste the text below into your GitHub repository's **About → Description** field — 264 characters)*

```text
Academic UI/UX redesign prototype of the ZSCMST Research, Innovation, and Extension (OVPREI) portal for our Human-Computer Interaction (HCI) course. Consolidates sparse subdomain pages into a unified, responsive layout. Created strictly for educational purposes.
```

---

## Project Overview

This repository contains our group's frontend redesign prototype for the **Research, Innovation, and Extension (OVPREI)** division of **Zamboanga State College of Marine Sciences and Technology (ZSCMST)**. Rather than routing visitors to a separate subdomain (`research.zscmst.edu.ph`) with sparse or empty subpages, this prototype integrates the Research division directly into the main university navigation flow.

### Key UI/UX Improvements Implemented
- **Unified Navigation & Smart-Hiding Header:** Keeps the ZSCMST identity and main navigation tabs consistent while hiding on scroll-down and reappearing on scroll-up to maximize reading space.
- **Unclipped Hero & Extracted Mission/Vision:** Separates typography and official emblems from background imagery and surfaces the RIE Mission and Vision in an accessible two-column mandate card.
- **Public Resource Gateways:** Replaces ambiguous and login-walled icons with clear entry points for the *Currents* Research Journal (OJS), division leadership, and partner agencies.
- **Consolidated Offices & Centers:** Combines the **Research and Publication Services Office (RPSO)**, **Extension Services Office (ESO)**, and **Zamboanga Peninsula Food Innovation Center (FIC)** into a unified section.
- **Filterable Funded Research Ledger & News Layout:** Organizes RPSO's ongoing and completed projects with status filters alongside an asymmetric 60/40 news and announcements section.

---

## Project Structure

```text
├── assets/          # Local images and banner assets
├── index.html       # Main semantic HTML layout and Tailwind utility classes
├── style.css        # Custom CSS rules, font pairings, and header transitions
├── script.js        # Smart-hiding header, project status filter, and modal carousel logic
└── README.md        # Project documentation and academic disclaimer
```

---

## Notes for Groupmates

1. **Running Locally:** Open `index.html` using the **Live Server** extension in VS Code (`127.0.0.1:5500`) so relative paths in `assets/` load properly.
2. **External Dependencies:** Styling uses the **Tailwind CSS CDN** and icons use **Lucide Icons** (`lucide.createIcons()`), both loaded in `index.html`—an internet connection is required when previewing locally.
3. **Editing Modals & Carousels:** News articles and event photo arrays are stored inside `articleDatabase` in `script.js`.