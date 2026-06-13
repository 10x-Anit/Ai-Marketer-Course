// ===== AI Native Growth Consultant - Command Center =====
// Live class tracking, progress, and sharing logic.
// 8 classes across 4 weeks, built on app.10x.in, handle MCP, OpenAnalyst,
// and the AI-Marketer-Skill.

// ===== VIDEO/REPLAY URLS CONFIG =====
// Replace "#" with class replay URLs when ready. Keys: "c1".."c8".
const VIDEO_URLS = {
    "c1": "#", "c2": "#",
    "c3": "#", "c4": "#",
    "c5": "#", "c6": "#",
    "c7": "#", "c8": "#"
};

// ===== COURSE DATA =====
const COURSE = {
    weeks: [
        {
            num: 1, theme: "Ecosystem & Diagnosis", project: "Machine and Mission Ready",
            sessions: [
                {
                    id: "c1", num: 1, type: "Class 1", label: "ORIENT", badge: "watch",
                    title: "The AI Native Growth Operating System",
                    subtitle: "Understand the 10x ecosystem and choose your capstone business",
                    items: [
                        { type: "concept", text: "Explain the shift from AI prompt user to AI Native Growth Consultant who builds repeatable growth systems." },
                        { type: "platform", text: "Map the ecosystem: 10x.in, app.10x.in, {handle}.mcp.10x.in, OpenAnalyst, AI-Marketer-Skill, marketplace, and community." },
                        { type: "skill", text: "Run /setup and /ai-marketer \"scope a growth system for <brand>\" to create the first operating map." },
                        { type: "ship", text: "Choose the brand, niche, or sample business you will build for and write your one-page capstone mission." }
                    ]
                },
                {
                    id: "c2", num: 2, type: "Class 2", label: "DIAGNOSE", badge: "build",
                    title: "Platform Setup, Handle MCP, and Growth Diagnosis",
                    subtitle: "Wire the workbench and diagnose the first growth opportunity",
                    items: [
                        { type: "concept", text: "Teach why AI needs context, permissions, data, and human approval before it can operate growth work." },
                        { type: "platform", text: "Set up or document access to app.10x.in, the learner handle, handle MCP, and OpenAnalyst/advisory mode." },
                        { type: "skill", text: "Use /connect-handle where available, then run /research, /strategy, or /funnel to diagnose the current growth system." },
                        { type: "ship", text: "Create the current-state growth map and define the specific problem your capstone system will solve." }
                    ]
                }
            ]
        },
        {
            num: 2, theme: "Strategy & Messaging", project: "Strategy and Message Ready",
            sessions: [
                {
                    id: "c3", num: 3, type: "Class 3", label: "DESIGN", badge: "watch",
                    title: "Market, ICP, Offer, and Positioning",
                    subtitle: "Turn a business problem into a clear buyer, trigger, and offer",
                    items: [
                        { type: "concept", text: "Teach ICP, urgency, budget, buying trigger, positioning, and why weak strategy creates weak AI output." },
                        { type: "platform", text: "Use OpenAnalyst and the 10x workspace to connect market diagnosis to real platform assets." },
                        { type: "skill", text: "Run /research audience, /research competitors, /research pricing, /strategy positioning, /strategy gtm, and /brand." },
                        { type: "ship", text: "Ship the ICP, competitor snapshot, positioning statement, offer statement, and brand voice guide." }
                    ]
                },
                {
                    id: "c4", num: 4, type: "Class 4", label: "DESIGN", badge: "build",
                    title: "Campaign Message System and First Assets",
                    subtitle: "Turn one offer into page, email, ad, content, and social assets",
                    items: [
                        { type: "concept", text: "Teach hook, problem, mechanism, proof, CTA, campaign architecture, and human approval points." },
                        { type: "platform", text: "Connect the message system to future Pages, Links, Targeting, Advertising, and marketplace proof." },
                        { type: "skill", text: "Run /campaign, /copy, /email, /content, /social, /ads, and /write with the relevant templates." },
                        { type: "ship", text: "Create the campaign plan, core message map, email/outreach sequence, and 3-5 asset variations." }
                    ]
                }
            ]
        },
        {
            num: 3, theme: "Deploy & Measure", project: "System Deployed and Measurable",
            sessions: [
                {
                    id: "c5", num: 5, type: "Class 5", label: "DEPLOY", badge: "watch",
                    title: "Pages, Links, and Distribution",
                    subtitle: "Publish the campaign home and create the tracked distribution system",
                    items: [
                        { type: "concept", text: "Teach landing pages, conversion assets, link routing, UTM thinking, and distribution channels." },
                        { type: "platform", text: "Use 10x Pages for the campaign home and 10x Links for branded/tracked distribution." },
                        { type: "skill", text: "Use /campaign, /copy, /content, /ai-marketer, and OpenAnalyst design workflows where useful." },
                        { type: "ship", text: "Publish or prepare the campaign page, link plan, tracked links, and distribution checklist." }
                    ]
                },
                {
                    id: "c6", num: 6, type: "Class 6", label: "OPTIMIZE", badge: "build",
                    title: "Analytics, Targeting, and Optimization Loop",
                    subtitle: "Measure behavior, find bottlenecks, and create the next-action queue",
                    items: [
                        { type: "concept", text: "Teach clicks vs conversions, funnel drop-off, audience segments, personalization, and reporting as decision-making." },
                        { type: "platform", text: "Use Analytics, Targeting, Advertising, and OpenAnalyst reporting to read performance and plan improvements." },
                        { type: "skill", text: "Run /track, /status, /report, /visualize, /data, /analyse, /ads, and /funnel." },
                        { type: "ship", text: "Create the measurement plan, analytics report draft, funnel audit, optimization backlog, and next-action queue." }
                    ]
                }
            ]
        },
        {
            num: 4, theme: "Package & Sell", project: "Growth System Packaged and Sellable",
            sessions: [
                {
                    id: "c7", num: 7, type: "Class 7", label: "PACKAGE", badge: "watch",
                    title: "Package the System for Marketplace and Community",
                    subtitle: "Turn the course project into a reusable ecosystem contribution",
                    items: [
                        { type: "concept", text: "Teach reusable assets, marketplace thinking, documentation, proof, quality gates, and community contribution." },
                        { type: "platform", text: "Connect the asset to marketplace/community, Pages for proof, Links for sharing, and Commerce if the asset is paid or gated." },
                        { type: "skill", text: "Run /community, /write, /report, /visualize, and /ai-marketer to document and explain the system." },
                        { type: "ship", text: "Create the marketplace asset draft, setup instructions, demo/proof outline, compatibility tags, and quality checklist." }
                    ]
                },
                {
                    id: "c8", num: 8, type: "Class 8", label: "DELIVER", badge: "build",
                    title: "Consulting Offer, Demo Day, and Sales Readiness",
                    subtitle: "Show proof, explain the system, and package the offer",
                    items: [
                        { type: "concept", text: "Teach proof of work, offer packaging, demo flow, value framing, objections, and selling outcomes instead of tools." },
                        { type: "platform", text: "Use Pages for portfolio/proof, Links for sharing, Analytics/Reports for proof, and community/marketplace for credibility." },
                        { type: "skill", text: "Run /strategy, /copy, /write, /report, /visualize, and /ai-marketer to prepare the final pitch." },
                        { type: "ship", text: "Deliver the consulting offer one-pager, demo flow, case study, capstone presentation, and marketplace-ready asset." }
                    ]
                }
            ]
        }
    ]
};

