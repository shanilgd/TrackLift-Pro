# Changelog - TrackLift Pro

All notable changes to this project will be documented in this file.

## [v1.1.0] - 2026-12-17

### Added
- **5-Tab Full-Screen Workspace UI**:
  - Split interface into 5 focused tabs: `Setup & Constraints`, `Data Entry & Optimizer`, `Optimization Results`, `Vertical Profile`, and `Lift / Lower Graph`.
  - Expanded layout to `96%` / up to `1860px` width and flex-height full-screen fitting without outer page scrolling, with symmetric 6-column top config fields (`Chainage Format` first) and automatic navigation to `Optimization Results` after clicking **Optimize**.
- **Multi-Section Gradient Calculator (`A, B, C...`)**:
  - Pick multiple stations directly on the Profile Graph or dropdown to compute `1 in X` (integer rounded) and `%` gradients along increasing chainage for `AB, BC, CD...` on Existing, Proposed, or Post-Tamping lines.
  - Dashed amber reference grade lines, smart badge placement, multi-row scrollable section readout table, and dynamic proportional resizing of both `#profile-chart` and the vertical zoom slider.
- **Lift / Lower Line Graph & Peak Summary**:
  - Added a continuous Lift/Lower line graph with a horizontal `0 mm (Datum)` line directly above the Lift/Lower bar chart, `600ms` tooltip hover delay on both charts, and header chips displaying `Max Lift` and `Max Lower` values with comma-separated station chainages.
- **Alphanumeric, Letter & Word Station Labels**:
  - Expanded Station Number mode and Excel import auto-detection to handle letters (`A–Z`, `AA–AZ`), prefixed numbers (`TP1–TP10`), comma-separated words/mixed sequences (`1, 2, 3, A, B`), and arbitrary text labels across tables, charts, search, post-tamping matching, and exports.
- **Compliance Dashboard Limits & ExcelJS Level Book Export**:
  - Added muted `(Limit: X mm)` values beneath Compliance Dashboard cards (`Max Lift`, `Max Lower`, `20m/80m Versine`, `20m/80m SD`).
  - Upgraded Level Book and Template `.xlsx` exports from SheetJS to **ExcelJS** with bold white backfilled headers, frozen panes, emerald Max Lift & amber Max Lower highlights, and red Out-of-Limit highlighting.
- **Excel-Style Data Entry Keyboard Navigation**:
  - Arrow keys (`Up`/`Down`/`Left`/`Right`) and `Enter`/`Shift+Enter` navigate cleanly between Data Entry cells without incrementing/decrementing numeric values or losing focus.

### Fixed
- **Extra & Short Kilometer Continuity**: Preserved `509/1000`..`509/1030` extra km and `509/970 -> 510/010` short km geometry across Tamping PDF exports, gradients, interval auto-detection, and chart tooltips.
- **Hover Tooltip & Node Decluttering**: Switched Profile chart to hover-only small node markers, `450ms` hover delay, and automatic tooltip suppression during Pick on Graph mode.
- **Windows Electron Focus Stability**: Replaced native `confirm`/`alert` dialogs with non-blocking in-app HTML modal dialogs (`#dialog-modal`), fixing input focus freezes after clicking **Reset**.

---

## [v1.0.6] - 2026-11-19

### Added
- **Post-Tamping Survey & Verification Engine**:
  - Ability to import post-tamping level survey files (.xlsx, .csv) via "Import Post-Tamping Data".
  - Interactive profile chart overlays post-tamping levels (green dashed trace) with hover tooltips for direct comparison against existing and proposed profiles.
  - Dynamic Result Table expansion: automatically generates "Post Tamp. Level (m)" and "Deviation (mm)" columns when post-tamping readings are present.
  - Automatic &plusmn;3 mm tolerance threshold flagging (styled in red) to quickly isolate out-of-spec stations for spot tamping.
- **Project State Persistence (Save & Load)**:
  - Complete workspace backup and restoration via JSON files (`Save Project` and `Load Project`), saving raw stations, optimization limits, station locks, custom remarks, and post-tamping survey records.
- **Flexible Station Numbering & Auto-Detection**:
  - Full support for continuous relative station numbers (e.g., `-2, -1, 0, 1, 2`) alongside traditional railway chainage formats (`km/m`).
  - Automatic detection of station intervals and user-specified data format when importing Excel spreadsheets.
  - User-specified format is preserved across data entry tables, result tables, and report outputs.
- **Interactive Calculation Step Inspection**:
  - Mathematical audit tooltips on hover over versines (20m, 80m) and 200m rolling SD cells.
  - 600ms hover-intent delay introduced to allow quick visual scanning of adjacent data cells without popup interference.

### Fixed
- **Kilometer Boundary Rollover in Tamping PDF Export**:
  - Fixed an intermediate chainage calculation error across kilometer boundaries (e.g., intermediate stations between 494/993 and 495/003 now correctly display as 494/996 and 495/000 instead of 494/3996 and 494/7000).
  - Cubic spline draping converted to true physical metre space, preventing severe extrapolation spikes and runaway lift/lower values (-4032mm / +5078mm) at boundary crossings.
  - Intermediate station numbers kept cleanly blank for relative station number mode.
- **Result Table Column Alignment & UI Consistency**:
  - Prevented column displacement when loading post-tamping data by dynamically constructing table headers.
  - Replaced glaring light-mode colors with dark-theme-native `rgba(16, 185, 129, 0.15)` accents and CSS classes (`cell-violated` and `cell-success`).

---

## [v1.0.5] - 2026-06-12

### Added
- **Comprehensive Technical Manual**:
  - Converted the entire engineering technical manual into a styled native HTML modal inside the application.
- **UI & Release Alignment**:
  - Synchronized internal application versions, changelogs, and credit windows across all views.

---

## [v1.0.4] - 2026-06-11

### Added
- **Project Report Engine**:
  - Output full `docx` and `pdf` project reports containing exhaustive engineering context.

### Fixed
- **Versine Formula Corrections**:
  - Hardcoded true station indexes for chords: `[i-1]/[i+1]` for 20m, and `[i-4]/[i+4]` for 80m.
- **Filename Precision**:
  - Fixed a start/end chainage text formatting bug in PDF/Excel exports.

---

## [v1.0.3] - 2026-05-27

### Fixed
- Results table header sticky depth and layout alignment mismatch.
- Excel import parsing and auto-sheet detection robustness.
- Lowering deviation penalty multiplier restored to 10.0x.
- Hidden boundary chord readings (V20/V80) from dashboard metrics and user-facing tables.
- Removed redundant lock column from results panel.

---

## [v1.0.2] - 2026-05-22

### Added
- Custom max lift/lower station overrides.
- UI alignment fixes.

---

## [v1.0.1] - 2026-05-22

### Fixed
- Constraints and metrics calculation edge cases.

---

## [v1.0.0] - 2026-05-21

### Initial Release
- Initial release of TrackLift Pro.
- Simulated Annealing optimization solver for vertical rail level smoothing.
- Constraint compliance tracking for 20m and 80m chord versines.
- Sliding window Standard Deviation checks (200m block).
- Dynamic profile graphs with horizontal panning, window controls, and vertical exaggeration slider.
- Excel and PDF report export integration.
