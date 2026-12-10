async function renderProjectCards() {
  const container = document.querySelector("#projects-grid");
  const res = await fetch("projects.json");
  let projects = await res.json();

  const cards = Object.entries(projects)
    .map(
      ([id, p]) => `
    <div class="project-grid" role="link" tabindex="0" data-href="projects/${id}.html" style="cursor: pointer">
      <img
        style="--object_pos: ${p.imgPos}"
        alt="${p.title}"
        src="images/projects/${id}/main.png"
      />
      <div>
        <h3>${p.title}</h3>
        <div class="half-grid-desc">
          <h4>${p.role}</h4>
          <p>${p.date}</p>
        </div>
        ${p.skills.map((s) => `<span class="skill-word">${s}</span>`).join("\n        ")}
        <p>${p.summary}</p>
      </div>
    </div>`,
    )
    .join("");

  container.innerHTML = `${cards}`;

  container.querySelectorAll(".project-grid").forEach((card) => {
    const go = () => (window.location.href = card.dataset.href);
    card.addEventListener("click", go);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });
}
renderProjectCards();
