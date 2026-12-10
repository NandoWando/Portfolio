async function loadProject() {
  const box = document.querySelector(".project-skills");
  if (!box) return;

  const id =
    document.body.dataset.project ||
    location.pathname.split("/").pop().replace(".html", "");

  const res = await fetch("../projects.json");
  const projects = await res.json();

  projects[id].skills.forEach((skill) => {
    const span = document.createElement("span");
    span.className = "skill-word";
    span.textContent = skill;
    box.prepend(span);
  });
  document.querySelector("#summary p").innerHTML =
    projects[id].summary + document.querySelector("#summary p").innerHTML;
}
loadProject();