const TOTAL_ITEMS = COURSE.weeks.reduce((total, week) => {
    return total + week.sessions.reduce((weekTotal, session) => weekTotal + session.items.length, 0);
}, 0);

// ===== STORAGE =====
const STORAGE_KEY = "10x_ai_native_growth_consultant_progress_v2";
if (new URLSearchParams(window.location.search).has("resetProgress")) {
    localStorage.removeItem(STORAGE_KEY);
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete("resetProgress");
    window.history.replaceState({}, document.title, cleanUrl.toString());
}

function getWeekTotal(weekNum) {
    const week = COURSE.weeks[weekNum - 1];
    return week.sessions.reduce((total, session) => total + session.items.length, 0);
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { name: "", checks: {}, startDate: null };
}

function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
    if (state.name) {
        showApp();
    } else {
        showOnboarding();
    }
});

// ===== ONBOARDING =====
function showOnboarding() {
    const modal = document.getElementById("onboarding-modal");
    const input = document.getElementById("user-name-input");
    const btn = document.getElementById("start-btn");
    modal.classList.remove("hidden");
    document.getElementById("app").classList.add("hidden");

    input.addEventListener("input", () => {
        btn.disabled = input.value.trim().length === 0;
    });
    btn.addEventListener("click", () => {
        const name = input.value.trim();
        if (!name) return;
        state.name = name;
        state.startDate = state.startDate || new Date().toISOString().slice(0, 10);
        saveState(state);
        modal.classList.add("hidden");
        showApp();
    });
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !btn.disabled) btn.click();
    });
}

