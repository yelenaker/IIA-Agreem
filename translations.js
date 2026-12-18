// =======================================================
// STU IIA Translation System
// =======================================================

const I18N = {

    language: localStorage.getItem("language") || "en",

    translations: {

        sk: {

            // Navigation
            "Statistics": "Štatistiky",
            "Partner Map": "Mapa partnerov",
            "Communication": "Komunikácia",
            "Admin sign in": "Prihlásenie administrátora",

            // Header
            "Live overview of Inter-Institutional Agreement applications":
                "Prehľad žiadostí o Inter-Institutional Agreement v reálnom čase",

            // Buttons
            "Refresh": "Obnoviť",

            "Total Applications": "Celkový počet žiadostí",
            "New Applications": "Nové žiadosti",
            "Signed Agreements": "Podpísané dohody",
            "Agreements in Progress": "Dohody v procese",
            "Rejected Applications": "Zamietnuté žiadosti",

            // Charts
            "Applications by Country": "Žiadosti podľa krajín",
            "top countries": "najčastejšie krajiny",

            "Monthly Applications": "Mesačné žiadosti",
            "over time": "v priebehu času",

            "Applications by Faculty": "Žiadosti podľa fakúlt",
            "STU faculties": "fakulty STU",

            "Status Distribution": "Rozdelenie podľa stavu",
            "current state": "aktuálny stav",

            "Applications by Mobility Type": "Žiadosti podľa typu mobility",
            "mobility": "mobilita",

            "Applications by Study Level": "Žiadosti podľa stupňa štúdia",
            "study level": "stupeň štúdia",

            "Applications by Year": "Žiadosti podľa roku",
            "yearly totals": "ročné súčty",

            // Empty states
            "No data yet": "Zatiaľ nie sú dostupné žiadne údaje",

            "No applications yet": "Zatiaľ nie sú žiadne žiadosti",

            "Once responses start coming in through the Google Form, statistics will appear here automatically — no action needed.":
                "Keď začnú prichádzať odpovede z formulára Google, štatistiky sa tu zobrazia automaticky – nie je potrebná žiadna akcia.",

            // Errors
            "Couldn't load statistics": "Nepodarilo sa načítať štatistiky",

            "Try again": "Skúsiť znova",

            "Updated": "Aktualizované",

            "The Apps Script API could not be reached. Check the deployment URL and access settings.":
                "Nepodarilo sa pripojiť k Apps Script API. Skontrolujte URL nasadenia a nastavenia prístupu.",

            "Something went wrong while loading data.":
                "Pri načítavaní údajov sa vyskytla chyba.",

            // Map, Communication and sign-in UI
            "STU International Office": "Medzinárodné oddelenie STU",
            "Inter-Institutional Agreements": "Medziinštitucionálne dohody",
            "Sign out": "Odhlásiť sa",
            "Admin": "Admin",
            "Viewer mode": "Režim prezerania",
            "Sign in as an authorized admin to open this page.": "Na otvorenie tejto stránky sa prihláste ako oprávnený administrátor.",
            "Sign in as an authorized admin to use this feature.": "Na použitie tejto funkcie sa prihláste ako oprávnený administrátor.",
            "Toggle color theme": "Prepnúť farebnú tému",
            "Partner Universities Map": "Mapa partnerských univerzít",
            "Explore all signed Inter-Institutional Agreements around the world.": "Prezrite si všetky podpísané medziinštitucionálne dohody vo svete.",
            "Countries": "Krajiny",
            "Partner Universities": "Partnerské univerzity",
            "Visible Agreements": "Zobrazené dohody",
            "Search": "Hľadať",
            "Faculty": "Fakulta",
            "All": "Všetko",
            "All Faculties": "Všetky fakulty",
            "Mobility Type": "Typ mobility",
            "Study Level": "Stupeň štúdia",
            "Reset Filters": "Zrušiť filtre",
            "University or country…": "Univerzita alebo krajina…",
            "University or country...": "Univerzita alebo krajina…",
            "Map and filters": "Mapa a filtre",
            "Summary statistics": "Súhrnné štatistiky",
            "Bachelor": "Bakalársky",
            "Master": "Magisterský",
            "PhD": "Doktorandský",
            "Faculty of Civil Engineering (SvF)": "Stavebná fakulta (SvF)",
            "Faculty of Mechanical Engineering (SjF)": "Strojnícka fakulta (SjF)",
            "Faculty of Electrical Engineering and Information Technology (FEI)": "Fakulta elektrotechniky a informatiky (FEI)",
            "Faculty of Chemical and Food Technology (FCHPT)": "Fakulta chemickej a potravinárskej technológie (FCHPT)",
            "Faculty of Architecture and Design (FAD)": "Fakulta architektúry a dizajnu (FAD)",
            "Faculty of Materials Science and Technology (MTF)": "Materiálovotechnologická fakulta (MTF)",
            "Faculty of Informatics and Information Technologies (FIIT)": "Fakulta informatiky a informačných technológií (FIIT)",
            "Institute of Management (UM)": "Ústav manažmentu (ÚM)",
            "No agreements match the selected filters.": "Vybraným filtrom nezodpovedajú žiadne dohody.",
            "Try adjusting or clearing your filters to see more partner universities.": "Upravte alebo zrušte filtre, aby ste videli viac partnerských univerzít.",
            "No signed agreements yet": "Zatiaľ žiadne podpísané dohody",
            "Once foreign partner universities have signed agreements, they will appear here automatically on the map.": "Keď zahraničné partnerské univerzity podpíšu dohody, automaticky sa zobrazia na mape.",
            "Couldn't load the map": "Mapu sa nepodarilo načítať",
            "Contact Person": "Kontaktná osoba",
            "Contact Email": "Kontaktný e-mail",
            "Contact email": "Kontaktný e-mail",
            "Country": "Krajina",
            "University": "Univerzita",
            "Mobility": "Mobilita",
            "Mobility Types": "Typy mobility",
            "Participating STU Faculties": "Zapojené fakulty STU",
            "Study Levels": "Stupne štúdia",
            "Study level": "Stupeň štúdia",
            "Study levels": "Stupne štúdia",
            "Status": "Stav",
            "Communication Center": "Komunikačné centrum",
            "Review applications and send faculty or partner university emails in one place.": "Prezrite si žiadosti a posielajte e-maily fakultám alebo partnerským univerzitám na jednom mieste.",
            "Ready to Notify Faculties": "Pripravené na oznámenie fakultám",
            "Signed Agreements Ready to Send": "Podpísané dohody pripravené na odoslanie",
            "Draft Emails": "Koncepty e-mailov",
            "Drafts": "Koncepty",
            "University, applicant or email…": "Univerzita, žiadateľ alebo e-mail…",
            "University, applicant or email...": "Univerzita, žiadateľ alebo e-mail…",
            "All dates": "Všetky dátumy",
            "Today": "Dnes",
            "Last 7 days": "Posledných 7 dní",
            "Last 30 days": "Posledných 30 dní",
            "Custom range": "Vlastný rozsah",
            "From date": "Od dátumu",
            "To date": "Do dátumu",
            "Select an application": "Vyberte žiadosť",
            "Choose an application from the list on the left to see its details and prepare an email.": "Vyberte žiadosť zo zoznamu vľavo, aby ste videli jej detaily a pripravili e-mail.",
            "Email": "E-mail",
            "Recipients": "Príjemcovia",
            "Recipients generated from:": "Príjemcovia vygenerovaní z:",
            "Add recipient and press Enter": "Pridajte príjemcu a stlačte Enter",
            "Subject": "Predmet",
            "Subject line": "Predmet e-mailu",
            "Body": "Text",
            "Email body…": "Text e-mailu…",
            "Attachments": "Prílohy",
            "No attachments": "Žiadne prílohy",
            "Preview": "Náhľad",
            "Email preview": "Náhľad e-mailu",
            "Copy": "Kopírovať",
            "Save Draft": "Uložiť koncept",
            "Restore Generated Email": "Obnoviť vygenerovaný e-mail",
            "Restore the last automatically generated email": "Obnoviť posledný automaticky vygenerovaný e-mail",
            "Send": "Odoslať",
            "Send Email": "Odoslať e-mail",
            "Send email": "Odoslať e-mail",
            "Cancel": "Zrušiť",
            "Close": "Zavrieť",
            "To": "Komu",
            "From": "Od",
            "Template": "Šablóna",
            "Applications and email workspace": "Žiadosti a pracovný priestor e-mailov",
            "Communication summary": "Súhrn komunikácie",
            "✨ Create Description": "✨ Vytvoriť popis",
            "✨ Generate Faculty Email": "✨ Vygenerovať e-mail pre fakulty",
            "Generate Faculty Email": "Vygenerovať e-mail pre fakulty",
            "Faculty Coordinators": "Koordinátori fakúlt",
            "Partner University": "Partnerská univerzita",
            "Notify STU faculties for review": "Oznámiť fakultám STU na posúdenie",
            "Confirm the signed agreement": "Potvrdiť podpísanú dohodu",
            "New — awaiting faculty routing": "Nová — čaká na odoslanie fakultám",
            "Signed — ready to notify partner": "Podpísaná — pripravená na oznámenie partnerovi",
            "In progress": "V procese",
            "Applicant": "Žiadateľ",
            "Coordinator": "Koordinátor",
            "Date": "Dátum",
            "Name": "Meno",
            "Email address": "E-mailová adresa",
            "Requested faculties": "Požadované fakulty",
            "Reason for cooperation": "Dôvod spolupráce",
            "English requirements": "Požiadavky na angličtinu",
            "English requirement for students": "Požiadavka na angličtinu pre študentov",
            "English requirement for staff": "Požiadavka na angličtinu pre zamestnancov",
            "Other language requirements": "Ďalšie jazykové požiadavky",
            "Foreign Erasmus Code": "Erasmus kód zahraničnej inštitúcie",
            "Foreign Erasmus code": "Erasmus kód zahraničnej inštitúcie",
            "Overlaps": "Prieniky",
            "Overlaps / ISCED codes": "Prieniky / ISCED kódy",
            "Not provided": "Neuvedené",
            "Not specified": "Nešpecifikované",
            "None specified": "Nič nešpecifikované",
            "Unknown": "Neznáme",
            "Unknown country": "Neznáma krajina",
            "Unknown university": "Neznáma univerzita",
            "No applications match your search.": "Vášmu vyhľadávaniu nezodpovedajú žiadne žiadosti.",
            "Once responses start coming in through the Google Form, they will appear here automatically — no action needed.": "Keď začnú prichádzať odpovede z formulára Google, automaticky sa tu zobrazia — nie je potrebná žiadna akcia.",
            "Recipients were auto-filled from the requested faculties. Everything below is editable.": "Príjemcovia boli automaticky vyplnení podľa požadovaných fakúlt. Všetko nižšie je možné upraviť.",
            "Add at least one recipient before sending.": "Pred odoslaním pridajte aspoň jedného príjemcu.",
            "Could not copy to clipboard.": "Nepodarilo sa skopírovať do schránky.",
            "Email copied to clipboard.": "E-mail bol skopírovaný do schránky.",
            "Could not generate a description right now.": "Popis sa teraz nepodarilo vygenerovať.",
            "Could not generate the faculty email right now.": "E-mail pre fakulty sa teraz nepodarilo vygenerovať.",
            "Could not send this email. Please try again.": "E-mail sa nepodarilo odoslať. Skúste to znova.",
            "Description generated and inserted into the email.": "Popis bol vygenerovaný a vložený do e-mailu.",
            "Draft saved.": "Koncept uložený.",
            "Draft saved locally, but syncing to the server failed.": "Koncept bol uložený lokálne, ale synchronizácia so serverom zlyhala.",
            "Faculty email generated from the application data.": "E-mail pre fakulty bol vygenerovaný z údajov žiadosti.",
            "Generated email restored.": "Vygenerovaný e-mail bol obnovený.",
            "Restored from your saved draft.": "Obnovené z uloženého konceptu.",
            "Switch to the Faculty Coordinators template first.": "Najprv prepnite na šablónu pre koordinátorov fakúlt.",
            "This application has no stated reason for cooperation to rewrite.": "Táto žiadosť neuvádza dôvod spolupráce, ktorý by sa dal prepísať.",
            "Assembled the email, but the AI polishing pass failed — showing the unpolished draft.": "E-mail bol zostavený, ale úprava pomocou AI zlyhala — zobrazuje sa neupravený koncept.",
            "Gmail sending is unavailable — please reload the page.": "Odosielanie cez Gmail nie je dostupné — obnovte stránku.",

            "SMS — Student Mobility for Studies": "SMS — Študentská mobilita na štúdium",
            "SMT — Student Mobility for Traineeships": "SMT — Študentská mobilita na stáž",
            "STA — Staff Mobility for Teaching": "STA — Mobilita zamestnancov na výučbu",
            "STT — Staff Mobility for Training": "STT — Mobilita zamestnancov na školenie",
            "BIP — Blended Intensive Programme": "BIP — Kombinovaný intenzívny program",
            "Students:": "Študenti:",
            "Staff:": "Zamestnanci:",
            // Statuses
            "New": "Nová",
            "In Progress": "V procese",
            "Signed": "Podpísaná",
            "Rejected": "Zamietnutá",
            "Other": "Ostatné",
            "No status": "Bez stavu",
            "Applications": "Žiadosti",

            // Statistics — new cards and charts
            "No Status Yet": "Zatiaľ bez stavu",
            "Success Rate": "Úspešnosť",
            "Outcome by Country": "Výsledky podľa krajín",
            "signed vs rejected": "podpísané vs zamietnuté",
            "Outcome by Faculty": "Výsledky podľa fakúlt",
            "per STU faculty": "podľa fakulty STU",
            "Who Applies": "Kto žiada",
            "direction": "smer",
            "BIP vs Regular Agreements": "BIP vs bežné dohody",
            "programme type": "typ programu",
            "Required English Level": "Požadovaná úroveň angličtiny",
            "incoming students": "prichádzajúci študenti",
            "Partner → STU": "Partner → STU",
            "STU → partner": "STU → partner",
            "BIP only": "Iba BIP",
            "Regular + BIP": "Bežná + BIP",
            "Regular agreement": "Bežná dohoda",
            "No requirement": "Bez požiadavky",
            "Not sure": "Neisté",

            // Communication — checks
            "No Status": "Bez stavu",
            "Repeat": "Opakovaná",
            "Check email": "Skontrolovať e-mail",
            "This application has no status in the sheet yet.": "Táto žiadosť zatiaľ nemá v tabuľke stav.",
            "Applicant email": "E-mail žiadateľa",
            "Signing person email": "E-mail podpisujúcej osoby",
            "only these look valid:": "platne vyzerajú iba tieto:",
            "does not look like an email address.": "nevyzerá ako e-mailová adresa.",
            "Related applications:": "Súvisiace žiadosti:"

        }

    }

};

