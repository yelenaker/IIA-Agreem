/* Shared by all pages:
   1. STUClean — tidies messy form answers for display and statistics
      (country spelling, free-text faculties, mobility types, study levels).
      Display only: nothing is ever written back to the sheet.
   2. STUCache — remembers the last server answer in this browser so pages
      can show it instantly while fresh data loads. Cleared on sign-out. */
(function () {
  "use strict";

  /* ---------- 1. Clean-up ---------- */

  function plain(s) {
    return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  // Spellings seen in the form -> one display name.
  var COUNTRY_ALIASES = {
    "turkey": "Türkiye", "turkiye": "Türkiye",
    "czech": "Czechia", "czech republic": "Czechia",
    "cina (china)": "China", "cina": "China",
    "slovenija": "Slovenia",
    "england (great britain)": "United Kingdom", "england": "United Kingdom", "great britain": "United Kingdom", "uk": "United Kingdom",
    "korea": "South Korea", "republic of korea": "South Korea", "korea, republic of": "South Korea",
    "usa": "United States", "us": "United States", "united states of america": "United States"
  };
  var SMALL_WORDS = { of: 1, and: 1, the: 1 };

  function titleCase(s) {
    return s.toLowerCase().split(" ").map(function (w, i) {
      return i > 0 && SMALL_WORDS[w] ? w : w.charAt(0).toUpperCase() + w.slice(1);
    }).join(" ");
  }

  function country(raw) {
    var s = String(raw || "").replace(/\s+/g, " ").trim();
    if (!s) return "";
    if (COUNTRY_ALIASES[plain(s)]) return COUNTRY_ALIASES[plain(s)];
    // "University of Alberta, Canada" -> "Canada"
    if (s.indexOf(",") !== -1) return country(s.split(",").pop());
    return titleCase(s);
  }

  var FACULTIES = {
    SVF: "Faculty of Civil Engineering (SvF)",
    SJF: "Faculty of Mechanical Engineering (SjF)",
    FEI: "Faculty of Electrical Engineering and Information Technology (FEI)",
    FCHPT: "Faculty of Chemical and Food Technology (FCHPT)",
    FAD: "Faculty of Architecture and Design (FAD)",
    MTF: "Faculty of Materials Science and Technology in Trnava (MTF)",
    FIIT: "Faculty of Informatics and Information Technologies (FIIT)",
    UM: "Institute of Management (UM)"
  };

  // Only the real STU faculties; free-text comments are dropped.
  function faculties(raw) {
    var found = [];
    String(raw || "").replace(/\(([^)]+)\)/g, function (_, code) {
      var key = plain(code).toUpperCase();
      if (FACULTIES[key] && found.indexOf(FACULTIES[key]) === -1) found.push(FACULTIES[key]);
      return "";
    });
    return found;
  }

  var MOBILITY = {
    SMS: "SMS — Student Mobility for Studies",
    SMT: "SMT — Student Mobility for Traineeships",
    STA: "STA — Staff Mobility for Teaching",
    STT: "STT — Staff Mobility for Training",
    BIP: "BIP — Blended Intensive Programme"
  };

  function mobilities(raw) {
    var text = String(raw || "");
    var found = {};
    (text.toUpperCase().match(/\b(SMS|SMT|STA|STT|BIPS?)\b/g) || []).forEach(function (c) { found[c.replace(/S$/, "") === "BIP" ? "BIP" : c] = 1; });
    if (/blended intensive/i.test(text)) found.BIP = 1;
    if (!found.SMT && /intern|trainee/i.test(text)) found.SMT = 1;
    var out = Object.keys(MOBILITY).filter(function (c) { return found[c]; }).map(function (c) { return MOBILITY[c]; });
    return out.length || !text.trim() ? out : ["Other"];
  }

  function levels(raw) {
    var t = plain(raw);
    var out = [];
    if (/bachelor/.test(t)) out.push("Bachelor");
    if (/master/.test(t)) out.push("Master");
    if (/phd|doctor/.test(t)) out.push("PhD");
    return out;
  }

  window.STUClean = { country: country, faculties: faculties, mobilities: mobilities, levels: levels };

  /* ---------- 2. Last-answer memory ---------- */

  var PREFIX = "stuCache:";
  window.STUCache = {
    get: function (key) {
      try { var v = JSON.parse(localStorage.getItem(PREFIX + key)); return v ? v.data : null; } catch (e) { return null; }
    },
    // Returns true when the data differs from what was stored before.
    set: function (key, data) {
      var next = JSON.stringify({ data: data });
      try {
        var changed = localStorage.getItem(PREFIX + key) !== next;
        localStorage.setItem(PREFIX + key, next);
        return changed;
      } catch (e) { return true; }
    },
    clear: function () {
      try {
        Object.keys(localStorage).forEach(function (k) { if (k.indexOf(PREFIX) === 0) localStorage.removeItem(k); });
      } catch (e) {}
    }
  };

  /* Self-check of the clean-up rules (runs once, silent unless something regresses). */
  console.assert(country("türkiye") === "Türkiye" && country("FRANCE") === "France" && country("University of Alberta, Canada ") === "Canada" && country("Čína (China)") === "China", "STUClean.country");
  console.assert(faculties("Faculty of Civil Engineering (SvF), We are open to all").length === 1, "STUClean.faculties");
  console.assert(mobilities("STA - Staff Mobility for Teaching, BIPS").join("|") === MOBILITY.STA + "|" + MOBILITY.BIP, "STUClean.mobilities");
})();