// ===== MAIN APP =====
function showApp() {
    document.getElementById("onboarding-modal").classList.add("hidden");
    const app = document.getElementById("app");
    app.classList.remove("hidden");
    document.getElementById("header-name").textContent = state.name;

    document.getElementById("edit-name-btn").onclick = () => {
        const newName = prompt("Enter your name:", state.name);
        if (newName && newName.trim()) {
            state.name = newName.trim();
            saveState(state);
            document.getElementById("header-name").textContent = state.name;
        }
    };

    document.querySelectorAll(".week-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".week-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderWeek(parseInt(tab.dataset.week));
        });
    });

    renderWeek(1);
    updateOverallProgress();
    setupModals();
}

// ===== RENDER WEEK =====
function renderWeek(weekNum) {
    const week = COURSE.weeks[weekNum - 1];
    const container = document.getElementById("week-content");

    const weekCompleted = getWeekCompleted(weekNum);
    const weekTotal = getWeekTotal(weekNum);
    const weekPct = Math.round((weekCompleted / weekTotal) * 100);
    const circumference = 2 * Math.PI * 25;
    const offset = circumference - (weekPct / 100) * circumference;

    const weekColors = { 1: "var(--w1-from)", 2: "var(--w2-from)", 3: "var(--w3-from)", 4: "var(--w4-from)" };

    container.innerHTML = `
        <div class="week-panel">
            <div class="week-header" data-week="${weekNum}">
                <div class="week-header-text">
                    <h2>Week ${weekNum}: ${escapeHtml(week.theme)}</h2>
                    <p>Milestone: ${escapeHtml(week.project)} &mdash; ${weekCompleted}/${weekTotal} items</p>
                </div>
                <div class="week-progress-ring">
                    <svg width="60" height="60">
                        <circle class="ring-bg" cx="30" cy="30" r="25"/>
                        <circle class="ring-fill" cx="30" cy="30" r="25"
                            stroke="${weekColors[weekNum]}"
                            stroke-dasharray="${circumference}"
                            stroke-dashoffset="${offset}"/>
                    </svg>
                    <div class="ring-text">${weekPct}%</div>
                </div>
            </div>
            <div class="day-cards">
                ${week.sessions.map(session => renderSessionCard(session, weekNum)).join("")}
            </div>
        </div>
    `;

    // Attach events
    container.querySelectorAll(".day-card-header").forEach(header => {
        header.addEventListener("click", () => {
            header.parentElement.classList.toggle("expanded");
        });
    });

    container.querySelectorAll(".checklist-item").forEach(item => {
        item.addEventListener("click", () => {
            const key = item.dataset.key;
            if (state.checks[key]) {
                delete state.checks[key];
                item.classList.remove("checked");
            } else {
                state.checks[key] = new Date().toISOString();
                item.classList.add("checked");
            }
            saveState(state);
            updateSessionStatus(item.closest(".day-card"));
            updateOverallProgress();
            // Update week ring
            const wc2 = getWeekCompleted(weekNum);
            const wp2 = Math.round((wc2 / weekTotal) * 100);
            const off2 = circumference - (wp2 / 100) * circumference;
            const ringFill = container.querySelector(".ring-fill");
            const ringText = container.querySelector(".ring-text");
            const headerP = container.querySelector(".week-header-text p");
            if (ringFill) ringFill.setAttribute("stroke-dashoffset", off2);
            if (ringText) ringText.textContent = wp2 + "%";
            if (headerP) headerP.textContent = `Milestone: ${week.project} - ${wc2}/${weekTotal} items`;
        });
    });

    container.querySelectorAll(".share-day-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            openShareModal(btn.dataset.session);
        });
    });

    container.querySelectorAll(".video-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            openVideoModal(btn.dataset.session);
        });
    });
}