// =======================================================
// Translation
// =======================================================

function t(key) {

    if (I18N.language === "en") {
        return key;
    }

    return I18N.translations[I18N.language]?.[key] || key;

}

// =======================================================
// Language
// =======================================================

function getLanguage() {
    return I18N.language;
}

function setLanguage(language) {
    I18N.language = language;
    localStorage.setItem("language", language);

    updateLanguageButtons();
    translatePage();

}

// =======================================================
// Language buttons
// =======================================================

function updateLanguageButtons() {

    document.querySelectorAll(".lang-btn").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.lang === I18N.language
        );

    });

}

// =======================================================
// Translate page
// =======================================================

function translatePage() {

    document
        .querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            element.textContent = t(key);

        });

}

// =======================================================
// Init
// =======================================================

document.addEventListener("DOMContentLoaded", () => {

    updateLanguageButtons();

    document.querySelectorAll(".lang-btn").forEach(button => {

        button.addEventListener("click", () => {

            setLanguage(button.dataset.lang);

        });

    });

    translatePage();

});

// =======================================================
// Generic page translation (Partner Map, Communication,
// and anything rendered later by JavaScript): any text node
// or placeholder/title whose exact text is a dictionary key
// is swapped, and swapped back for English. Data (university
// names, applicant text, emails) never matches a key, and
// [data-no-i18n] / form fields are skipped entirely.
// =======================================================

