(() => {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("glavni-meni");

  function setMenu(open) {
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Zatvori meni" : "Otvori meni");
    menu.hidden = !open;
  }

  burger.addEventListener("click", () => {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });
  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  const dayNames = ["ned", "pon", "uto", "sri", "čet", "pet", "sub"];
  const dayFull = ["nedjelju", "ponedjeljak", "utorak", "srijedu", "četvrtak", "petak", "subotu"];
  const months = ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"];

  const weekdaySlots = ["09:00", "11:00", "13:00", "15:00", "17:00", "18:30"];
  const fridaySlots = ["09:00", "10:30", "12:00", "13:30", "14:30"];

  const daysEl = document.getElementById("days");
  const slotsEl = document.getElementById("slots");
  const result = document.getElementById("booking-result");
  const prepared = document.getElementById("prepared");
  const copyBtn = document.getElementById("copy-msg");
  const copyStatus = document.getElementById("copy-status");

  let selectedDay = null;
  let selectedSlot = null;

  function upcomingDays(count) {
    const out = [];
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + 1);
    while (out.length < count) {
      const wd = d.getDay();
      if (wd >= 1 && wd <= 5) out.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    return out;
  }

  function formatDate(d) {
    return d.getDate() + ". " + months[d.getMonth()];
  }

  function messageText() {
    if (!selectedDay || !selectedSlot) return "";
    return "Zdravo, želim da zakažem pregled dioptrije u Optici NOVA za " +
      dayFull[selectedDay.getDay()] + ", " + formatDate(selectedDay) + " u " + selectedSlot + ".";
  }

  function renderSlots() {
    slotsEl.innerHTML = "";
    selectedSlot = null;
    result.hidden = true;
    copyStatus.textContent = "";
    if (!selectedDay) return;
    const slots = selectedDay.getDay() === 5 ? fridaySlots : weekdaySlots;
    slots.forEach((slot) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = slot;
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        selectedSlot = slot;
        slotsEl.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        prepared.textContent = messageText();
        result.hidden = false;
        copyStatus.textContent = "";
      });
      slotsEl.appendChild(b);
    });
  }

  upcomingDays(6).forEach((d, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "option");
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = '<span class="d-name">' + dayNames[d.getDay()] + '</span><span class="d-num">' + d.getDate() + "." + (d.getMonth() + 1) + ".</span>";
    b.addEventListener("click", () => {
      selectedDay = d;
      daysEl.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      renderSlots();
    });
    daysEl.appendChild(b);
    if (i === 0) {
      // leave unselected until user chooses
    }
  });

  copyBtn.addEventListener("click", async () => {
    const text = messageText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = "Poruka je kopirana.";
    } catch (err) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      copyStatus.textContent = "Poruka je kopirana.";
    }
  });
})();
