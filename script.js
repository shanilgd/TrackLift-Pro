document.addEventListener('DOMContentLoaded', () => {
    const APP_VERSION = "1.1.0";

    // DOM Elements
    const elements = {
        appVersion: document.getElementById('app-version'),
        
        // Modals
        updateModal: document.getElementById('update-modal'),
        creditsModal: document.getElementById('credits-modal'),
        changelogModal: document.getElementById('changelog-modal'),
        helpModal: document.getElementById('help-modal'),
        dialogModal: document.getElementById('dialog-modal'),
        dialogTitle: document.getElementById('dialog-title'),
        dialogMessage: document.getElementById('dialog-message'),
        btnDialogCancel: document.getElementById('btn-dialog-cancel'),
        btnDialogConfirm: document.getElementById('btn-dialog-confirm'),
        closeDialog: document.getElementById('close-dialog'),
        
        // Modal Trigger Buttons
        btnCheckUpdates: document.getElementById('btn-check-updates'),
        btnCredits: document.getElementById('btn-credits'),
        btnChangelog: document.getElementById('btn-changelog'),
        btnHelp: document.getElementById('btn-help'),
        
        // Modal Close Buttons
        closeUpdate: document.getElementById('close-update'),
        closeCredits: document.getElementById('close-credits'),
        closeChangelog: document.getElementById('close-changelog'),
        closeHelp: document.getElementById('close-help'),

        btnSaveProject: document.getElementById('btn-save-project'),
        btnLoadProject: document.getElementById('btn-load-project'),
        projectUpload: document.getElementById('project-upload'),
        
        // Project details inputs
        projZone: document.getElementById('proj-zone'),
        projDivision: document.getElementById('proj-division'),
        projPway: document.getElementById('proj-pway'),
        projBlock: document.getElementById('proj-block'),
        projLine: document.getElementById('proj-line'),
        projKmFrom: document.getElementById('proj-km-from'),
        projKmTo: document.getElementById('proj-km-to'),
        
        // Config inputs
        dataFormat: document.getElementById('data-format'),
        labelStartChainage: document.getElementById('label-start-chainage'),
        labelEndChainage: document.getElementById('label-end-chainage'),
        startChainage: document.getElementById('start-chainage'),
        endChainage: document.getElementById('end-chainage'),
        interval: document.getElementById('interval'),
        maxLift: document.getElementById('max-lift'),
        maxLower: document.getElementById('max-lower'),
        
        // Limit inputs
        limitV20: document.getElementById('limit-v20'),
        limitV80: document.getElementById('limit-v80'),
        limitSD20: document.getElementById('limit-sd20'),
        limitSD80: document.getElementById('limit-sd80'),
        
        // Actions
        btnGenerate: document.getElementById('btn-generate'),
        btnDownloadTemplate: document.getElementById('btn-download-template'),
        btnImportExcel: document.getElementById('btn-import-excel'),
        excelUpload: document.getElementById('excel-upload'),
        btnReset: document.getElementById('btn-reset'),
        
        // Workspace Tabs & Config
        configSection: document.getElementById('config-section'),
        tabButtons: {
            'tab-setup': document.getElementById('tab-btn-setup'),
            'tab-data': document.getElementById('tab-btn-data'),
            'tab-profile': document.getElementById('tab-btn-profile'),
            'tab-lift': document.getElementById('tab-btn-lift'),
            'tab-results': document.getElementById('tab-btn-results')
        },
        tabPanels: {
            'tab-setup': document.getElementById('tab-setup'),
            'tab-data': document.getElementById('tab-data'),
            'tab-profile': document.getElementById('tab-profile'),
            'tab-lift': document.getElementById('tab-lift'),
            'tab-results': document.getElementById('tab-results')
        },
        
        // Solver
        optimizerSection: document.getElementById('optimizer-section'),
        btnRunSolver: document.getElementById('btn-run-solver'),
        btnStopSolver: document.getElementById('btn-stop-solver'),
        optSmoothWeight: document.getElementById('opt-smooth-weight'),
        optIterations: document.getElementById('opt-iterations'),
        solverProgressCard: document.getElementById('solver-progress-card'),
        solverProgressFill: document.getElementById('solver-progress-fill'),
        solverProgressText: document.getElementById('solver-progress-text'),
        
        // Dashboard
        statsSection: document.getElementById('stats-section'),
        valCompliance: document.getElementById('val-compliance'),
        valMaxLift: document.getElementById('val-max-lift'),
        valMaxLower: document.getElementById('val-max-lower'),
        valMaxV20: document.getElementById('val-max-v20'),
        valMaxV80: document.getElementById('val-max-v80'),
        valMaxSD20: document.getElementById('val-max-sd20'),
        valMaxSD80: document.getElementById('val-max-sd80'),
        limitDispLift: document.getElementById('limit-disp-lift'),
        limitDispLower: document.getElementById('limit-disp-lower'),
        limitDispV20: document.getElementById('limit-disp-v20'),
        limitDispV80: document.getElementById('limit-disp-v80'),
        limitDispSD20: document.getElementById('limit-disp-sd20'),
        limitDispSD80: document.getElementById('limit-disp-sd80'),
        liftExtremesSummary: document.getElementById('lift-extremes-summary'),
        
        // Visualizer
        chartSection: document.getElementById('chart-section'),
        graphSearch: document.getElementById('graph-search'),
        liftGraphSearch: document.getElementById('lift-graph-search'),
        zoomHorizontalSlider: document.getElementById('zoom-horizontal-slider'),
        zoomHorizontalLiftSlider: document.getElementById('zoom-horizontal-lift-slider'),
        zoomVerticalLeftSlider: document.getElementById('zoom-vertical-left-slider'),
        valVerticalZoom: document.getElementById('val-vertical-zoom'),
        btnResetView: document.getElementById('btn-reset-view'),
        btnResetLiftView: document.getElementById('btn-reset-lift-view'),

        // Gradient Calculator
        gradStationAdd: document.getElementById('grad-station-add'),
        gradProfileType: document.getElementById('grad-profile-type'),
        btnPickGradient: document.getElementById('btn-pick-gradient'),
        btnUndoGradient: document.getElementById('btn-undo-gradient'),
        btnClearGradient: document.getElementById('btn-clear-gradient'),
        gradientReadoutRow: document.getElementById('gradient-readout-row'),
        
        // Data Entry
        dataEntrySection: document.getElementById('data-entry-section'),
        dataEntrySearch: document.getElementById('data-entry-search'),
        btnImportPost: document.getElementById('btn-import-post'),
        postTampingUpload: document.getElementById('post-tamping-upload'),
        dataEntryTableBody: document.getElementById('data-entry-table-body'),
        
        // Result Section
        resultSection: document.getElementById('result-section'),
        resultSearch: document.getElementById('result-search'),
        btnExportPdf: document.getElementById('btn-export-pdf'),
        btnExportTampingPdf: document.getElementById('btn-export-tamping-pdf'),
        btnExportExcel: document.getElementById('btn-export-excel'),
        resultTableBody: document.getElementById('result-table-body'),
        
        // Toast
        toast: document.getElementById('toast'),
        toastMessage: document.getElementById('toast-message')
    };

    // Global State
    let appState = {
        stations: [], // Array of { id, chainage, existingLevel, proposedLevel, locked, liftLower, v20, v80, sd20, sd80, v20Violated... }
        zoomCenter: 0,
        yCenterOffset: 0,
        workspace: {
            activeTab: 'tab-setup',
            hasData: false,
            hasSolved: false
        },
        grade: {
            points: [],      // Sorted station indices [idxA, idxB, idxC, ...]
            addOrder: [],    // Insertion order for Undo
            profileType: 'existing',
            pickMode: false
        }
    };

    // Solver state
    let solverState = {
        running: false,
        iteration: 0,
        maxIterations: 1000,
        P: [],
        E: [],
        locked: [],
        m: [],
        v: [],
        t: 0,
        maxLift: 0.050,
        maxLower: 0.050,
        limitV20: 5.0,
        limitV80: 40.0,
        limitSD20: 2.0,
        limitSD80: 20.0,
        intervalMeters: 10.0,
        smoothWeight: 10
    };

    let profileChart = null;
    let liftLineChart = null;
    let liftChart = null;

    // Set Version Text
    if (elements.appVersion) elements.appVersion.textContent = `v${APP_VERSION}`;

    // --- Modal Logic ---
    const showModal = (modal) => modal.classList.remove('hidden');
    const hideModal = (modal) => modal.classList.add('hidden');

    if (elements.btnCheckUpdates) {
        elements.btnCheckUpdates.addEventListener('click', () => {
            elements.btnCheckUpdates.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking...';
            elements.btnCheckUpdates.disabled = true;
            setTimeout(() => {
                elements.btnCheckUpdates.innerHTML = '<i class="fa-solid fa-cloud-arrow-down"></i> Updates';
                elements.btnCheckUpdates.disabled = false;
                window.electronAPI.checkForUpdates().then(res => {
                    if (!res.success) {
                        showToast("Failed to check for updates: " + res.error, "error");
                    }
                });
            }, 1500);
        });
    }

    if (elements.closeUpdate) elements.closeUpdate.addEventListener('click', () => hideModal(elements.updateModal));
    document.getElementById('btn-update-cancel').addEventListener('click', () => hideModal(elements.updateModal));
    
    // AutoUpdater Event Handlers
    if (window.electronAPI) {
        window.electronAPI.onUpdateAvailable((info) => {
            const versionText = document.getElementById('update-version-text');
            if (versionText) versionText.textContent = `Version ${info.version} is available!`;
            
            document.getElementById('btn-update-download').classList.remove('hidden');
            document.getElementById('btn-update-install').classList.add('hidden');
            document.getElementById('update-progress-container').classList.add('hidden');
            
            showModal(elements.updateModal);
        });

        window.electronAPI.onUpdateNotAvailable(() => {
            showToast("You are on the latest version.", "success");
        });

        window.electronAPI.onUpdateError((err) => {
            showToast("Update error: " + err, "error");
            hideModal(elements.updateModal);
        });

        window.electronAPI.onDownloadProgress((progressObj) => {
            document.getElementById('update-progress-container').classList.remove('hidden');
            document.getElementById('btn-update-download').classList.add('hidden');
            
            const percent = Math.round(progressObj.percent);
            document.getElementById('update-progress-fill').style.width = `${percent}%`;
            document.getElementById('update-progress-text').textContent = `Downloading: ${percent}% (${(progressObj.transferred / 1000000).toFixed(1)}MB / ${(progressObj.total / 1000000).toFixed(1)}MB)`;
        });

        window.electronAPI.onUpdateDownloaded(() => {
            document.getElementById('update-progress-text').textContent = "Download complete! Ready to install.";
            document.getElementById('btn-update-install').classList.remove('hidden');
            document.getElementById('btn-update-cancel').classList.add('hidden');
        });
    }

    document.getElementById('btn-update-download').addEventListener('click', () => {
        // Normally autoUpdater.downloadUpdate() is called here if autoDownload is false,
        // but since we set autoDownload = true in main.js, it's already downloading.
        // We just keep the modal open to show progress.
        showToast("Update is downloading in the background...", "success");
    });

    document.getElementById('btn-update-install').addEventListener('click', () => {
        if (window.electronAPI) {
            window.electronAPI.installUpdate();
        }
    });

    if (elements.btnCredits) elements.btnCredits.addEventListener('click', () => showModal(elements.creditsModal));
    if (elements.closeCredits) elements.closeCredits.addEventListener('click', () => hideModal(elements.creditsModal));

    if (elements.btnChangelog) elements.btnChangelog.addEventListener('click', () => showModal(elements.changelogModal));
    if (elements.closeChangelog) elements.closeChangelog.addEventListener('click', () => hideModal(elements.changelogModal));

    if (elements.btnHelp) elements.btnHelp.addEventListener('click', () => showModal(elements.helpModal));
    if (elements.closeHelp) elements.closeHelp.addEventListener('click', () => hideModal(elements.helpModal));

    // --- In-App Confirm & Alert Dialogs (avoids native window.confirm/alert Electron focus freeze) ---
    let activeDialogResolve = null;

    function closeAppDialog(result) {
        if (elements.dialogModal) hideModal(elements.dialogModal);
        if (activeDialogResolve) {
            const resolve = activeDialogResolve;
            activeDialogResolve = null;
            resolve(result);
        }
    }

    function openAppDialog({ title, message, confirmText = 'OK', confirmClass = 'btn primary', showCancel = false }) {
        if (activeDialogResolve) {
            closeAppDialog(false);
        }
        return new Promise((resolve) => {
            if (!elements.dialogModal) {
                resolve(true);
                return;
            }
            activeDialogResolve = resolve;
            if (elements.dialogTitle) elements.dialogTitle.innerHTML = title;
            if (elements.dialogMessage) elements.dialogMessage.textContent = message;
            if (elements.btnDialogCancel) elements.btnDialogCancel.classList.toggle('hidden', !showCancel);
            if (elements.btnDialogConfirm) {
                elements.btnDialogConfirm.className = confirmClass;
                elements.btnDialogConfirm.textContent = confirmText;
            }
            showModal(elements.dialogModal);
            if (elements.btnDialogConfirm) elements.btnDialogConfirm.focus();
        });
    }

    function showAppConfirm(message, title = '<i class="fa-solid fa-triangle-exclamation" style="color: #f59e0b;"></i> Confirm Reset', confirmText = 'Reset All') {
        return openAppDialog({
            title,
            message,
            confirmText,
            confirmClass: 'btn danger',
            showCancel: true
        });
    }

    function showAppAlert(message, title = '<i class="fa-solid fa-circle-info" style="color: #60a5fa;"></i> Notice') {
        return openAppDialog({
            title,
            message,
            confirmText: 'OK',
            confirmClass: 'btn primary',
            showCancel: false
        });
    }

    if (elements.btnDialogConfirm) elements.btnDialogConfirm.addEventListener('click', () => closeAppDialog(true));
    if (elements.btnDialogCancel) elements.btnDialogCancel.addEventListener('click', () => closeAppDialog(false));
    if (elements.closeDialog) elements.closeDialog.addEventListener('click', () => closeAppDialog(false));

    // Close on click outside modal content
    window.addEventListener('click', (e) => {
        [elements.updateModal, elements.creditsModal, elements.changelogModal, elements.helpModal].forEach(modal => {
            if (e.target === modal) {
                hideModal(modal);
            }
        });
        if (e.target === elements.dialogModal) {
            closeAppDialog(false);
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.dialogModal && !elements.dialogModal.classList.contains('hidden')) {
            closeAppDialog(false);
        }
    });

    // --- Toast Notifications ---
    function showToast(message, type = "success") {
        if (!elements.toast || !elements.toastMessage) return;
        elements.toastMessage.textContent = message;
        
        // reset classes
        elements.toast.className = "toast";
        if (type === "error") {
            elements.toast.classList.add("toast-error");
        } else if (type === "warning") {
            elements.toast.classList.add("toast-warning");
        }
        
        elements.toast.classList.remove('hidden');
        setTimeout(() => {
            elements.toast.classList.add('hidden');
        }, 3000);
    }

    // --- Event Listeners for Config & Actions ---
    if (elements.btnGenerate) elements.btnGenerate.addEventListener('click', generateGrid);
    if (elements.btnReset) elements.btnReset.addEventListener('click', resetApp);
    if (elements.btnDownloadTemplate) elements.btnDownloadTemplate.addEventListener('click', downloadTemplate);
    if (elements.btnImportExcel) {
        elements.btnImportExcel.addEventListener('click', () => elements.excelUpload.click());
        elements.excelUpload.addEventListener('change', handleExcelImport);
    }
    
    // Save & Load Project
    if (elements.btnSaveProject) elements.btnSaveProject.addEventListener('click', saveProject);
    if (elements.btnLoadProject) {
        elements.btnLoadProject.addEventListener('click', () => elements.projectUpload.click());
        elements.projectUpload.addEventListener('change', loadProject);
    }

    // Post Tamping Import
    if (elements.btnImportPost) {
        elements.btnImportPost.addEventListener('click', () => elements.postTampingUpload.click());
        elements.postTampingUpload.addEventListener('change', handlePostTampingImport);
    }
    
    // --- Workspace Tab Management ---
    function updateWorkspaceTabs() {
        const { hasData, hasSolved, activeTab } = appState.workspace;
        const allowed = {
            'tab-setup': true,
            'tab-data': hasData,
            'tab-profile': hasData,
            'tab-lift': hasSolved,
            'tab-results': hasSolved
        };

        Object.keys(elements.tabButtons).forEach(tabId => {
            const btn = elements.tabButtons[tabId];
            if (btn) {
                btn.classList.toggle('hidden', !allowed[tabId]);
                btn.classList.toggle('active', tabId === activeTab);
            }
        });

        Object.keys(elements.tabPanels).forEach(tabId => {
            const panel = elements.tabPanels[tabId];
            if (panel) {
                panel.classList.toggle('hidden', tabId !== activeTab);
            }
        });
    }

    function switchWorkspaceTab(tabId) {
        const { hasData, hasSolved } = appState.workspace;
        if ((tabId === 'tab-data' || tabId === 'tab-profile') && !hasData) return;
        if ((tabId === 'tab-lift' || tabId === 'tab-results') && !hasSolved) return;

        if (appState.workspace.activeTab === 'tab-profile' && tabId !== 'tab-profile') {
            hideProfileTooltip(false);
            if (appState.grade.pickMode) setGradientPickMode(false);
        } else if (appState.workspace.activeTab === 'tab-lift' && tabId !== 'tab-lift') {
            hideLiftTooltips(false);
        }

        appState.workspace.activeTab = tabId;
        updateWorkspaceTabs();

        if (tabId === 'tab-profile' && hasData) {
            updateChart(true);
            syncVerticalSliderSize();
            if (profileChart) {
                profileChart.resize();
                profileChart.update('none');
            }
        } else if (tabId === 'tab-lift' && hasSolved) {
            updateChart(true);
            if (liftLineChart) {
                liftLineChart.resize();
                liftLineChart.update('none');
            }
            if (liftChart) {
                liftChart.resize();
                liftChart.update('none');
            }
        }
    }

    function syncVerticalSliderSize() {
        const slider = elements.zoomVerticalLeftSlider;
        if (!slider || !slider.parentElement) return;
        const h = slider.parentElement.clientHeight;
        if (h > 0) {
            const targetLen = Math.max(36, Math.min(340, h - 18));
            slider.style.width = `${targetLen}px`;
        }
    }

    if (typeof ResizeObserver !== 'undefined' && elements.zoomVerticalLeftSlider && elements.zoomVerticalLeftSlider.parentElement) {
        const vertRo = new ResizeObserver(() => syncVerticalSliderSize());
        vertRo.observe(elements.zoomVerticalLeftSlider.parentElement);
    }

    Object.keys(elements.tabButtons).forEach(tabId => {
        const btn = elements.tabButtons[tabId];
        if (btn) {
            btn.addEventListener('click', () => switchWorkspaceTab(tabId));
        }
    });
    updateWorkspaceTabs();

    window.addEventListener('resize', () => {
        requestAnimationFrame(() => {
            if (appState.workspace.activeTab === 'tab-profile') {
                syncVerticalSliderSize();
                if (profileChart) profileChart.resize();
            } else if (appState.workspace.activeTab === 'tab-lift') {
                if (liftLineChart) liftLineChart.resize();
                if (liftChart) liftChart.resize();
            }
        });
    });

    if (elements.btnRunSolver) elements.btnRunSolver.addEventListener('click', runSolver);
    if (elements.btnStopSolver) elements.btnStopSolver.addEventListener('click', () => stopSolver(false));

    // Dynamic constraints recalculation on input change
    [elements.limitV20, elements.limitV80, elements.limitSD20, elements.limitSD80, elements.maxLift, elements.maxLower].forEach(el => {
        if (el) el.addEventListener('change', () => {
            if (appState.stations.length > 0) {
                calculateMetrics();
                rebuildDataEntryTable();
                rebuildResultTable();
                updateChart();
            } else {
                updateDashboard();
            }
        });
    });

    // Search input handlers
    if (elements.dataEntrySearch) {
        elements.dataEntrySearch.addEventListener('input', () => {
            rebuildDataEntryTable();
        });
    }
    if (elements.resultSearch) {
        elements.resultSearch.addEventListener('input', () => {
            rebuildResultTable();
        });
    }

    function centerChartOnSearch(inputEl) {
        if (!inputEl) return;
        const query = inputEl.value.trim();
        if (!query || appState.stations.length === 0) return;

        const qLower = query.toLowerCase();
        let closestIdx = appState.stations.findIndex(st => formatChainage(st).toLowerCase() === qLower);
        if (closestIdx === -1) {
            closestIdx = appState.stations.findIndex(st => formatChainage(st).toLowerCase().startsWith(qLower));
        }
        if (closestIdx === -1) {
            closestIdx = appState.stations.findIndex(st => formatChainage(st).toLowerCase().includes(qLower));
        }

        if (closestIdx === -1) {
            const chainageNum = parseUserChainage(query);
            if (isNaN(chainageNum)) {
                showToast("Station/Chainage not found", "error");
                return;
            }
            let minDiff = Infinity;
            appState.stations.forEach((st, idx) => {
                if (st.label) return;
                const diff = Math.abs(st.chainage - chainageNum);
                if (diff < minDiff) {
                    minDiff = diff;
                    closestIdx = idx;
                }
            });
            if (closestIdx === -1) {
                showToast("Station/Chainage not found", "error");
                return;
            }
        }

        appState.zoomCenter = closestIdx;
        if (elements.graphSearch && inputEl !== elements.graphSearch) elements.graphSearch.value = query;
        if (elements.liftGraphSearch && inputEl !== elements.liftGraphSearch) elements.liftGraphSearch.value = query;
        updateChart();
        showToast(`Centered on Chainage: ${formatChainage(appState.stations[closestIdx])}`);
    }

    if (elements.graphSearch) {
        elements.graphSearch.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') centerChartOnSearch(elements.graphSearch);
        });
    }
    if (elements.liftGraphSearch) {
        elements.liftGraphSearch.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') centerChartOnSearch(elements.liftGraphSearch);
        });
    }

    function resetChartView() {
        const N = appState.stations.length;
        if (N === 0) return;
        appState.zoomCenter = Math.floor((N - 1) / 2);
        appState.yCenterOffset = 0;
        if (elements.zoomHorizontalSlider) elements.zoomHorizontalSlider.value = "1";
        if (elements.zoomHorizontalLiftSlider) elements.zoomHorizontalLiftSlider.value = "1";
        if (elements.zoomVerticalLeftSlider) elements.zoomVerticalLeftSlider.value = "1";
        updateChart();
        showToast("View reset to default");
    }

    // Zoom Sliders (Profile & Lift Horizontal Sliders kept in sync)
    if (elements.zoomHorizontalSlider) {
        elements.zoomHorizontalSlider.addEventListener('input', () => {
            if (elements.zoomHorizontalLiftSlider) {
                elements.zoomHorizontalLiftSlider.value = elements.zoomHorizontalSlider.value;
            }
            updateChart(true);
        });
    }
    if (elements.zoomHorizontalLiftSlider) {
        elements.zoomHorizontalLiftSlider.addEventListener('input', () => {
            if (elements.zoomHorizontalSlider) {
                elements.zoomHorizontalSlider.value = elements.zoomHorizontalLiftSlider.value;
            }
            updateChart(true);
        });
    }
    if (elements.zoomVerticalLeftSlider) {
        elements.zoomVerticalLeftSlider.addEventListener('input', () => {
            updateChart(true);
        });
    }

    if (elements.btnResetView) {
        elements.btnResetView.addEventListener('click', resetChartView);
    }
    if (elements.btnResetLiftView) {
        elements.btnResetLiftView.addEventListener('click', resetChartView);
    }

    if (elements.btnExportPdf) elements.btnExportPdf.addEventListener('click', exportPDF);
    if (elements.btnExportTampingPdf) elements.btnExportTampingPdf.addEventListener('click', exportTampingPDF);
    if (elements.btnExportExcel) elements.btnExportExcel.addEventListener('click', exportExcel);

    // Gradient Calculator Listeners
    if (elements.gradStationAdd) {
        elements.gradStationAdd.addEventListener('change', () => {
            const val = elements.gradStationAdd.value;
            if (val === '') return;
            const idx = parseInt(val, 10);
            addGradientPoint(idx);
            elements.gradStationAdd.value = '';
        });
    }
    if (elements.gradProfileType) {
        elements.gradProfileType.addEventListener('change', () => {
            appState.grade.profileType = elements.gradProfileType.value || 'existing';
            updateGradientUI();
            updateChart();
        });
    }
    if (elements.btnPickGradient) {
        elements.btnPickGradient.addEventListener('click', () => {
            if (appState.stations.length < 2) {
                showToast("Load at least 2 stations to measure gradient.", "warning");
                return;
            }
            setGradientPickMode(!appState.grade.pickMode);
        });
    }
    if (elements.btnUndoGradient) {
        elements.btnUndoGradient.addEventListener('click', () => {
            undoLastGradientPoint();
        });
    }
    if (elements.btnClearGradient) {
        elements.btnClearGradient.addEventListener('click', () => {
            resetGradientSelection();
            updateGradientUI();
            updateChart();
        });
    }
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && appState.grade.pickMode) {
            setGradientPickMode(false);
            showToast("Exited graph picking mode.");
        }
    });
    if (elements.interval) {
        elements.interval.addEventListener('change', () => {
            if (appState.stations.length > 0) {
                updateGradientUI();
                updateChart();
            }
        });
    }
    function updateChainageFormatLabels() {
        const isStation = elements.dataFormat && elements.dataFormat.value === 'station';
        const exampleText = isStation ? '1,2,3,A,B' : '502.500, 502/500';
        if (elements.labelStartChainage) {
            elements.labelStartChainage.textContent = `Start Chainage (${exampleText})`;
        }
        if (elements.labelEndChainage) {
            elements.labelEndChainage.textContent = `End Chainage (${exampleText})`;
        }
        if (elements.startChainage) {
            elements.startChainage.placeholder = isStation ? '1' : '500.000';
        }
        if (elements.endChainage) {
            elements.endChainage.placeholder = isStation ? '11' : '500.100';
        }
    }
    updateChainageFormatLabels();

    if (elements.dataFormat) {
        elements.dataFormat.addEventListener('change', () => {
            updateChainageFormatLabels();
            if (appState.stations.length > 0) {
                populateGradientSelectors(true);
                updateGradientUI();
                updateChart();
            }
        });
    }

    // --- Chainage Helpers ---
    function parseUserChainage(str) {
        if (str === undefined || str === null) return NaN;
        str = str.toString().trim();
        if (str === '') return NaN;
        
        if (elements.dataFormat && elements.dataFormat.value === 'station') {
            return parseFloat(str);
        }
        
        // Handle Slash format (500/010) or Plus format (500+010), including extra kms (509/1030)
        if (str.includes('/') || str.includes('+')) {
            const parts = str.includes('/') ? str.split('/') : str.split('+');
            const k = parseInt(parts[0], 10);
            const m = parseFloat(parts[1]);
            if (isNaN(k) || isNaN(m)) return NaN;
            return k + (m / 10000);
        }
        
        // Handle decimal format
        const origParts = str.split('.');
        if (origParts.length === 2 && origParts[1].length === 4) {
            const k = parseInt(origParts[0]);
            const m = parseInt(origParts[1]);
            return k + (m / 10000);
        }
        
        let floatVal = parseFloat(str);
        if (isNaN(floatVal)) return NaN;
        
        const fixedStr = floatVal.toFixed(3);
        const parts = fixedStr.split('.');
        
        if (parts.length === 2) {
            const k = parseInt(parts[0]);
            const m = parseInt(parts[1]);
            return k + (m / 10000);
        }
        
        return floatVal;
    }

    function formatChainage(valOrStation) {
        if (valOrStation !== null && typeof valOrStation === 'object') {
            if (valOrStation.label !== undefined && valOrStation.label !== null && valOrStation.label !== '') {
                return String(valOrStation.label);
            }
            valOrStation = valOrStation.chainage;
        }
        const val = valOrStation;
        if (val === undefined || val === null || isNaN(val)) return '';
        if (elements.dataFormat && elements.dataFormat.value === 'station') {
            return Number.isInteger(val) ? val.toString() : val.toFixed(3);
        }
        const k = Math.floor(val);
        const m = Math.round((val - k) * 10000);
        // Preserve m >= 1000 as-is (e.g. extra km chainages like 509/1000, 509/1030).
        if (m < 1000) {
            return `${k}/${m.toString().padStart(3, '0')}`;
        }
        return `${k}/${m}`;
    }

    function formatInputChainage(valOrStation) {
        if (valOrStation !== null && typeof valOrStation === 'object') {
            if (valOrStation.label !== undefined && valOrStation.label !== null && valOrStation.label !== '') {
                return String(valOrStation.label);
            }
            valOrStation = valOrStation.chainage;
        }
        const val = valOrStation;
        if (val === undefined || val === null || isNaN(val)) return '';
        if (elements.dataFormat && elements.dataFormat.value === 'station') {
            return Number.isInteger(val) ? val.toString() : val.toFixed(3);
        }
        const k = Math.floor(val);
        const m = Math.round((val - k) * 10000);
        if (m < 1000) {
            return `${k}.${m.toString().padStart(3, '0')}`;
        }
        return `${k}.${m}`;
    }

    function sanitizeFilenamePart(str) {
        return String(str || '').trim().replace(/[\/\\:*?"<>|]/g, '_');
    }

    function splitEncodedCh(ch) {
        const k = Math.floor(ch);
        const m = Math.round((ch - k) * 10000);
        return { k, m };
    }

    /**
     * Compute the physical track step (in metres) and inferred km block length between
     * two consecutive stations st1 -> st2, supporting standard (1000m), extra (>1000m),
     * and short (<1000m) kilometers accurately.
     */
    function getConsecutiveStepInfo(st1, st2, intervalMeters) {
        const interval = (intervalMeters > 0) ? intervalMeters : (parseFloat(elements.interval.value) || 10);
        if ((elements.dataFormat && elements.dataFormat.value === 'station') || (st1 && st1.label) || (st2 && st2.label)) {
            const delta = (st2.chainage - st1.chainage) * interval;
            return { delta: delta > 0 ? delta : interval, kmLen: null };
        }

        const p1 = splitEncodedCh(st1.chainage);
        const p2 = splitEncodedCh(st2.chainage);

        if (p2.k === p1.k) {
            const delta = p2.m - p1.m;
            return { delta: delta > 0 ? delta : interval, kmLen: null };
        }

        if (p2.k === p1.k + 1 && p2.m >= 0 && p2.m <= interval) {
            // Continuous station spacing across a km post transition:
            // (kmLen - m1) + m2 = interval  =>  kmLen = m1 + interval - m2
            const kmLen = p1.m + interval - p2.m;
            return { delta: interval, kmLen };
        }

        // Fallback if rows were skipped across a km boundary or multiple kms
        const baseKmLen = Math.max(1000, p1.m);
        const delta = (baseKmLen - p1.m) + Math.max(0, p2.k - p1.k - 1) * 1000 + p2.m;
        return { delta: delta > 0 ? delta : interval, kmLen: baseKmLen };
    }

    function getStationPositionsMeters() {
        const N = appState.stations.length;
        const positions = new Array(N).fill(0);
        const interval = parseFloat(elements.interval.value) || 10;
        for (let i = 1; i < N; i++) {
            const step = getConsecutiveStepInfo(appState.stations[i - 1], appState.stations[i], interval);
            positions[i] = positions[i - 1] + step.delta;
        }
        return positions;
    }

    function getProfileLevelKey(profileType) {
        if (profileType === 'proposed') return 'proposedLevel';
        if (profileType === 'post') return 'postTampingLevel';
        return 'existingLevel';
    }

    function getPointLabel(seqIndex) {
        if (seqIndex < 26) return String.fromCharCode(65 + seqIndex);
        return `P${seqIndex + 1}`;
    }

    function addGradientPoint(idx) {
        const N = appState.stations.length;
        if (isNaN(idx) || idx < 0 || idx >= N) return false;
        if (appState.grade.points.includes(idx)) {
            showToast(`Station ${formatChainage(appState.stations[idx])} is already selected.`, "warning");
            return false;
        }
        appState.grade.points.push(idx);
        appState.grade.points.sort((a, b) => a - b);
        appState.grade.addOrder.push(idx);
        updateGradientUI();
        updateChart();
        return true;
    }

    function removeGradientPoint(idx) {
        appState.grade.points = appState.grade.points.filter(p => p !== idx);
        appState.grade.addOrder = appState.grade.addOrder.filter(p => p !== idx);
        updateGradientUI();
        updateChart();
    }

    function undoLastGradientPoint() {
        if (appState.grade.addOrder.length === 0) return;
        const lastIdx = appState.grade.addOrder.pop();
        appState.grade.points = appState.grade.points.filter(p => p !== lastIdx);
        updateGradientUI();
        updateChart();
    }

    function computeSpanGradient(lowIdx, highIdx, levelKey, positions) {
        const lowSt = appState.stations[lowIdx];
        const highSt = appState.stations[highIdx];
        if (!lowSt || !highSt) return null;
        const lvl1 = lowSt[levelKey];
        const lvl2 = highSt[levelKey];
        if (lvl1 === null || lvl1 === undefined || isNaN(lvl1) ||
            lvl2 === null || lvl2 === undefined || isNaN(lvl2)) {
            return null;
        }
        const posArr = positions || getStationPositionsMeters();
        const dL = posArr[highIdx] - posArr[lowIdx];
        if (isNaN(dL) || dL <= 0) return null;

        const dH = lvl2 - lvl1;
        if (Math.abs(dH) < 1e-6) {
            return {
                dL,
                dH: 0,
                pctText: '0.000%',
                ratioText: 'Flat',
                direction: 'Flat',
                pillText: 'Flat · 0.000%',
                badgeText: 'Flat (0.000%)'
            };
        }

        const dir = dH > 0 ? 'Rising' : 'Falling';
        const pct = (dH / dL) * 100;
        const sign = dH > 0 ? '+' : '';
        const pctText = `${sign}${pct.toFixed(3)}%`;
        const xRaw = dL / Math.abs(dH);
        const xRounded = Math.round(xRaw);
        const ratioText = xRounded >= 1 ? `1 in ${xRounded}` : `1 in ${xRaw.toFixed(2)}`;

        return {
            dL,
            dH,
            pctText,
            ratioText,
            direction: dir,
            pillText: `${ratioText} (${dir}) · ${pctText}`,
            badgeText: `${ratioText} ${dir} (${pctText})`
        };
    }

    function setGradientPickMode(active) {
        const canvas = document.getElementById('profile-chart');
        appState.grade.pickMode = Boolean(active);
        if (appState.grade.pickMode) {
            hideProfileTooltip(true);
        }

        if (elements.btnPickGradient) {
            elements.btnPickGradient.classList.toggle('active-pick', appState.grade.pickMode);
            elements.btnPickGradient.innerHTML = appState.grade.pickMode
                ? '<i class="fa-solid fa-check"></i> Done Picking'
                : '<i class="fa-solid fa-crosshairs"></i> Pick on Graph';
        }
        if (canvas) {
            canvas.classList.toggle('pick-mode', appState.grade.pickMode);
            canvas.style.cursor = appState.grade.pickMode ? 'crosshair' : 'grab';
        }
        updateGradientUI();
    }

    function resetGradientSelection() {
        appState.grade.points = [];
        appState.grade.addOrder = [];
        if (elements.gradStationAdd) elements.gradStationAdd.value = "";
        setGradientPickMode(false);
    }

    function populateGradientSelectors(preserveSelection = false) {
        const prevPoints = preserveSelection ? [...appState.grade.points] : [];
        const prevOrder = preserveSelection ? [...appState.grade.addOrder] : [];

        if (elements.gradStationAdd) {
            elements.gradStationAdd.innerHTML = '<option value="">-- Select Station --</option>';
            appState.stations.forEach((st, idx) => {
                const opt = document.createElement('option');
                opt.value = String(idx);
                opt.textContent = `${idx + 1} | ${formatChainage(st)}`;
                elements.gradStationAdd.appendChild(opt);
            });
        }

        const N = appState.stations.length;
        appState.grade.points = prevPoints.filter(p => p >= 0 && p < N).sort((a, b) => a - b);
        appState.grade.addOrder = prevOrder.filter(p => appState.grade.points.includes(p));

        // Sync Post-Tamping profile option availability
        if (elements.gradProfileType) {
            const hasPost = appState.stations.some(s => s.postTampingLevel !== undefined && s.postTampingLevel !== null);
            const postOpt = elements.gradProfileType.querySelector('option[value="post"]');
            if (postOpt) {
                postOpt.disabled = !hasPost;
                if (!hasPost && elements.gradProfileType.value === 'post') {
                    elements.gradProfileType.value = 'existing';
                    appState.grade.profileType = 'existing';
                }
            }
        }

        updateGradientUI();
    }

    function updateGradientUI() {
        const row = elements.gradientReadoutRow;
        const undoBtn = elements.btnUndoGradient;
        const clearBtn = elements.btnClearGradient;
        if (!row) return;

        const pts = appState.grade.points;
        if (undoBtn) undoBtn.classList.toggle('hidden', pts.length === 0);
        if (clearBtn) clearBtn.classList.toggle('hidden', pts.length === 0 && !appState.grade.pickMode);

        if (pts.length === 0 && !appState.grade.pickMode) {
            row.classList.add('hidden');
            row.innerHTML = '';
            if (profileChart) {
                requestAnimationFrame(() => {
                    profileChart.resize();
                    syncVerticalSliderSize();
                });
            } else {
                requestAnimationFrame(syncVerticalSliderSize);
            }
            return;
        }

        let html = '';

        // 1. Points Chip Strip: [A: Ch x] -> [B: Ch x] -> [C: Ch x] ...
        if (pts.length > 0) {
            html += '<div class="grad-points-strip">';
            pts.forEach((stIdx, i) => {
                const label = getPointLabel(i);
                const chText = appState.stations[stIdx] ? formatChainage(appState.stations[stIdx]) : '-';
                if (i > 0) html += '<span class="grad-point-arrow"><i class="fa-solid fa-arrow-right"></i></span>';
                html += `
                    <span class="grad-point-chip">
                        <span class="grad-point-letter">${label}</span>
                        <span>${chText}</span>
                        <button type="button" class="grad-point-remove" data-idx="${stIdx}" title="Remove Point ${label}">&times;</button>
                    </span>`;
            });
            html += '</div>';
        }

        // 2. Active picking prompt or single-point hint
        if (appState.grade.pickMode) {
            const nextLabel = getPointLabel(pts.length);
            const promptMsg = pts.length === 0
                ? `Click <b>Point A</b> on the Profile Graph (drag still pans if needed). Click <b>Done Picking</b> or press <b>Esc</b> to finish.`
                : `Click <b>Point ${nextLabel}</b> on the Profile Graph to add the next section (points auto-order along chainage). Click <b>Done Picking</b> or press <b>Esc</b> when finished.`;
            html += `<div class="grad-pill-prompt"><i class="fa-solid fa-crosshairs"></i> ${promptMsg}</div>`;
        } else if (pts.length === 1) {
            html += `<div class="grad-pill-prompt">Point A selected. Add <b>Point B</b> (and C, D...) via <i>Add Point</i> or <i>Pick on Graph</i> to view section gradients.</div>`;
        }

        // 3. Multi-section Gradient Table (AB, BC, CD...)
        if (pts.length >= 2) {
            const positions = getStationPositionsMeters();
            const showProposed = pts.some((_, i) => i < pts.length - 1 && computeSpanGradient(pts[i], pts[i + 1], 'proposedLevel', positions) !== null);
            const showPost = pts.some((_, i) => i < pts.length - 1 && computeSpanGradient(pts[i], pts[i + 1], 'postTampingLevel', positions) !== null);

            const formatCell = (g, cssClass) => {
                if (!g) return '<span style="color: var(--text-muted);">N/A</span>';
                const sign = g.dH > 0 ? '+' : '';
                const mm = Math.round(g.dH * 1000);
                const mmSign = mm > 0 ? '+' : '';
                return `<span class="${cssClass}">${g.pillText}</span><span class="grad-sub-delta">&Delta;H: ${sign}${g.dH.toFixed(3)} m (${mmSign}${mm} mm)</span>`;
            };

            html += `
                <div class="grad-sections-table-wrap">
                    <table class="grad-sections-table">
                        <thead>
                            <tr>
                                <th>Section</th>
                                <th>Chainage Span</th>
                                <th>&Delta;L</th>
                                <th>Existing Grade</th>
                                ${showProposed ? '<th>Proposed Grade</th>' : ''}
                                ${showPost ? '<th>Post-Tamp Grade</th>' : ''}
                            </tr>
                        </thead>
                        <tbody>`;

            for (let i = 0; i < pts.length - 1; i++) {
                const idx1 = pts[i];
                const idx2 = pts[i + 1];
                const secName = `${getPointLabel(i)}${getPointLabel(i + 1)}`;
                const st1 = appState.stations[idx1];
                const st2 = appState.stations[idx2];
                const dL = positions[idx2] - positions[idx1];
                const dLStr = Number.isInteger(dL) ? `${dL} m` : `${dL.toFixed(1)} m`;

                const existG = computeSpanGradient(idx1, idx2, 'existingLevel', positions);
                const propG = showProposed ? computeSpanGradient(idx1, idx2, 'proposedLevel', positions) : null;
                const postG = showPost ? computeSpanGradient(idx1, idx2, 'postTampingLevel', positions) : null;

                html += `
                    <tr>
                        <td><span class="grad-sec-badge">${secName}</span></td>
                        <td>${formatChainage(st1)} &rarr; ${formatChainage(st2)}<span class="grad-sub-delta">Stn ${idx1 + 1} to ${idx2 + 1}</span></td>
                        <td><b>${dLStr}</b></td>
                        <td>${formatCell(existG, 'grad-val-exist')}</td>
                        ${showProposed ? `<td>${formatCell(propG, 'grad-val-prop')}</td>` : ''}
                        ${showPost ? `<td>${formatCell(postG, 'grad-val-post')}</td>` : ''}
                    </tr>`;
            }

            html += `
                        </tbody>
                    </table>
                </div>`;
        }

        row.classList.remove('hidden');
        row.innerHTML = html;

        // Attach remove listeners to point chips
        row.querySelectorAll('.grad-point-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-idx'), 10);
                if (!isNaN(idx)) removeGradientPoint(idx);
            });
        });

        if (profileChart) {
            requestAnimationFrame(() => {
                profileChart.resize();
                syncVerticalSliderSize();
            });
        } else {
            requestAnimationFrame(syncVerticalSliderSize);
        }
    }

    // --- App Actions ---

    function expandStationSequence(startStr, endStr) {
        // 1. Comma-separated explicit list (e.g. "A, B, C, Gate" or "1, 2, 3, A, B")
        if (startStr.includes(',')) {
            const tokens = startStr.split(',').map(s => s.trim()).filter(Boolean);
            if (tokens.length >= 2) {
                return {
                    entries: tokens.map((lbl, idx) => ({ chainage: idx, label: lbl }))
                };
            }
        }

        // 2. Pure numeric station range (e.g. -2 to 5, or 1 to 10)
        const numPattern = /^[+-]?\d+(\.\d+)?$/;
        if (numPattern.test(startStr) && numPattern.test(endStr)) {
            const startNum = parseFloat(startStr);
            const endNum = parseFloat(endStr);
            if (startNum > endNum) {
                return { error: "Start Chainage must be less than or equal to End Chainage." };
            }
            const entries = [];
            for (let ch = startNum; ch <= endNum + 1e-7; ch += 1) {
                entries.push({ chainage: ch, label: null });
            }
            return { entries };
        }

        // 3. Single- or double-letter alphabetic sequence (e.g. A to Z, a to f, AA to AZ)
        const letterPattern = /^[A-Za-z]{1,2}$/;
        if (letterPattern.test(startStr) && letterPattern.test(endStr)) {
            const lettersToNum = (s) => {
                let n = 0;
                const up = s.toUpperCase();
                for (let i = 0; i < up.length; i++) n = n * 26 + (up.charCodeAt(i) - 64);
                return n;
            };
            const numToLetters = (n, lower) => {
                let s = '';
                while (n > 0) {
                    const rem = (n - 1) % 26;
                    s = String.fromCharCode((lower ? 97 : 65) + rem) + s;
                    n = Math.floor((n - 1) / 26);
                }
                return s;
            };
            const sNum = lettersToNum(startStr);
            const eNum = lettersToNum(endStr);
            if (sNum > eNum) {
                return { error: "Start letter must come before or equal to End letter." };
            }
            if (eNum - sNum > 1000) {
                return { error: "Letter range is too large (max 1000 stations)." };
            }
            const isLower = startStr === startStr.toLowerCase();
            const entries = [];
            for (let n = sNum; n <= eNum; n++) {
                entries.push({ chainage: entries.length, label: numToLetters(n, isLower) });
            }
            return { entries };
        }

        // 4. Shared prefix/suffix with embedded number (e.g. TP1 to TP10, STN-01 to STN-15)
        const seqMatch1 = startStr.match(/^(.*?)(\d+)([^\d]*)$/);
        const seqMatch2 = endStr.match(/^(.*?)(\d+)([^\d]*)$/);
        if (seqMatch1 && seqMatch2 && seqMatch1[1] === seqMatch2[1] && seqMatch1[3] === seqMatch2[3]) {
            const n1 = parseInt(seqMatch1[2], 10);
            const n2 = parseInt(seqMatch2[2], 10);
            if (n1 > n2) {
                return { error: "Start station number must be less than or equal to End station number." };
            }
            if (n2 - n1 > 2000) {
                return { error: "Station range is too large (max 2000 stations)." };
            }
            const padWidth = (seqMatch1[2].length > 1 && seqMatch1[2].startsWith('0')) ? seqMatch1[2].length : 0;
            const entries = [];
            for (let n = n1; n <= n2; n++) {
                const numText = padWidth ? String(n).padStart(padWidth, '0') : String(n);
                entries.push({ chainage: entries.length, label: `${seqMatch1[1]}${numText}${seqMatch1[3]}` });
            }
            return { entries };
        }

        // 5. Single word label (Start == End, or End left blank)
        if (startStr && (startStr === endStr || endStr === '')) {
            return { entries: [{ chainage: 0, label: startStr }] };
        }

        return {
            error: "For word labels (e.g. Gate, Bridge), enter a range (like A to Z or TP1 to TP10), a comma-separated list (e.g. A, B, Gate) in Start Chainage, or import via Excel."
        };
    }

    function generateGrid() {
        const startStr = elements.startChainage.value.trim();
        const endStr = elements.endChainage.value.trim();
        const intervalMeters = parseFloat(elements.interval.value);
        const isStationMode = elements.dataFormat && elements.dataFormat.value === 'station';

        if (isNaN(intervalMeters) || intervalMeters <= 0) {
            showAppAlert("Please enter a valid Station Interval!");
            return;
        }

        let generatedEntries = [];
        if (isStationMode) {
            if (!startStr) {
                showAppAlert("Please enter a valid Start Station or list!");
                return;
            }
            const seqResult = expandStationSequence(startStr, endStr);
            if (seqResult.error) {
                showAppAlert(seqResult.error);
                return;
            }
            generatedEntries = seqResult.entries;
        } else {
            const startCh = parseUserChainage(startStr);
            const endCh = parseUserChainage(endStr);
            if (isNaN(startCh) || isNaN(endCh)) {
                showAppAlert("Please enter valid Start/End Chainages and Station Interval!");
                return;
            }
            if (startCh > endCh) {
                showAppAlert("Start Chainage must be less than or equal to End Chainage.");
                return;
            }
            const step = intervalMeters / 10000;
            for (let ch = startCh; ch <= endCh + 1e-7; ch += step) {
                generatedEntries.push({ chainage: ch, label: null });
            }
        }

        appState.stations = generatedEntries.map(entry => ({
            id: 'st_' + Math.random().toString(36).substr(2, 9),
            chainage: entry.chainage,
            label: entry.label || null,
            existingLevel: null,
            proposedLevel: null,
            locked: false,
            customMaxLift: null,
            customMaxLower: null,
            remark: ""
        }));
        const count = appState.stations.length;
        
        if (appState.stations.length > 0) {
            appState.stations[0].locked = true;
            appState.stations[appState.stations.length - 1].locked = true;
            appState.zoomCenter = Math.floor((appState.stations.length - 1) / 2);
            appState.yCenterOffset = 0;
            if (elements.zoomHorizontalSlider) elements.zoomHorizontalSlider.value = "1";
            if (elements.zoomHorizontalLiftSlider) elements.zoomHorizontalLiftSlider.value = "1";
        }
        
        calculateMetrics();
        resetGradientSelection();
        populateGradientSelectors(false);
        rebuildDataEntryTable();
        rebuildResultTable();
        updateChart();
        
        appState.workspace.hasData = true;
        appState.workspace.hasSolved = false;
        switchWorkspaceTab('tab-data');
        
        showToast(`Generated grid with ${count} stations.`);
    }

    async function resetApp() {
        const confirmed = await showAppConfirm("Are you sure you want to reset all data? This cannot be undone.");
        if (!confirmed) return;
        
        appState.stations = [];
        appState.zoomCenter = 0;
        appState.yCenterOffset = 0;
        resetGradientSelection();
        populateGradientSelectors(false);
        hideAllChartTooltips(false);
        if (elements.zoomHorizontalSlider) elements.zoomHorizontalSlider.value = "1";
        if (elements.zoomHorizontalLiftSlider) elements.zoomHorizontalLiftSlider.value = "1";
        if (elements.zoomVerticalLeftSlider) elements.zoomVerticalLeftSlider.value = "1";
        if (profileChart) { profileChart.destroy(); profileChart = null; }
        if (liftLineChart) { liftLineChart.destroy(); liftLineChart = null; }
        if (liftChart) { liftChart.destroy(); liftChart = null; }
        
        if (elements.dataFormat) elements.dataFormat.value = "kmm";
        updateChainageFormatLabels();
        elements.startChainage.value = "500.000";
        elements.endChainage.value = "500.100";
        elements.interval.value = "10";
        elements.maxLift.value = "50";
        elements.maxLower.value = "0";
        elements.limitV20.value = "5";
        elements.limitV80.value = "40";
        elements.limitSD20.value = "2";
        elements.limitSD80.value = "20";
        if(elements.dataEntrySearch) elements.dataEntrySearch.value = "";
        if(elements.resultSearch) elements.resultSearch.value = "";
        if(elements.graphSearch) elements.graphSearch.value = "";
        if(elements.liftGraphSearch) elements.liftGraphSearch.value = "";
        
        appState.workspace.hasData = false;
        appState.workspace.hasSolved = false;
        switchWorkspaceTab('tab-setup');
        updateDashboard();
        
        elements.dataEntryTableBody.innerHTML = "";
        elements.resultTableBody.innerHTML = "";
        
        showToast("App reset successfully.");
    }

    // --- Excel Integration (ExcelJS) ---

    async function saveExcelWorkbook(workbook, filename) {
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = filename;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    async function downloadTemplate() {
        if (typeof ExcelJS === 'undefined') {
            showAppAlert("ExcelJS library is not loaded.");
            return;
        }
        try {
        const wb = new ExcelJS.Workbook();
        wb.creator = 'TrackLift Pro';
        wb.created = new Date();

        const ws = wb.addWorksheet('Rail Levels Template', {
            views: [{ state: 'frozen', ySplit: 1 }]
        });
        const headers = ["Chainage", "Existing_Level", "Proposed_Level", "Locked", "Max_Lift_Limit", "Max_Lower_Limit", "Remark"];
        const sampleRows = [
            ["500.0000", 100.250, null, "TRUE", null, null, "Bridge Start"],
            ["500.0010", 100.280, null, "", null, null, ""],
            ["500.0020", 100.310, null, "", null, null, ""],
            ["500.0030", 100.350, null, "", null, null, ""],
            ["500.0040", 100.380, null, "", null, null, ""],
            ["500.0050", 100.400, null, "", null, null, ""],
            ["500.0060", 100.420, null, "", null, null, ""],
            ["500.0070", 100.450, null, "", null, null, ""],
            ["500.0080", 100.480, null, "", null, null, ""],
            ["500.0090", 100.510, null, "", null, null, ""],
            ["500.0100", 100.530, null, "TRUE", null, null, "Bridge End"]
        ];

        const thinBorder = {
            top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
            left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
            bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
            right: { style: 'thin', color: { argb: 'FFCBD5E1' } }
        };

        const headerRow = ws.addRow(headers);
        headerRow.height = 24;
        headerRow.eachCell((cell) => {
            cell.font = { name: 'Calibri', size: 10.5, bold: true, color: { argb: 'FFFFFFFF' } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
            cell.alignment = { horizontal: 'center', vertical: 'middle' };
            cell.border = thinBorder;
        });

        sampleRows.forEach((vals) => {
            const row = ws.addRow(vals);
            row.eachCell({ includeEmpty: true }, (cell, colIdx) => {
                cell.font = { name: 'Calibri', size: 10 };
                cell.border = thinBorder;
                cell.alignment = { horizontal: colIdx === 7 ? 'left' : 'center', vertical: 'middle' };
                if (colIdx === 2 && typeof cell.value === 'number') cell.numFmt = '0.000';
            });
        });

        ws.columns = [
            { width: 15 }, { width: 16 }, { width: 16 }, { width: 11 },
            { width: 16 }, { width: 16 }, { width: 24 }
        ];

        const wsManual = wb.addWorksheet('Instructions');
        const manualLines = [
            "RAILWAY VERTICAL ALIGNMENT OPTIMIZER - USER MANUAL",
            "",
            "1. COLUMNS",
            "   - Chainage: Enter station chainage in Km/m (e.g. 500/010, 500+010, 500.010) or Station Numbers / Words (e.g. 1, 2, A, B, TP1, Gate).",
            "   - Existing_Level: The measured rail level at this station (in meters).",
            "   - Proposed_Level (Optional): If you have a target design level, enter it here. Otherwise, leave blank and click Optimize.",
            "   - Locked (Optional): Set to TRUE to fix this level. The optimizer will not change it (useful for bridges, platform walls, etc.).",
            "",
            "2. INSTRUCTIONS",
            "   - Keep the stations at regular 10m intervals (or whichever interval is specified in the app).",
            "   - Ensure endpoints (first and last stations) are locked to maintain smooth transition to the existing track.",
            "   - You can enter station-specific lift limits in Max_Lift_Limit and Max_Lower_Limit columns (leave blank for global limits)."
        ];
        manualLines.forEach((line, idx) => {
            const r = wsManual.addRow([line]);
            if (idx === 0) {
                r.getCell(1).font = { name: 'Calibri', size: 12, bold: true, color: { argb: 'FF1E3A8A' } };
            } else if (line.startsWith('1.') || line.startsWith('2.')) {
                r.getCell(1).font = { name: 'Calibri', size: 10.5, bold: true };
            } else {
                r.getCell(1).font = { name: 'Calibri', size: 10 };
            }
        });
        wsManual.columns = [{ width: 105 }];

        await saveExcelWorkbook(wb, "Railway_Alignment_Template.xlsx");
        showToast("Template downloaded.");
        } catch (err) {
            console.error("Template Export Error:", err);
            showAppAlert("Failed to download template: " + err.message);
        }
    }

    function handleExcelImport(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function (e) {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                
                if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
                    throw new Error("No sheets found in the Excel file.");
                }

                let targetSheetName = null;
                let targetJson = null;

                // Scan all sheets to find one with a valid chainage column
                for (const name of workbook.SheetNames) {
                    const sheet = workbook.Sheets[name];
                    const jsonData = XLSX.utils.sheet_to_json(sheet);
                    if (jsonData && jsonData.length > 0) {
                        const firstRow = jsonData[0];
                        const keys = Object.keys(firstRow);
                        const chainageKey = keys.find(k => {
                            const l = k.toLowerCase().trim().replace(/[\s_\.\-]/g, '');
                            return l === 'ch' || l.startsWith('ch') || l.includes('chainage') || l.includes('dist') || l.includes('km') || l.includes('station') || l.includes('stn');
                        });
                        if (chainageKey) {
                            targetSheetName = name;
                            targetJson = jsonData;
                            break;
                        }
                    }
                }

                if (targetSheetName) {
                    console.log(`Detected data in sheet: "${targetSheetName}"`);
                    showToast(`Imported data from sheet: "${targetSheetName}"`);
                } else {
                    // Fallback to the first sheet
                    targetSheetName = workbook.SheetNames[0];
                    const sheet = workbook.Sheets[targetSheetName];
                    targetJson = XLSX.utils.sheet_to_json(sheet);
                    console.warn(`Could not automatically identify chainage column in any sheet. Defaulting to first sheet: "${targetSheetName}"`);
                }

                processImportedData(targetJson);
            } catch (err) {
                console.error("Excel import failed:", err);
                showToast("Excel Import Error: " + err.message, "error");
                showAppAlert("Excel Import Error: " + err.message);
            }
        };
        reader.readAsArrayBuffer(file);
        e.target.value = '';
    }

    function processImportedData(jsonData) {
        if (!jsonData || jsonData.length === 0) {
            showAppAlert("No data found in the selected sheet!");
            return;
        }
        
        const firstRow = jsonData[0];
        const keys = Object.keys(firstRow);
        
        // Robust header matching using normalized keys
        const chainageKey = keys.find(k => {
            const l = k.toLowerCase().trim().replace(/[\s_\.\-]/g, '');
            return l === 'ch' || l.startsWith('ch') || l.includes('chainage') || l.includes('dist') || l.includes('km') || l.includes('station') || l.includes('stn') || l.includes('sno') || l.includes('slno');
        });
        
        const existKey = keys.find(k => {
            const l = k.toLowerCase().trim().replace(/[\s_\.\-]/g, '');
            if (l.includes('proposed') || l.includes('prop') || l.includes('design') || l.includes('new')) return false;
            return l.includes('exist') || l.includes('ex') || l.includes('rl') || l.includes('level') || l.includes('elevation') || l.includes('height');
        });
        
        const propKey = keys.find(k => {
            const l = k.toLowerCase().trim().replace(/[\s_\.\-]/g, '');
            return l.includes('proposed') || l.includes('prop') || l.includes('design') || l.includes('new');
        });
        
        const lockKey = keys.find(k => {
            const l = k.toLowerCase().trim().replace(/[\s_\.\-]/g, '');
            return l.includes('lock') || l.includes('fix');
        });
        
        const maxLiftKey = keys.find(k => {
            const l = k.toLowerCase().trim().replace(/[\s_\.\-]/g, '');
            return l.includes('maxlift') || (l.includes('lift') && l.includes('limit')) || l === 'maxliftlimit';
        });
        
        const maxLowerKey = keys.find(k => {
            const l = k.toLowerCase().trim().replace(/[\s_\.\-]/g, '');
            return l.includes('maxlower') || (l.includes('lower') && l.includes('limit')) || l === 'maxlowerlimit';
        });
        
        const remarkKey = keys.find(k => {
            const l = k.toLowerCase().trim().replace(/[\s_\.\-]/g, '');
            return l.includes('remark') || l.includes('note') || l.includes('comment');
        });
        
        if (!chainageKey) {
            showAppAlert("Could not identify the Chainage column (sought: Chainage, Ch, Km, Station, etc.). Please check your Excel headers.");
            return;
        }

        // --- Auto-detect Data Format ---
        const isPureNumericToken = (valStr) => /^[-+]?(\d+([\/+]\d+(\.\d+)?|\.\d+)?|\.\d+)$/.test(valStr);
        let detectedStationFormat = false;
        let hasTextStationLabels = false;
        let validRows = jsonData.filter(r => r[chainageKey] !== undefined && r[chainageKey] !== null && String(r[chainageKey]).trim() !== '');

        if (validRows.length > 0) {
            hasTextStationLabels = validRows.some(r => !isPureNumericToken(String(r[chainageKey]).trim()));
            if (hasTextStationLabels) {
                detectedStationFormat = true;
            } else if (validRows.length >= 2) {
                let sampleSize = Math.min(5, validRows.length);
                let isAllIntegersWithoutFormatting = true;
                for (let i = 0; i < sampleSize; i++) {
                    let val = String(validRows[i][chainageKey]).trim();
                    if (val.includes('/') || val.includes('+') || val.includes('.')) {
                        isAllIntegersWithoutFormatting = false;
                        break;
                    }
                    let num = Number(val);
                    if (!Number.isInteger(num)) {
                        isAllIntegersWithoutFormatting = false;
                        break;
                    }
                }
                if (isAllIntegersWithoutFormatting) {
                    let num0 = Number(String(validRows[0][chainageKey]).trim());
                    let num1 = Number(String(validRows[1][chainageKey]).trim());
                    if (Math.abs(num1 - num0) === 1) {
                        detectedStationFormat = true;
                    }
                }
            }
        }
        
        if (elements.dataFormat) {
            elements.dataFormat.value = detectedStationFormat ? 'station' : 'kmm';
            updateChainageFormatLabels();
        }
        // ---------------------------------
        
        appState.stations = [];
        
        jsonData.forEach((row, idx) => {
            let chVal = row[chainageKey];
            if (chVal === undefined || chVal === null || String(chVal).trim() === '') return;
            
            const chRawStr = String(chVal).trim();
            let ch = hasTextStationLabels ? appState.stations.length : parseUserChainage(chVal);
            let stationLabel = hasTextStationLabels ? chRawStr : null;
            if (isNaN(ch)) return;
            
            // Clean value strings by removing potential formatting commas
            const cleanNumberStr = (val) => {
                if (val === undefined || val === null) return "";
                return val.toString().replace(/,/g, '').trim();
            };

            let existVal = NaN;
            if (existKey && row[existKey] !== undefined && row[existKey] !== null) {
                existVal = parseFloat(cleanNumberStr(row[existKey]));
            }
            
            if (isNaN(existVal)) {
                // Fallback to finding the first other numeric field in this row
                const numKey = keys.find(k => k !== chainageKey && !isNaN(parseFloat(cleanNumberStr(row[k]))));
                if (numKey) existVal = parseFloat(cleanNumberStr(row[numKey]));
            }
            
            if (isNaN(existVal)) {
                console.warn(`Row ${idx+1}: Missing existing rail level.`);
                return;
            }
            
            let propVal = NaN;
            if (propKey && row[propKey] !== undefined && row[propKey] !== null) {
                propVal = parseFloat(cleanNumberStr(row[propKey]));
            }
            if (isNaN(propVal)) propVal = existVal;
            
            let locked = false;
            if (lockKey) {
                const val = row[lockKey];
                if (val !== undefined && val !== null) {
                    const s = val.toString().toLowerCase().trim();
                    locked = s === 'true' || s === '1' || s === 'yes' || s === 'y' || s === 'locked';
                }
            }
            
            let customMaxLiftVal = null;
            if (maxLiftKey && row[maxLiftKey] !== undefined && row[maxLiftKey] !== null) {
                const parsed = parseFloat(cleanNumberStr(row[maxLiftKey]));
                if (!isNaN(parsed)) customMaxLiftVal = parsed;
            }
            
            let customMaxLowerVal = null;
            if (maxLowerKey && row[maxLowerKey] !== undefined && row[maxLowerKey] !== null) {
                const parsed = parseFloat(cleanNumberStr(row[maxLowerKey]));
                if (!isNaN(parsed)) customMaxLowerVal = parsed;
            }
            
            let remarkVal = "";
            if (remarkKey && row[remarkKey] !== undefined && row[remarkKey] !== null) {
                remarkVal = row[remarkKey].toString().trim();
            }
            
            appState.stations.push({
                id: 'st_' + Math.random().toString(36).substr(2, 9),
                chainage: ch,
                label: stationLabel,
                existingLevel: existVal,
                proposedLevel: propVal,
                locked: locked,
                customMaxLift: customMaxLiftVal,
                customMaxLower: customMaxLowerVal,
                remark: remarkVal
            });
        });
        
        if (appState.stations.length === 0) {
            showAppAlert("No valid station rows found (required columns: Chainage and Existing Level)!");
            return;
        }
        
        // Preserve sheet order when stations use letter/word labels; sort numerically otherwise
        if (!hasTextStationLabels) {
            appState.stations.sort((a, b) => a.chainage - b.chainage);
        }
        
        // Lock endpoints
        appState.stations[0].locked = true;
        appState.stations[appState.stations.length - 1].locked = true;
        
        // Set configuration inputs
        elements.startChainage.value = formatInputChainage(appState.stations[0]);
        elements.endChainage.value = formatInputChainage(appState.stations[appState.stations.length - 1]);
        
        if (appState.stations.length > 1) {
            if (elements.dataFormat && elements.dataFormat.value === 'station') {
                if (!elements.interval.value || parseFloat(elements.interval.value) <= 0) elements.interval.value = '10';
            } else {
                // Detect interval from same-km consecutive stations so km-boundary transitions
                // (normal, extra, or short km) at row 0 -> 1 never skew the detected interval.
                const stepCounts = {};
                let bestStep = null;
                let bestCount = 0;
                const limit = Math.min(appState.stations.length - 1, 30);
                for (let i = 0; i < limit; i++) {
                    const p1 = splitEncodedCh(appState.stations[i].chainage);
                    const p2 = splitEncodedCh(appState.stations[i + 1].chainage);
                    if (p1.k === p2.k) {
                        const diffM = p2.m - p1.m;
                        if (diffM > 0) {
                            stepCounts[diffM] = (stepCounts[diffM] || 0) + 1;
                            if (stepCounts[diffM] > bestCount) {
                                bestCount = stepCounts[diffM];
                                bestStep = diffM;
                            }
                        }
                    }
                }
                if (!bestStep) {
                    const p1 = splitEncodedCh(appState.stations[0].chainage);
                    const p2 = splitEncodedCh(appState.stations[1].chainage);
                    if (p2.k === p1.k + 1) {
                        const fallbackM = (1000 - p1.m) + p2.m;
                        if (fallbackM > 0 && fallbackM <= 100) bestStep = fallbackM;
                    }
                }
                if (bestStep && bestStep > 0) elements.interval.value = bestStep;
            }
        }
        
        appState.zoomCenter = Math.floor((appState.stations.length - 1) / 2);
        appState.yCenterOffset = 0;
        if (elements.zoomHorizontalSlider) elements.zoomHorizontalSlider.value = "1";
        if (elements.zoomHorizontalLiftSlider) elements.zoomHorizontalLiftSlider.value = "1";
 
        calculateMetrics();
        resetGradientSelection();
        populateGradientSelectors(false);
        rebuildDataEntryTable();
        rebuildResultTable();
        updateChart();
        
        appState.workspace.hasData = true;
        appState.workspace.hasSolved = false;
        switchWorkspaceTab('tab-data');
        showToast("Import successful! Data loaded.");
    }

    // --- Metrics Calculations ---

    function calculateMetrics() {
        const N = appState.stations.length;
        if (N === 0) return;
        
        const limitV20 = parseFloat(elements.limitV20.value) || 5;
        const limitV80 = parseFloat(elements.limitV80.value) || 40;
        const limitSD20 = parseFloat(elements.limitSD20.value) || 2;
        const limitSD80 = parseFloat(elements.limitSD80.value) || 20;
        
        const globalMaxLift = parseFloat(elements.maxLift.value) || 50;
        const globalMaxLower = parseFloat(elements.maxLower.value) || 0;
        
        appState.stations.forEach(st => {
            st.liftLower = (st.proposedLevel !== null && st.existingLevel !== null) ? (st.proposedLevel - st.existingLevel) * 1000 : 0; // in mm
            
            const localMaxLift = st.customMaxLift !== null && st.customMaxLift !== undefined ? st.customMaxLift : globalMaxLift;
            const localMaxLower = st.customMaxLower !== null && st.customMaxLower !== undefined ? st.customMaxLower : globalMaxLower;
            
            st.liftViolated = st.liftLower > localMaxLift + 0.001; // epsilon to handle float inaccuracies
            st.lowerViolated = st.liftLower < -localMaxLower - 0.001;
            
            st.v20 = null;
            st.v80 = null;
            st.sd20 = null;
            st.sd80 = null;
            st.existV20 = null;
            st.existV80 = null;
            st.existSd20 = null;
            st.existSd80 = null;
            st.v20Violated = false;
            st.v80Violated = false;
            st.sd20Violated = false;
            st.sd80Violated = false;
        });
        
        const intervalMeters = parseFloat(elements.interval.value) || 10;
        const k20 = Math.round(10 / intervalMeters);
        const k80 = Math.round(40 / intervalMeters);
        
        // Extrapolation helpers for boundary stations (virtual points used solely for calculations)
        const s_start = N > 1 ? appState.stations[1].existingLevel - appState.stations[0].existingLevel : 0;
        const s_end = N > 1 ? appState.stations[N - 1].existingLevel - appState.stations[N - 2].existingLevel : 0;

        const getExtrapProposed = (idx) => {
            if (idx < 0) return appState.stations[0].proposedLevel + idx * s_start;
            if (idx >= N) return appState.stations[N - 1].proposedLevel + (idx - (N - 1)) * s_end;
            return appState.stations[idx].proposedLevel;
        };

        const getExtrapExisting = (idx) => {
            if (idx < 0) return appState.stations[0].existingLevel + idx * s_start;
            if (idx >= N) return appState.stations[N - 1].existingLevel + (idx - (N - 1)) * s_end;
            return appState.stations[idx].existingLevel;
        };

        // 1. Versines (computed over all stations using virtual extrapolation at boundaries)
        for (let i = 0; i < N; i++) {
            const p_curr = appState.stations[i].proposedLevel;
            const p_prev_20 = getExtrapProposed(i - k20);
            const p_next_20 = getExtrapProposed(i + k20);
            if (p_curr !== null && p_prev_20 !== null && p_next_20 !== null) {
                appState.stations[i].v20 = (p_curr - 0.5 * (p_prev_20 + p_next_20)) * 1000;
                // Only mark as violated if it's not in the boundary stations (virtual values only)
                if (i >= k20 && i < N - k20) {
                    if (Math.abs(appState.stations[i].v20) > limitV20) {
                        appState.stations[i].v20Violated = true;
                    }
                }
            }
            const e_curr = appState.stations[i].existingLevel;
            const e_prev_20 = getExtrapExisting(i - k20);
            const e_next_20 = getExtrapExisting(i + k20);
            if (e_curr !== null && e_prev_20 !== null && e_next_20 !== null) {
                appState.stations[i].existV20 = (e_curr - 0.5 * (e_prev_20 + e_next_20)) * 1000;
            }

            const p_prev_80 = getExtrapProposed(i - k80);
            const p_next_80 = getExtrapProposed(i + k80);
            if (p_curr !== null && p_prev_80 !== null && p_next_80 !== null) {
                appState.stations[i].v80 = (p_curr - 0.5 * (p_prev_80 + p_next_80)) * 1000;
                // Only mark as violated if it's not in the boundary stations (virtual values only)
                if (i >= k80 && i < N - k80) {
                    if (Math.abs(appState.stations[i].v80) > limitV80) {
                        appState.stations[i].v80Violated = true;
                    }
                }
            }
            const e_prev_80 = getExtrapExisting(i - k80);
            const e_next_80 = getExtrapExisting(i + k80);
            if (e_curr !== null && e_prev_80 !== null && e_next_80 !== null) {
                appState.stations[i].existV80 = (e_curr - 0.5 * (e_prev_80 + e_next_80)) * 1000;
            }
        }
        
        // 2. Sliding Block Standard Deviations (200m block)
        const windowSize = Math.round(200 / intervalMeters) + 1; // 21 stations for 10m
        const blocksCount = N - windowSize + 1;
        
        const blockSD20 = [];
        const blockSD80 = [];
        const blockExistSD20 = [];
        const blockExistSD80 = [];
        
        for (let j = 0; j < blocksCount; j++) {
            const startIdx = j;
            const endIdx = j + windowSize - 1;
            
            // SD 20
            const v20Vals = [];
            const existV20Vals = [];
            for (let idx = startIdx; idx <= endIdx; idx++) {
                if (appState.stations[idx].v20 !== null) v20Vals.push(appState.stations[idx].v20);
                if (appState.stations[idx].existV20 !== null) existV20Vals.push(appState.stations[idx].existV20);
            }
            
            let sd20 = 0, mean20 = 0, var20 = 0;
            if (v20Vals.length > 1) {
                mean20 = v20Vals.reduce((sum, v) => sum + v, 0) / v20Vals.length;
                var20 = v20Vals.reduce((sum, v) => sum + Math.pow(v - mean20, 2), 0) / v20Vals.length;
                sd20 = Math.sqrt(var20);
            }
            blockSD20.push({ sd: sd20, mean: mean20, variance: var20, startIdx, endIdx, count: v20Vals.length });
            
            let existSd20 = 0, existMean20 = 0, existVar20 = 0;
            if (existV20Vals.length > 1) {
                existMean20 = existV20Vals.reduce((sum, v) => sum + v, 0) / existV20Vals.length;
                existVar20 = existV20Vals.reduce((sum, v) => sum + Math.pow(v - existMean20, 2), 0) / existV20Vals.length;
                existSd20 = Math.sqrt(existVar20);
            }
            blockExistSD20.push({ sd: existSd20, mean: existMean20, variance: existVar20, startIdx, endIdx, count: existV20Vals.length });
            
            // SD 80
            const v80Vals = [];
            const existV80Vals = [];
            for (let idx = startIdx; idx <= endIdx; idx++) {
                if (appState.stations[idx].v80 !== null) v80Vals.push(appState.stations[idx].v80);
                if (appState.stations[idx].existV80 !== null) existV80Vals.push(appState.stations[idx].existV80);
            }
            
            let sd80 = 0, mean80 = 0, var80 = 0;
            if (v80Vals.length > 1) {
                mean80 = v80Vals.reduce((sum, v) => sum + v, 0) / v80Vals.length;
                var80 = v80Vals.reduce((sum, v) => sum + Math.pow(v - mean80, 2), 0) / v80Vals.length;
                sd80 = Math.sqrt(var80);
            }
            blockSD80.push({ sd: sd80, mean: mean80, variance: var80, startIdx, endIdx, count: v80Vals.length });
            
            let existSd80 = 0, existMean80 = 0, existVar80 = 0;
            if (existV80Vals.length > 1) {
                existMean80 = existV80Vals.reduce((sum, v) => sum + v, 0) / existV80Vals.length;
                existVar80 = existV80Vals.reduce((sum, v) => sum + Math.pow(v - existMean80, 2), 0) / existV80Vals.length;
                existSd80 = Math.sqrt(existVar80);
            }
            blockExistSD80.push({ sd: existSd80, mean: existMean80, variance: existVar80, startIdx, endIdx, count: existV80Vals.length });
        }
        
        if (blocksCount <= 0) {
            // Entire dataset standard deviation
            const v20Vals = appState.stations.filter(st => st.v20 !== null).map(st => st.v20);
            const existV20Vals = appState.stations.filter(st => st.existV20 !== null).map(st => st.existV20);
            const mean20 = v20Vals.length > 1 ? v20Vals.reduce((a,b)=>a+b,0)/v20Vals.length : 0;
            const existMean20 = existV20Vals.length > 1 ? existV20Vals.reduce((a,b)=>a+b,0)/existV20Vals.length : 0;
            const var20 = v20Vals.length > 1 ? v20Vals.reduce((sum, v) => sum + Math.pow(v - mean20, 2), 0) / v20Vals.length : 0;
            const existVar20 = existV20Vals.length > 1 ? existV20Vals.reduce((sum, v) => sum + Math.pow(v - existMean20, 2), 0) / existV20Vals.length : 0;
            const sd20 = v20Vals.length > 1 ? Math.sqrt(var20) : 0;
            const existSd20 = existV20Vals.length > 1 ? Math.sqrt(existVar20) : 0;
            
            const v80Vals = appState.stations.filter(st => st.v80 !== null).map(st => st.v80);
            const existV80Vals = appState.stations.filter(st => st.existV80 !== null).map(st => st.existV80);
            const mean80 = v80Vals.length > 1 ? v80Vals.reduce((a,b)=>a+b,0)/v80Vals.length : 0;
            const existMean80 = existV80Vals.length > 1 ? existV80Vals.reduce((a,b)=>a+b,0)/existV80Vals.length : 0;
            const var80 = v80Vals.length > 1 ? v80Vals.reduce((sum, v) => sum + Math.pow(v - mean80, 2), 0) / v80Vals.length : 0;
            const existVar80 = existV80Vals.length > 1 ? existV80Vals.reduce((sum, v) => sum + Math.pow(v - existMean80, 2), 0) / existV80Vals.length : 0;
            const sd80 = v80Vals.length > 1 ? Math.sqrt(var80) : 0;
            const existSd80 = existV80Vals.length > 1 ? Math.sqrt(existVar80) : 0;
            
            appState.stations.forEach(st => {
                st.sd20 = sd20;
                st.sd80 = sd80;
                st.existSd20 = existSd20;
                st.existSd80 = existSd80;
                st.sd20Violated = sd20 > limitSD20;
                st.sd80Violated = sd80 > limitSD80;
                st.sd20Details = { mean: mean20, variance: var20, count: v20Vals.length, startIdx: 0, endIdx: N-1 };
                st.sd80Details = { mean: mean80, variance: var80, count: v80Vals.length, startIdx: 0, endIdx: N-1 };
                st.existSd20Details = { mean: existMean20, variance: existVar20, count: existV20Vals.length, startIdx: 0, endIdx: N-1 };
                st.existSd80Details = { mean: existMean80, variance: existVar80, count: existV80Vals.length, startIdx: 0, endIdx: N-1 };
            });
        } else {
            const offset = Math.floor(windowSize / 2);
            for (let i = 0; i < N; i++) {
                // Find the index of the block that is centered at station i
                let j_center = i - offset;
                
                // Clamp for the track ends (first and last 100m)
                if (j_center < 0) j_center = 0;
                if (j_center >= blocksCount) j_center = blocksCount - 1;
                
                const bestBlock20 = blockSD20[j_center];
                const bestBlock80 = blockSD80[j_center];
                const bestExistBlock20 = blockExistSD20[j_center];
                const bestExistBlock80 = blockExistSD80[j_center];
                
                appState.stations[i].sd20 = bestBlock20.sd;
                appState.stations[i].sd80 = bestBlock80.sd;
                appState.stations[i].existSd20 = bestExistBlock20.sd;
                appState.stations[i].existSd80 = bestExistBlock80.sd;
                
                appState.stations[i].sd20Violated = bestBlock20.sd > limitSD20;
                appState.stations[i].sd80Violated = bestBlock80.sd > limitSD80;
                
                appState.stations[i].sd20Details = bestBlock20;
                appState.stations[i].sd80Details = bestBlock80;
                appState.stations[i].existSd20Details = bestExistBlock20;
                appState.stations[i].existSd80Details = bestExistBlock80;
            }
        }
        
        updateDashboard();
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function computeLiftExtrema(stations) {
        let maxLift = 0;
        let maxLower = 0;
        stations.forEach(st => {
            if (st.liftLower > maxLift) maxLift = st.liftLower;
            if (st.liftLower < -maxLower) maxLower = -st.liftLower;
        });
        const liftChainages = maxLift > 0.05
            ? stations.filter(st => st.liftLower > 0 && Math.abs(st.liftLower - maxLift) < 0.05).map(st => formatChainage(st))
            : [];
        const lowerChainages = maxLower > 0.05
            ? stations.filter(st => st.liftLower < 0 && Math.abs(-st.liftLower - maxLower) < 0.05).map(st => formatChainage(st))
            : [];
        return { maxLift, maxLower, liftChainages, lowerChainages };
    }

    function updateLiftExtremesSummary(extrema) {
        const container = elements.liftExtremesSummary;
        if (!container) return;
        if (!appState.stations || appState.stations.length === 0) {
            container.classList.add('hidden');
            container.innerHTML = '';
            return;
        }
        const liftChText = extrema.liftChainages.length > 0
            ? `@ ${escapeHtml(extrema.liftChainages.join(', '))}`
            : '(None)';
        const lowerChText = extrema.lowerChainages.length > 0
            ? `@ ${escapeHtml(extrema.lowerChainages.join(', '))}`
            : '(None)';
        const liftValStr = extrema.maxLift > 0.05 ? `+${extrema.maxLift.toFixed(1)} mm` : '0.0 mm';
        const lowerValStr = extrema.maxLower > 0.05 ? `-${extrema.maxLower.toFixed(1)} mm` : '0.0 mm';

        container.innerHTML = `
            <span class="lift-extreme-pill lift-peak">
                <span>Max Lift: ${liftValStr}</span>
                <span class="extreme-stations">${liftChText}</span>
            </span>
            <span class="lift-extreme-pill lower-peak">
                <span>Max Lower: ${lowerValStr}</span>
                <span class="extreme-stations">${lowerChText}</span>
            </span>`;
        container.classList.remove('hidden');
    }

    function updateDashboard() {
        let maxV20 = 0;
        let maxV80 = 0;
        let maxSD20 = 0;
        let maxSD80 = 0;
        let anyViolations = false;
        let anyLiftViolated = false;
        let anyLowerViolated = false;

        const limitV20 = !isNaN(parseFloat(elements.limitV20.value)) ? parseFloat(elements.limitV20.value) : 5;
        const limitV80 = !isNaN(parseFloat(elements.limitV80.value)) ? parseFloat(elements.limitV80.value) : 40;
        const limitSD20 = !isNaN(parseFloat(elements.limitSD20.value)) ? parseFloat(elements.limitSD20.value) : 2;
        const limitSD80 = !isNaN(parseFloat(elements.limitSD80.value)) ? parseFloat(elements.limitSD80.value) : 20;
        const limitMaxLift = !isNaN(parseFloat(elements.maxLift.value)) ? parseFloat(elements.maxLift.value) : 50;
        const limitMaxLower = !isNaN(parseFloat(elements.maxLower.value)) ? parseFloat(elements.maxLower.value) : 0;

        if (elements.limitDispLift) elements.limitDispLift.textContent = `(Limit: ${limitMaxLift} mm)`;
        if (elements.limitDispLower) elements.limitDispLower.textContent = `(Limit: ${limitMaxLower} mm)`;
        if (elements.limitDispV20) elements.limitDispV20.textContent = `(Limit: ${limitV20} mm)`;
        if (elements.limitDispV80) elements.limitDispV80.textContent = `(Limit: ${limitV80} mm)`;
        if (elements.limitDispSD20) elements.limitDispSD20.textContent = `(Limit: ${limitSD20} mm)`;
        if (elements.limitDispSD80) elements.limitDispSD80.textContent = `(Limit: ${limitSD80} mm)`;

        const extrema = computeLiftExtrema(appState.stations);
        updateLiftExtremesSummary(extrema);

        const intervalMeters = parseFloat(elements.interval.value) || 10;
        const k80 = Math.round(40 / intervalMeters);
        const N = appState.stations.length;
        const k20 = Math.round(10 / intervalMeters);

        appState.stations.forEach((st, idx) => {
            if (idx >= k20 && idx < N - k20 && st.v20 !== null && Math.abs(st.v20) > maxV20) {
                maxV20 = Math.abs(st.v20);
            }
            if (idx >= k80 && idx < N - k80 && st.v80 !== null && Math.abs(st.v80) > maxV80) {
                maxV80 = Math.abs(st.v80);
            }
            if (st.sd20 !== null && st.sd20 > maxSD20) maxSD20 = st.sd20;
            if (st.sd80 !== null && st.sd80 > maxSD80) maxSD80 = st.sd80;

            if (st.liftViolated) anyLiftViolated = true;
            if (st.lowerViolated) anyLowerViolated = true;
            if (st.v20Violated || st.v80Violated || st.sd20Violated || st.sd80Violated || st.liftViolated || st.lowerViolated) {
                anyViolations = true;
            }
        });

        elements.valMaxLift.textContent = extrema.maxLift.toFixed(1) + " mm";
        toggleViolationStyle(elements.valMaxLift, anyLiftViolated);
        toggleCardViolationStyle('stat-lift', anyLiftViolated);

        elements.valMaxLower.textContent = extrema.maxLower.toFixed(1) + " mm";
        toggleViolationStyle(elements.valMaxLower, anyLowerViolated);
        toggleCardViolationStyle('stat-lower', anyLowerViolated);

        elements.valMaxV20.textContent = maxV20.toFixed(1) + " mm";
        toggleViolationStyle(elements.valMaxV20, maxV20 > limitV20);
        toggleCardViolationStyle('stat-v20', maxV20 > limitV20);

        elements.valMaxV80.textContent = maxV80.toFixed(1) + " mm";
        toggleViolationStyle(elements.valMaxV80, maxV80 > limitV80);
        toggleCardViolationStyle('stat-v80', maxV80 > limitV80);

        elements.valMaxSD20.textContent = maxSD20.toFixed(1) + " mm";
        toggleViolationStyle(elements.valMaxSD20, maxSD20 > limitSD20);
        toggleCardViolationStyle('stat-sd20', maxSD20 > limitSD20);

        elements.valMaxSD80.textContent = maxSD80.toFixed(1) + " mm";
        toggleViolationStyle(elements.valMaxSD80, maxSD80 > limitSD80);
        toggleCardViolationStyle('stat-sd80', maxSD80 > limitSD80);

        if (N === 0) {
            elements.valCompliance.textContent = "-";
            elements.valCompliance.style.color = "var(--text-main)";
            elements.valCompliance.parentElement.className = "stat-box";
            return;
        }

        if (anyViolations) {
            elements.valCompliance.textContent = "FAIL";
            elements.valCompliance.style.color = "var(--danger)";
            elements.valCompliance.parentElement.className = "stat-box fail";
        } else {
            elements.valCompliance.textContent = "PASS";
            elements.valCompliance.style.color = "var(--success)";
            elements.valCompliance.parentElement.className = "stat-box pass";
        }
    }
    updateDashboard();

    function toggleViolationStyle(element, violated) {
        if (violated) {
            element.style.color = "var(--danger)";
        } else {
            element.style.color = "var(--text-main)";
        }
    }

    function toggleCardViolationStyle(cardId, violated) {
        const card = document.getElementById(cardId);
        if (!card) return;
        if (violated) {
            card.className = "stat-box fail";
        } else {
            card.className = "stat-box pass";
        }
    }

    // --- Optimization Engine (PGD Solver) ---

    function runSolver() {
        const N = appState.stations.length;
        if (N < 2) {
            showAppAlert("Please load or generate some rail levels first!");
            return;
        }
        
        // Grab solver parameters
        const maxLiftVal = isNaN(parseFloat(elements.maxLift.value)) ? 0.050 : parseFloat(elements.maxLift.value) / 1000.0;
        const maxLowerVal = isNaN(parseFloat(elements.maxLower.value)) ? 0.050 : parseFloat(elements.maxLower.value) / 1000.0;
        
        const limitV20Val = parseFloat(elements.limitV20.value) || 5.0;
        const limitV80Val = parseFloat(elements.limitV80.value) || 40.0;
        const limitSD20Val = parseFloat(elements.limitSD20.value) || 2.0;
        const limitSD80Val = parseFloat(elements.limitSD80.value) || 20.0;
        
        const intervalMetersVal = parseFloat(elements.interval.value) || 10.0;
        const smoothWeightVal = parseInt(elements.optSmoothWeight.value) || 10;
        const maxIterVal = parseInt(elements.optIterations.value) || 1000;
        
        // Reset non-locked proposed levels to existing levels baseline
        appState.stations.forEach(st => {
            if (!st.locked) {
                st.proposedLevel = st.existingLevel;
            } else if (st.proposedLevel === null) {
                st.proposedLevel = st.existingLevel;
            }
        });

        solverState = {
            running: true,
            iteration: 0,
            maxIterations: maxIterVal,
            P: appState.stations.map(st => st.proposedLevel),
            E: appState.stations.map(st => st.existingLevel),
            locked: appState.stations.map(st => st.locked),
            customMaxLift: appState.stations.map(st => st.customMaxLift),
            customMaxLower: appState.stations.map(st => st.customMaxLower),
            m: new Array(N).fill(0),
            v: new Array(N).fill(0),
            t: 0,
            maxLift: maxLiftVal,
            maxLower: maxLowerVal,
            limitV20: limitV20Val,
            limitV80: limitV80Val,
            limitSD20: limitSD20Val,
            limitSD80: limitSD80Val,
            intervalMeters: intervalMetersVal,
            smoothWeight: smoothWeightVal
        };
        
        // Toggle Buttons
        elements.btnRunSolver.classList.add('hidden');
        elements.btnStopSolver.classList.remove('hidden');
        elements.solverProgressCard.classList.remove('hidden');
        
        executeSolverLoop();
    }

    function executeSolverLoop() {
        if (!solverState.running) return;
        
        // Run several epochs per frame
        const stepsPerFrame = 40;
        for (let s = 0; s < stepsPerFrame; s++) {
            if (solverState.iteration >= solverState.maxIterations) {
                stopSolver(true);
                return;
            }
            runSolverStep();
        }
        
        // Update UI Progress
        const percent = Math.min(100, Math.round((solverState.iteration / solverState.maxIterations) * 100));
        elements.solverProgressFill.style.width = percent + '%';
        elements.solverProgressText.textContent = `Optimizing: ${percent}% (Iter ${solverState.iteration}/${solverState.maxIterations})`;
        
        calculateMetrics();
        updateChart(true); // fast draw

        // ── Early-stopping check ─────────────────────────────────────────────
        // If all compliance checks are already satisfied, stop immediately.
        // This achieves the minimum-shift profile — no unnecessary extra lifting
        // or lowering is applied beyond what is needed for track quality.
        const allPass = appState.stations.every(st =>
            !st.v20Violated && !st.v80Violated && !st.sd20Violated && !st.sd80Violated
        );
        if (allPass && solverState.iteration > stepsPerFrame) {
            elements.solverProgressText.textContent = `✅ Converged at iteration ${solverState.iteration} — all constraints satisfied.`;
            stopSolver(true);
            showToast(`Converged in ${solverState.iteration} iterations — minimum shift profile achieved!`);
            return;
        }
        // ─────────────────────────────────────────────────────────────────────
        
        requestAnimationFrame(executeSolverLoop);
    }

    function runSolverStep() {
        const P = solverState.P;
        const E = solverState.E;
        const N = P.length;
        
        const w_dev = 1.0;
        const w_curv = 0.05 * solverState.smoothWeight; // Reduced weight to allow smooth vertical curves
        const w_jolt = 1.0 * solverState.smoothWeight;  // Increased weight to ensure smooth parabolas at crest/valley
        
        const limitV20 = solverState.limitV20;
        const limitV80 = solverState.limitV80;
        const limitSD20 = solverState.limitSD20;
        const limitSD80 = solverState.limitSD80;
        const maxLift = solverState.maxLift;
        const maxLower = solverState.maxLower;
        
        const intervalMeters = solverState.intervalMeters;
        const k20 = Math.round(10 / intervalMeters);
        const k80 = Math.round(40 / intervalMeters);
        
        const windowSize = Math.round(200 / intervalMeters) + 1;
        const blocksCount = N - windowSize + 1;
        
        const K_pen = 4000.0;
        
        const grad = new Array(N).fill(0);
        
        // 1. Lift/Lower deviation gradient (with 10.0x penalty for lowering to bias solver towards lifting)
        for (let i = 0; i < N; i++) {
            const diff = P[i] - E[i];
            if (diff < 0) {
                grad[i] += w_dev * 10.0 * 2 * diff;
            } else {
                grad[i] += w_dev * 2 * diff;
            }
        }
        
        // Extrapolation helpers for boundary gradient computations (virtual points behave as fixed endpoints)
        const s_start = N > 1 ? E[1] - E[0] : 0;
        const s_end = N > 1 ? E[N - 1] - E[N - 2] : 0;

        const getP = (idx) => {
            if (idx < 0) return E[0] + idx * s_start;
            if (idx >= N) return E[N - 1] + (idx - (N - 1)) * s_end;
            return P[idx];
        };

        // 2. Curvature (smoothness) gradient (V20 proxy in meters, computed over all stations with boundary extrapolation)
        for (let i = 0; i < N; i++) {
            const c = P[i] - 0.5 * (getP(i - k20) + getP(i + k20));
            grad[i] += w_curv * 2 * c;
            
            const prev_idx = i - k20;
            if (prev_idx >= 0) {
                grad[prev_idx] += w_curv * 2 * c * (-0.5);
            }
            const next_idx = i + k20;
            if (next_idx < N) {
                grad[next_idx] += w_curv * 2 * c * (-0.5);
            }
        }
        
        // 3. Jolt (3rd derivative spline-like) gradient
        if (N > 3) {
            for (let i = 1; i < N - 2; i++) {
                const j = P[i+2] - 3*P[i+1] + 3*P[i] - P[i-1];
                grad[i-1] += w_jolt * 2 * j * (-1);
                grad[i]   += w_jolt * 2 * j * 3;
                grad[i+1] += w_jolt * 2 * j * (-3);
                grad[i+2] += w_jolt * 2 * j * 1;
            }
        }
        
        // 4. Versine limits gradients (differentiable penalty in meters, evaluated over all stations)
        // V20 limit
        for (let i = 0; i < N; i++) {
            const v = P[i] - 0.5 * (getP(i - k20) + getP(i + k20)); // in meters
            const v_mm = v * 1000.0;
            if (Math.abs(v_mm) > limitV20) {
                const diff_mm = Math.abs(v_mm) - limitV20;
                const diff_m = diff_mm / 1000.0;
                const sign = Math.sign(v_mm);
                const g_v_m = 2 * K_pen * diff_m * sign;
                grad[i] += g_v_m;
                
                const prev_idx = i - k20;
                if (prev_idx >= 0) {
                    grad[prev_idx] += g_v_m * (-0.5);
                }
                const next_idx = i + k20;
                if (next_idx < N) {
                    grad[next_idx] += g_v_m * (-0.5);
                }
            }
        }
        // V80 limit
        for (let i = 0; i < N; i++) {
            const v = P[i] - 0.5 * (getP(i - k80) + getP(i + k80)); // in meters
            const v_mm = v * 1000.0;
            if (Math.abs(v_mm) > limitV80) {
                const diff_mm = Math.abs(v_mm) - limitV80;
                const diff_m = diff_mm / 1000.0;
                const sign = Math.sign(v_mm);
                const g_v_m = 2 * K_pen * diff_m * sign;
                grad[i] += g_v_m;
                
                const prev_idx = i - k80;
                if (prev_idx >= 0) {
                    grad[prev_idx] += g_v_m * (-0.5);
                }
                const next_idx = i + k80;
                if (next_idx < N) {
                    grad[next_idx] += g_v_m * (-0.5);
                }
            }
        }
        
        // 5. Sliding Block SD gradients (in meters scale, evaluated over all stations)
        if (blocksCount > 0) {
            for (let j = 0; j < blocksCount; j++) {
                const startIdx = j;
                const endIdx = j + windowSize - 1;
                
                // SD 20
                const v20Vals = [];
                const v20Indices = [];
                for (let idx = startIdx; idx <= endIdx; idx++) {
                    const v = P[idx] - 0.5 * (getP(idx - k20) + getP(idx + k20)); // in meters
                    v20Vals.push(v);
                    v20Indices.push(idx);
                }
                if (v20Vals.length > 1) {
                    const mean = v20Vals.reduce((sum, v) => sum + v, 0) / v20Vals.length;
                    const variance = v20Vals.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / v20Vals.length;
                    const sd = Math.sqrt(variance); // in meters
                    const sd_mm = sd * 1000.0;
                    if (sd_mm > limitSD20) {
                        const limitSD20_m = limitSD20 / 1000.0;
                        const factor = (2 * K_pen / v20Vals.length) * (1 - limitSD20_m / sd);
                        for (let k = 0; k < v20Vals.length; k++) {
                            const idx = v20Indices[k];
                            const g_v_m = factor * (v20Vals[k] - mean);
                            grad[idx] += g_v_m;
                            
                            const prev_idx = idx - k20;
                            if (prev_idx >= 0) {
                                grad[prev_idx] += g_v_m * (-0.5);
                            }
                            const next_idx = idx + k20;
                            if (next_idx < N) {
                                grad[next_idx] += g_v_m * (-0.5);
                            }
                        }
                    }
                }
                
                // SD 80
                const v80Vals = [];
                const v80Indices = [];
                for (let idx = startIdx; idx <= endIdx; idx++) {
                    const v = P[idx] - 0.5 * (getP(idx - k80) + getP(idx + k80)); // in meters
                    v80Vals.push(v);
                    v80Indices.push(idx);
                }
                if (v80Vals.length > 1) {
                    const mean = v80Vals.reduce((sum, v) => sum + v, 0) / v80Vals.length;
                    const variance = v80Vals.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / v80Vals.length;
                    const sd = Math.sqrt(variance); // in meters
                    const sd_mm = sd * 1000.0;
                    if (sd_mm > limitSD80) {
                        const limitSD80_m = limitSD80 / 1000.0;
                        const factor = (2 * K_pen / v80Vals.length) * (1 - limitSD80_m / sd);
                        for (let k = 0; k < v80Vals.length; k++) {
                            const idx = v80Indices[k];
                            const g_v_m = factor * (v80Vals[k] - mean);
                            grad[idx] += g_v_m;
                            
                            const prev_idx = idx - k80;
                            if (prev_idx >= 0) {
                                grad[prev_idx] += g_v_m * (-0.5);
                            }
                            const next_idx = idx + k80;
                            if (next_idx < N) {
                                grad[next_idx] += g_v_m * (-0.5);
                            }
                        }
                    }
                }
            }
        }
        
        // Adam Optimizer Step with larger epsilon to prevent Sign-SGD drift
        const alpha = 0.005; // Slightly increased for faster convergence with scaled gradients
        const beta1 = 0.9;
        const beta2 = 0.999;
        const epsilon = 0.1; // Large epsilon to scale down small gradients and enforce minimum shift
        
        solverState.t += 1;
        const t = solverState.t;
        
        for (let i = 0; i < N; i++) {
            if (solverState.locked[i]) continue;
            
            solverState.m[i] = beta1 * solverState.m[i] + (1 - beta1) * grad[i];
            solverState.v[i] = beta2 * solverState.v[i] + (1 - beta2) * Math.pow(grad[i], 2);
            
            const m_hat = solverState.m[i] / (1 - Math.pow(beta1, t));
            const v_hat = solverState.v[i] / (1 - Math.pow(beta2, t));
            
            P[i] -= (alpha / (Math.sqrt(v_hat) + epsilon)) * m_hat;
            
            // Box clamp
            const localMaxLift = solverState.customMaxLift[i] !== null && solverState.customMaxLift[i] !== undefined ? solverState.customMaxLift[i] / 1000.0 : maxLift;
            const localMaxLower = solverState.customMaxLower[i] !== null && solverState.customMaxLower[i] !== undefined ? solverState.customMaxLower[i] / 1000.0 : maxLower;
            
            const minL = E[i] - localMaxLower;
            const maxL = E[i] + localMaxLift;
            P[i] = Math.max(minL, Math.min(maxL, P[i]));
        }
        
        // Hard transition locks
        P[0] = E[0];
        P[N-1] = E[N-1];
        
        // Sync
        for (let i = 0; i < N; i++) {
            appState.stations[i].proposedLevel = P[i];
        }
        
        solverState.iteration++;
    }

    function stopSolver(completed = false) {
        solverState.running = false;
        
        elements.btnRunSolver.classList.remove('hidden');
        elements.btnStopSolver.classList.add('hidden');
        elements.solverProgressCard.classList.add('hidden');
        
        calculateMetrics();
        populateGradientSelectors(true);
        rebuildDataEntryTable();
        rebuildResultTable();
        updateChart();
        
        appState.workspace.hasData = true;
        appState.workspace.hasSolved = true;
        switchWorkspaceTab('tab-results');
        
        if (completed) {
            showToast("Optimization finished successfully!");
        } else {
            showToast("Optimization stopped by user.", "warning");
        }
    }

    // --- Graphical Renderings ---

    function buildGradeDatasetPayload() {
        const N = appState.stations.length;
        const data = new Array(N).fill(null);
        const pointRadius = new Array(N).fill(0);
        const levelKey = getProfileLevelKey(appState.grade.profileType);

        appState.grade.points.forEach(idx => {
            const st = appState.stations[idx];
            if (st && st[levelKey] !== null && st[levelKey] !== undefined && !isNaN(st[levelKey])) {
                data[idx] = st[levelKey];
                pointRadius[idx] = 5.5;
            }
        });

        const profileNames = { existing: 'Existing', proposed: 'Proposed', post: 'Post-Tamping' };
        const label = `Grade Line (${profileNames[appState.grade.profileType] || 'Existing'})`;
        return { data, pointRadius, label };
    }

    const gradeLabelPlugin = {
        id: 'gradeLabelPlugin',
        afterDatasetsDraw(chart) {
            if (!chart || chart.canvas.id !== 'profile-chart') return;
            const pts = appState.grade.points;
            if (!pts || pts.length === 0) return;
            if (!chart.isDatasetVisible(3)) return;

            const levelKey = getProfileLevelKey(appState.grade.profileType);
            const xScale = chart.scales.x;
            const yScale = chart.scales.y;
            const area = chart.chartArea;
            if (!xScale || !yScale || !area) return;

            const ctx = chart.ctx;
            ctx.save();
            ctx.beginPath();
            ctx.rect(area.left, area.top, area.right - area.left, area.bottom - area.top);
            ctx.clip();

            const drawRoundedRect = (x, y, w, h, r) => {
                ctx.beginPath();
                ctx.moveTo(x + r, y);
                ctx.lineTo(x + w - r, y);
                ctx.quadraticCurveTo(x + w, y, x + w, y + r);
                ctx.lineTo(x + w, y + h - r);
                ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
                ctx.lineTo(x + r, y + h);
                ctx.quadraticCurveTo(x, y + h, x, y + h - r);
                ctx.lineTo(x, y + r);
                ctx.quadraticCurveTo(x, y, x + r, y);
                ctx.closePath();
            };

            const positions = getStationPositionsMeters();
            const placedBoxes = [];

            const overlapsExisting = (bx, by, bw, bh) => {
                return placedBoxes.some(b =>
                    bx < b.x + b.w + 4 && bx + bw + 4 > b.x &&
                    by < b.y + b.h + 3 && by + bh + 3 > b.y
                );
            };

            // 1. Draw section gradient pills (AB, BC, CD, ...)
            for (let i = 0; i < pts.length - 1; i++) {
                const idx1 = pts[i];
                const idx2 = pts[i + 1];
                const lowSt = appState.stations[idx1];
                const highSt = appState.stations[idx2];
                const grad = computeSpanGradient(idx1, idx2, levelKey, positions);
                if (!grad) continue;

                const x1 = xScale.getPixelForValue(idx1);
                const y1 = yScale.getPixelForValue(lowSt[levelKey]);
                const x2 = xScale.getPixelForValue(idx2);
                const y2 = yScale.getPixelForValue(highSt[levelKey]);
                if (!isFinite(x1) || !isFinite(y1) || !isFinite(x2) || !isFinite(y2)) continue;
                if (x2 < area.left || x1 > area.right) continue;

                const dx = x2 - x1;
                const tMin = Math.abs(dx) > 1e-6 ? Math.max(0, Math.min(1, (area.left - x1) / dx)) : 0;
                const tMax = Math.abs(dx) > 1e-6 ? Math.max(0, Math.min(1, (area.right - x1) / dx)) : 1;
                const loT = Math.min(tMin, tMax);
                const hiT = Math.max(tMin, tMax);
                if (hiT < loT) continue;

                const tMid = (loT + hiT) / 2;
                const mx = x1 + tMid * dx;
                const my = y1 + tMid * (y2 - y1);

                const secName = `${getPointLabel(i)}${getPointLabel(i + 1)}`;
                const text = `${secName}: ${grad.badgeText}`;
                ctx.font = '600 11.5px Outfit, sans-serif';
                const padX = 7;
                const boxH = 21;
                const boxW = ctx.measureText(text).width + padX * 2;

                const boxX = Math.max(area.left + 6, Math.min(area.right - boxW - 6, mx - boxW / 2));
                let boxY = my - boxH - 10;
                if (boxY < area.top + 4) boxY = my + 10;
                if (overlapsExisting(boxX, boxY, boxW, boxH)) {
                    const altBelow = my + 10;
                    const altAbove = my - boxH - 34;
                    if (!overlapsExisting(boxX, altBelow, boxW, boxH) && altBelow + boxH <= area.bottom - 4) {
                        boxY = altBelow;
                    } else if (!overlapsExisting(boxX, altAbove, boxW, boxH) && altAbove >= area.top + 4) {
                        boxY = altAbove;
                    }
                }
                if (boxY + boxH > area.bottom - 4) boxY = Math.max(area.top + 4, area.bottom - boxH - 4);

                placedBoxes.push({ x: boxX, y: boxY, w: boxW, h: boxH });

                drawRoundedRect(boxX, boxY, boxW, boxH, 6);
                ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
                ctx.fill();
                ctx.lineWidth = 1;
                ctx.strokeStyle = '#f59e0b';
                ctx.stroke();

                ctx.fillStyle = '#fbbf24';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(text, boxX + boxW / 2, boxY + boxH / 2 + 0.5);
            }

            // 2. Draw point markers A, B, C, D, ... at each vertex
            pts.forEach((stIdx, i) => {
                const st = appState.stations[stIdx];
                if (!st || st[levelKey] === null || st[levelKey] === undefined || isNaN(st[levelKey])) return;
                const vx = xScale.getPixelForValue(stIdx);
                const vy = yScale.getPixelForValue(st[levelKey]);
                if (!isFinite(vx) || !isFinite(vy)) return;
                if (vx < area.left - 12 || vx > area.right + 12) return;

                const label = getPointLabel(i);
                const r = 9;
                let cy = vy - 15;
                if (cy - r < area.top + 2) cy = vy + 15;
                if (cy + r > area.bottom - 2) cy = area.bottom - r - 2;

                ctx.beginPath();
                ctx.arc(vx, cy, r, 0, Math.PI * 2);
                ctx.fillStyle = '#f59e0b';
                ctx.fill();
                ctx.lineWidth = 1.5;
                ctx.strokeStyle = '#0f172a';
                ctx.stroke();

                ctx.fillStyle = '#0f172a';
                ctx.font = '700 10.5px Outfit, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(label, vx, cy + 0.5);
            });

            ctx.restore();
        }
    };

    function updateChart(fast = false) {
        const N = appState.stations.length;
        if (N === 0) return;
        
        const labels = appState.stations.map(st => formatChainage(st));
        const existData = appState.stations.map(st => st.existingLevel);
        const propData = appState.stations.map(st => st.proposedLevel);
        const postData = appState.stations.map(st => st.postTampingLevel !== undefined && st.postTampingLevel !== null ? st.postTampingLevel : null);
        const liftData = appState.stations.map(st => st.liftLower);
        
        const liftColors = liftData.map(v => v >= 0 ? 'rgba(16, 185, 129, 0.6)' : 'rgba(239, 68, 68, 0.6)');
        const liftBorderColors = liftData.map(v => v >= 0 ? '#10b981' : '#ef4444');
        
        const horizZoom = parseFloat(elements.zoomHorizontalSlider.value);
        if (elements.zoomHorizontalLiftSlider && elements.zoomHorizontalLiftSlider.value !== elements.zoomHorizontalSlider.value) {
            elements.zoomHorizontalLiftSlider.value = elements.zoomHorizontalSlider.value;
        }
        const vertZoom = parseFloat(elements.zoomVerticalLeftSlider.value);
        
        elements.valVerticalZoom.textContent = vertZoom + "x";
        
        // Calculate start and end indices centered around appState.zoomCenter
        // At zoom = 1, we show all stations
        // At zoom = 100, we show 5 to 10 stations
        const minVisible = Math.max(5, Math.min(N, 10));
        const k = (horizZoom - 1) / 99;
        const visibleCount = Math.max(minVisible, Math.round(N - k * (N - minVisible)));
        
        let startIdx = Math.round(appState.zoomCenter - visibleCount / 2);
        let endIdx = startIdx + visibleCount - 1;
        
        // Prevent bounds from exceeding array size for rendering
        if (startIdx < 0) {
            startIdx = 0;
            endIdx = Math.min(N - 1, startIdx + visibleCount - 1);
        }
        if (endIdx >= N) {
            endIdx = N - 1;
            startIdx = Math.max(0, endIdx - visibleCount + 1);
        }
        
        // Find visible range levels bounds
        let visMin = Infinity;
        let visMax = -Infinity;
        for (let i = startIdx; i <= endIdx; i++) {
            if (existData[i] < visMin) visMin = existData[i];
            if (existData[i] > visMax) visMax = existData[i];
            if (propData[i] < visMin) visMin = propData[i];
            if (propData[i] > visMax) visMax = propData[i];
        }
        
        const yRange = Math.max(0.005, visMax - visMin);
        const yMid = (visMin + visMax) / 2 + appState.yCenterOffset;
        const exaggeratedSpan = yRange / (vertZoom / 5.0);
        
        const yMin = yMid - exaggeratedSpan / 2;
        const yMax = yMid + exaggeratedSpan / 2;

        const gradePayload = buildGradeDatasetPayload();
        const nodeHitRadius = 6;
        
        if (profileChart && liftLineChart && liftChart) {
            profileChart.data.labels = labels;
            profileChart.data.datasets[0].data = existData;
            profileChart.data.datasets[1].data = propData;
            profileChart.data.datasets[2].data = postData;
            profileChart.data.datasets[3].data = gradePayload.data;
            profileChart.data.datasets[3].pointRadius = gradePayload.pointRadius;
            profileChart.data.datasets[3].label = gradePayload.label;
            
            profileChart.options.scales.x.min = labels[startIdx];
            profileChart.options.scales.x.max = labels[endIdx];
            profileChart.options.scales.y.min = yMin;
            profileChart.options.scales.y.max = yMax;

            liftLineChart.data.labels = labels;
            liftLineChart.data.datasets[0].data = liftData;
            liftLineChart.options.scales.x.min = labels[startIdx];
            liftLineChart.options.scales.x.max = labels[endIdx];
            
            liftChart.data.labels = labels;
            liftChart.data.datasets[0].data = liftData;
            liftChart.data.datasets[0].backgroundColor = liftColors;
            liftChart.data.datasets[0].borderColor = liftBorderColors;
            
            liftChart.options.scales.x.min = labels[startIdx];
            liftChart.options.scales.x.max = labels[endIdx];
            
            if (fast) {
                profileChart.update('none');
                liftLineChart.update('none');
                liftChart.update('none');
            } else {
                profileChart.update();
                liftLineChart.update();
                liftChart.update();
            }
            return;
        }
        
        // Build fresh Chart instances
        const ctxProfile = document.getElementById('profile-chart').getContext('2d');
        const ctxLiftLine = document.getElementById('lift-line-chart').getContext('2d');
        const ctxLift = document.getElementById('lift-chart').getContext('2d');
        
        // Register a custom tooltip positioner that follows the mouse cursor.
        // Places tooltip to the left or right depending on mouse X position.
        Chart.Tooltip.positioners.mouseFollow = function(elements, eventPosition) {
            const chartWidth = this.chart.width;
            if (eventPosition.x > chartWidth / 2) {
                // Right half: place tooltip to the left of the pointer
                return {
                    x: eventPosition.x - 15,
                    y: eventPosition.y,
                    xAlign: 'right',
                    yAlign: 'center'
                };
            } else {
                // Left half: place tooltip to the right of the pointer
                return {
                    x: eventPosition.x + 15,
                    y: eventPosition.y,
                    xAlign: 'left',
                    yAlign: 'center'
                };
            }
        };

        const baseOptions = {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    labels: { color: '#f8fafc', font: { family: 'Outfit', size: 12 } }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    titleFont: { family: 'Outfit', weight: 'bold', size: 13 },
                    bodyFont: { family: 'Outfit', size: 12 },
                    borderWidth: 1,
                    borderColor: 'rgba(255,255,255,0.1)',
                    callbacks: {
                        title: function(context) {
                            const index = context[0].dataIndex;
                            const st = appState.stations[index];
                            if (!st) return '';
                            return `Station No. ${index + 1} | Chainage ${formatChainage(st)}`;
                        },
                        label: function(context) {
                            const index = context.dataIndex;
                            const st = appState.stations[index];
                            if (!st) return '';
                            if (context.chart.canvas.id === 'lift-chart' || context.chart.canvas.id === 'lift-line-chart') {
                                const liftText = st.liftLower >= 0 ? `+${st.liftLower.toFixed(1)}` : st.liftLower.toFixed(1);
                                return `Lift/Lower: ${liftText} mm`;
                            }
                            if (context.datasetIndex === 0 && st.existingLevel !== null) {
                                return `Existing Level: ${st.existingLevel.toFixed(3)} m`;
                            } else if (context.datasetIndex === 1 && st.proposedLevel !== null) {
                                return `Proposed Level: ${st.proposedLevel.toFixed(3)} m`;
                            } else if (context.datasetIndex === 2 && st.postTampingLevel !== undefined && st.postTampingLevel !== null) {
                                return `Post-Tamping Level: ${st.postTampingLevel.toFixed(3)} m`;
                            } else if (context.datasetIndex === 3) {
                                return null;
                            }
                            return '';
                        },
                        afterBody: function(context) {
                            const index = context[0].dataIndex;
                            const st = appState.stations[index];
                            if (!st) return [];

                            // Profile chart: show only lift/lower — keep tooltip compact
                            if (context[0].chart.canvas.id === 'profile-chart') {
                                const liftText = st.liftLower >= 0
                                    ? `+${st.liftLower.toFixed(1)} mm`
                                    : `${st.liftLower.toFixed(1)} mm`;
                                return [`Lift/Lower: ${liftText}`];
                            }

                            // Lift/lower line chart: keep compact for shorter canvas height
                            if (context[0].chart.canvas.id === 'lift-line-chart') {
                                const violated = st.v20Violated || st.v80Violated || st.sd20Violated || st.sd80Violated;
                                return [`Status: ${violated ? '⛔ FAIL' : '✅ PASS'}`];
                            }

                            // Lift/lower bar chart: show full engineering detail
                            const getVal = (idx, proposed) => proposed ? appState.stations[idx].proposedLevel : appState.stations[idx].existingLevel;
                            const intervalMeters = parseFloat(elements.interval.value) || 10;

                            function formatGrad(g) {
                                if (g === null || Math.abs(g) < 1e-7) return "0.000% (Flat)";
                                const pct = (g * 100).toFixed(3);
                                const ratioVal = Math.round(1 / Math.abs(g));
                                return `${g > 0 ? "+" : ""}${pct}% (1 in ${ratioVal})`;
                            }

                            let existIn = "N/A", existOut = "N/A";
                            let propIn = "N/A", propOut = "N/A";

                            if (index > 0) {
                                const stepIn = getConsecutiveStepInfo(appState.stations[index - 1], appState.stations[index], intervalMeters).delta;
                                existIn = formatGrad((getVal(index, false) - getVal(index - 1, false)) / stepIn);
                                propIn = formatGrad((getVal(index, true) - getVal(index - 1, true)) / stepIn);
                            }
                            if (index < appState.stations.length - 1) {
                                const stepOut = getConsecutiveStepInfo(appState.stations[index], appState.stations[index + 1], intervalMeters).delta;
                                existOut = formatGrad((getVal(index + 1, false) - getVal(index, false)) / stepOut);
                                propOut = formatGrad((getVal(index + 1, true) - getVal(index, true)) / stepOut);
                            }

                            const v20Text = st.v20 !== null ? `${st.v20.toFixed(1)} mm${st.v20Violated ? ' ❌' : ' ✓'}` : '-';
                            const v80Text = st.v80 !== null ? `${st.v80.toFixed(1)} mm${st.v80Violated ? ' ❌' : ' ✓'}` : '-';
                            const sd20Text = st.sd20 !== null ? `${st.sd20.toFixed(1)} mm${st.sd20Violated ? ' ❌' : ' ✓'}` : '-';
                            const sd80Text = st.sd80 !== null ? `${st.sd80.toFixed(1)} mm${st.sd80Violated ? ' ❌' : ' ✓'}` : '-';

                            const violated = st.v20Violated || st.v80Violated || st.sd20Violated || st.sd80Violated;
                            const statusText = violated ? "⛔ FAIL" : "✅ PASS";

                            return [
                                `──────────────────────────`,
                                `Existing Gradient:`,
                                `  In: ${existIn}`,
                                `  Out: ${existOut}`,
                                `Proposed Gradient:`,
                                `  In: ${propIn}`,
                                `  Out: ${propOut}`,
                                `──────────────────────────`,
                                `20m Versine: ${v20Text} (Lim: ${elements.limitV20.value}mm)`,
                                `80m Versine: ${v80Text} (Lim: ${elements.limitV80.value}mm)`,
                                `20m SD:      ${sd20Text} (Lim: ${elements.limitSD20.value}mm)`,
                                `80m SD:      ${sd80Text} (Lim: ${elements.limitSD80.value}mm)`,
                                `──────────────────────────`,
                                `Status: ${statusText}`
                            ];
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8', font: { family: 'Outfit', size: 11 } }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#94a3b8', font: { family: 'Outfit', size: 11 } }
                }
            }
        };
        
        profileChart = new Chart(ctxProfile, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Existing Rail Level (m)',
                        data: existData,
                        borderColor: '#ef4444', // Red
                        borderWidth: 1.5, // Same thickness as proposed
                        pointRadius: 0, // No static dots; show small node only on cursor hover
                        pointHoverRadius: 3.5,
                        pointHitRadius: nodeHitRadius, // Trigger only near exact node
                        fill: false,
                        tension: 0.1
                    },
                    {
                        label: 'Proposed Rail Level (m)',
                        data: propData,
                        borderColor: '#3b82f6', // Blue
                        borderWidth: 1.5,
                        pointRadius: 0,
                        pointHoverRadius: 3.5,
                        pointHitRadius: nodeHitRadius,
                        fill: false,
                        tension: 0.1
                    },
                    {
                        label: 'Post-Tamping Rail Level (m)',
                        data: postData,
                        borderColor: '#10b981', // Green
                        borderDash: [5, 5],
                        borderWidth: 1.5,
                        pointRadius: 0,
                        pointHoverRadius: 3.5,
                        pointHitRadius: nodeHitRadius,
                        fill: false,
                        tension: 0.1
                    },
                    {
                        label: gradePayload.label,
                        data: gradePayload.data,
                        borderColor: '#f59e0b', // Amber grade reference line
                        borderDash: [8, 5],
                        borderWidth: 2,
                        spanGaps: true,
                        pointRadius: gradePayload.pointRadius,
                        pointHoverRadius: 6,
                        pointHitRadius: 0,
                        pointBackgroundColor: '#f59e0b',
                        pointBorderColor: '#0f172a',
                        pointBorderWidth: 1.5,
                        fill: false,
                        tension: 0
                    }
                ]
            },
            plugins: [gradeLabelPlugin],
            options: {
                ...baseOptions,
                interaction: {
                    mode: 'index',
                    intersect: true
                },
                onHover: profileTooltipCtrl.onHover,
                plugins: {
                    ...baseOptions.plugins,
                    legend: {
                        labels: {
                            color: '#f8fafc',
                            font: { family: 'Outfit', size: 12 },
                            filter: (legendItem) => {
                                if (legendItem.datasetIndex === 3) {
                                    return appState.grade.points.length >= 2;
                                }
                                return true;
                            }
                        }
                    },
                    tooltip: {
                        ...baseOptions.plugins.tooltip,
                        enabled: false,
                        mode: 'index',
                        intersect: true,
                        filter: (tooltipItem) => tooltipItem.datasetIndex !== 3
                    }
                },
                scales: {
                    x: {
                        ...baseOptions.scales.x,
                        min: labels[startIdx],
                        max: labels[endIdx]
                    },
                    y: {
                        ...baseOptions.scales.y,
                        min: yMin,
                        max: yMax,
                        title: { display: true, text: 'Level (m)', color: '#94a3b8', font: { family: 'Outfit' } }
                    }
                }
            }
        });
        
        const liftZeroRefPlugin = {
            id: 'liftZeroRefPlugin',
            beforeDatasetsDraw(chart) {
                const { ctx, chartArea, scales } = chart;
                if (!chartArea || !scales || !scales.y) return;
                const yZero = scales.y.getPixelForValue(0);
                if (yZero < chartArea.top - 1 || yZero > chartArea.bottom + 1) return;

                ctx.save();
                ctx.beginPath();
                ctx.strokeStyle = 'rgba(226, 232, 240, 0.85)';
                ctx.lineWidth = 1.5;
                ctx.setLineDash([6, 4]);
                ctx.moveTo(chartArea.left, yZero);
                ctx.lineTo(chartArea.right, yZero);
                ctx.stroke();
                ctx.setLineDash([]);

                ctx.font = '600 10px Outfit, sans-serif';
                ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
                ctx.textAlign = 'left';
                ctx.textBaseline = 'bottom';
                ctx.fillText('0 mm (Datum)', chartArea.left + 6, Math.max(chartArea.top + 12, yZero - 3));
                ctx.restore();
            }
        };

        liftLineChart = new Chart(ctxLiftLine, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Lift (+) / Lower (-) Line (mm)',
                        data: liftData,
                        borderColor: '#38bdf8',
                        borderWidth: 2,
                        pointRadius: 0,
                        pointHoverRadius: 4,
                        pointHitRadius: 6,
                        pointHoverBackgroundColor: (ctx) => {
                            const v = ctx.raw;
                            return (typeof v === 'number' && v < 0) ? '#ef4444' : '#10b981';
                        },
                        fill: {
                            target: 'origin',
                            above: 'rgba(16, 185, 129, 0.28)',
                            below: 'rgba(239, 68, 68, 0.28)'
                        },
                        tension: 0.1
                    }
                ]
            },
            options: {
                ...baseOptions,
                onHover: liftLineTooltipCtrl.onHover,
                plugins: {
                    ...baseOptions.plugins,
                    tooltip: {
                        ...baseOptions.plugins.tooltip,
                        enabled: false,
                        position: 'mouseFollow'
                    }
                },
                scales: {
                    x: {
                        ...baseOptions.scales.x,
                        min: labels[startIdx],
                        max: labels[endIdx]
                    },
                    y: {
                        ...baseOptions.scales.y,
                        afterDataLimits: (scale) => {
                            if (scale.min > 0) scale.min = 0;
                            if (scale.max < 0) scale.max = 0;
                        },
                        title: { display: true, text: 'Lift / Lower (mm)', color: '#94a3b8', font: { family: 'Outfit' } }
                    }
                }
            },
            plugins: [liftZeroRefPlugin]
        });

        liftChart = new Chart(ctxLift, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Lift (+) / Lower (-) (mm)',
                        data: liftData,
                        backgroundColor: liftColors,
                        borderColor: liftBorderColors,
                        borderWidth: 1
                    }
                ]
            },
            options: {
                ...baseOptions,
                onHover: liftBarTooltipCtrl.onHover,
                plugins: {
                    ...baseOptions.plugins,
                    tooltip: {
                        ...baseOptions.plugins.tooltip,
                        enabled: false,
                        position: 'mouseFollow'  // tooltip follows mouse vertically — doesn't block bars
                    }
                },
                scales: {
                    x: {
                        ...baseOptions.scales.x,
                        min: labels[startIdx],
                        max: labels[endIdx]
                    },
                    y: {
                        ...baseOptions.scales.y,
                        title: { display: true, text: 'Lift/Lower (mm)', color: '#94a3b8', font: { family: 'Outfit' } }
                    }
                }
            }
        });

        // Initialize canvas mouse interaction handlers
        setupCanvasInteractions(document.getElementById('profile-chart'), () => profileChart);
        setupCanvasInteractions(document.getElementById('lift-line-chart'), () => liftLineChart);
        setupCanvasInteractions(document.getElementById('lift-chart'), () => liftChart);
    }

    // --- Interactive Mouse Zoom & Pan Handlers ---
    const chartTooltipControllers = {};

    function createDelayedTooltipController(chartId, chartGetter, { delayMs = 600, requireNodeHit = false, maxDatasetIndex = null, skipWhen = null } = {}) {
        const state = {
            timer: null,
            hoverIdx: null,
            activeRefs: [],
            eventPos: null
        };

        function hide(shouldRender = true) {
            if (state.timer) {
                clearTimeout(state.timer);
                state.timer = null;
            }
            state.hoverIdx = null;
            state.activeRefs = [];
            state.eventPos = null;
            const chart = chartGetter();
            if (chart) {
                const wasEnabled = chart.options.plugins.tooltip.enabled;
                chart.options.plugins.tooltip.enabled = false;
                if (chart.tooltip) {
                    chart.tooltip.options.enabled = false;
                    chart.tooltip.setActiveElements([], { x: 0, y: 0 });
                }
                if (shouldRender && wasEnabled) {
                    chart.render();
                }
            }
        }

        function onHover(event, activeElements, chart) {
            if ((skipWhen && skipWhen()) || isDragging || event.type === 'mouseout') {
                hide(false);
                return;
            }

            const area = chart.chartArea;
            const inChartArea = area && event.x >= area.left && event.x <= area.right && event.y >= area.top && event.y <= area.bottom;
            let hitIdx = null;
            if (inChartArea && activeElements && activeElements.length > 0) {
                for (const ae of activeElements) {
                    if (maxDatasetIndex !== null && ae.datasetIndex > maxDatasetIndex) continue;
                    const meta = chart.getDatasetMeta(ae.datasetIndex);
                    const el = meta && meta.data ? meta.data[ae.index] : null;
                    if (!el || el.skip) continue;
                    if (!requireNodeHit || el.inRange(event.x, event.y)) {
                        hitIdx = ae.index;
                        break;
                    }
                }
            }

            if (hitIdx === null) {
                hide(true);
                return;
            }

            const refs = [];
            const dsLimit = maxDatasetIndex !== null ? maxDatasetIndex : chart.data.datasets.length - 1;
            for (let dsIdx = 0; dsIdx <= dsLimit; dsIdx++) {
                if (!chart.isDatasetVisible(dsIdx)) continue;
                const meta = chart.getDatasetMeta(dsIdx);
                const el = meta && meta.data ? meta.data[hitIdx] : null;
                if (el && !el.skip) {
                    refs.push({ datasetIndex: dsIdx, index: hitIdx });
                }
            }
            state.activeRefs = refs;
            state.eventPos = { x: event.x, y: event.y };

            if (hitIdx === state.hoverIdx) {
                return;
            }

            if (state.timer) {
                clearTimeout(state.timer);
                state.timer = null;
            }
            state.hoverIdx = hitIdx;
            const wasEnabled = chart.options.plugins.tooltip.enabled;
            chart.options.plugins.tooltip.enabled = false;
            if (chart.tooltip) {
                chart.tooltip.options.enabled = false;
                chart.tooltip.setActiveElements([], { x: 0, y: 0 });
            }
            if (wasEnabled) {
                chart.render();
            }

            state.timer = setTimeout(() => {
                state.timer = null;
                const targetChart = chartGetter();
                if (!targetChart || (skipWhen && skipWhen()) || isDragging || state.hoverIdx !== hitIdx) return;
                targetChart.options.plugins.tooltip.enabled = true;
                targetChart.update('none');
                if (targetChart.tooltip) {
                    targetChart.tooltip.setActiveElements(state.activeRefs, state.eventPos);
                    targetChart.render();
                }
            }, delayMs);
        }

        const controller = { state, hide, onHover };
        chartTooltipControllers[chartId] = controller;
        return controller;
    }

    const profileTooltipCtrl = createDelayedTooltipController('profile-chart', () => profileChart, {
        delayMs: 450,
        requireNodeHit: true,
        maxDatasetIndex: 2,
        skipWhen: () => appState.grade.pickMode
    });
    const liftLineTooltipCtrl = createDelayedTooltipController('lift-line-chart', () => liftLineChart, {
        delayMs: 600
    });
    const liftBarTooltipCtrl = createDelayedTooltipController('lift-chart', () => liftChart, {
        delayMs: 600
    });

    function hideProfileTooltip(shouldRender = true) {
        profileTooltipCtrl.hide(shouldRender);
    }

    function hideLiftTooltips(shouldRender = true) {
        liftLineTooltipCtrl.hide(shouldRender);
        liftBarTooltipCtrl.hide(shouldRender);
    }

    function hideAllChartTooltips(shouldRender = false) {
        Object.values(chartTooltipControllers).forEach(ctrl => ctrl.hide(shouldRender));
    }

    let isDragging = false;
    let hasDragged = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragStartCenterIdx = 0;
    let dragStartYOffset = 0;
    let activeCanvas = null;

    function handleProfileChartPick(e) {
        if (!profileChart || appState.stations.length === 0) return;
        const canvas = profileChart.canvas;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const area = profileChart.chartArea;
        if (!area || x < area.left || x > area.right || y < area.top || y > area.bottom) return;

        let pickedIdx = null;
        if (profileChart.scales && profileChart.scales.x) {
            pickedIdx = Math.round(profileChart.scales.x.getValueForPixel(x));
        }
        if (pickedIdx === null || isNaN(pickedIdx)) return;
        pickedIdx = Math.max(0, Math.min(appState.stations.length - 1, pickedIdx));

        if (addGradientPoint(pickedIdx)) {
            const labelPos = appState.grade.points.indexOf(pickedIdx);
            const letter = getPointLabel(labelPos >= 0 ? labelPos : appState.grade.points.length - 1);
            showToast(`Added Point ${letter}: ${formatChainage(appState.stations[pickedIdx])}.`);
        }
    }

    function setupCanvasInteractions(canvas, chartGetter) {
        if (!canvas || canvas.dataset.interactionsBound) return;
        canvas.dataset.interactionsBound = 'true';

        canvas.addEventListener('mousedown', (e) => {
            if (appState.stations.length === 0) return;
            isDragging = true;
            hasDragged = false;
            activeCanvas = canvas;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            dragStartCenterIdx = appState.zoomCenter;
            dragStartYOffset = appState.yCenterOffset;
            if (!(canvas.id === 'profile-chart' && appState.grade.pickMode)) {
                canvas.style.cursor = 'grabbing';
            }
        });

        canvas.addEventListener('mousemove', (e) => {
            const chart = chartGetter();
            if (!isDragging || activeCanvas !== canvas) {
                const ctrl = chartTooltipControllers[canvas.id];
                if (ctrl && chart && chart.chartArea && (ctrl.state.hoverIdx !== null || ctrl.state.timer)) {
                    const rect = canvas.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const area = chart.chartArea;
                    if (x < area.left || x > area.right || y < area.top || y > area.bottom) {
                        ctrl.hide(true);
                    }
                }
                return;
            }
            if (!chart) return;

            const N = appState.stations.length;
            const dx = e.clientX - dragStartX;
            const dy = e.clientY - dragStartY;
            if (!hasDragged && Math.hypot(dx, dy) < 5) return;
            hasDragged = true;
            if (chartTooltipControllers[canvas.id]) chartTooltipControllers[canvas.id].hide(false);
            canvas.style.cursor = 'grabbing';

            // Horizontal panning
            const chartWidth = chart.chartArea.right - chart.chartArea.left;
            
            // Get visible count
            const horizZoom = parseFloat(elements.zoomHorizontalSlider.value);
            const minVisible = Math.max(5, Math.min(N, 10));
            const k = (horizZoom - 1) / 99;
            const visibleCount = Math.max(minVisible, Math.round(N - k * (N - minVisible)));

            if (chartWidth > 0) {
                const indexDelta = (dx / chartWidth) * visibleCount;
                appState.zoomCenter = Math.max(0, Math.min(N - 1, dragStartCenterIdx - indexDelta));
            }

            // Vertical panning (only for profile chart y-axis)
            if (canvas.id === 'profile-chart') {
                const chartHeight = chart.chartArea.bottom - chart.chartArea.top;
                if (chartHeight > 0) {
                    const yMinLimit = chart.scales.y.min;
                    const yMaxLimit = chart.scales.y.max;
                    const ySpan = yMaxLimit - yMinLimit;
                    const meterDelta = (dy / chartHeight) * ySpan;
                    appState.yCenterOffset = dragStartYOffset + meterDelta;
                }
            }

            updateChart(true); // fast update
        });

        // Note: Mouse wheel scrolls the page normally. Use the horizontal/vertical sliders to zoom.


        canvas.addEventListener('dblclick', () => {
            if (canvas.id === 'profile-chart' && appState.grade.pickMode) return;
            resetChartView();
        });

        canvas.addEventListener('mouseleave', () => {
            if (chartTooltipControllers[canvas.id]) {
                chartTooltipControllers[canvas.id].hide(true);
            }
        });
    }

    // Global mouseup window-level listener to release drag
    window.addEventListener('mouseup', (e) => {
        if (isDragging) {
            const wasPickClick = !hasDragged && activeCanvas && activeCanvas.id === 'profile-chart' && appState.grade.pickMode;
            const releasedCanvas = activeCanvas;
            isDragging = false;
            hasDragged = false;
            if (releasedCanvas) {
                releasedCanvas.style.cursor = (releasedCanvas.id === 'profile-chart' && appState.grade.pickMode) ? 'crosshair' : 'grab';
            }
            activeCanvas = null;
            if (wasPickClick) {
                handleProfileChartPick(e);
            } else {
                updateChart(); // Full update on mouse release
            }
        }
    });

    // --- Table Builder ---

    function setupDataEntryExcelNavigation(tbody) {
        if (!tbody || tbody.dataset.excelNavBound) return;
        tbody.dataset.excelNavBound = 'true';

        tbody.addEventListener('input', (e) => {
            if (e.target && e.target.dataset) {
                delete e.target.dataset.navSelect;
            }
        });

        tbody.addEventListener('mousedown', (e) => {
            if (e.target && e.target.dataset) {
                delete e.target.dataset.navSelect;
            }
        });

        tbody.addEventListener('keydown', (e) => {
            const current = e.target;
            if (!current || !current.matches || !current.matches('[data-nav-col]')) return;

            const tr = current.closest('tr');
            if (!tr) return;

            const rows = Array.from(tbody.querySelectorAll('tr'));
            const rowIdx = rows.indexOf(tr);
            if (rowIdx < 0) return;

            const key = e.key;
            let target = null;

            if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'Enter') {
                e.preventDefault();
                const step = (key === 'ArrowUp' || (key === 'Enter' && e.shiftKey)) ? -1 : 1;
                const colAttr = current.dataset.navCol;
                for (let r = rowIdx + step; r >= 0 && r < rows.length; r += step) {
                    const candidate = rows[r].querySelector(`[data-nav-col="${colAttr}"]`);
                    if (candidate && !candidate.disabled) {
                        target = candidate;
                        break;
                    }
                }
            } else if (key === 'ArrowLeft' || key === 'ArrowRight') {
                if (current.type === 'text') {
                    const isNavSelected = current.dataset.navSelect === 'true';
                    const len = current.value.length;
                    const atLeftEdge = current.selectionStart === 0 && current.selectionEnd === 0;
                    const atRightEdge = current.selectionStart === len && current.selectionEnd === len;
                    if (!isNavSelected) {
                        if (key === 'ArrowLeft' && !atLeftEdge) return;
                        if (key === 'ArrowRight' && !atRightEdge) return;
                    }
                }
                e.preventDefault();
                const rowCells = Array.from(tr.querySelectorAll('[data-nav-col]')).filter(el => !el.disabled);
                const cellPos = rowCells.indexOf(current);
                if (cellPos >= 0) {
                    const nextPos = cellPos + (key === 'ArrowLeft' ? -1 : 1);
                    if (nextPos >= 0 && nextPos < rowCells.length) {
                        target = rowCells[nextPos];
                    }
                }
            }

            if (target) {
                target.focus();
                if (typeof target.scrollIntoView === 'function') {
                    target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                }
                if (target.type === 'number' || target.type === 'text') {
                    target.dataset.navSelect = 'true';
                    if (typeof target.select === 'function') {
                        target.select();
                    }
                }
            }
        });
    }

    function rebuildDataEntryTable() {
        const tbody = elements.dataEntryTableBody;
        if (!tbody) return;
        setupDataEntryExcelNavigation(tbody);
        
        tbody.innerHTML = '';
        
        const query = elements.dataEntrySearch ? elements.dataEntrySearch.value.toLowerCase().trim() : "";
        
        appState.stations.forEach((st, idx) => {
            const chDisplay = formatChainage(st);
            if (query && !chDisplay.toLowerCase().includes(query)) return;
            
            const tr = document.createElement('tr');
            
            // 1. Lock
            const tdLock = document.createElement('td');
            tdLock.style.textAlign = "center";
            const chkLock = document.createElement('input');
            chkLock.type = "checkbox";
            chkLock.dataset.navCol = "0";
            chkLock.checked = st.locked;
            if (idx === 0 || idx === appState.stations.length - 1) {
                chkLock.disabled = true;
            }
            chkLock.onchange = (e) => {
                st.locked = e.target.checked;
                calculateMetrics();
                updateChart();
                rebuildResultTable();
            };
            tdLock.appendChild(chkLock);
            tr.appendChild(tdLock);
            
            // 2. Station No
            const tdNo = document.createElement('td');
            tdNo.style.textAlign = "center";
            tdNo.textContent = idx + 1;
            tr.appendChild(tdNo);
            
            // 3. Chainage
            const tdCh = document.createElement('td');
            tdCh.style.fontWeight = "bold";
            tdCh.textContent = chDisplay;
            tr.appendChild(tdCh);
            
            // 4. Existing Level
            const tdExist = document.createElement('td');
            const inputExist = document.createElement('input');
            inputExist.type = "number";
            inputExist.step = "0.001";
            inputExist.className = "table-input";
            inputExist.dataset.navCol = "1";
            inputExist.value = st.existingLevel !== null ? st.existingLevel.toFixed(3) : "";
            tdExist.appendChild(inputExist);
            tr.appendChild(tdExist);
            
            // 5. Proposed Level (Input)
            const tdProp = document.createElement('td');
            const inputProp = document.createElement('input');
            inputProp.type = "number";
            inputProp.step = "0.001";
            inputProp.className = "table-input";
            inputProp.dataset.navCol = "2";
            inputProp.value = st.proposedLevel !== null ? st.proposedLevel.toFixed(3) : "";
            tdProp.appendChild(inputProp);
            tr.appendChild(tdProp);

            inputExist.onchange = (e) => {
                let val = parseFloat(e.target.value);
                st.existingLevel = isNaN(val) ? null : val;
                e.target.value = st.existingLevel !== null ? st.existingLevel.toFixed(3) : "";
                if (st.proposedLevel === null) {
                    st.proposedLevel = st.existingLevel;
                    inputProp.value = st.proposedLevel !== null ? st.proposedLevel.toFixed(3) : "";
                    if (document.activeElement === inputProp && typeof inputProp.select === 'function') {
                        inputProp.select();
                    }
                }
                calculateMetrics();
                updateGradientUI();
                updateChart();
                rebuildResultTable();
            };

            inputProp.onchange = (e) => {
                let val = parseFloat(e.target.value);
                st.proposedLevel = isNaN(val) ? null : val;
                e.target.value = st.proposedLevel !== null ? st.proposedLevel.toFixed(3) : "";
                
                calculateMetrics();
                updateGradientUI();
                updateChart();
                rebuildResultTable();
            };
            
            // 6. Custom Max Lift
            const tdMaxLift = document.createElement('td');
            const inputMaxLift = document.createElement('input');
            inputMaxLift.type = "number";
            inputMaxLift.className = "table-input";
            inputMaxLift.dataset.navCol = "3";
            inputMaxLift.style.width = "60px";
            inputMaxLift.placeholder = "Global";
            inputMaxLift.value = st.customMaxLift !== null ? st.customMaxLift : "";
            inputMaxLift.onchange = (e) => {
                let val = parseFloat(e.target.value);
                st.customMaxLift = isNaN(val) ? null : val;
                e.target.value = st.customMaxLift !== null ? st.customMaxLift : "";
                calculateMetrics();
                updateChart();
                rebuildResultTable();
            };
            tdMaxLift.appendChild(inputMaxLift);
            tr.appendChild(tdMaxLift);

            // 7. Custom Max Lower
            const tdMaxLower = document.createElement('td');
            const inputMaxLower = document.createElement('input');
            inputMaxLower.type = "number";
            inputMaxLower.className = "table-input";
            inputMaxLower.dataset.navCol = "4";
            inputMaxLower.style.width = "60px";
            inputMaxLower.placeholder = "Global";
            inputMaxLower.value = st.customMaxLower !== null ? st.customMaxLower : "";
            inputMaxLower.onchange = (e) => {
                let val = parseFloat(e.target.value);
                st.customMaxLower = isNaN(val) ? null : val;
                e.target.value = st.customMaxLower !== null ? st.customMaxLower : "";
                calculateMetrics();
                updateChart();
                rebuildResultTable();
            };
            tdMaxLower.appendChild(inputMaxLower);
            tr.appendChild(tdMaxLower);
            
            // 8. Remark
            const tdRemark = document.createElement('td');
            const inputRemark = document.createElement('input');
            inputRemark.type = "text";
            inputRemark.className = "table-input";
            inputRemark.dataset.navCol = "5";
            inputRemark.value = st.remark || "";
            inputRemark.onchange = (e) => {
                st.remark = e.target.value;
            };
            tdRemark.appendChild(inputRemark);
            tr.appendChild(tdRemark);

            tbody.appendChild(tr);
        });
    }

    function rebuildResultTable() {
        const tbody = elements.resultTableBody;
        if (!tbody) return;
        
        tbody.innerHTML = '';
        
        // Determine if any station has post-tamping data
        const hasPostTamping = appState.stations.some(
            st => st.postTampingLevel !== undefined && st.postTampingLevel !== null
        );
        
        // --- Dynamically rebuild thead so headers always match data columns ---
        const tbl = document.getElementById('result-table');
        if (tbl) {
            const oldThead = tbl.querySelector('thead');
            if (oldThead) oldThead.remove();
            const thead = document.createElement('thead');
            thead.innerHTML = `
                <tr>
                    <th rowspan="2" style="width:80px;text-align:center;vertical-align:middle;">No.</th>
                    <th rowspan="2" style="vertical-align:middle;">Chainage</th>
                    <th rowspan="2" style="vertical-align:middle;">Existing Level (m)</th>
                    <th rowspan="2" style="vertical-align:middle;">Proposed Level (m)</th>
                    ${hasPostTamping ? `
                    <th rowspan="2" style="vertical-align:middle;background:rgba(16,185,129,0.15);color:#10b981;">Post Tamp. Level (m)</th>
                    <th rowspan="2" style="vertical-align:middle;background:rgba(16,185,129,0.15);color:#10b981;">Deviation (mm)</th>
                    ` : ''}
                    <th rowspan="2" style="vertical-align:middle;">Lift/Lower (mm)</th>
                    <th colspan="4" style="text-align:center;border-bottom:1px solid var(--border-light);">20m Chord</th>
                    <th colspan="4" style="text-align:center;border-bottom:1px solid var(--border-light);">80m Chord</th>
                </tr>
                <tr>
                    <th style="text-align:center;">Exist. V</th>
                    <th style="text-align:center;">Prop. V</th>
                    <th style="text-align:center;">Exist. SD</th>
                    <th style="text-align:center;">Prop. SD</th>
                    <th style="text-align:center;">Exist. V</th>
                    <th style="text-align:center;">Prop. V</th>
                    <th style="text-align:center;">Exist. SD</th>
                    <th style="text-align:center;">Prop. SD</th>
                </tr>`;
            tbl.insertBefore(thead, tbl.querySelector('tbody'));
        }
        
        const limitV20 = parseFloat(elements.limitV20.value) || 5;
        const limitV80 = parseFloat(elements.limitV80.value) || 40;
        const limitSD20 = parseFloat(elements.limitSD20.value) || 2;
        const limitSD80 = parseFloat(elements.limitSD80.value) || 20;
        
        const query = elements.resultSearch ? elements.resultSearch.value.toLowerCase().trim() : "";

        const N = appState.stations.length;
        const s_start = N > 1 ? appState.stations[1].existingLevel - appState.stations[0].existingLevel : 0;
        const s_end = N > 1 ? appState.stations[N - 1].existingLevel - appState.stations[N - 2].existingLevel : 0;

        const getExtrapProposed = (i) => {
            if (i < 0) return appState.stations[0].proposedLevel + i * s_start;
            if (i >= N) return appState.stations[N - 1].proposedLevel + (i - (N - 1)) * s_end;
            return appState.stations[i].proposedLevel;
        };

        const getExtrapExisting = (i) => {
            if (i < 0) return appState.stations[0].existingLevel + i * s_start;
            if (i >= N) return appState.stations[N - 1].existingLevel + (i - (N - 1)) * s_end;
            return appState.stations[i].existingLevel;
        };
        
        appState.stations.forEach((st, idx) => {
            const chDisplay = formatChainage(st);
            if (query && !chDisplay.toLowerCase().includes(query)) return;
            
            const tr = document.createElement('tr');
            if (st.v20Violated || st.v80Violated || st.sd20Violated || st.sd80Violated || st.liftViolated || st.lowerViolated) {
                tr.className = "row-violated";
            }
            
            // 2. Station No
            const tdNo = document.createElement('td');
            tdNo.style.textAlign = "center";
            tdNo.textContent = idx + 1;
            tr.appendChild(tdNo);
            
            // 3. Chainage
            const tdCh = document.createElement('td');
            tdCh.style.fontWeight = "bold";
            tdCh.textContent = chDisplay;
            tr.appendChild(tdCh);
            
            // 4. Existing Level
            const tdExist = document.createElement('td');
            tdExist.textContent = st.existingLevel !== null ? st.existingLevel.toFixed(3) : "";
            tr.appendChild(tdExist);
            
            // 5. Proposed Level (Input)
            const tdProp = document.createElement('td');
            const inputProp = document.createElement('input');
            inputProp.type = "number";
            inputProp.step = "0.001";
            inputProp.className = "table-input";
            inputProp.value = st.proposedLevel !== null ? st.proposedLevel.toFixed(3) : "";
            inputProp.onchange = (e) => {
                let val = parseFloat(e.target.value);
                st.proposedLevel = isNaN(val) ? null : val;
                
                calculateMetrics();
                updateGradientUI();
                updateChart();
                rebuildResultTable();
                rebuildDataEntryTable();
            };
            tdProp.appendChild(inputProp);
            tr.appendChild(tdProp);

            // 5a & 5b. Post Tamping Level + Deviation — only shown when post-tamping data exists
            if (hasPostTamping) {
                // 5a. Post Tamping Level
                const tdPost = document.createElement('td');
                tdPost.style.background = 'rgba(16,185,129,0.08)';
                tdPost.textContent = st.postTampingLevel !== undefined && st.postTampingLevel !== null
                    ? st.postTampingLevel.toFixed(3) : "";
                tr.appendChild(tdPost);

                // 5b. Deviation (post-tamping vs proposed, in mm)
                const tdDev = document.createElement('td');
                tdDev.style.background = 'rgba(16,185,129,0.08)';
                if (st.postTampingLevel !== undefined && st.postTampingLevel !== null && st.proposedLevel !== null) {
                    const dev = (st.postTampingLevel - st.proposedLevel) * 1000;
                    tdDev.textContent = dev > 0 ? `+${dev.toFixed(0)}` : dev.toFixed(0);
                    if (Math.abs(dev) >= 3) {
                        tdDev.style.color = "#ef4444";
                        tdDev.style.fontWeight = "bold";
                    }
                }
                tr.appendChild(tdDev);
            }
            
            // 6. Lift/Lower
            const tdLift = document.createElement('td');
            const val = st.liftLower;
            if (val > 0.05) {
                tdLift.textContent = "+" + val.toFixed(1);
                tdLift.className = "lift-cell";
            } else if (val < -0.05) {
                tdLift.textContent = val.toFixed(1);
                tdLift.className = "lower-cell";
            } else {
                tdLift.textContent = "0.0";
            }
            tr.appendChild(tdLift);
            
            // Determine k values for chords
            const intervalMeters = parseFloat(elements.interval.value) || 10;
            const k20 = Math.round(10 / intervalMeters);
            const k80 = Math.round(40 / intervalMeters);
            
            // Helper for custom tooltips
            function attachTooltip(el, html) {
                let _ttTimer = null;
                el.addEventListener('mouseenter', () => {
                    _ttTimer = setTimeout(() => {
                        const t = document.getElementById('custom-table-tooltip');
                        t.innerHTML = html;
                        t.classList.add('visible');
                    }, 600);
                });
                el.addEventListener('mousemove', (e) => {
                    const t = document.getElementById('custom-table-tooltip');
                    // Get viewport dimensions
                    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
                    const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
                    
                    let left = e.clientX + 15;
                    let top = e.clientY + 15;
                    
                    if (left + 350 > vw) left = e.clientX - 365;
                    if (top + 200 > vh) top = e.clientY - 215;
                    
                    t.style.left = left + 'px';
                    t.style.top = top + 'px';
                });
                el.addEventListener('mouseleave', () => {
                    clearTimeout(_ttTimer);
                    const t = document.getElementById('custom-table-tooltip');
                    t.classList.remove('visible');
                });
            }

            // 7. Exist V20
            const tdExistV20 = document.createElement('td');
            if (st.existV20 !== null && idx >= k20 && idx < N - k20) {
                tdExistV20.textContent = st.existV20.toFixed(1);
                const isViolated = Math.abs(st.existV20) > limitV20;
                tdExistV20.className = isViolated ? "cell-violated" : "cell-success";
                const pMid = st.existingLevel.toFixed(3);
                const pLeft = getExtrapExisting(idx - k20).toFixed(3);
                const pRight = getExtrapExisting(idx + k20).toFixed(3);
                const chordAvg = ((parseFloat(pLeft) + parseFloat(pRight)) / 2).toFixed(3);
                
                const calcHtml = `
                    <h4>Existing 20m Versine</h4>
                    <div class="calc-step">Formula: E_mid - (E_left + E_right) / 2</div>
                    <div class="calc-step">= ${pMid} - (${pLeft} + ${pRight}) / 2</div>
                    <div class="calc-step">= ${pMid} - ${chordAvg}</div>
                    <div class="calc-result ${isViolated ? 'calc-fail' : ''}">= ${st.existV20.toFixed(3)} mm</div>
                `;
                attachTooltip(tdExistV20, calcHtml);
            } else {
                tdExistV20.textContent = "-";
            }
            tr.appendChild(tdExistV20);

            // 8. Prop V20
            const tdV20 = document.createElement('td');
            if (st.v20 !== null && idx >= k20 && idx < N - k20) {
                tdV20.textContent = st.v20.toFixed(1);
                tdV20.className = st.v20Violated ? "cell-violated" : "cell-success";
                const pMid = st.proposedLevel.toFixed(3);
                const pLeft = getExtrapProposed(idx - k20).toFixed(3);
                const pRight = getExtrapProposed(idx + k20).toFixed(3);
                const chordAvg = ((parseFloat(pLeft) + parseFloat(pRight)) / 2).toFixed(3);
                
                const calcHtml = `
                    <h4>20m Versine</h4>
                    <div class="calc-step">Formula: P_mid - (P_left + P_right) / 2</div>
                    <div class="calc-step">= ${pMid} - (${pLeft} + ${pRight}) / 2</div>
                    <div class="calc-step">= ${pMid} - ${chordAvg}</div>
                    <div class="calc-result ${st.v20Violated ? 'calc-fail' : ''}">= ${st.v20.toFixed(3)} mm</div>
                `;
                attachTooltip(tdV20, calcHtml);
            } else {
                tdV20.textContent = "-";
            }
            tr.appendChild(tdV20);
            
            // 9. Exist SD20
            const tdExistSD20 = document.createElement('td');
            if (st.existSd20 !== null) {
                tdExistSD20.textContent = st.existSd20.toFixed(1);
                const isViolated = st.existSd20 > limitSD20;
                tdExistSD20.className = isViolated ? "cell-violated" : "cell-success";
                attachTooltip(tdExistSD20, buildSdHtml("Existing 20m Standard Deviation", st.existSd20, isViolated, st.existSd20Details, intervalMeters));
            } else {
                tdExistSD20.textContent = "-";
            }
            tr.appendChild(tdExistSD20);

            // 10. Prop SD20
            // Helper for SD
            function buildSdHtml(label, stVal, violated, details, interval) {
                if (!details) return `<h4>${label}</h4><div class="calc-step">Not enough data to calculate SD block details.</div>`;
                const startCh = formatChainage(appState.stations[details.startIdx]);
                const endCh = formatChainage(appState.stations[details.endIdx]);
                
                return `
                    <h4>${label}</h4>
                    <div class="calc-step">Centered Block: ${startCh} to ${endCh}</div>
                    <div class="calc-step">Items in Block (N): ${details.count}</div>
                    <div class="calc-step">Mean (μ): ${details.mean.toFixed(3)} mm</div>
                    <div class="calc-step">Variance (σ²): ${details.variance.toFixed(3)}</div>
                    <div class="calc-step">Equation: &radic;[ &Sigma;(x - μ)&sup2; / N ]</div>
                    <div class="calc-result ${violated ? 'calc-fail' : ''}">SD: ${stVal.toFixed(3)} mm</div>
                `;
            }

            const tdSD20 = document.createElement('td');
            if (st.sd20 !== null) {
                tdSD20.textContent = st.sd20.toFixed(1);
                tdSD20.className = st.sd20Violated ? "cell-violated" : "cell-success";
                attachTooltip(tdSD20, buildSdHtml("20m Standard Deviation", st.sd20, st.sd20Violated, st.sd20Details, intervalMeters));
            } else {
                tdSD20.textContent = "-";
            }
            tr.appendChild(tdSD20);
            
            // 11. Exist V80
            const tdExistV80 = document.createElement('td');
            if (st.existV80 !== null && idx >= k80 && idx < N - k80) {
                tdExistV80.textContent = st.existV80.toFixed(1);
                const isViolated = Math.abs(st.existV80) > limitV80;
                tdExistV80.className = isViolated ? "cell-violated" : "cell-success";
                const pMid = st.existingLevel.toFixed(3);
                const pLeft = getExtrapExisting(idx - k80).toFixed(3);
                const pRight = getExtrapExisting(idx + k80).toFixed(3);
                const chordAvg = ((parseFloat(pLeft) + parseFloat(pRight)) / 2).toFixed(3);
                
                const calcHtml = `
                    <h4>Existing 80m Versine</h4>
                    <div class="calc-step">Formula: E_mid - (E_left + E_right) / 2</div>
                    <div class="calc-step">= ${pMid} - (${pLeft} + ${pRight}) / 2</div>
                    <div class="calc-step">= ${pMid} - ${chordAvg}</div>
                    <div class="calc-result ${isViolated ? 'calc-fail' : ''}">= ${st.existV80.toFixed(3)} mm</div>
                `;
                attachTooltip(tdExistV80, calcHtml);
            } else {
                tdExistV80.textContent = "-";
            }
            tr.appendChild(tdExistV80);

            // 12. Prop V80
            const tdV80 = document.createElement('td');
            if (st.v80 !== null && idx >= k80 && idx < N - k80) {
                tdV80.textContent = st.v80.toFixed(1);
                tdV80.className = st.v80Violated ? "cell-violated" : "cell-success";
                const pMid = st.proposedLevel.toFixed(3);
                const pLeft = getExtrapProposed(idx - k80).toFixed(3);
                const pRight = getExtrapProposed(idx + k80).toFixed(3);
                const chordAvg = ((parseFloat(pLeft) + parseFloat(pRight)) / 2).toFixed(3);
                
                const calcHtml = `
                    <h4>80m Versine</h4>
                    <div class="calc-step">Formula: P_mid - (P_left + P_right) / 2</div>
                    <div class="calc-step">= ${pMid} - (${pLeft} + ${pRight}) / 2</div>
                    <div class="calc-step">= ${pMid} - ${chordAvg}</div>
                    <div class="calc-result ${st.v80Violated ? 'calc-fail' : ''}">= ${st.v80.toFixed(3)} mm</div>
                `;
                attachTooltip(tdV80, calcHtml);
            } else {
                tdV80.textContent = "-";
            }
            tr.appendChild(tdV80);
            
            // 13. Exist SD80
            const tdExistSD80 = document.createElement('td');
            if (st.existSd80 !== null) {
                tdExistSD80.textContent = st.existSd80.toFixed(1);
                const isViolated = st.existSd80 > limitSD80;
                tdExistSD80.className = isViolated ? "cell-violated" : "cell-success";
                attachTooltip(tdExistSD80, buildSdHtml("Existing 80m Standard Deviation", st.existSd80, isViolated, st.existSd80Details, intervalMeters));
            } else {
                tdExistSD80.textContent = "-";
            }
            tr.appendChild(tdExistSD80);

            // 14. Prop SD80
            const tdSD80 = document.createElement('td');
            if (st.sd80 !== null) {
                tdSD80.textContent = st.sd80.toFixed(1);
                tdSD80.className = st.sd80Violated ? "cell-violated" : "cell-success";
                attachTooltip(tdSD80, buildSdHtml("80m Standard Deviation", st.sd80, st.sd80Violated, st.sd80Details, intervalMeters));
            } else {
                tdSD80.textContent = "-";
            }
            tr.appendChild(tdSD80);
            
            tbody.appendChild(tr);
        });
    }

    // --- Excel Report Export (ExcelJS) ---

    async function exportExcel() {
        if (appState.stations.length === 0) {
            showAppAlert("No data available to export!");
            return;
        }
        if (typeof ExcelJS === 'undefined') {
            showAppAlert("ExcelJS library is not loaded.");
            return;
        }

        elements.btnExportExcel.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Exporting...';
        elements.btnExportExcel.disabled = true;

        try {
        const intervalMeters = parseFloat(elements.interval.value) || 10;
        const k20 = Math.round(10 / intervalMeters);
        const k80 = Math.round(40 / intervalMeters);
        const N = appState.stations.length;

        const limitV20 = !isNaN(parseFloat(elements.limitV20.value)) ? parseFloat(elements.limitV20.value) : 5;
        const limitV80 = !isNaN(parseFloat(elements.limitV80.value)) ? parseFloat(elements.limitV80.value) : 40;
        const limitSD20 = !isNaN(parseFloat(elements.limitSD20.value)) ? parseFloat(elements.limitSD20.value) : 2;
        const limitSD80 = !isNaN(parseFloat(elements.limitSD80.value)) ? parseFloat(elements.limitSD80.value) : 20;
        const globalMaxLift = !isNaN(parseFloat(elements.maxLift.value)) ? parseFloat(elements.maxLift.value) : 50;
        const globalMaxLower = !isNaN(parseFloat(elements.maxLower.value)) ? parseFloat(elements.maxLower.value) : 0;

        const hasPostTamping = appState.stations.some(
            st => st.postTampingLevel !== undefined && st.postTampingLevel !== null
        );
        const extrema = computeLiftExtrema(appState.stations);

        let maxV20Val = 0, maxV80Val = 0, maxSD20Val = 0, maxSD80Val = 0;
        let anyViolation = false;
        let anyLiftViol = false, anyLowerViol = false;
        appState.stations.forEach((st, idx) => {
            if (idx >= k20 && idx < N - k20 && st.v20 !== null) maxV20Val = Math.max(maxV20Val, Math.abs(st.v20));
            if (idx >= k80 && idx < N - k80 && st.v80 !== null) maxV80Val = Math.max(maxV80Val, Math.abs(st.v80));
            if (st.sd20 !== null) maxSD20Val = Math.max(maxSD20Val, st.sd20);
            if (st.sd80 !== null) maxSD80Val = Math.max(maxSD80Val, st.sd80);
            if (st.liftViolated) anyLiftViol = true;
            if (st.lowerViolated) anyLowerViol = true;
            if (st.v20Violated || st.v80Violated || st.sd20Violated || st.sd80Violated || st.liftViolated || st.lowerViolated) {
                anyViolation = true;
            }
        });

        const wb = new ExcelJS.Workbook();
        wb.creator = 'TrackLift Pro';
        wb.created = new Date();

        const thinBorder = {
            top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
            left: { style: 'thin', color: { argb: 'FFCBD5E1' } },
            bottom: { style: 'thin', color: { argb: 'FFCBD5E1' } },
            right: { style: 'thin', color: { argb: 'FFCBD5E1' } }
        };
        const outOfLimitFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFEE2E2' } };
        const outOfLimitFont = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFB91C1C' } };
        const maxLiftFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFBBF7D0' } };
        const maxLiftFont = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF065F46' } };
        const maxLowerFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFDE68A' } };
        const maxLowerFont = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF92400E' } };

        // --- Sheet 1: Project Info & Compliance Summary ---
        const wsDetails = wb.addWorksheet('Project Info');
        const bannerRow = wsDetails.addRow(['TrackLift Pro — Level Book & Compliance Report', '', '', '']);
        wsDetails.mergeCells('A1:D1');
        bannerRow.height = 28;
        for (let c = 1; c <= 4; c++) {
            const cell = bannerRow.getCell(c);
            cell.font = { name: 'Calibri', size: 13, bold: true, color: { argb: 'FFFFFFFF' } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
            cell.alignment = { horizontal: 'center', vertical: 'middle' };
        }

        const projHdr = wsDetails.addRow(['PROJECT DETAILS', 'VALUE', '', '']);
        wsDetails.mergeCells('B2:D2');
        projHdr.height = 22;
        for (let c = 1; c <= 4; c++) {
            const cell = projHdr.getCell(c);
            cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF334155' } };
            cell.alignment = { horizontal: c === 1 ? 'left' : 'center', vertical: 'middle' };
            cell.border = thinBorder;
        }

        const projRows = [
            ["Zone", elements.projZone.value || "-"],
            ["Division", elements.projDivision.value || "-"],
            ["PWAY Section", elements.projPway.value || "-"],
            ["Block Section", elements.projBlock.value || "-"],
            ["Line / Track", elements.projLine.value || "-"],
            ["Km From", elements.projKmFrom.value || "-"],
            ["Km To", elements.projKmTo.value || "-"],
            ["Chainage Format", (elements.dataFormat && elements.dataFormat.value === 'station') ? "Station Number" : "Km/m"],
            ["Station Interval (m)", `${intervalMeters} m`]
        ];
        projRows.forEach(([k, v], idx) => {
            const r = wsDetails.addRow([k, v, '', '']);
            const rowNum = r.number;
            wsDetails.mergeCells(`B${rowNum}:D${rowNum}`);
            r.height = 19;
            r.getCell(1).font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF1E293B' } };
            r.getCell(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
            for (let c = 1; c <= 4; c++) {
                const cell = r.getCell(c);
                cell.border = thinBorder;
                if (c >= 2) {
                    cell.font = { name: 'Calibri', size: 10, color: { argb: 'FF0F172A' } };
                    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: idx % 2 === 0 ? 'FFFFFFFF' : 'FFF8FAFC' } };
                }
                cell.alignment = { horizontal: 'left', vertical: 'middle' };
            }
        });

        wsDetails.addRow([]);
        const compHdr = wsDetails.addRow(['COMPLIANCE SUMMARY', 'ACHIEVED', 'LIMIT', 'STATUS / CHAINAGES']);
        compHdr.height = 22;
        compHdr.eachCell((cell) => {
            cell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E293B' } };
            cell.alignment = { horizontal: 'center', vertical: 'middle' };
            cell.border = thinBorder;
        });

        const summaryItems = [
            {
                name: 'Overall Compliance Status',
                achieved: anyViolation ? 'FAIL' : 'PASS',
                limit: '0 Violations',
                note: anyViolation ? 'Review highlighted cells in Level Book' : 'All criteria satisfied',
                violated: anyViolation,
                passStyle: !anyViolation
            },
            {
                name: 'Max Lift Achieved',
                achieved: `+${extrema.maxLift.toFixed(1)} mm`,
                limit: `${globalMaxLift} mm`,
                note: extrema.liftChainages.length ? `At: ${extrema.liftChainages.join(', ')}` : 'None',
                violated: anyLiftViol,
                peakStyle: anyLiftViol ? null : 'lift'
            },
            {
                name: 'Max Lower Achieved',
                achieved: `-${extrema.maxLower.toFixed(1)} mm`,
                limit: `${globalMaxLower} mm`,
                note: extrema.lowerChainages.length ? `At: ${extrema.lowerChainages.join(', ')}` : 'None',
                violated: anyLowerViol,
                peakStyle: anyLowerViol ? null : 'lower'
            },
            {
                name: 'Max 20m Versine',
                achieved: `${maxV20Val.toFixed(1)} mm`,
                limit: `${limitV20} mm`,
                note: maxV20Val > limitV20 ? 'OUT OF LIMIT' : 'Within Limit',
                violated: maxV20Val > limitV20
            },
            {
                name: 'Max 80m Versine',
                achieved: `${maxV80Val.toFixed(1)} mm`,
                limit: `${limitV80} mm`,
                note: maxV80Val > limitV80 ? 'OUT OF LIMIT' : 'Within Limit',
                violated: maxV80Val > limitV80
            },
            {
                name: 'Max 20m Block SD',
                achieved: `${maxSD20Val.toFixed(1)} mm`,
                limit: `${limitSD20} mm`,
                note: maxSD20Val > limitSD20 ? 'OUT OF LIMIT' : 'Within Limit',
                violated: maxSD20Val > limitSD20
            },
            {
                name: 'Max 80m Block SD',
                achieved: `${maxSD80Val.toFixed(1)} mm`,
                limit: `${limitSD80} mm`,
                note: maxSD80Val > limitSD80 ? 'OUT OF LIMIT' : 'Within Limit',
                violated: maxSD80Val > limitSD80
            }
        ];

        summaryItems.forEach((item) => {
            const r = wsDetails.addRow([item.name, item.achieved, item.limit, item.note]);
            r.height = 20;
            r.eachCell((cell, colIdx) => {
                cell.border = thinBorder;
                cell.alignment = { horizontal: colIdx === 1 || colIdx === 4 ? 'left' : 'center', vertical: 'middle' };
                cell.font = { name: 'Calibri', size: 10, bold: colIdx === 1 };
                if (item.violated && (colIdx === 2 || colIdx === 4)) {
                    cell.fill = outOfLimitFill;
                    cell.font = outOfLimitFont;
                } else if (item.passStyle && (colIdx === 2 || colIdx === 4)) {
                    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDCFCE7' } };
                    cell.font = maxLiftFont;
                } else if (item.peakStyle === 'lift' && colIdx === 2 && extrema.maxLift > 0.05) {
                    cell.fill = maxLiftFill;
                    cell.font = maxLiftFont;
                } else if (item.peakStyle === 'lower' && colIdx === 2 && extrema.maxLower > 0.05) {
                    cell.fill = maxLowerFill;
                    cell.font = maxLowerFont;
                }
            });
        });

        wsDetails.addRow([]);
        const legHdr = wsDetails.addRow(['COLOR LEGEND', 'MEANING', '', '']);
        wsDetails.mergeCells(`B${legHdr.number}:D${legHdr.number}`);
        legHdr.height = 20;
        for (let c = 1; c <= 4; c++) {
            const cell = legHdr.getCell(c);
            cell.font = { name: 'Calibri', size: 9.5, bold: true, color: { argb: 'FFFFFFFF' } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF475569' } };
            cell.border = thinBorder;
        }
        [
            ['Max Lift Peak', 'Highest upward track lift value across section', maxLiftFill, maxLiftFont],
            ['Max Lower Peak', 'Highest downward track lowering value across section', maxLowerFill, maxLowerFont],
            ['Out of Limit', 'Value exceeding configured Limit (or > ±3.0 mm post-tamp deviation)', outOfLimitFill, outOfLimitFont]
        ].forEach(([lbl, desc, fill, font]) => {
            const r = wsDetails.addRow([lbl, desc, '', '']);
            wsDetails.mergeCells(`B${r.number}:D${r.number}`);
            r.height = 19;
            r.getCell(1).fill = fill;
            r.getCell(1).font = font;
            r.getCell(1).alignment = { horizontal: 'center', vertical: 'middle' };
            r.getCell(2).font = { name: 'Calibri', size: 9.5 };
            for (let c = 1; c <= 4; c++) r.getCell(c).border = thinBorder;
        });

        wsDetails.columns = [{ width: 28 }, { width: 18 }, { width: 16 }, { width: 42 }];

        // --- Sheet 2: Station Level Book ---
        const wsBook = wb.addWorksheet('Level Book', {
            views: [{ state: 'frozen', ySplit: 2, xSplit: 2 }]
        });

        const colOffset = hasPostTamping ? 2 : 0;
        const colLocked = 5 + colOffset;
        const colLift = 6 + colOffset;
        const colV20Start = 7 + colOffset;
        const colV80Start = 11 + colOffset;
        const colRemark = 15 + colOffset;

        const row1Titles = new Array(colRemark).fill('');
        row1Titles[0] = 'Station No.';
        row1Titles[1] = 'Chainage';
        row1Titles[2] = 'Existing\nLevel (m)';
        row1Titles[3] = 'Proposed\nLevel (m)';
        if (hasPostTamping) {
            row1Titles[4] = 'Post Tamp.\nLevel (m)';
            row1Titles[5] = 'Deviation\n(mm)';
        }
        row1Titles[colLocked - 1] = 'Locked';
        row1Titles[colLift - 1] = 'Lift(+)/Lower(-)\n(mm)';
        row1Titles[colV20Start - 1] = '20m Chord';
        row1Titles[colV80Start - 1] = '80m Chord';
        row1Titles[colRemark - 1] = 'Remark';

        const row2Titles = new Array(colRemark).fill('');
        ['Exist. V\n(mm)', 'Prop. V\n(mm)', 'Exist. SD\n(mm)', 'Prop. SD\n(mm)'].forEach((h, i) => {
            row2Titles[colV20Start - 1 + i] = h;
            row2Titles[colV80Start - 1 + i] = h;
        });

        const hRow1 = wsBook.addRow(row1Titles);
        const hRow2 = wsBook.addRow(row2Titles);
        hRow1.height = 24;
        hRow2.height = 24;

        for (let c = 1; c < colV20Start; c++) {
            wsBook.mergeCells(1, c, 2, c);
        }
        wsBook.mergeCells(1, colV20Start, 1, colV20Start + 3);
        wsBook.mergeCells(1, colV80Start, 1, colV80Start + 3);
        wsBook.mergeCells(1, colRemark, 2, colRemark);

        const groupHeaderFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E293B' } };
        const subHeaderFill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2563EB' } };
        const headerFont = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };

        for (let c = 1; c <= colRemark; c++) {
            const c1 = hRow1.getCell(c);
            c1.fill = groupHeaderFill;
            c1.font = headerFont;
            c1.alignment = { wrapText: true, horizontal: 'center', vertical: 'middle' };
            c1.border = thinBorder;

            const c2 = hRow2.getCell(c);
            const isChordSubCol = (c >= colV20Start && c <= colV80Start + 3);
            c2.fill = isChordSubCol ? subHeaderFill : groupHeaderFill;
            c2.font = headerFont;
            c2.alignment = { wrapText: true, horizontal: 'center', vertical: 'middle' };
            c2.border = thinBorder;
        }

        const applyOutOfLimitStyle = (cell) => {
            cell.fill = outOfLimitFill;
            cell.font = outOfLimitFont;
        };

        appState.stations.forEach((st, idx) => {
            const in20 = idx >= k20 && idx < N - k20;
            const in80 = idx >= k80 && idx < N - k80;
            const devMm = (hasPostTamping && st.postTampingLevel !== undefined && st.postTampingLevel !== null && st.proposedLevel !== null)
                ? (st.postTampingLevel - st.proposedLevel) * 1000
                : null;

            const rowVals = [
                idx + 1,
                formatChainage(st),
                st.existingLevel !== null ? Number(st.existingLevel.toFixed(3)) : null,
                st.proposedLevel !== null ? Number(st.proposedLevel.toFixed(3)) : null
            ];
            if (hasPostTamping) {
                rowVals.push(st.postTampingLevel !== undefined && st.postTampingLevel !== null ? Number(st.postTampingLevel.toFixed(3)) : '-');
                rowVals.push(devMm !== null ? Number(devMm.toFixed(1)) : '-');
            }
            rowVals.push(
                st.locked ? 'TRUE' : 'FALSE',
                Number(st.liftLower.toFixed(1)),
                (st.existV20 !== null && in20) ? Number(st.existV20.toFixed(1)) : '-',
                (st.v20 !== null && in20) ? Number(st.v20.toFixed(1)) : '-',
                st.existSd20 !== null ? Number(st.existSd20.toFixed(1)) : '-',
                st.sd20 !== null ? Number(st.sd20.toFixed(1)) : '-',
                (st.existV80 !== null && in80) ? Number(st.existV80.toFixed(1)) : '-',
                (st.v80 !== null && in80) ? Number(st.v80.toFixed(1)) : '-',
                st.existSd80 !== null ? Number(st.existSd80.toFixed(1)) : '-',
                st.sd80 !== null ? Number(st.sd80.toFixed(1)) : '-',
                st.remark || ''
            );

            const r = wsBook.addRow(rowVals);
            r.height = 19;
            const zebraBg = idx % 2 === 0 ? 'FFFFFFFF' : 'FFF8FAFC';

            r.eachCell({ includeEmpty: true }, (cell, c) => {
                cell.font = { name: 'Calibri', size: 10, color: { argb: 'FF0F172A' } };
                cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: zebraBg } };
                cell.border = thinBorder;
                cell.alignment = { horizontal: c === colRemark ? 'left' : 'center', vertical: 'middle' };

                if (c === 3 || c === 4 || (hasPostTamping && c === 5)) {
                    if (typeof cell.value === 'number') cell.numFmt = '0.000';
                } else if (c === colLift || (hasPostTamping && c === 6)) {
                    if (typeof cell.value === 'number') cell.numFmt = '+0.0;-0.0;0.0';
                } else if (c >= colV20Start && c < colRemark) {
                    if (typeof cell.value === 'number') cell.numFmt = '0.0';
                }
            });

            // Chainage column bold
            r.getCell(2).font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF0F172A' } };

            // Max Lift / Max Lower & Out-of-limit Lift/Lower highlight
            const isMaxLiftRow = extrema.maxLift > 0.05 && st.liftLower > 0 && Math.abs(st.liftLower - extrema.maxLift) < 0.05;
            const isMaxLowerRow = extrema.maxLower > 0.05 && st.liftLower < 0 && Math.abs(-st.liftLower - extrema.maxLower) < 0.05;
            const liftCell = r.getCell(colLift);
            const chCell = r.getCell(2);
            const isLiftViolation = Boolean(st.liftViolated || st.lowerViolated);

            if (isLiftViolation) {
                applyOutOfLimitStyle(liftCell);
                if (isMaxLiftRow) {
                    chCell.fill = maxLiftFill;
                    chCell.font = maxLiftFont;
                } else if (isMaxLowerRow) {
                    chCell.fill = maxLowerFill;
                    chCell.font = maxLowerFont;
                }
            } else if (isMaxLiftRow) {
                liftCell.fill = maxLiftFill;
                liftCell.font = maxLiftFont;
                chCell.fill = maxLiftFill;
                chCell.font = maxLiftFont;
            } else if (isMaxLowerRow) {
                liftCell.fill = maxLowerFill;
                liftCell.font = maxLowerFont;
                chCell.fill = maxLowerFill;
                chCell.font = maxLowerFont;
            } else if (st.liftLower > 0.05) {
                liftCell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF047857' } };
            } else if (st.liftLower < -0.05) {
                liftCell.font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FFDC2626' } };
            }

            if (hasPostTamping && devMm !== null && Math.abs(devMm) > 3.0) {
                applyOutOfLimitStyle(r.getCell(6));
            }

            // Out-of-limit Versine & SD highlighting
            if (st.existV20 !== null && in20 && Math.abs(st.existV20) > limitV20) applyOutOfLimitStyle(r.getCell(colV20Start));
            if (st.v20Violated) applyOutOfLimitStyle(r.getCell(colV20Start + 1));
            if (st.existSd20 !== null && st.existSd20 > limitSD20) applyOutOfLimitStyle(r.getCell(colV20Start + 2));
            if (st.sd20Violated) applyOutOfLimitStyle(r.getCell(colV20Start + 3));

            if (st.existV80 !== null && in80 && Math.abs(st.existV80) > limitV80) applyOutOfLimitStyle(r.getCell(colV80Start));
            if (st.v80Violated) applyOutOfLimitStyle(r.getCell(colV80Start + 1));
            if (st.existSd80 !== null && st.existSd80 > limitSD80) applyOutOfLimitStyle(r.getCell(colV80Start + 2));
            if (st.sd80Violated) applyOutOfLimitStyle(r.getCell(colV80Start + 3));
        });

        const colWidths = [
            { width: 11 }, { width: 14 }, { width: 15 }, { width: 15 }
        ];
        if (hasPostTamping) colWidths.push({ width: 16 }, { width: 14 });
        colWidths.push(
            { width: 9 }, { width: 17 },
            { width: 12 }, { width: 12 }, { width: 12 }, { width: 12 },
            { width: 12 }, { width: 12 }, { width: 12 }, { width: 12 },
            { width: 26 }
        );
        wsBook.columns = colWidths;

        const startSt = appState.stations[0];
        const endSt = appState.stations[appState.stations.length - 1];
        const filename = `LevelBook_Ch${sanitizeFilenamePart(formatInputChainage(startSt))}_to_${sanitizeFilenamePart(formatInputChainage(endSt))}.xlsx`;

        await saveExcelWorkbook(wb, filename);
        showToast("Excel Report exported successfully.");
        } catch (err) {
            console.error("Excel Export Error:", err);
            showAppAlert("Failed to export Excel Report: " + err.message);
        } finally {
            elements.btnExportExcel.innerHTML = '<i class="fa-solid fa-file-excel"></i> Export Excel';
            elements.btnExportExcel.disabled = false;
        }
    }

    // --- PDF Report Export ---

    async function exportPDF() {
        if (appState.stations.length === 0) {
            showAppAlert("No data available to export!");
            return;
        }
        
        elements.btnExportPdf.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Exporting...';
        elements.btnExportPdf.disabled = true;
        
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({ orientation: 'portrait' });
            
            // Cover Page Header
            doc.setFontSize(22);
            doc.setTextColor(30, 41, 59);
            doc.text("Railway Line Vertical Profile Level Book", 14, 20);
            
            doc.setFontSize(10);
            doc.setTextColor(100, 116, 139);
            const now = new Date();
            const dateStr = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            doc.text(`Generated on: ${dateStr}`, 14, 28);
            
            // Project Details Table
            const details = [
                ["Zone", elements.projZone.value || ""],
                ["Division", elements.projDivision.value || ""],
                ["PWAY Section", elements.projPway.value || ""],
                ["Block Section", elements.projBlock.value || ""],
                ["Line/Track", elements.projLine.value || ""],
                ["Km From", elements.projKmFrom.value || ""],
                ["Km To", elements.projKmTo.value || ""]
            ];
            
            doc.autoTable({
                startY: 33,
                head: [['Parameter', 'Project Specifications']],
                body: details,
                theme: 'grid',
                headStyles: { fillColor: [59, 130, 246], fontSize: 10, textColor: 255 },
                styles: { fontSize: 9, cellPadding: 2.5 },
                columnStyles: { 0: { fontStyle: 'bold', width: 45 } }
            });
            
            // Statistics Summary
            let lastY = doc.lastAutoTable.finalY + 10;
            doc.setFontSize(14);
            doc.setTextColor(30, 41, 59);
            doc.text("Summary of Profile Quality", 14, lastY);
            
            let maxLiftVal = 0, maxLowerVal = 0;
            let maxV20Val = 0, maxV80Val = 0;
            let maxSD20Val = 0, maxSD80Val = 0;
            let compliantCount = 0;
            
            appState.stations.forEach(st => {
                if (st.liftLower > maxLiftVal) maxLiftVal = st.liftLower;
                if (st.liftLower < -maxLowerVal) maxLowerVal = -st.liftLower;
                if (st.v20 !== null && Math.abs(st.v20) > maxV20Val) maxV20Val = Math.abs(st.v20);
                if (st.v80 !== null && Math.abs(st.v80) > maxV80Val) maxV80Val = Math.abs(st.v80);
                if (st.sd20 !== null && st.sd20 > maxSD20Val) maxSD20Val = st.sd20;
                if (st.sd80 !== null && st.sd80 > maxSD80Val) maxSD80Val = st.sd80;
                
                const violated = st.v20Violated || st.v80Violated || st.sd20Violated || st.sd80Violated;
                if (!violated) compliantCount++;
            });
            
            const pctCompliant = ((compliantCount / appState.stations.length) * 100).toFixed(1);
            
            const stats = [
                ["Compliance Rate", `${pctCompliant}% (${compliantCount}/${appState.stations.length} stations)`],
                ["Max Track Lift Achieved", `${maxLiftVal.toFixed(1)} mm`],
                ["Max Track Lowering Achieved", `${maxLowerVal.toFixed(1)} mm`],
                ["Max 20m Chord Versine", `${maxV20Val.toFixed(1)} mm (Limit: ${elements.limitV20.value}mm)`],
                ["Max 80m Chord Versine", `${maxV80Val.toFixed(1)} mm (Limit: ${elements.limitV80.value}mm)`],
                ["Max 20m Block SD", `${maxSD20Val.toFixed(1)} mm (Limit: ${elements.limitSD20.value}mm)`],
                ["Max 80m Block SD", `${maxSD80Val.toFixed(1)} mm (Limit: ${elements.limitSD80.value}mm)`]
            ];
            
            doc.autoTable({
                startY: lastY + 4,
                body: stats,
                theme: 'plain',
                styles: { fontSize: 9, cellPadding: 2 },
                columnStyles: { 0: { fontStyle: 'bold', width: 70 } }
            });
            
            // Station-wise detailed levels book
            doc.addPage();
            doc.setFontSize(16);
            doc.text("Station-Wise Detailed Level Book", 14, 18);
            
            const headers = [
                [
                    { content: "No.", rowSpan: 2 },
                    { content: "Chainage", rowSpan: 2 },
                    { content: "Exist. (m)", rowSpan: 2 },
                    { content: "Proposed (m)", rowSpan: 2 },
                    { content: "Lift/Lower\n(mm)", rowSpan: 2 },
                    { content: "20m Chord", colSpan: 4 },
                    { content: "80m Chord", colSpan: 4 },
                    { content: "Remark", rowSpan: 2 }
                ],
                [
                    "Ex.V", "Pr.V", "Ex.SD", "Pr.SD",
                    "Ex.V", "Pr.V", "Ex.SD", "Pr.SD"
                ]
            ];
            
            const intervalMeters = parseFloat(elements.interval.value) || 10;
            const k20 = Math.round(10 / intervalMeters);
            const k80 = Math.round(40 / intervalMeters);
            const N = appState.stations.length;

            const bodyData = appState.stations.map((st, idx) => {
                const liftText = st.liftLower >= 0 ? `+${st.liftLower.toFixed(1)}` : st.liftLower.toFixed(1);
                return [
                    idx + 1,
                    formatChainage(st),
                    st.existingLevel.toFixed(3),
                    st.proposedLevel.toFixed(3),
                    liftText,
                    st.existV20 !== null && idx >= k20 && idx < N - k20 ? st.existV20.toFixed(1) : "-",
                    st.v20 !== null && idx >= k20 && idx < N - k20 ? st.v20.toFixed(1) : "-",
                    st.existSd20 !== null ? st.existSd20.toFixed(1) : "-",
                    st.sd20 !== null ? st.sd20.toFixed(1) : "-",
                    st.existV80 !== null && idx >= k80 && idx < N - k80 ? st.existV80.toFixed(1) : "-",
                    st.v80 !== null && idx >= k80 && idx < N - k80 ? st.v80.toFixed(1) : "-",
                    st.existSd80 !== null ? st.existSd80.toFixed(1) : "-",
                    st.sd80 !== null ? st.sd80.toFixed(1) : "-",
                    st.remark || ""
                ];
            });
            
            const limitV20 = parseFloat(elements.limitV20.value) || 5;
            const limitV80 = parseFloat(elements.limitV80.value) || 40;
            const limitSD20 = parseFloat(elements.limitSD20.value) || 2;
            const limitSD80 = parseFloat(elements.limitSD80.value) || 20;

            doc.autoTable({
                startY: 23,
                head: headers,
                body: bodyData,
                theme: 'grid',
                headStyles: { fillColor: [40, 50, 60], fontSize: 7, textColor: 255, halign: 'center', valign: 'middle' },
                styles: { fontSize: 7, cellPadding: 1.5, halign: 'center', valign: 'middle' },
                columnStyles: {
                    13: { halign: 'left' } // Remark column left aligned
                },
                didParseCell: function (data) {
                    if (data.section === 'body') {
                        const colIdx = data.column.index;
                        const cellText = data.cell.text[0];
                        let isFailed = false;

                        if ((colIdx === 5 || colIdx === 6) && Math.abs(parseFloat(cellText)) > limitV20) isFailed = true;
                        else if ((colIdx === 7 || colIdx === 8) && parseFloat(cellText) > limitSD20) isFailed = true;
                        else if ((colIdx === 9 || colIdx === 10) && Math.abs(parseFloat(cellText)) > limitV80) isFailed = true;
                        else if ((colIdx === 11 || colIdx === 12) && parseFloat(cellText) > limitSD80) isFailed = true;
                        
                        if (isFailed) {
                            data.cell.styles.textColor = [220, 38, 38];
                            data.cell.styles.fontStyle = 'bold';
                        }
                    }
                }
            });
            
            // Save PDF using Electron API dialog
            const pdfBuffer = doc.output('arraybuffer');
            const startSt = appState.stations[0];
            const endSt = appState.stations[appState.stations.length - 1];
            const defaultFilename = `LevelBook_Ch${sanitizeFilenamePart(formatInputChainage(startSt))}_to_${sanitizeFilenamePart(formatInputChainage(endSt))}.pdf`;
            
            if (window.electronAPI && window.electronAPI.savePDF) {
                const res = await window.electronAPI.savePDF(pdfBuffer, defaultFilename);
                if (res.success) {
                    showToast("PDF report saved successfully to: " + res.path);
                } else if (res.error !== "User canceled save") {
                    showAppAlert("Error saving PDF: " + res.error);
                }
            } else {
                doc.save(defaultFilename);
                showToast("PDF report saved.");
            }
            
        } catch (e) {
            console.error("PDF Export Error:", e);
            showAppAlert("Failed to export PDF: " + e.message);
        }
        
        elements.btnExportPdf.innerHTML = '<i class="fa-solid fa-file-pdf"></i> Export PDF Report';
        elements.btnExportPdf.disabled = false;
    }

    function createCubicSpline(x, y) {
        const n = x.length - 1;
        const h = new Float64Array(n);
        for (let i = 0; i < n; i++) h[i] = x[i + 1] - x[i];

        const alpha = new Float64Array(n);
        for (let i = 1; i < n; i++) {
            alpha[i] = (3 / h[i]) * (y[i + 1] - y[i]) - (3 / h[i - 1]) * (y[i] - y[i - 1]);
        }

        const l = new Float64Array(n + 1);
        const mu = new Float64Array(n + 1);
        const z = new Float64Array(n + 1);
        l[0] = 1; mu[0] = 0; z[0] = 0;

        for (let i = 1; i < n; i++) {
            l[i] = 2 * (x[i + 1] - x[i - 1]) - h[i - 1] * mu[i - 1];
            mu[i] = h[i] / l[i];
            z[i] = (alpha[i] - h[i - 1] * z[i - 1]) / l[i];
        }

        l[n] = 1; z[n] = 0;

        const c = new Float64Array(n + 1);
        const b = new Float64Array(n);
        const d = new Float64Array(n);
        c[n] = 0;

        for (let j = n - 1; j >= 0; j--) {
            c[j] = z[j] - mu[j] * c[j + 1];
            b[j] = (y[j + 1] - y[j]) / h[j] - h[j] * (c[j + 1] + 2 * c[j]) / 3;
            d[j] = (c[j + 1] - c[j]) / (3 * h[j]);
        }

        return function evaluate(val) {
            let i = 0;
            while (i < n - 1 && val >= x[i + 1]) i++;
            const dx = val - x[i];
            return y[i] + b[i] * dx + c[i] * dx * dx + d[i] * dx * dx * dx;
        };
    }

    async function exportTampingPDF() {
        if (appState.stations.length === 0) {
            showAppAlert("No data available to export!");
            return;
        }
        
        elements.btnExportTampingPdf.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Exporting...';
        elements.btnExportTampingPdf.disabled = true;
        
        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF({ orientation: 'portrait' });
            
            // Cover Page Header
            doc.setFontSize(22);
            doc.setTextColor(30, 41, 59);
            doc.text("Tamping Operations Export", 14, 20);
            
            doc.setFontSize(10);
            doc.setTextColor(100, 116, 139);
            const now = new Date();
            const dateStr = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            doc.text(`Generated on: ${dateStr}`, 14, 28);
            
            // Build Splines in true physical metre coordinates (handles normal, extra, and short kms seamlessly)
            const intervalMeters = parseFloat(elements.interval.value) || 10;
            const positions = getStationPositionsMeters();
            const proposedLevels = appState.stations.map(st => st.proposedLevel);
            
            const proposedSpline = createCubicSpline(positions, proposedLevels);
            
            // Generate Data
            const headers = [["Chainage", "Final Rail Level (m)", "Lift(+)/Lower(-) (mm)", "Remark"]];
            const bodyData = [];
            
            for (let i = 0; i < appState.stations.length; i++) {
                const st1 = appState.stations[i];
                const liftText1 = st1.liftLower >= 0 ? `+${st1.liftLower.toFixed(0)}` : st1.liftLower.toFixed(0);
                bodyData.push([
                    { content: formatChainage(st1), styles: { fontStyle: 'bold' } },
                    { content: st1.proposedLevel.toFixed(3), styles: { fontStyle: 'bold' } },
                    { content: liftText1, styles: { fontStyle: 'bold' } },
                    { content: st1.remark || "", styles: { fontStyle: 'bold', halign: 'left' } }
                ]);
                
                if (i < appState.stations.length - 1) {
                    const st2 = appState.stations[i + 1];
                    // Interpolate 2 intermediate points (3 segments) using cumulative physical metres
                    const segments = 3;
                    const pos1 = positions[i];
                    const pos2 = positions[i + 1];
                    const stepInfo = getConsecutiveStepInfo(st1, st2, intervalMeters);
                    const p1 = splitEncodedCh(st1.chainage);
                    const p2 = splitEncodedCh(st2.chainage);

                    for (let seg = 1; seg < segments; seg++) {
                        const interpPos = pos1 + (pos2 - pos1) * seg / segments;
                        const interpProp = proposedSpline(interpPos);
                        const interpExist = st1.existingLevel + ((st2.existingLevel - st1.existingLevel) * seg / segments);
                        const interpLift = (interpProp - interpExist) * 1000;
                        const interpLiftText = interpLift >= 0 ? `+${interpLift.toFixed(0)}` : interpLift.toFixed(0);
                        
                        let formattedInterpCh = "";
                        const isStationFormat = (elements.dataFormat && elements.dataFormat.value === 'station') || Boolean(st1.label) || Boolean(st2.label);
                        if (!isStationFormat) {
                            const mOffset = stepInfo.delta * seg / segments;
                            if (p2.k === p1.k) {
                                const mInterp = Math.round(p1.m + mOffset);
                                formattedInterpCh = `${p1.k}/${String(mInterp).padStart(3, '0')}`;
                            } else {
                                const kmLen = stepInfo.kmLen || Math.max(1000, p1.m);
                                const mFromK1 = Math.round(p1.m + mOffset);
                                if (mFromK1 < kmLen) {
                                    formattedInterpCh = `${p1.k}/${String(mFromK1).padStart(3, '0')}`;
                                } else {
                                    const rem = mFromK1 - kmLen;
                                    const kInterp = p1.k + 1 + Math.floor(rem / 1000);
                                    const mRem = rem % 1000;
                                    formattedInterpCh = `${kInterp}/${String(mRem).padStart(3, '0')}`;
                                }
                            }
                        }
                        
                        bodyData.push([
                            formattedInterpCh,
                            interpProp.toFixed(3),
                            interpLiftText,
                            ""
                        ]);
                    }
                }
            }

            doc.autoTable({
                startY: 33,
                head: headers,
                body: bodyData,
                theme: 'grid',
                headStyles: { fillColor: [40, 50, 60], fontSize: 10, textColor: 255, halign: 'center' },
                styles: { fontSize: 9, cellPadding: 2, halign: 'center' },
                columnStyles: {
                    0: { cellWidth: 35 },
                    1: { cellWidth: 35 },
                    2: { cellWidth: 35 },
                    3: { halign: 'left' } // Remaining width goes to Remarks
                }
            });
            
            // Save PDF using Electron API dialog
            const pdfBuffer = doc.output('arraybuffer');
            const startSt = appState.stations[0];
            const endSt = appState.stations[appState.stations.length - 1];
            const defaultFilename = `Tamping_Ch${sanitizeFilenamePart(formatInputChainage(startSt))}_to_${sanitizeFilenamePart(formatInputChainage(endSt))}.pdf`;
            
            if (window.electronAPI && window.electronAPI.savePDF) {
                const res = await window.electronAPI.savePDF(pdfBuffer, defaultFilename);
                if (res.success) {
                    showToast("Tamping PDF saved successfully to: " + res.path);
                } else if (res.error !== "User canceled save") {
                    showAppAlert("Error saving PDF: " + res.error);
                }
            } else {
                doc.save(defaultFilename);
                showToast("Tamping PDF saved.");
            }
            
        } catch (e) {
            console.error("Tamping PDF Export Error:", e);
            showAppAlert("Failed to export Tamping PDF: " + e.message);
        }
        
        elements.btnExportTampingPdf.innerHTML = '<i class="fa-solid fa-file-pdf"></i> Export Tamping PDF';
        elements.btnExportTampingPdf.disabled = false;
    }

    // --- New Features Logic ---
    function saveProject() {
        if (appState.stations.length === 0) {
            showToast("No data to save.", "warning");
            return;
        }
        const projectData = {
            version: APP_VERSION,
            hasSolved: appState.workspace.hasSolved,
            config: {
                dataFormat: elements.dataFormat ? elements.dataFormat.value : 'kmm',
                interval: elements.interval.value,
                maxLift: elements.maxLift.value,
                maxLower: elements.maxLower.value,
                limitV20: elements.limitV20.value,
                limitV80: elements.limitV80.value,
                limitSD20: elements.limitSD20.value,
                limitSD80: elements.limitSD80.value,
                smoothWeight: elements.optSmoothWeight.value
            },
            stations: appState.stations
        };
        const jsonString = JSON.stringify(projectData);
        const blob = new Blob([jsonString], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = "tracklift_project.tlp";
        anchor.click();
        showToast("Project saved successfully.", "success");
    }

    function loadProject(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(evt) {
            try {
                const projectData = JSON.parse(evt.target.result);
                if (projectData.config) {
                    if (elements.dataFormat) {
                        elements.dataFormat.value = projectData.config.dataFormat || 'kmm';
                        updateChainageFormatLabels();
                    }
                    elements.interval.value = projectData.config.interval || 10;
                    elements.maxLift.value = projectData.config.maxLift || 50;
                    elements.maxLower.value = projectData.config.maxLower || 0;
                    elements.limitV20.value = projectData.config.limitV20 || 5;
                    elements.limitV80.value = projectData.config.limitV80 || 40;
                    elements.limitSD20.value = projectData.config.limitSD20 || 2;
                    elements.limitSD80.value = projectData.config.limitSD80 || 20;
                    elements.optSmoothWeight.value = projectData.config.smoothWeight || 10;
                }
                appState.stations = projectData.stations || [];
                resetGradientSelection();
                populateGradientSelectors(false);
                if (appState.stations.length > 0) {
                    elements.startChainage.value = formatInputChainage(appState.stations[0]);
                    elements.endChainage.value = formatInputChainage(appState.stations[appState.stations.length - 1]);
                    appState.zoomCenter = Math.floor((appState.stations.length - 1) / 2);
                    appState.yCenterOffset = 0;
                    if (elements.zoomHorizontalSlider) elements.zoomHorizontalSlider.value = "1";
                    if (elements.zoomHorizontalLiftSlider) elements.zoomHorizontalLiftSlider.value = "1";
                    calculateMetrics();
                } else {
                    updateDashboard();
                }
                rebuildDataEntryTable();
                rebuildResultTable();

                const hasData = appState.stations.length > 0;
                const hasSolved = projectData.hasSolved !== undefined
                    ? Boolean(projectData.hasSolved)
                    : (hasData && appState.stations[0].proposedLevel !== null);

                appState.workspace.hasData = hasData;
                appState.workspace.hasSolved = hasSolved;

                if (hasSolved) {
                    switchWorkspaceTab('tab-profile');
                } else if (hasData) {
                    switchWorkspaceTab('tab-data');
                } else {
                    switchWorkspaceTab('tab-setup');
                }
                showToast("Project loaded successfully.", "success");
            } catch (err) {
                console.error(err);
                showToast("Failed to load project: " + err.message, "error");
            }
        };
        reader.readAsText(file);
        elements.projectUpload.value = '';
    }

    function handlePostTampingImport(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (evt) {
            const data = new Uint8Array(evt.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            let sheetName = workbook.SheetNames[0];
            let sheet = workbook.Sheets[sheetName];
            let rawData = XLSX.utils.sheet_to_json(sheet, { header: 1 });
            
            if (rawData.length < 2) return showToast("File is empty or invalid.", "error");
            
            let headers = rawData[0].map(h => (h || '').toString().toLowerCase().trim());
            let chainageKeyIdx = headers.findIndex(h => h.includes('chainage') || h.includes('station') || h.includes('ch'));
            let levelKeyIdx = headers.findIndex(h => h.includes('level') || h.includes('post'));
            
            if (chainageKeyIdx === -1 || levelKeyIdx === -1) {
                return showToast("Could not identify Chainage/Station and Level columns.", "error");
            }

            let importCount = 0;
            for (let i = 1; i < rawData.length; i++) {
                const row = rawData[i];
                if (!row || row.length === 0) continue;
                
                let chVal = row[chainageKeyIdx];
                let lvlStr = row[levelKeyIdx];
                if (chVal === undefined || chVal === null || String(chVal).trim() === '') continue;

                const chStr = String(chVal).trim();
                const chLower = chStr.toLowerCase();
                let lvl = parseFloat(lvlStr);

                if (!isNaN(lvl)) {
                    let st = appState.stations.find(s =>
                        (s.label && s.label.trim().toLowerCase() === chLower) ||
                        formatChainage(s).trim().toLowerCase() === chLower
                    );
                    if (!st) {
                        let ch = parseUserChainage(chStr);
                        if (!isNaN(ch)) {
                            st = appState.stations.find(s => !s.label && Math.abs(s.chainage - ch) < 1e-5);
                        }
                    }
                    if (st) {
                        st.postTampingLevel = lvl;
                        importCount++;
                    }
                }
            }
            
            if (importCount > 0) {
                showToast(`Imported ${importCount} post-tamping readings.`, "success");
                populateGradientSelectors(true);
                rebuildDataEntryTable();
                if (appState.workspace.hasSolved) rebuildResultTable();
                if (appState.workspace.hasData) updateChart();
            } else {
                showToast("No matching chainages found for post-tamping data.", "warning");
            }
        };
        reader.readAsArrayBuffer(file);
        elements.postTampingUpload.value = '';
    }


});
