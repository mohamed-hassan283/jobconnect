// Mobile Navigation Toggle (Shared across pages with #mobile-menu-btn)
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.classList.toggle("hidden");
    });
  }

  // Job Details: Application Form Validation
  const applyForm = document.getElementById("apply-form");
  if (applyForm) {
    applyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cvInput = document.getElementById("app-cv");
      const cvError = document.getElementById("cv-error");
      const successBox = document.getElementById("apply-success");

      if (!cvInput || !cvInput.files || cvInput.files.length === 0) {
        if (cvError) cvError.classList.remove("hidden");
        if (successBox) successBox.classList.add("hidden");
        return;
      }

      if (cvError) cvError.classList.add("hidden");
      if (successBox) successBox.classList.remove("hidden");
    });
  }

  // Login & Registration: Login Form Validation
  const loginForm = document.getElementById("form-login");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email")?.value.trim() || "";
      const pass = document.getElementById("login-password")?.value || "";
      const emailErr = document.getElementById("login-email-err");
      const passErr = document.getElementById("login-pass-err");

      if (emailErr) emailErr.classList.toggle("hidden", email.includes("@"));
      if (passErr) passErr.classList.toggle("hidden", pass.length >= 8);
    });
  }

  // Employer Dashboard: Modal Form Submit Handler
  const postModalForm = document.querySelector("#post-modal form");
  if (postModalForm) {
    postModalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      closePostModal();
    });
  }

  // Profile & Settings: Save Changes Banner
  const profileForm = document.getElementById("profile-settings-form");
  if (profileForm) {
    profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const banner = document.getElementById("save-banner");
      if (banner) banner.classList.remove("hidden");
    });
  }
});

// Bookmark / Save Job Toggle
function toggleSave(btn) {
  const isSaved = btn.getAttribute("aria-pressed") === "true";
  btn.setAttribute("aria-pressed", String(!isSaved));
  const icon = btn.querySelector(".material-symbols-outlined");
  const label = btn.querySelector("span:last-child");

  if (!isSaved) {
    btn.classList.remove("border-outline-variant", "text-on-surface-variant");
    btn.classList.add("border-primary", "bg-surface-container-low", "text-primary");
    if (icon) {
      icon.textContent = "bookmark";
      icon.style.fontVariationSettings = "'FILL' 1";
    }
    if (label && !label.classList.contains("material-symbols-outlined")) {
      label.textContent = "Saved";
    }
  } else {
    btn.classList.add("border-outline-variant", "text-on-surface-variant");
    btn.classList.remove("border-primary", "bg-surface-container-low", "text-primary");
    if (icon) {
      icon.textContent = "bookmark_border";
      icon.style.fontVariationSettings = "'FILL' 0";
    }
    if (label && !label.classList.contains("material-symbols-outlined")) {
      label.textContent = "Save Job";
    }
  }
}

// Job Listings: View State & Filtering
function setViewState(state) {
  const grid = document.getElementById("jobs-grid");
  const loading = document.getElementById("state-loading");
  const empty = document.getElementById("state-empty");
  const error = document.getElementById("state-error");

  if (!grid || !loading || !empty || !error) return;

  grid.classList.add("hidden");
  loading.classList.add("hidden");
  empty.classList.add("hidden");
  error.classList.add("hidden");

  ["results", "loading", "empty", "error"].forEach((s) => {
    const b = document.getElementById("state-btn-" + s);
    if (!b) return;
    b.className =
      s === state
        ? "px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-md"
        : "px-3 py-1.5 rounded text-on-surface-variant hover:text-primary font-label text-label-md";
  });

  if (state === "results") grid.classList.remove("hidden");
  if (state === "loading") loading.classList.remove("hidden");
  if (state === "empty") empty.classList.remove("hidden");
  if (state === "error") error.classList.remove("hidden");
}

