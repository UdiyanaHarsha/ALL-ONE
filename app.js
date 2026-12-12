
(() => {
  "use strict";

  const data = window.ALLONE_DATA;

  if (!data || !data.btech || !data.degree) {
    document.body.innerHTML = "<h2>App data could not load. Check js/data.js.</h2>";
    return;
  }

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  let currentProgram = "btech";
  let currentSubject = null;
  let currentUnitIndex = 0;
  let currentPage = "dashboard";

  function readStorage(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "[]");
    } catch {
      return [];
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      showToast("Browser storage is unavailable.");
    }
  }

  let bookmarks = readStorage("allone_bookmarks");
  let completedTopics = readStorage("allone_completed");

  const programme = () => data[currentProgram];
  const subjects = () => programme().subjects;

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  function keyFor(subject, unitIndex, topic) {
    return `${currentProgram}|${subject.id}|${unitIndex}|${topic}`;
  }

  function isCompleted(key) {
    return completedTopics.includes(key);
  }

  function updateStats() {
    const allUnits = subjects().reduce((total, subject) => {
      return total + subject.units.length;
    }, 0);

    const programmeBookmarks = bookmarks.filter((item) =>
      item.startsWith(currentProgram + "|")
    ).length;

    const programmeCompleted = completedTopics.filter((item) =>
      item.startsWith(currentProgram + "|")
    ).length;

    $("#subjectCount").textContent = subjects().length;
    $("#unitCount").textContent = allUnits;
    $("#completedCount").textContent = programmeCompleted;
    $("#bookmarkCount").textContent = programmeBookmarks;
  }

  function updateProgrammeText() {
    const info = programme();
    const isBtech = currentProgram === "btech";

    $("#programmeLabel").textContent = isBtech
      ? "B.TECH · JNTUH · R25 · CSE DATA SCIENCE"
      : "DEGREE · OSmania UNIVERSITY · B.SC";

    $("#heroEyebrow").textContent = isBtech
      ? "B.TECH LEARNING SPACE"
      : "DEGREE LEARNING SPACE";

    $("#heroTitle").innerHTML = isBtech
      ? "Learn today.<br><span>Lead tomorrow.</span>"
      : "Build knowledge.<br><span>Create your future.</span>";

    $("#heroDescription").textContent = isBtech
      ? "Explore your JNTUH engineering subjects, units and exam preparation."
      : "Explore your degree subjects, units and study resources.";

    $("#semesterLabel").textContent = isBtech ? "Semester" : "Degree semester";

    const semesterSelect = $("#semesterSelect");
    const options = isBtech
      ? ["All", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"]
      : ["All", "I", "II", "III", "IV", "V", "VI"];

    semesterSelect.innerHTML = options.map((value) => {
      const label = value === "All" ? "All semesters" : `Semester ${value}`;
      return `<option value="${value}">${label}</option>`;
    }).join("");

    $("#searchInput").value = "";
    $("#pageHeading").textContent = "Your learning dashboard";
    $("#pageSubheading").textContent =
      `${info.title} · ${info.university} · ${info.branch}`;
  }

  function renderSubjects() {
    const grid = $("#subjectGrid");
    const query = $("#searchInput").value.trim().toLowerCase();
    const semester = $("#semesterSelect").value;

    const filtered = subjects().filter((subject) => {
      const matchesSearch =
        subject.name.toLowerCase().includes(query) ||
        subject.code.toLowerCase().includes(query) ||
        subject.description.toLowerCase().includes(query);

      const matchesSemester =
        semester === "All" || subject.semester === semester;

      return matchesSearch && matchesSemester;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="empty-state">No subjects found. Try another search or semester.</div>';
      return;
    }

    grid.innerHTML = filtered.map((subject, index) => `
      <article class="subject-card" data-subject="${subject.id}" style="animation-delay:${index * 50}ms">
        <div class="subject-card-top">
          <span class="subject-icon">${subject.icon}</span>
          <span class="subject-code">${subject.code}</span>
        </div>
        <h3>${subject.name}</h3>
        <p>${subject.description}</p>
        <div class="subject-meta">
          <span>Semester ${subject.semester}</span>
          <b>${subject.units.length} Units →</b>
        </div>
      </article>
    `).join("");
  }

  function showPage(page) {
    currentPage = page;
    currentSubject = null;

    $("#detailSection").hidden = true;
    $("#resourceSection").hidden = true;
    $("#progressSection").hidden = true;
    $("#subjectsSection").hidden = page !== "dashboard" && page !== "subjects";

    $$(".side-link").forEach((button) => {
      button.classList.toggle("active", button.dataset.page === page);
    });

    if (page === "dashboard" || page === "subjects") {
      $("#pageHeading").textContent =
        page === "dashboard" ? "Your learning dashboard" : "My subjects";
      $("#pageSubheading").textContent =
        page === "dashboard"
          ? "Choose a subject and continue learning."
          : "Select a subject to explore its units and topics.";
      $("#sectionTitle").textContent = "Explore your subjects";
      $("#hero").hidden = page !== "dashboard";
      $("#statsGrid").hidden = page !== "dashboard";
      $("#subjectsSection").hidden = false;
      renderSubjects();
    } else if (page === "important" || page === "questions" || page === "bookmarks") {
      $("#hero").hidden = true;
      $("#statsGrid").hidden = true;
      $("#resourceSection").hidden = false;
      $("#resourceTitle").textContent =
        page === "important" ? "Important topics" :
        page === "questions" ? "Practice question bank" : "Your bookmarks";
      renderResources(page);
    } else if (page === "progress") {
      $("#hero").hidden = true;
      $("#statsGrid").hidden = true;
      $("#progressSection").hidden = false;
      renderProgress();
    }
  }

  function openSubject(subjectId) {
    const subject = subjects().find((item) => item.id === subjectId);
    if (!subject) return;

    currentSubject = subject;
    currentUnitIndex = 0;

    $("#hero").hidden = true;
    $("#statsGrid").hidden = true;
    $("#subjectsSection").hidden = true;
    $("#resourceSection").hidden = true;
    $("#progressSection").hidden = true;
    $("#detailSection").hidden = false;

    $$(".side-link").forEach((button) => button.classList.remove("active"));

    $("#detailCode").textContent = subject.code;
    $("#detailName").textContent = subject.name;
    $("#detailDescription").textContent = subject.description;

    const bookmarkKey = `${currentProgram}|${subject.id}`;
    $("#bookmarkSubjectBtn").textContent =
      bookmarks.includes(bookmarkKey) ? "♥ Bookmarked" : "♡ Bookmark subject";

    renderUnits();
    renderTopics();
    updateStats();
  }

  function renderUnits() {
    const list = $("#unitList");

    list.innerHTML = currentSubject.units.map((unit, index) => `
      <button class="unit-btn ${index === currentUnitIndex ? "active" : ""}"
        data-unit-index="${index}">
        <strong>Unit ${index + 1}</strong><br>${unit.name}
      </button>
    `).join("");
  }

  function renderTopics() {
    const unit = currentSubject.units[currentUnitIndex];

    $("#unitTitle").textContent = `Unit ${currentUnitIndex + 1}: ${unit.name}`;
    $("#unitDescription").textContent =
      "Select the checkbox when you finish studying a topic.";

    $("#topicList").innerHTML = unit.topics.map((topic) => {
      const key = keyFor(currentSubject, currentUnitIndex, topic);
      const checked = isCompleted(key);

      return `
        <div class="topic-row">
          <label>
            <input type="checkbox" data-topic="${encodeURIComponent(topic)}"
              ${checked ? "checked" : ""}>
            <span>${topic}</span>
          </label>
          <span>${checked ? "✓" : "○"}</span>
        </div>
      `;
    }).join("");
  }

  function renderResources(page) {
    const container = $("#resourceList");
    const cards = [];

    subjects().forEach((subject) => {
      subject.units.forEach((unit, index) => {
        const bookmarkSubjectKey = `${currentProgram}|${subject.id}`;

        if (page === "important") {
          unit.important.forEach((item) => {
            cards.push({
              tag: subject.code,
              title: item,
              description: `${subject.name} · Unit ${index + 1}: ${unit.name}`
            });
          });
        }

        if (page === "questions") {
          unit.questions.forEach((item) => {
            cards.push({
              tag: subject.code,
              title: item,
              description: `${subject.name} · Unit ${index + 1}: ${unit.name}`
            });
          });
        }

        if (page === "bookmarks" &&
            (bookmarks.includes(bookmarkSubjectKey) ||
             bookmarks.includes(`${currentProgram}|${subject.id}|${index}`))) {
          cards.push({
            tag: subject.code,
            title: unit.name,
            description: `${subject.name} · Saved bookmark`
          });
        }

        if (page === "bookmarks") {
          unit.topics.forEach((topic) => {
            const topicKey = `${currentProgram}|${subject.id}|${index}|${topic}`;
            if (bookmarks.includes(topicKey)) {
              cards.push({
                tag: subject.code,
                title: topic,
                description: `${subject.name} · ${unit.name}`
              });
            }
          });
        }
      });
    });

    if (!cards.length) {
      container.innerHTML = `<div class="empty-state">${
        page === "bookmarks"
          ? "You have no bookmarks yet. Open a subject and save topics to find them here."
          : "No study resources are available in this section yet."
      }</div>`;
      return;
    }

    container.innerHTML = cards.map((card) => `
      <article class="resource-card">
        <span class="resource-tag">${card.tag}</span>
        <h3>${card.title}</h3>
        <p>${card.description}</p>
      </article>
    `).join("");
  }

  function renderProgress() {
    const total = subjects().reduce((sum, subject) => {
      return sum + subject.units.reduce((unitSum, unit) => unitSum + unit.topics.length, 0);
    }, 0);

    const done = completedTopics.filter((key) =>
      key.startsWith(currentProgram + "|")
    ).length;

    const percent = total ? Math.round((done / total) * 100) : 0;

    $("#progressPercent").textContent = `${percent}%`;
    $("#progressBar").style.width = `${percent}%`;
    $("#progressText").textContent = `${done} of ${total} topics completed.`;

    $("#progressSubjects").innerHTML = subjects().map((subject) => {
      let subjectTotal = 0;
      let subjectDone = 0;

      subject.units.forEach((unit, index) => {
        unit.topics.forEach((topic) => {
          subjectTotal++;
          if (isCompleted(keyFor(subject, index, topic))) subjectDone++;
        });
      });

      const value = subjectTotal
        ? Math.round((subjectDone / subjectTotal) * 100)
        : 0;

      return `
        <div class="progress-line">
          <span>${subject.name}</span>
          <strong>${value}%</strong>
        </div>
      `;
    }).join("");
  }

  function switchProgram(program) {
    if (!data[program]) return;

    currentProgram = program;
    currentSubject = null;

    $$(".program-btn").forEach((button) => {
      button.classList.toggle("active", button.dataset.program === program);
    });

    $(".program-switch").classList.toggle("degree-selected", program === "degree");

    updateProgrammeText();
    updateStats();
    showPage("dashboard");
    showToast(`${programme().title} learning space opened.`);
  }

  // Programme navigation
  $$(".program-btn").forEach((button) => {
    button.addEventListener("click", () => switchProgram(button.dataset.program));
  });

  // Sidebar navigation
  $$(".side-link").forEach((button) => {
    button.addEventListener("click", () => showPage(button.dataset.page));
  });

  // Subject selection
  $("#subjectGrid").addEventListener("click", (event) => {
    const card = event.target.closest("[data-subject]");
    if (card) openSubject(card.dataset.subject);
  });

  // Search and semester filter
  $("#searchInput").addEventListener("input", renderSubjects);
  $("#semesterSelect").addEventListener("change", renderSubjects);

  // Explore button
  $("#exploreBtn").addEventListener("click", () => {
    $("#subjectsSection").scrollIntoView({ behavior: "smooth" });
  });

  // Back to subject list
  $("#backBtn").addEventListener("click", () => showPage("subjects"));

  // Unit selection
  $("#unitList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-unit-index]");
    if (!button || !currentSubject) return;

    currentUnitIndex = Number(button.dataset.unitIndex);
    renderUnits();
    renderTopics();
  });

  // Topic completion
  $("#topicList").addEventListener("change", (event) => {
    if (!event.target.matches('input[type="checkbox"]') || !currentSubject) return;

    const topic = decodeURIComponent(event.target.dataset.topic);
    const key = keyFor(currentSubject, currentUnitIndex, topic);

    if (event.target.checked) {
      if (!completedTopics.includes(key)) completedTopics.push(key);
    } else {
      completedTopics = completedTopics.filter((item) => item !== key);
    }

    saveStorage("allone_completed", completedTopics);
    renderTopics();
    updateStats();
    showToast("Your study progress has been updated.");
  });

  // Bookmark subject
  $("#bookmarkSubjectBtn").addEventListener("click", () => {
    if (!currentSubject) return;

    const key = `${currentProgram}|${currentSubject.id}`;

    if (bookmarks.includes(key)) {
      bookmarks = bookmarks.filter((item) => item !== key);
      showToast("Subject removed from bookmarks.");
    } else {
      bookmarks.push(key);
      showToast("Subject added to bookmarks.");
    }

    saveStorage("allone_bookmarks", bookmarks);
    $("#bookmarkSubjectBtn").textContent =
      bookmarks.includes(key) ? "♥ Bookmarked" : "♡ Bookmark subject";
    updateStats();
  });

  // Theme
  $("#themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    try {
      localStorage.setItem("allone_theme", dark ? "dark" : "light");
    } catch {
      // Theme still works for this session.
    }
  });

  // Simple profile action
  $("#profileBtn").addEventListener("click", () => {
    showToast("Profile settings can be added in the next version.");
  });

  // Restore theme
  try {
    if (localStorage.getItem("allone_theme") === "dark") {
      document.body.classList.add("dark");
    }
  } catch {
    // Continue with the default theme.
  }

  // Initial app setup
  updateProgrammeText();
  updateStats();
  showPage("dashboard");
})();