function renderSessionCard(session, weekNum) {
    const checkedCount = session.items.filter((_, i) => state.checks[`${session.id}_${i}`]).length;
    const sessionTotal = session.items.length;
    const isDone = checkedCount === sessionTotal;
    const status = isDone ? "done" : checkedCount > 0 ? "in-progress" : "todo";
    const statusText = isDone ? "Complete" : checkedCount > 0 ? `${checkedCount}/${sessionTotal}` : "To Do";
    const dayNum = session.num || "";
    const labelClass = session.badge || "build";

    return `
        <div class="day-card ${isDone ? "completed" : ""}" data-session="${session.id}">
            <div class="day-card-header">
                <div class="day-title-area">
                    <div class="day-number" data-week="${weekNum}">${dayNum}</div>
                    <div>
                        <div class="day-title">${escapeHtml(session.type)}: ${escapeHtml(session.title)}</div>
                        <div class="day-subtitle">${escapeHtml(session.subtitle)}</div>
                    </div>
                </div>
                <div class="day-header-right">
                    <span class="session-type-badge ${escapeHtml(labelClass)}">${escapeHtml(session.label)}</span>
                    <span class="day-status ${status}">${statusText}</span>
                    <span class="expand-icon">&#9662;</span>
                </div>
            </div>
            <div class="day-card-body">
                <ul class="checklist">
                    ${session.items.map((item, i) => {
                        const key = `${session.id}_${i}`;
                        const checked = state.checks[key] ? "checked" : "";
                        return `
                            <li class="checklist-item ${checked}" data-key="${key}">
                                <div class="check-box"></div>
                                <div>
                                    <div class="check-label ${escapeHtml(item.type)}">${escapeHtml(item.type)}</div>
                                    <div class="check-text">${escapeHtml(item.text)}</div>
                                </div>
                            </li>`;
                    }).join("")}
                </ul>
                <div class="day-card-footer">
                    <button class="btn-secondary btn-sm video-btn" data-session="${session.id}">Watch Replay</button>
                    <button class="btn-secondary btn-sm share-day-btn" data-session="${session.id}">Share Progress</button>
                </div>
            </div>
        </div>`;
}

function updateSessionStatus(card) {
    const sessionId = card.dataset.session;
    const items = card.querySelectorAll(".checklist-item");
    let checked = 0;
    items.forEach(i => { if (i.classList.contains("checked")) checked++; });
    const { session } = findSession(sessionId);
    const sessionTotal = session.items.length;
    const isDone = checked === sessionTotal;
    const status = card.querySelector(".day-status");
    card.classList.toggle("completed", isDone);
    status.className = "day-status " + (isDone ? "done" : checked > 0 ? "in-progress" : "todo");
    status.textContent = isDone ? "Complete" : checked > 0 ? `${checked}/${sessionTotal}` : "To Do";
}

// ===== PROGRESS =====
function getWeekCompleted(weekNum) {
    const week = COURSE.weeks[weekNum - 1];
    let count = 0;
    week.sessions.forEach(session => {
        session.items.forEach((_, i) => {
            if (state.checks[`${session.id}_${i}`]) count++;
        });
    });
    return count;
}

function updateOverallProgress() {
    let total = 0;
    let sessionsComplete = 0;
    let projectsDone = 0;

    COURSE.weeks.forEach(week => {
        let weekSessionsDone = 0;
        week.sessions.forEach(session => {
            let sessionDone = 0;
            session.items.forEach((_, i) => {
                if (state.checks[`${session.id}_${i}`]) { total++; sessionDone++; }
            });
            if (sessionDone === session.items.length) { sessionsComplete++; weekSessionsDone++; }
        });
        if (weekSessionsDone === week.sessions.length) projectsDone++;
    });

    const pct = Math.round((total / TOTAL_ITEMS) * 100);
    document.getElementById("total-completed").textContent = total;
    document.getElementById("total-remaining").textContent = TOTAL_ITEMS - total;
    document.getElementById("sessions-done").textContent = sessionsComplete;
    document.getElementById("projects-done").textContent = projectsDone;
    document.getElementById("overall-bar").style.width = pct + "%";
    document.getElementById("overall-pct").textContent = pct + "%";

    // Completion
    const banner = document.getElementById("completion-banner");
    if (total === TOTAL_ITEMS) {
        banner.classList.remove("hidden");
    } else {
        banner.classList.add("hidden");
    }

    // Tab badges
    document.querySelectorAll(".week-tab").forEach(tab => {
        const wn = parseInt(tab.dataset.week);
        const wc = getWeekCompleted(wn);
        const themeSp = tab.querySelector(".tab-theme");
        if (wc === getWeekTotal(wn)) {
            themeSp.textContent = COURSE.weeks[wn - 1].theme + " \u2714";
        } else {
            themeSp.textContent = COURSE.weeks[wn - 1].theme;
        }
    });
}