function applyFilters() {
  const q = document.getElementById("search-query")?.value.trim().toLowerCase() || "";
  const loc = document.getElementById("search-location")?.value.trim().toLowerCase() || "";
  const cats = Array.from(document.querySelectorAll(".category-filter:checked")).map((c) => c.value);
  const types = Array.from(document.querySelectorAll(".type-filter:checked")).map((t) => t.value);

  const cards = document.querySelectorAll(".job-card");
  let visible = 0;

  cards.forEach((card) => {
    const title = (card.dataset.title || "").toLowerCase();
    const company = (card.dataset.company || "").toLowerCase();
    const location = (card.dataset.location || "").toLowerCase();
    const category = card.dataset.category || "";
    const type = card.dataset.type || "";

    const matchQ = !q || title.includes(q) || company.includes(q);
    const matchLoc = !loc || location.includes(loc);
    const matchCat = cats.length === 0 || cats.includes(category);
    const matchType = types.length === 0 || types.includes(type);

    if (matchQ && matchLoc && matchCat && matchType) {
      card.classList.remove("hidden");
      visible++;
    } else {
      card.classList.add("hidden");
    }
  });

  const countEl = document.getElementById("results-count");
  if (countEl) {
    countEl.textContent = `Showing ${visible} verified ${visible === 1 ? "opportunity" : "opportunities"}`;
  }

  setViewState(visible === 0 ? "empty" : "results");
}

function resetFilters() {
  const qInput = document.getElementById("search-query");
  const locInput = document.getElementById("search-location");
  if (qInput) qInput.value = "";
  if (locInput) locInput.value = "";
  document.querySelectorAll(".category-filter, .type-filter").forEach((cb) => {
    cb.checked = false;
  });
  applyFilters();
}

// Employer Dashboard: Modal & Vacancy Helpers
function openPostModal() {
  document.getElementById("post-modal")?.classList.remove("hidden");
}

function closePostModal() {
  document.getElementById("post-modal")?.classList.add("hidden");
}

function closeVacancy(btn) {
  const row = btn.closest("tr");
  if (!row) return;
  const statusBadge = row.querySelector("td:nth-child(5) span");
  if (statusBadge) {
    statusBadge.className =
      "inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label text-label-md";
    statusBadge.textContent = "Closed";
  }
  btn.remove();
}

// AI Career Helper: State & Tab Switchers
function setAIState(state) {
  ["ready", "loading", "error"].forEach((s) => {
    document.getElementById("ai-" + s)?.classList.add("hidden");
    const b = document.getElementById("ai-btn-" + s);
    if (b) {
      b.className =
        s === state
          ? "px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-md"
          : "px-3 py-1.5 rounded text-on-surface-variant hover:text-primary font-label text-label-md";
    }
  });
  document.getElementById("ai-" + state)?.classList.remove("hidden");
}

function simulateGenerate() {
  setAIState("loading");
  setTimeout(() => setAIState("ready"), 700);
}

function switchTab(tab) {
  ["cv", "cover", "match"].forEach((t) => {
    document.getElementById("panel-" + t)?.classList.toggle("hidden", t !== tab);
    const btn = document.getElementById("tab-" + t);
    if (btn) {
      btn.setAttribute("aria-selected", String(t === tab));
      btn.className =
        t === tab
          ? "px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg"
          : "px-4 py-2 rounded bg-surface border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary font-label text-label-lg";
    }
  });
}

// Login & Registration: Auth Mode & Password Visibility
function switchAuth(mode) {
  const isLogin = mode === "login";
  document.getElementById("form-login")?.classList.toggle("hidden", !isLogin);
  document.getElementById("form-register")?.classList.toggle("hidden", isLogin);

  const loginTab = document.getElementById("auth-tab-login");
  const regTab = document.getElementById("auth-tab-register");

  if (loginTab) {
    loginTab.className = isLogin
      ? "py-2 rounded bg-primary text-on-primary font-label text-label-lg"
      : "py-2 rounded text-on-surface-variant hover:text-primary font-label text-label-lg";
  }
  if (regTab) {
    regTab.className = !isLogin
      ? "py-2 rounded bg-primary text-on-primary font-label text-label-lg"
      : "py-2 rounded text-on-surface-variant hover:text-primary font-label text-label-lg";
  }
}

function togglePass(id, btn) {
  const input = document.getElementById(id);
  const icon = btn.querySelector(".material-symbols-outlined");
  if (!input) return;

  if (input.type === "password") {
    input.type = "text";
    if (icon) icon.textContent = "visibility_off";
  } else {
    input.type = "password";
    if (icon) icon.textContent = "visibility";
  }
}