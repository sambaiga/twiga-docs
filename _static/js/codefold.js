/* Fold the source of every code cell of a compiled notebook page.
 *
 * Code is hidden by default so a tutorial reads as a report; each cell gets a "Show code" toggle and the
 * page gets one control to show or hide all of them. The choice is remembered for the browser session.
 */
(function () {
  "use strict";
  const KEY = "twiga-code-visible";

  function setCell(cell, visible) {
    cell.classList.toggle("tw-code-folded", !visible);
    const button = cell.querySelector(":scope > .tw-fold-button");
    if (button) {
      button.textContent = visible ? "Hide code" : "Show code";
      button.setAttribute("aria-expanded", String(visible));
    }
  }

  function init() {
    const cells = Array.from(document.querySelectorAll("div.cell.docutils.container")).filter(
      (cell) => cell.querySelector(":scope > .cell_input")
    );
    if (!cells.length) return;
    const startVisible = sessionStorage.getItem(KEY) === "true";

    cells.forEach((cell) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tw-fold-button";
      button.addEventListener("click", () => setCell(cell, cell.classList.contains("tw-code-folded")));
      cell.insertBefore(button, cell.firstChild);
      setCell(cell, startVisible);
    });

    const all = document.createElement("button");
    all.type = "button";
    all.className = "tw-fold-all";
    const refresh = () => {
      const anyFolded = cells.some((cell) => cell.classList.contains("tw-code-folded"));
      all.textContent = anyFolded ? "Show all code" : "Hide all code";
    };
    all.addEventListener("click", () => {
      const show = cells.some((cell) => cell.classList.contains("tw-code-folded"));
      cells.forEach((cell) => setCell(cell, show));
      sessionStorage.setItem(KEY, String(show));
      refresh();
    });
    cells.forEach((cell) => cell.addEventListener("click", refresh));
    const heading = document.querySelector("article h1, .bd-article h1");
    (heading ? heading.parentNode : document.body).insertBefore(all, heading ? heading.nextSibling : null);
    refresh();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