// ===== MODALS =====
function setupModals() {
    document.getElementById("close-share").onclick = () => document.getElementById("share-modal").classList.add("hidden");
    document.getElementById("share-modal").onclick = (e) => { if (e.target.id === "share-modal") e.target.classList.add("hidden"); };

    function closeVideoModal() {
        const area = document.getElementById("video-embed-area");
        const video = area.querySelector("video");
        if (video) video.pause();
        document.getElementById("video-modal").classList.add("hidden");
        setTimeout(() => { area.innerHTML = ""; }, 300);
    }
    document.getElementById("close-video").onclick = closeVideoModal;
    document.getElementById("video-modal").onclick = (e) => {
        if (e.target.id === "video-modal") closeVideoModal();
    };

    document.getElementById("close-certificate").onclick = () => document.getElementById("certificate-modal").classList.add("hidden");
    document.getElementById("certificate-modal").onclick = (e) => { if (e.target.id === "certificate-modal") e.target.classList.add("hidden"); };

    document.getElementById("view-certificate").onclick = openCertificateModal;

    document.getElementById("download-card").onclick = () => downloadElement("share-card-container");
    document.getElementById("download-certificate").onclick = () => downloadElement("certificate-container");

    document.getElementById("share-linkedin").onclick = () => shareLinkedIn("session");
    document.getElementById("cert-share-linkedin").onclick = () => shareLinkedIn("cert");
}

// ===== SHARE CARD =====
function openShareModal(sessionId) {
    const { week, session } = findSession(sessionId);
    const weekNum = week.num;
    const checkedCount = session.items.filter((_, i) => state.checks[`${sessionId}_${i}`]).length;
    const overallDone = Object.keys(state.checks).length;
    const overallPct = Math.round((overallDone / TOTAL_ITEMS) * 100);

    const container = document.getElementById("share-card-container");
    container.innerHTML = `
        <div class="share-card" data-week="${weekNum}">
            <div class="share-card-header">
                <div class="share-card-brand">10x</div>
                <div class="share-card-day">
                    <div class="day-num">M${weekNum}</div>
                    <div class="day-label">${session.label}</div>
                </div>
            </div>
            <h3>${escapeHtml(session.title)}</h3>
            <div class="subtitle">${escapeHtml(session.subtitle)}</div>
            <div class="share-card-checks">
                ${session.items.map((item, i) => {
                    const done = !!state.checks[`${sessionId}_${i}`];
                    return `<div class="share-check">
                        <div class="share-check-icon ${done ? "done" : "pending"}">${done ? "\u2713" : ""}</div>
                        <span>${escapeHtml(item.type.toUpperCase())}: ${escapeHtml(item.text.length > 55 ? item.text.slice(0, 52) + "..." : item.text)}</span>
                    </div>`;
                }).join("")}
            </div>
            <div class="share-card-footer">
                <div class="share-card-user">${escapeHtml(state.name)}</div>
                <div class="share-card-progress">
                    <div class="pct">${overallPct}%</div>
                    <div class="label">OVERALL</div>
                </div>
            </div>
            <div class="share-card-url">AI Native Growth Consultant by 10x.in</div>
        </div>`;

    document.getElementById("share-modal").classList.remove("hidden");
}

function findSession(sessionId) {
    for (const week of COURSE.weeks) {
        for (const session of week.sessions) {
            if (session.id === sessionId) return { week, session };
        }
    }
    return { week: COURSE.weeks[0], session: COURSE.weeks[0].sessions[0] };
}

// ===== VIDEO MODAL =====
function openVideoModal(sessionId) {
    const url = VIDEO_URLS[sessionId];
    const { week, session } = findSession(sessionId);
    const area = document.getElementById("video-embed-area");

    const videoHeader = `
        <div class="video-header">
            <div class="video-day-badge" data-week="${week.num}">Week ${week.num} &middot; ${escapeHtml(session.type)}</div>
            <div class="video-title-area">
                <div class="video-day-title">${escapeHtml(session.title)}</div>
                <div class="video-day-subtitle">${escapeHtml(session.subtitle)}</div>
            </div>
        </div>`;

    if (url && url !== "#") {
        if (url.includes("youtube.com") || url.includes("youtu.be")) {
            const id = url.includes("youtu.be") ? url.split("/").pop().split("?")[0] : new URL(url).searchParams.get("v");
            area.innerHTML = videoHeader + `
                <div class="video-player-wrap">
                    <iframe src="https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowfullscreen></iframe>
                </div>`;
        } else if (url.includes("vimeo.com")) {
            const id = url.split("/").pop().split("?")[0];
            area.innerHTML = videoHeader + `
                <div class="video-player-wrap">
                    <iframe src="https://player.vimeo.com/video/${id}?badge=0&autopause=0&player_id=0&app_id=58479&byline=0&title=0&portrait=0"
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                        allowfullscreen></iframe>
                </div>`;
        } else if (url.includes("wistia")) {
            const match = url.match(/medias\/([a-zA-Z0-9]+)/);
            const wistiaId = match ? match[1] : url.split("/").pop();
            area.innerHTML = videoHeader + `
                <div class="video-player-wrap">
                    <iframe src="https://fast.wistia.net/embed/iframe/${wistiaId}?seo=true&videoFoam=false"
                        allow="autoplay; fullscreen" allowfullscreen></iframe>
                </div>`;
        } else if (url.match(/\.(mp4|webm|ogg|mov)(\?|$)/i)) {
            area.innerHTML = videoHeader + buildCustomPlayer(url, sessionId);
        } else {
            area.innerHTML = videoHeader + `
                <div class="video-player-wrap">
                    <iframe src="${url}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                        allowfullscreen></iframe>
                </div>`;
        }
    } else {
        area.innerHTML = videoHeader + `
            <div class="video-coming-soon">
                <div class="coming-soon-icon">&#9654;</div>
                <p class="coming-soon-text">Replay Coming Soon</p>
                <p class="coming-soon-sub">This live session replay is being processed.<br>Check back soon or contact your instructor.</p>
            </div>`;
    }

    document.getElementById("video-modal").classList.remove("hidden");

    const videoEl = area.querySelector("video");
    if (videoEl) initCustomPlayer(videoEl, sessionId);
}

