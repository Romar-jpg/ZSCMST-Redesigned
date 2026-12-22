# ZSCMST Research, Innovation, and Extension — UI/UX Redesign (HCI Project)

> **ACADEMIC DISCLAIMER:**  
> This project is developed **solely as an academic requirement for our Human-Computer Interaction (HCI) course**. It is a student-created UI/UX design study and **is not affiliated with, endorsed by, or officially connected to Zamboanga State College of Marine Sciences and Technology (ZSCMST)**.  
>  
> This redesign is intended purely for educational practice in information architecture, usability, and responsive frontend design, and is **in no way an attack, criticism, or disparagement** of ZSCMST, its administration, its offices, or its official web development team. All institutional names, official seals, and public program references belong to ZSCMST and are used strictly for non-commercial, educational demonstration purposes.


---

## Project Overview

This repository contains the frontend redesign prototype for the main website of **Zamboanga State College of Marine Sciences and Technology (ZSCMST)**. 

### Key UI/UX Improvements Implemented
- **Unified Navigation & Smart-Hiding Header:** Keeps the ZSCMST identity and main navigation tabs consistent while hiding on scroll-down and reappearing on scroll-up to maximize reading space.
- **Unclipped Hero & Extracted Mission/Vision:** Separates typography and official emblems from background imagery and surfaces the RIE Mission and Vision in an accessible two-column mandate card.
- **Public Resource Gateways:** Replaces ambiguous and login-walled icons with clear entry points for the *Currents* Research Journal (OJS), division leadership, and partner agencies.
- **Consolidated Research Offices & Centers:** Combines the **Research and Publication Services Office (RPSO)**, **Extension Services Office (ESO)**, and **Zamboanga Peninsula Food Innovation Center (FIC)** into a unified section.
- **Filterable Funded Research Ledger & News Layout:** Organizes RPSO's ongoing and completed projects with status filters alongside an asymmetric 60/40 news and announcements section.

---

## Project Structure

```text
├── assets/          # Local images and banner assets
├── research.html    # Research semantic HTML layout and Tailwind utility classes
├── style.css        # Custom CSS, shared header design, font pairings, and transitions
├── script.js        # Shared header, smart-hiding behavior, project filter, and modal logic
└── README.md        # Project documentation and academic disclaimer
```

---

## Notes for Groupmates

1. **Running Locally:** Open `hometab.html` using the **Live Server** extension in VS Code (`127.0.0.1:5500`) so relative paths in `assets/` load properly.
2. **External Dependencies:** Styling uses the **Tailwind CSS CDN** and icons use **Lucide Icons** (`lucide.createIcons()`), both loaded in `research.html`—an internet connection is required when previewing locally.
3. **Editing Modals & Carousels:** News articles and event photo arrays are stored inside `articleDatabase` in `script.js`.
4. **Editing the Header:** Change only the shared header section in `style.css` to update the header design across every page. The shared component is loaded through `script.js`; individual HTML files do not need separate header edits.