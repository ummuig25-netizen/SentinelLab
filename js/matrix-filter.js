/**
 * SentinelLab — Filtro interactivo de la matriz de permisos por departamento
 */
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn[data-filter]");
  const rows = document.querySelectorAll("#permissions-table tbody tr[data-group]");

  if (!buttons.length || !rows.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      rows.forEach((row) => {
        const matches = selected === "all" || row.dataset.group === selected;
        row.style.display = matches ? "" : "none";
      });
    });
  });
});