// ===== CUSTOM HTML5 VIDEO PLAYER (Vimeo-style) =====
function buildCustomPlayer(url, sessionId) {
    return `
        <div class="vp-container" id="vp-${sessionId}">
            <video class="vp-video" preload="metadata" playsinline>
                <source src="${url}">
                Your browser does not support video playback.
            </video>
            <div class="vp-play-overlay">
                <div class="vp-play-big">&#9654;</div>
            </div>
            <div class="vp-controls">
                <button class="vp-btn vp-play-btn" title="Play/Pause">
                    <span class="vp-icon-play">&#9654;</span>
                    <span class="vp-icon-pause hidden">&#10074;&#10074;</span>
                </button>
                <div class="vp-progress-wrap">
                    <div class="vp-progress-bar">
                        <div class="vp-progress-buffered"></div>
                        <div class="vp-progress-played"></div>
                        <div class="vp-progress-thumb"></div>
                    </div>
                    <div class="vp-progress-tooltip">0:00</div>
                </div>
                <div class="vp-time">
                    <span class="vp-current">0:00</span>
                    <span class="vp-separator">/</span>
                    <span class="vp-duration">0:00</span>
                </div>
                <div class="vp-volume-wrap">
                    <button class="vp-btn vp-mute-btn" title="Mute/Unmute">
                        <span class="vp-icon-vol">&#128266;</span>
                        <span class="vp-icon-muted hidden">&#128264;</span>
                    </button>
                    <div class="vp-volume-slider-wrap">
                        <input type="range" class="vp-volume-slider" min="0" max="1" step="0.05" value="1">
                    </div>
                </div>
                <div class="vp-speed-wrap">
                    <button class="vp-btn vp-speed-btn" title="Playback speed">1x</button>
                    <div class="vp-speed-menu hidden">
                        <button data-speed="0.5">0.5x</button>
                        <button data-speed="0.75">0.75x</button>
                        <button data-speed="1" class="active">1x</button>
                        <button data-speed="1.25">1.25x</button>
                        <button data-speed="1.5">1.5x</button>
                        <button data-speed="2">2x</button>
                    </div>
                </div>
                <button class="vp-btn vp-pip-btn" title="Picture-in-Picture"><span>&#128247;</span></button>
                <button class="vp-btn vp-fs-btn" title="Fullscreen">
                    <span class="vp-icon-fs">&#x26F6;</span>
                    <span class="vp-icon-fs-exit hidden">&#x2716;</span>
                </button>
            </div>
        </div>`;
}

