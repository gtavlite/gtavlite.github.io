(function () {
  var root = document.documentElement;

  // Theme: remember the last choice, otherwise follow the system setting.
  var saved = localStorage.getItem("theme");
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (saved === "dark" || (!saved && prefersDark)) {
    root.classList.add("dark");
  }

  var toggle = document.getElementById("theme");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var dark = root.classList.toggle("dark");
      localStorage.setItem("theme", dark ? "dark" : "light");
    });
  }

  // Footer date.
  var today = document.getElementById("today");
  if (today) {
    today.textContent = new Date().toDateString();
  }

  // Reading time on note pages, at roughly 200 words a minute.
  var reading = document.querySelector("[data-reading]");
  if (reading) {
    var words = document.querySelector(".post").textContent.trim().split(/\s+/).length;
    var minutes = Math.max(1, Math.round(words / 200));
    reading.textContent = minutes + " min read";
  }

  // Notes list: topic chips plus a text search.
  var list = document.getElementById("list");
  if (!list) {
    return;
  }

  var cards = Array.prototype.slice.call(list.querySelectorAll(".card"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var search = document.getElementById("search");
  var empty = document.getElementById("empty");
  var topic = "all";

  function apply() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (card) {
      var okTopic = topic === "all" || card.getAttribute("data-tag") === topic;
      var okText = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
      var visible = okTopic && okText;
      card.hidden = !visible;
      if (visible) {
        shown++;
      }
    });
    empty.hidden = shown !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      topic = chip.getAttribute("data-filter");
      chips.forEach(function (c) {
        c.classList.toggle("on", c === chip);
      });
      apply();
    });
  });

  search.addEventListener("input", apply);
})();
