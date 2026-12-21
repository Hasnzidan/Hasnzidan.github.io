(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const grid = document.getElementById("projectsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const yearEl = document.getElementById("year");

  const modal = document.getElementById("demoModal");
  const modalClose = document.getElementById("modalClose");
  const modalDomain = document.getElementById("modalDomain");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalTags = document.getElementById("modalTags");
  const modalActions = document.getElementById("modalActions");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function renderProjects(filter = "all") {
    grid.innerHTML = "";
    const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const badgeClass = project.isPublic ? "badge-public" : "badge-private";
      const badgeText = project.isPublic ? "PUBLIC REPO" : "PRIVATE";

      const previewHighlights = (project.highlights || [])
        .slice(0, 2)
        .map((h) => `<li>${h}</li>`)
        .join("");

      card.innerHTML = `
        <div class="card-body">
          <div class="card-top-row">
            <span class="card-domain">${project.domain}</span>
            <span class="visibility-pill ${badgeClass}">${badgeText}</span>
          </div>
          <h3>${project.title}</h3>
          <p class="card-desc">${project.shortDesc}</p>
          <ul class="card-points">${previewHighlights}</ul>
          <div class="tag-list">
            ${project.stack.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="card-actions">
            <button type="button" class="card-btn card-btn-demo" data-project-id="${project.id}">
              View Details
            </button>
            ${
              project.isPublic && project.githubUrl
                ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="card-btn card-btn-repo">GitHub &nearr;</a>`
                : `<span class="card-btn card-btn-repo" style="opacity:0.65; cursor:default;">Private Code</span>`
            }
          </div>
        </div>
      `;

      grid.appendChild(card);
    });
  }

  function openProjectModal(projectId) {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;

    modalDomain.textContent = project.domain;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalHighlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");
    modalTags.innerHTML = project.stack.map((t) => `<span>${t}</span>`).join("");

    modalActions.innerHTML =
      project.isPublic && project.githubUrl
        ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View Source on GitHub &nearr;</a>`
        : `<span class="btn btn-ghost" style="cursor:default;">Private / Enterprise Project — Code Confidential</span>`;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  grid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-project-id]");
    if (trigger) {
      openProjectModal(trigger.getAttribute("data-project-id"));
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.getAttribute("data-filter"));
    });
  });

  modalClose.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeProjectModal();
  });

  if (window.DemoEngine) {
    window.DemoEngine.startHeroCanvas();
  }
  renderProjects("all");
})();