function initCustomPlayer(video, sessionId) {
    const container = document.getElementById(`vp-${sessionId}`);
    if (!container) return;

    const playOverlay = container.querySelector(".vp-play-overlay");
    const playBtn = container.querySelector(".vp-play-btn");
    const iconPlay = container.querySelector(".vp-icon-play");
    const iconPause = container.querySelector(".vp-icon-pause");
    const progressWrap = container.querySelector(".vp-progress-wrap");
    const progressPlayed = container.querySelector(".vp-progress-played");
    const progressBuffered = container.querySelector(".vp-progress-buffered");
    const progressThumb = container.querySelector(".vp-progress-thumb");
    const progressTooltip = container.querySelector(".vp-progress-tooltip");
    const currentTime = container.querySelector(".vp-current");
    const durationEl = container.querySelector(".vp-duration");
    const muteBtn = container.querySelector(".vp-mute-btn");
    const volIcon = container.querySelector(".vp-icon-vol");
    const mutedIcon = container.querySelector(".vp-icon-muted");
    const volumeSlider = container.querySelector(".vp-volume-slider");
    const speedBtn = container.querySelector(".vp-speed-btn");
    const speedMenu = container.querySelector(".vp-speed-menu");
    const pipBtn = container.querySelector(".vp-pip-btn");
    const fsBtn = container.querySelector(".vp-fs-btn");
    const iconFs = container.querySelector(".vp-icon-fs");
    const iconFsExit = container.querySelector(".vp-icon-fs-exit");
    const controls = container.querySelector(".vp-controls");

    let hideControlsTimer;

    function formatTime(s) {
        if (isNaN(s)) return "0:00";
        const m = Math.floor(s / 60);
        const sec = Math.floor(s % 60);
        return m + ":" + (sec < 10 ? "0" : "") + sec;
    }

    function togglePlay() {
        if (video.paused) video.play(); else video.pause();
    }

    function updatePlayState() {
        const playing = !video.paused;
        iconPlay.classList.toggle("hidden", playing);
        iconPause.classList.toggle("hidden", !playing);
        playOverlay.classList.toggle("hidden", playing);
        if (playing) startHideControls();
    }

    function updateProgress() {
        if (!video.duration) return;
        const pct = (video.currentTime / video.duration) * 100;
        progressPlayed.style.width = pct + "%";
        progressThumb.style.left = pct + "%";
        currentTime.textContent = formatTime(video.currentTime);
    }

    function updateBuffer() {
        if (video.buffered.length > 0 && video.duration) {
            const buffPct = (video.buffered.end(video.buffered.length - 1) / video.duration) * 100;
            progressBuffered.style.width = buffPct + "%";
        }
    }

    function seek(e) {
        const rect = progressWrap.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        video.currentTime = pct * video.duration;
    }

    function showTooltip(e) {
        const rect = progressWrap.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const time = pct * (video.duration || 0);
        progressTooltip.textContent = formatTime(time);
        progressTooltip.style.left = (pct * 100) + "%";
        progressTooltip.classList.add("visible");
    }

    function startHideControls() {
        clearTimeout(hideControlsTimer);
        controls.classList.add("visible");
        hideControlsTimer = setTimeout(() => {
            if (!video.paused) controls.classList.remove("visible");
        }, 3000);
    }

    playOverlay.addEventListener("click", togglePlay);
    playBtn.addEventListener("click", togglePlay);
    video.addEventListener("click", togglePlay);
    video.addEventListener("play", updatePlayState);
    video.addEventListener("pause", updatePlayState);
    video.addEventListener("ended", () => { updatePlayState(); controls.classList.add("visible"); });
    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("progress", updateBuffer);
    video.addEventListener("loadedmetadata", () => { durationEl.textContent = formatTime(video.duration); });

    let isSeeking = false;
    progressWrap.addEventListener("mousedown", (e) => { isSeeking = true; seek(e); });
    document.addEventListener("mousemove", (e) => {
        if (isSeeking) seek(e);
        if (e.target.closest(".vp-progress-wrap")) showTooltip(e);
    });
    document.addEventListener("mouseup", () => { isSeeking = false; });
    progressWrap.addEventListener("mouseleave", () => { progressTooltip.classList.remove("visible"); });
    progressWrap.addEventListener("mousemove", showTooltip);

    muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        volIcon.classList.toggle("hidden", video.muted);
        mutedIcon.classList.toggle("hidden", !video.muted);
        volumeSlider.value = video.muted ? 0 : video.volume;
    });
    volumeSlider.addEventListener("input", () => {
        video.volume = parseFloat(volumeSlider.value);
        video.muted = video.volume === 0;
        volIcon.classList.toggle("hidden", video.muted);
        mutedIcon.classList.toggle("hidden", !video.muted);
    });

    speedBtn.addEventListener("click", (e) => { e.stopPropagation(); speedMenu.classList.toggle("hidden"); });
    speedMenu.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            video.playbackRate = parseFloat(btn.dataset.speed);
            speedBtn.textContent = btn.dataset.speed + "x";
            speedMenu.querySelectorAll("button").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            speedMenu.classList.add("hidden");
        });
    });

    pipBtn.addEventListener("click", async () => {
        try {
            if (document.pictureInPictureElement) await document.exitPictureInPicture();
            else if (video.requestPictureInPicture) await video.requestPictureInPicture();
        } catch (err) {}
    });
    if (!document.pictureInPictureEnabled) pipBtn.style.display = "none";

    fsBtn.addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else container.requestFullscreen().catch(() => {});
    });
    document.addEventListener("fullscreenchange", () => {
        const isFs = !!document.fullscreenElement;
        iconFs.classList.toggle("hidden", isFs);
        iconFsExit.classList.toggle("hidden", !isFs);
    });

    container.addEventListener("mousemove", startHideControls);
    container.addEventListener("mouseleave", () => {
        if (!video.paused) {
            clearTimeout(hideControlsTimer);
            hideControlsTimer = setTimeout(() => controls.classList.remove("visible"), 1000);
        }
    });

    container.setAttribute("tabindex", "0");
    container.addEventListener("keydown", (e) => {
        switch (e.key) {
            case " ": case "k": e.preventDefault(); togglePlay(); break;
            case "ArrowRight": video.currentTime = Math.min(video.duration, video.currentTime + 10); break;
            case "ArrowLeft": video.currentTime = Math.max(0, video.currentTime - 10); break;
            case "ArrowUp": e.preventDefault(); video.volume = Math.min(1, video.volume + 0.1); volumeSlider.value = video.volume; break;
            case "ArrowDown": e.preventDefault(); video.volume = Math.max(0, video.volume - 0.1); volumeSlider.value = video.volume; break;
            case "f": fsBtn.click(); break;
            case "m": muteBtn.click(); break;
        }
    });

    controls.classList.add("visible");
}

