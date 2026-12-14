/* ============================================================
   Tajudeen Isah — portfolio interactions
   Vanilla JS, no dependencies, no build step.
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel, ctx) {
    return (ctx || document).querySelector(sel);
  };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };

  /* ── Project filtering ── */
  var filterBtns = $$(".filter-actions .button");
  var cards = $$("#projectGrid .agent-card");
  var emptyState = $("#emptyState");
  var filterNote = $("#filterNote");
  var total = cards.length;
  var projectSearch = $("#projectSearch");
  var activeFilter = "all";

  var labels = {
    all: "all",
    defi: "DeFi",
    agents: "agent",
    risk: "risk",
    product: "product",
  };

  function filterProjects() {
    var query = projectSearch ? projectSearch.value.trim().toLowerCase() : "";
    var terms = query.split(/\s+/).filter(Boolean);
    var shown = 0;
    cards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(/\s+/);
      var text = (card.textContent + " " + tags.join(" ")).toLowerCase();
      var matchesDomain = activeFilter === "all" || tags.indexOf(activeFilter) !== -1;
      var matchesSearch = terms.every(function (term) {
        return text.indexOf(term) !== -1;
      });
      var match = matchesDomain && matchesSearch;
      card.classList.toggle("is-hidden", !match);
      if (match) shown++;
    });
    if (emptyState) emptyState.hidden = shown !== 0;
    if (filterNote) {
      filterNote.textContent =
        activeFilter === "all" && !query
          ? "Showing all " + total + " projects."
          : "Showing " +
            shown +
            " of " +
            total +
            " projects" +
            (activeFilter !== "all" ? " in " + labels[activeFilter] : "") +
            (query ? " matching “" + projectSearch.value.trim() + "”" : "") +
            ".";
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      filterProjects();
    });
  });
  if (projectSearch) projectSearch.addEventListener("input", filterProjects);
  var expand = $("#expand");
  var searchPanel = $(".search-panel");
  function showCatalog(open) {
    expand.setAttribute("aria-expanded", String(open));
    expand.textContent = open ? "Show selected ↑" : "View all projects ↗";
    $("#workTitle").firstChild.nodeValue = open ? "All projects" : "Selected work";
    searchPanel.hidden = !open;
    $("#projectGrid").classList.toggle("selected", !open);
    if (open) projectSearch.focus({ preventScroll: true });
    else {
      projectSearch.value = "";
      filterBtns[0].click();
    }
  }
  expand.hidden = false;
  expand.addEventListener("click", function () {
    showCatalog(searchPanel.hidden);
  });
  $("#reset").addEventListener("click", function () {
    projectSearch.value = "";
    filterBtns[0].click();
    projectSearch.focus();
  });
  showCatalog(false);

  /* ── Contact form: validate, then hand off to the mail client ──
     Note: this is a static site with no backend, so it cannot send mail
     itself. It composes a mailto: instead of faking a "sent" state.     */
  var form = $("#contactForm");
  form.hidden = false;
  form.noValidate = true;

  function setError(input, message) {
    var wrap = input.closest(".field");
    if (!wrap) return;
    wrap.classList.toggle("has-error", !!message);
    var slot = $(".field-error", wrap);
    input.setAttribute("aria-invalid", String(!!message));
    if (slot) {
      slot.id = input.id + "Error";
      input.setAttribute("aria-describedby", slot.id);
      slot.textContent = message || "";
    }
  }

  function validate(input) {
    var value = input.value.trim();

    if (!value) {
      setError(input, "This field is required.");
      return false;
    }
    if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError(input, "Enter a valid email address.");
      return false;
    }
    if (input.id === "cMessage" && value.length < 12) {
      setError(input, "A little more detail helps (12+ characters).");
      return false;
    }

    setError(input, "");
    return true;
  }

  if (form) {
    var inputs = $$("input, textarea", form);

    inputs.forEach(function (input) {
      input.addEventListener("blur", function () {
        validate(input);
      });
      input.addEventListener("input", function () {
        var wrap = input.closest(".field");
        if (wrap && wrap.classList.contains("has-error")) validate(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var valid = true;
      inputs.forEach(function (input) {
        if (!validate(input)) valid = false;
      });

      if (!valid) {
        var firstBad = $(".field.has-error input, .field.has-error textarea", form);
        if (firstBad) firstBad.focus();
        return;
      }

      var body =
        "Name: " +
        $("#cName").value.trim() +
        "\nEmail: " +
        $("#cEmail").value.trim() +
        "\n\n" +
        $("#cMessage").value.trim();

      var href =
        "mailto:tajudeenowoeteniyan@gmail.com" +
        "?subject=" +
        encodeURIComponent("[Portfolio] " + $("#cSubject").value.trim()) +
        "&body=" +
        encodeURIComponent(body);

      window.location.href = href;

      var btn = $("#submitBtn");
      if (btn) {
        var original = btn.textContent;
        btn.textContent = "Opening your mail app…";
        setTimeout(function () {
          btn.textContent = original;
        }, 3500);
      }
    });
  }

  /* ── Footer year ── */
  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
