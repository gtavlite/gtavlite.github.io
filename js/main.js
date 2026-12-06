(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem("theme");

  if (saved === "dark") {
    root.classList.add("dark");
  }

  document.getElementById("theme").addEventListener("click", function () {
    var dark = root.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  });

  document.getElementById("today").textContent = new Date().toDateString();
})();