// ===== CERTIFICATE =====
function openCertificateModal() {
    const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    const container = document.getElementById("certificate-container");
    container.innerHTML = `
        <div class="certificate-card">
            <div class="cert-inner">
                <div class="cert-badge">10x</div>
                <div class="cert-title">Certificate of Completion</div>
                <div class="cert-course">AI Native Growth Consultant</div>
                <p style="color:var(--text-dim);font-size:0.9rem;">This certifies that</p>
                <div class="cert-name">${escapeHtml(state.name)}</div>
                <p style="color:var(--text-dim);font-size:0.85rem;">has completed all ${TOTAL_ITEMS} tasks across 8 live classes<br>and built a platform-native growth system:</p>
                <div class="cert-projects">
                    <div class="cert-project"><span>&#10003;</span> Ecosystem: Platform + Mission</div>
                    <div class="cert-project"><span>&#10003;</span> Strategy: ICP, Offer + Message</div>
                    <div class="cert-project"><span>&#10003;</span> Deploy: Pages, Links + Analytics</div>
                    <div class="cert-project"><span>&#10003;</span> Sell: Marketplace + Offer</div>
                </div>
                <div class="cert-date">${today}</div>
                <div class="cert-brand">Awarded by <strong>10x.in</strong></div>
            </div>
        </div>`;

    document.getElementById("certificate-modal").classList.remove("hidden");
}

// ===== DOWNLOAD AS PNG =====
function downloadElement(containerId) {
    const el = document.getElementById(containerId).firstElementChild;
    if (!el) return;

    if (typeof html2canvas !== "undefined") {
        html2canvas(el, { backgroundColor: null, scale: 2, useCORS: true }).then(canvas => {
            const link = document.createElement("a");
            link.download = `10x-ai-native-growth-consultant-${containerId.includes("cert") ? "certificate" : "progress"}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        });
    } else {
        alert("PNG export requires internet connection (html2canvas CDN). Please connect to the internet and refresh, or take a manual screenshot.");
    }
}

// ===== LINKEDIN SHARE =====
function shareLinkedIn(type) {
    const overallDone = Object.keys(state.checks).length;
    const pct = Math.round((overallDone / TOTAL_ITEMS) * 100);
    let text;
    if (type === "cert") {
        text = `I just completed AI Native Growth Consultant by @10x.in!\n\n${TOTAL_ITEMS} tasks. 8 live classes. A platform-native growth system built with app.10x.in, handle MCP, OpenAnalyst, and the AI-Marketer-Skill.\n\nLearned, built, packaged, and demoed a growth system for the 10x ecosystem.\n\n#AINativeGrowthConsultant #10x #AI #BuildInPublic`;
    } else {
        text = `Building AI Native Growth Consultant by @10x.in!\n\n${pct}% complete (${overallDone}/${TOTAL_ITEMS} tasks done)\n\nLearning to build a growth system with app.10x.in, handle MCP, OpenAnalyst, AI-Marketer-Skill, and marketplace-ready proof.\n\n#AINativeGrowthConsultant #10x #AI #BuildInPublic`;
    }
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=https://10x.in&text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "width=600,height=500");
}