const I18N_ATTRS = ["placeholder", "title", "aria-label"];
const I18N_PREFIXES = ["Updated ", "Students: ", "Staff: "];

function i18nLookup(original) {
    const trimmed = original.trim();
    if (!trimmed) return null;
    if (I18N.language === "en") return original;
    const dict = I18N.translations[I18N.language] || {};
    if (dict[trimmed]) return original.replace(trimmed, dict[trimmed]);
    for (const p of I18N_PREFIXES) {
        if (trimmed.startsWith(p) && dict[p.trim()]) return original.replace(p.trim(), dict[p.trim()]);
    }
    return null;
}

function i18nSkip(el) {
    return !el || el.closest("script,style,textarea,[data-no-i18n],[data-i18n],[contenteditable=true]");
}

function translateTree(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        if (i18nSkip(node.parentElement)) continue;
        // the page itself rewrote this text since we last touched it
        if (node.__i18nOrig !== undefined && node.nodeValue !== node.__i18nSet) node.__i18nOrig = undefined;
        if (node.__i18nOrig === undefined) node.__i18nOrig = node.nodeValue;
        const out = i18nLookup(node.__i18nOrig);
        if (out === null) { node.__i18nOrig = undefined; continue; }
        if (node.nodeValue !== out) node.nodeValue = out;
        node.__i18nSet = out;
    }
    const els = root.querySelectorAll ? root.querySelectorAll("[placeholder],[title],[aria-label]") : [];
    els.forEach(el => {
        if (el.closest("[data-no-i18n]")) return;
        I18N_ATTRS.forEach(a => {
            if (!el.hasAttribute(a)) return;
            const store = "i18nOrig" + a.replace("-", ""), seen = "i18nSet" + a.replace("-", "");
            if (el.dataset[store] === undefined || el.getAttribute(a) !== el.dataset[seen]) el.dataset[store] = el.getAttribute(a);
            const out = i18nLookup(el.dataset[store]);
            if (out === null) { el.dataset[seen] = el.getAttribute(a); return; }
            if (el.getAttribute(a) !== out) el.setAttribute(a, out);
            el.dataset[seen] = out;
        });
    });
}

(function () {
    const originalTranslatePage = translatePage;
    translatePage = function () {
        originalTranslatePage();
        translateTree(document.body);
    };
    let pending = false;
    const observer = new MutationObserver(() => {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            observer.disconnect();
            translateTree(document.body);
            observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        });
    });
    document.addEventListener("DOMContentLoaded", () => {
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    });
})();
