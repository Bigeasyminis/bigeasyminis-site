# Big Easy Minis — Final Launch Checklist
## The Horizontal Archive — V100 Pre-Launch Audit

---

## 1. Technical Integrity

- [ ] **Specification Audit** — Verify valve clearance (.002") and point gap (.012"–.016") are consistent across every page that mentions them
- [ ] **Calculator Validation** — Test Sprocket Ratio and MPH Calculator logic. No impossible speeds for stock engines
- [ ] **Short-Rod Warning** — Every page mentioning engine swaps or big bore kits includes Short-Rod vs. Long-Rod warning
- [ ] **ATC70 Warning** — Engine section clearly explains internal parts needed for kick-start conversion
- [ ] **CT70H Advance** — Ignition section correctly distinguishes Hitachi centrifugal advance from standard fixed-timing Z50R flywheel

---

## 2. Visual & Media Assets

- [ ] **Diagram Clarity** — 12V CDI Wiring Map and Transmission Fork Orientation graphics must be high-resolution and mobile-readable
- [ ] **Decal Placement Gallery** — Clear measurement callouts on all photos (e.g., "1 inch back from the neck")
- [ ] **JIS Visual Warning** — Homepage must have clear 'Secret Dot' visual for JIS screw identification
- [ ] **Wiring Diagrams** — All 9 diagrams load correctly (PNG display + PDF download links)
- [ ] **Martin Milestone 2** — 8 remaining diagrams still awaiting delivery. Placeholder or note on diagrams page

---

## 3. Search Verification

Run these searches in the site's internal search. Each must return a relevant result:

- [ ] `bent frame` → Frame Straightness: Physical Symptom Identification
- [ ] `oil slinger` → Engine Inspection: Oil Slinger Sludge Check
- [ ] `kickstart spline` → Engine Inspection: Kickstart Spline Audit
- [ ] `false neutral` → Engine Inspection: Transmission Carnage Indicators
- [ ] `sprocket ratio` → Drivetrain: Sprocket Alignment & the Golden Ratio
- [ ] `Hitachi` → CT70H Ignition System & Timing Guide
- [ ] `slant guard` → Z50A K0 Slant Guard Toggle Switch Model
- [ ] `torque` → Garage Guide: Master Torque Chart
- [ ] `silver tag` → Silver Tag Anomaly — CT70
- [ ] `short rod` → Short-Rod vs. Long-Rod Crankshaft
- [ ] `cam timing` → No-Fail Cam Timing Checklist
- [ ] `candy paint` → Candy Paint Three-Stage Process

---

## 4. User Experience & Community

- [ ] **Garage Guide PDF** — Verify download link works (`assets/data/garage-guide/BigEasyMinis_GarageGuide.pdf`)
- [ ] **PDF Print Test** — Open PDF, verify it fits 8.5" × 11", all tables readable
- [ ] **Vendor Links** — Click through every link in Pro-Sourcing Directory (CHP, DrATV, TBolt, etc.) — no 404 errors
- [ ] **Collector's Corner** — Verify sections 1–19 all display correctly in sequence
- [ ] **Navigation** — All pages accessible from nav menu. No orphaned pages

---

## 5. Legal & Disclaimers

- [ ] **Ride at Your Own Risk** disclaimer visible in footer of every page
- [ ] **Brake Safety Warning** prominent on Performance Calculator page (top of page)
- [ ] **Pardue Brothers diagram** — confirm it is NOT redrawn on site, style reference only
- [ ] **Clone-Friendly Tone** — Audit any page mentioning Honda vs. clones. Site must never be Honda-only in tone

---

## 6. Mobile Optimization

- [ ] **Grease-Finger Test** — Open on tablet/phone. Buttons large enough to tap with dirty hands in the garage
- [ ] **Tables** — All data tables scroll horizontally on mobile, not cut off
- [ ] **Wiring Diagrams** — Diagrams zoom or scroll correctly on small screens
- [ ] **PDF Download** — Test download link on mobile browser

---

## 7. Netlify Deploy

- [ ] **⚠ Credit Check** — Verify remaining credits before deploying (~57 credits remaining, resets June 9, ~15 credits per deploy)
- [ ] **Local Test First** — Always test locally before deploying. Only deploy when it looks perfect
- [ ] **Deploy Package** — Use `BigEasyMinis_V100_FULL_CONTENT.zip` as the deploy package
- [ ] **Post-Deploy Smoke Test** — After deploy, test homepage, one wiring diagram, search, and Collector's Corner on mobile

---

## 8. Launch Day Strategy

- [ ] **Forum Beta Post** — Post on Lil' Honda or Planet Minis forums. Tell community you've built a comprehensive archive and want feedback
- [ ] **Authority Test** — If the community approves CT70H flywheel specs and Silver Tag nuances, instant authority is established
- [ ] **Newsletter Signup** — Garage Guide PDF download button live and working as email list lead magnet
- [ ] **Project Gallery** — Submission form tested. Photos and before/after stories routing correctly

---

## File Reference

| File | Purpose |
|------|---------|
| `BigEasyMinis_V100_FULL_CONTENT.zip` | Current deploy package |
| `BigEasyMinis_QuickBrief_v22.odt` | Upload to every new session |
| `BigEasyMinis_ProjectSummary_v4.docx` | Full master record (Sections 6–45) |
| `BigEasyMinis_GarageGuide.pdf` | Garage Guide lead magnet (in assets/data/garage-guide/) |
| `LAUNCH_CHECKLIST.md` | This file |

---

*Big Easy Minis — The Horizontal Archive — V100 — May 2026*
