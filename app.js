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
  const demoMediaContainer = document.getElementById("demoMediaContainer");
  const demoControls = document.getElementById("demoControls");
  const btnPlayPause = document.getElementById("btnPlayPause");
  const btnReplay = document.getElementById("btnReplay");
  const timelineFill = document.getElementById("timelineFill");
  const demoTimer = document.getElementById("demoTimer");

  let activeDemoController = null;

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function formatTime(ms) {
    const totalSec = Math.floor(ms / 1000);
    const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function renderProjects(filter = "all") {
    grid.innerHTML = "";
    const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const badgeClass = project.isPublic ? "badge-public" : "badge-private";
      const badgeText = project.isPublic ? "PUBLIC REPO" : "PRIVATE / ENTERPRISE";

      card.innerHTML = `
        <div class="card-preview" data-project-id="${project.id}" role="button" tabindex="0" aria-label="Watch demo for ${project.title}">
          <canvas width="640" height="360"></canvas>
          <span class="visibility-badge ${badgeClass}">${badgeText}</span>
          <div class="play-overlay">
            <span class="play-circle">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
              Watch Demo
            </span>
          </div>
        </div>
        <div class="card-body">
          <span class="card-domain">${project.domain}</span>
          <h3>${project.title}</h3>
          <p>${project.shortDesc}</p>
          <div class="tag-list">
            ${project.stack.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="card-actions">
            <button type="button" class="card-btn card-btn-demo" data-project-id="${project.id}">
              Watch Demo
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

      const thumbCanvas = card.querySelector(".card-preview canvas");
      if (thumbCanvas && window.DemoEngine) {
        window.DemoEngine.renderStaticThumbnail(thumbCanvas, project.demoType);
      }
    });
  }

  function openDemoModal(projectId) {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;

    stopActiveDemo();

    modalDomain.textContent = project.domain;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalHighlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");
    modalTags.innerHTML = project.stack.map((t) => `<span>${t}</span>`).join("");

    modalActions.innerHTML =
      project.isPublic && project.githubUrl
        ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View Source on GitHub &nearr;</a>`
        : `<span class="btn btn-ghost" style="cursor:default;">Private / Enterprise Project — Code Confidential</span>`;

    demoMediaContainer.innerHTML = "";

    if (project.videoUrl && project.videoUrl.trim() !== "") {
      demoControls.style.display = "none";
      if (project.videoUrl.includes("youtube.com") || project.videoUrl.includes("youtu.be") || project.videoUrl.includes("loom.com")) {
        const iframe = document.createElement("iframe");
        iframe.src = project.videoUrl;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        demoMediaContainer.appendChild(iframe);
      } else {
        const video = document.createElement("video");
        video.src = project.videoUrl;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        demoMediaContainer.appendChild(video);
      }
    } else {
      demoControls.style.display = "flex";
      btnPlayPause.textContent = "Pause";
      const canvas = document.createElement("canvas");
      canvas.width = 800;
      canvas.height = 450;
      demoMediaContainer.appendChild(canvas);

      activeDemoController = window.DemoEngine.startModalDemo(
        canvas,
        project.demoType,
        (progress, elapsed, duration) => {
          timelineFill.style.width = `${(progress * 100).toFixed(1)}%`;
          demoTimer.textContent = `${formatTime(elapsed)} / ${formatTime(duration)}`;
        }
      );
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function stopActiveDemo() {
    if (activeDemoController) {
      activeDemoController.stop();
      activeDemoController = null;
    }
  }

  function closeDemoModal() {
    stopActiveDemo();
    demoMediaContainer.innerHTML = "";
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  grid.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-project-id]");
    if (trigger) {
      openDemoModal(trigger.getAttribute("data-project-id"));
    }
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const trigger = e.target.closest(".card-preview[data-project-id]");
      if (trigger) {
        e.preventDefault();
        openDemoModal(trigger.getAttribute("data-project-id"));
      }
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

  btnPlayPause.addEventListener("click", () => {
    if (!activeDemoController) return;
    const paused = activeDemoController.togglePause();
    btnPlayPause.textContent = paused ? "Play" : "Pause";
  });

  btnReplay.addEventListener("click", () => {
    if (!activeDemoController) return;
    activeDemoController.replay();
    btnPlayPause.textContent = "Pause";
  });

  modalClose.addEventListener("click", closeDemoModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeDemoModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeDemoModal();
  });

  if (window.DemoEngine) {
    window.DemoEngine.startHeroCanvas();
  }
  renderProjects("all");
})();
