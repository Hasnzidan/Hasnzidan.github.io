// Bespoke 60fps HTML5 Canvas Demo Engine for Hero 3D BIM Wireframe
// and 7 tailored interactive project walkthrough demos.

(function () {
  const CYAN = "#38bdf8";
  const AMBER = "#f59e0b";
  const GREEN = "#34d399";
  const INDIGO = "#818cf8";
  const MUTED = "#94a3b8";
  const TEXT = "#f1f5f9";
  const PANEL = "rgba(15, 23, 42, 0.9)";
  const BORDER = "rgba(148, 163, 184, 0.22)";

  // ---------------------------------------------------------------------------
  // 1. HERO 3D ISOMETRIC BIM BUILDING WIREFRAME
  // ---------------------------------------------------------------------------
  function startHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let angle = 0.6;

    const floors = [
      { y: -1.1, w: 1.35, d: 1.05 },
      { y: -0.45, w: 1.35, d: 1.05 },
      { y: 0.2, w: 1.05, d: 0.9 },
      { y: 0.85, w: 1.05, d: 0.9 },
      { y: 1.35, w: 0.65, d: 0.65 }
    ];

    function project(x, y, z, rot, cx, cy, scale) {
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      const rx = x * cos - z * sin;
      const rz = x * sin + z * cos;
      const tilt = 0.52;
      const py = y * Math.cos(tilt) - rz * Math.sin(tilt);
      return { x: cx + rx * scale, y: cy - py * scale, depth: rz };
    }

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(56, 189, 248, 0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 26) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 26) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      const cx = w * 0.5;
      const cy = h * 0.53;
      const scale = 96;

      ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
      for (let i = -2; i <= 2; i++) {
        const a = project(i * 0.9, -1.15, -1.8, angle, cx, cy, scale);
        const b = project(i * 0.9, -1.15, 1.8, angle, cx, cy, scale);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        const c = project(-1.8, -1.15, i * 0.9, angle, cx, cy, scale);
        const d = project(1.8, -1.15, i * 0.9, angle, cx, cy, scale);
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(d.x, d.y);
        ctx.stroke();
      }

      const floorPts = floors.map((f) => {
        const hw = f.w / 2;
        const hd = f.d / 2;
        return [
          project(-hw, f.y, -hd, angle, cx, cy, scale),
          project(hw, f.y, -hd, angle, cx, cy, scale),
          project(hw, f.y, hd, angle, cx, cy, scale),
          project(-hw, f.y, hd, angle, cx, cy, scale)
        ];
      });

      floorPts.forEach((pts, idx) => {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < 4; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.closePath();
        ctx.fillStyle = idx === floorPts.length - 1 ? "rgba(245, 158, 11, 0.12)" : "rgba(56, 189, 248, 0.08)";
        ctx.fill();
        ctx.strokeStyle = idx === floorPts.length - 1 ? AMBER : CYAN;
        ctx.lineWidth = idx === floorPts.length - 1 ? 1.8 : 1.3;
        ctx.stroke();

        if (idx < floorPts.length - 1) {
          const next = floorPts[idx + 1];
          for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(next[i].x, next[i].y);
            ctx.strokeStyle = "rgba(56, 189, 248, 0.52)";
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }

        pts.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.7, 0, Math.PI * 2);
          ctx.fillStyle = idx === floorPts.length - 1 ? AMBER : CYAN;
          ctx.fill();
        });
      });

      const ox = 54;
      const oy = h - 42;
      const axes = [
        { label: "X", v: project(0.45, 0, 0, angle, 0, 0, 62), color: "#f87171" },
        { label: "Y", v: project(0, 0, 0.45, angle, 0, 0, 62), color: GREEN },
        { label: "Z", v: project(0, 0.45, 0, angle, 0, 0, 62), color: CYAN }
      ];
      axes.forEach((ax) => {
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + ax.v.x, oy + ax.v.y);
        ctx.strokeStyle = ax.color;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = ax.color;
        ctx.font = "600 10px 'JetBrains Mono', monospace";
        ctx.fillText(ax.label, ox + ax.v.x + 4, oy + ax.v.y + 3);
      });

      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      roundRect(ctx, w - 178, 18, 160, 56, 8);
      ctx.fill();
      ctx.strokeStyle = BORDER;
      ctx.stroke();
      ctx.fillStyle = CYAN;
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText("IFC4 :: TOWER_CORE", w - 166, 36);
      ctx.fillStyle = MUTED;
      ctx.font = "400 10px 'JetBrains Mono', monospace";
      ctx.fillText("Elements: 4,280", w - 166, 52);
      ctx.fillStyle = GREEN;
      ctx.fillText("Status: Validated ✓", w - 166, 66);

      angle += 0.0055;
      requestAnimationFrame(draw);
    }

    draw();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawWindowChrome(ctx, w, h, title, badgeText, badgeColor) {
    ctx.fillStyle = "#060a12";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(148, 163, 184, 0.045)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(15, 23, 42, 0.95)";
    ctx.fillRect(0, 0, w, 34);
    ctx.strokeStyle = BORDER;
    ctx.beginPath();
    ctx.moveTo(0, 34);
    ctx.lineTo(w, 34);
    ctx.stroke();

    ["#ef4444", "#f59e0b", "#22c55e"].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(18 + i * 16, 17, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    ctx.fillStyle = MUTED;
    ctx.font = "500 12px 'JetBrains Mono', monospace";
    ctx.fillText(title, 72, 21);

    if (badgeText) {
      const bw = ctx.measureText(badgeText).width + 18;
      ctx.fillStyle = "rgba(56, 189, 248, 0.14)";
      roundRect(ctx, w - bw - 14, 8, bw, 19, 5);
      ctx.fill();
      ctx.fillStyle = badgeColor || CYAN;
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText(badgeText, w - bw - 5, 21);
    }
  }

  function renderRevitIfcDemo(ctx, w, h, p) {
    drawWindowChrome(ctx, w, h, "Autodesk Revit :: Export-IFC-Multi-Addin (WPF)", "IFC 4.0 BATCH", AMBER);

    const files = [
      { name: "01_TowerA_Architecture.rvt", size: "148 MB", start: 0.05, end: 0.36 },
      { name: "02_TowerA_Structural.rvt", size: "94 MB", start: 0.32, end: 0.64 },
      { name: "03_TowerA_MEP_Systems.rvt", size: "182 MB", start: 0.6, end: 0.92 }
    ];

    ctx.fillStyle = PANEL;
    roundRect(ctx, 24, 52, w * 0.58, h - 76, 10);
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.stroke();

    ctx.fillStyle = TEXT;
    ctx.font = "600 14px 'Space Grotesk', sans-serif";
    ctx.fillText("Multi-Document Export Queue", 42, 80);
    ctx.fillStyle = MUTED;
    ctx.font = "400 11px 'JetBrains Mono', monospace";
    ctx.fillText("Preset: IFC4 Reference View | Shared Coordinates: ON", 42, 98);

    files.forEach((f, i) => {
      const y = 122 + i * 76;
      const localP = Math.max(0, Math.min(1, (p - f.start) / (f.end - f.start)));
      const done = localP >= 1;

      ctx.fillStyle = "rgba(30, 41, 59, 0.65)";
      roundRect(ctx, 40, y, w * 0.58 - 32, 60, 8);
      ctx.fill();

      ctx.fillStyle = TEXT;
      ctx.font = "500 12px 'JetBrains Mono', monospace";
      ctx.fillText(f.name, 54, y + 23);

      ctx.fillStyle = done ? GREEN : localP > 0 ? CYAN : MUTED;
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      const status = done ? "EXPORTED ✓" : localP > 0 ? `${Math.round(localP * 100)}%` : "QUEUED";
      ctx.fillText(status, w * 0.58 - 95, y + 23);

      const barW = w * 0.58 - 64;
      ctx.fillStyle = "rgba(148, 163, 184, 0.16)";
      roundRect(ctx, 54, y + 37, barW, 8, 4);
      ctx.fill();

      if (localP > 0) {
        ctx.fillStyle = done ? GREEN : CYAN;
        roundRect(ctx, 54, y + 37, barW * localP, 8, 4);
        ctx.fill();
      }
    });

    const rx = w * 0.62 + 10;
    const rw = w - rx - 24;
    ctx.fillStyle = PANEL;
    roundRect(ctx, rx, 52, rw, h - 76, 10);
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.stroke();

    ctx.fillStyle = AMBER;
    ctx.font = "600 13px 'Space Grotesk', sans-serif";
    ctx.fillText("Revit API Console", rx + 16, 80);

    const logs = [
      { t: 0.02, msg: "> ExternalEvent raised", c: MUTED },
      { t: 0.1, msg: "> Opening Architecture.rvt", c: CYAN },
      { t: 0.36, msg: "✓ Exported 14,820 IFC entities", c: GREEN },
      { t: 0.42, msg: "> Opening Structural.rvt", c: CYAN },
      { t: 0.64, msg: "✓ Exported 8,340 IFC entities", c: GREEN },
      { t: 0.68, msg: "> Opening MEP_Systems.rvt", c: CYAN },
      { t: 0.92, msg: "✓ Batch complete (3/3 IFCs)", c: GREEN },
      { t: 0.95, msg: "> Output: /Deliverables/IFC4/", c: AMBER }
    ];

    let ly = 110;
    logs.forEach((l) => {
      if (p >= l.t) {
        ctx.fillStyle = l.c;
        ctx.font = "400 11px 'JetBrains Mono', monospace";
        ctx.fillText(l.msg, rx + 16, ly);
        ly += 25;
      }
    });
  }

  function renderIfcViewerDemo(ctx, w, h, p) {
    drawWindowChrome(ctx, w, h, "IfcWebViewer :: Web-IFC 3D Engine", "WEBGL / IFC", CYAN);

    const vx = 24;
    const vy = 52;
    const vw = w * 0.61;
    const vh = h - 76;
    ctx.fillStyle = "#08101f";
    roundRect(ctx, vx, vy, vw, vh, 10);
    ctx.fill();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
    ctx.stroke();

    const rot = p * Math.PI * 2 + 0.5;
    const cx = vx + vw * 0.5;
    const cy = vy + vh * 0.54;
    const sc = Math.min(vw, vh) * 0.28;

    function proj(x, y, z) {
      const rx = x * Math.cos(rot) - z * Math.sin(rot);
      const rz = x * Math.sin(rot) + z * Math.cos(rot);
      const py = y * 0.86 - rz * 0.48;
      return { x: cx + rx * sc, y: cy - py * sc };
    }

    const levels = [-0.9, -0.25, 0.4, 1.05];
    const selectedLevel = Math.floor(p * 3) % 3;

    levels.forEach((y, idx) => {
      const pts = [proj(-1, y, -0.8), proj(1, y, -0.8), proj(1, y, 0.8), proj(-1, y, 0.8)];
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      pts.slice(1).forEach((pt) => ctx.lineTo(pt.x, pt.y));
      ctx.closePath();
      const highlight = idx === selectedLevel + 1;
      ctx.fillStyle = highlight ? "rgba(245, 158, 11, 0.22)" : "rgba(56, 189, 248, 0.08)";
      ctx.fill();
      ctx.strokeStyle = highlight ? AMBER : CYAN;
      ctx.lineWidth = highlight ? 2.2 : 1.2;
      ctx.stroke();

      if (idx < levels.length - 1) {
        const nextY = levels[idx + 1];
        const npts = [proj(-1, nextY, -0.8), proj(1, nextY, -0.8), proj(1, nextY, 0.8), proj(-1, nextY, 0.8)];
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(npts[i].x, npts[i].y);
          ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    });

    const rx = vx + vw + 16;
    const rw = w - rx - 24;
    ctx.fillStyle = PANEL;
    roundRect(ctx, rx, vy, rw, vh, 10);
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.stroke();

    ctx.fillStyle = CYAN;
    ctx.font = "600 13px 'Space Grotesk', sans-serif";
    ctx.fillText("IFC Property Inspector", rx + 16, vy + 28);

    const items = [
      ["Entity", selectedLevel === 0 ? "IfcSlab #2041" : selectedLevel === 1 ? "IfcWall #3812" : "IfcBeam #5109"],
      ["Level", `Level 0${selectedLevel + 1}`],
      ["Material", selectedLevel === 2 ? "Structural Steel" : "Reinforced Concrete"],
      ["Volume", selectedLevel === 0 ? "42.6 m³" : selectedLevel === 1 ? "18.4 m³" : "6.2 m³"],
      ["Fire Rating", "2HR (Validated)"]
    ];

    items.forEach(([k, v], idx) => {
      const y = vy + 62 + idx * 38;
      ctx.fillStyle = MUTED;
      ctx.font = "400 11px 'JetBrains Mono', monospace";
      ctx.fillText(k, rx + 16, y);
      ctx.fillStyle = TEXT;
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      ctx.fillText(v, rx + 16, y + 16);
    });
  }

  function renderEcomApiDemo(ctx, w, h, p) {
    drawWindowChrome(ctx, w, h, "Ecom.API (.NET 8) :: Clean Architecture & Swagger", "RESTful API", GREEN);

    const nodes = [
      { label: "Angular UI", sub: "CORS Enabled", x: 36, c: INDIGO },
      { label: "Ecom.API", sub: "Controllers + IExceptionHandler", x: w * 0.27, c: CYAN },
      { label: "Ecom.core", sub: "Entities + DTOs + IUnitOfWork", x: w * 0.54, c: AMBER },
      { label: "Infrastructure", sub: "EF Core 8 + SQL Server", x: w * 0.78, c: GREEN }
    ];

    const ny = 66;
    const nw = w * 0.19;
    const nh = 68;

    nodes.forEach((n, idx) => {
      const active = Math.floor(p * 4) === idx;
      ctx.fillStyle = active ? "rgba(56, 189, 248, 0.16)" : PANEL;
      roundRect(ctx, n.x, ny, nw, nh, 9);
      ctx.fill();
      ctx.strokeStyle = active ? n.c : BORDER;
      ctx.lineWidth = active ? 2 : 1;
      ctx.stroke();

      ctx.fillStyle = n.c;
      ctx.font = "600 12px 'Space Grotesk', sans-serif";
      ctx.fillText(n.label, n.x + 12, ny + 28);
      ctx.fillStyle = MUTED;
      ctx.font = "400 9.5px 'JetBrains Mono', monospace";
      ctx.fillText(n.sub.slice(0, 22), n.x + 12, ny + 48);

      if (idx < nodes.length - 1) {
        const ax = n.x + nw + 4;
        const bx = nodes[idx + 1].x - 4;
        ctx.strokeStyle = CYAN;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ax, ny + nh / 2);
        ctx.lineTo(bx, ny + nh / 2);
        ctx.stroke();
      }
    });

    const px = 36 + (w - 96) * ((p * 2) % 1);
    ctx.beginPath();
    ctx.arc(px, ny + nh / 2, 5, 0, Math.PI * 2);
    ctx.fillStyle = AMBER;
    ctx.fill();

    ctx.fillStyle = PANEL;
    roundRect(ctx, 36, 158, w - 72, h - 182, 10);
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.stroke();

    const step = p < 0.5 ? 0 : 1;
    const method = step === 0 ? "GET" : "POST";
    const route = "/api/products";
    const status = step === 0 ? "200 OK" : "201 Created";

    ctx.fillStyle = step === 0 ? CYAN : GREEN;
    roundRect(ctx, 54, 174, 58, 24, 5);
    ctx.fill();
    ctx.fillStyle = "#04101f";
    ctx.font = "700 11px 'JetBrains Mono', monospace";
    ctx.fillText(method, 68, 190);

    ctx.fillStyle = TEXT;
    ctx.font = "600 13px 'JetBrains Mono', monospace";
    ctx.fillText(route, 124, 190);

    ctx.fillStyle = GREEN;
    ctx.fillText(status, w - 165, 190);

    const jsonLines =
      step === 0
        ? [
            "[",
            '  { "id": 101, "name": "Mechanical Keyboard", "price": 129.99, "category": "Hardware" },',
            '  { "id": 102, "name": "4K Engineering Monitor", "price": 449.00, "category": "Displays" }',
            "]"
          ]
        : [
            "{",
            '  "statusCode": 201,',
            '  "message": "Product has been added.",',
            '  "handledBy": "ProductsController -> UnitOfWork -> AppDbContext"',
            "}"
          ];

    jsonLines.forEach((line, i) => {
      ctx.fillStyle = i % 2 === 0 ? "#cbd5e1" : CYAN;
      ctx.font = "400 11.5px 'JetBrains Mono', monospace";
      ctx.fillText(line, 56, 226 + i * 24);
    });
  }

  function renderBlogMvcDemo(ctx, w, h, p) {
    const isArabic = p >= 0.5;
    drawWindowChrome(
      ctx,
      w,
      h,
      "Blog :: ASP.NET Core MVC + Identity + Localization",
      isArabic ? "LANG: AR-SA" : "LANG: EN-US",
      CYAN
    );

    ctx.fillStyle = PANEL;
    roundRect(ctx, 28, 52, w - 56, 54, 10);
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.stroke();

    ctx.fillStyle = TEXT;
    ctx.font = "700 16px 'Space Grotesk', sans-serif";
    ctx.fillText(isArabic ? "منصة المدونة التقنية (AR)" : "Tech Engineering Blog (EN)", 48, 84);

    ctx.fillStyle = "rgba(52, 211, 153, 0.16)";
    roundRect(ctx, w - 210, 64, 162, 28, 6);
    ctx.fill();
    ctx.fillStyle = GREEN;
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    ctx.fillText("Areas/Admin :: Authorized", w - 198, 82);

    const cards = [
      { title: "Clean Architecture in .NET 8", slug: "/post/clean-architecture-dotnet-8", tag: "Backend" },
      { title: "Securing ASP.NET Core File Uploads", slug: "/post/securing-file-uploads", tag: "Security" },
      { title: "Revit API + IFC Automation Guide", slug: "/post/revit-api-ifc-guide", tag: "AEC/BIM" }
    ];

    cards.forEach((c, i) => {
      const y = 124 + i * 74;
      const active = Math.floor(p * 3) === i;
      ctx.fillStyle = active ? "rgba(56, 189, 248, 0.12)" : PANEL;
      roundRect(ctx, 28, y, w - 56, 62, 10);
      ctx.fill();
      ctx.strokeStyle = active ? CYAN : BORDER;
      ctx.stroke();

      ctx.fillStyle = TEXT;
      ctx.font = "600 13.5px 'Space Grotesk', sans-serif";
      ctx.fillText(c.title, 48, y + 26);

      ctx.fillStyle = MUTED;
      ctx.font = "400 11px 'JetBrains Mono', monospace";
      ctx.fillText(`Slug: ${c.slug}  |  Thumbnail: Verified .webp`, 48, y + 46);

      ctx.fillStyle = AMBER;
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      ctx.fillText(c.tag, w - 110, y + 36);
    });
  }

  function renderRestaurantDemo(ctx, w, h, p) {
    drawWindowChrome(ctx, w, h, "Restaurant Management System (.NET 8 MVC)", "LIVE FLOOR", AMBER);

    ctx.fillStyle = PANEL;
    roundRect(ctx, 28, 52, w * 0.52, h - 76, 10);
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.stroke();

    ctx.fillStyle = TEXT;
    ctx.font = "600 14px 'Space Grotesk', sans-serif";
    ctx.fillText("Table Reservations (TablesController)", 46, 80);

    const activeTable = Math.floor(p * 6);
    for (let i = 0; i < 6; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const tx = 48 + col * ((w * 0.52 - 56) / 3);
      const ty = 104 + row * 105;
      const reserved = i <= activeTable;
      ctx.fillStyle = reserved ? "rgba(245, 158, 11, 0.18)" : "rgba(52, 211, 153, 0.14)";
      roundRect(ctx, tx, ty, 96, 82, 10);
      ctx.fill();
      ctx.strokeStyle = reserved ? AMBER : GREEN;
      ctx.stroke();

      ctx.fillStyle = TEXT;
      ctx.font = "700 14px 'Space Grotesk', sans-serif";
      ctx.fillText(`Table 0${i + 1}`, tx + 18, ty + 36);
      ctx.fillStyle = reserved ? AMBER : GREEN;
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText(reserved ? "RESERVED" : "AVAILABLE", tx + 18, ty + 58);
    }

    const rx = w * 0.52 + 44;
    const rw = w - rx - 28;
    ctx.fillStyle = PANEL;
    roundRect(ctx, rx, 52, rw, h - 76, 10);
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.stroke();

    ctx.fillStyle = CYAN;
    ctx.font = "600 14px 'Space Grotesk', sans-serif";
    ctx.fillText("Menu & Chef Specials", rx + 18, 80);

    const dishes = [
      ["Grilled Ribeye", "$28.00", "Chef Special"],
      ["Truffle Pasta", "$19.50", "Popular"],
      ["Seafood Platter", "$34.00", "New"],
      ["Artisan Tiramisu", "$9.50", "Dessert"]
    ];
    dishes.forEach(([name, price, tag], i) => {
      const dy = 108 + i * 56;
      ctx.fillStyle = "rgba(30, 41, 59, 0.6)";
      roundRect(ctx, rx + 16, dy, rw - 32, 46, 8);
      ctx.fill();
      ctx.fillStyle = TEXT;
      ctx.font = "600 12px 'Inter', sans-serif";
      ctx.fillText(name, rx + 28, dy + 22);
      ctx.fillStyle = MUTED;
      ctx.font = "400 10px 'JetBrains Mono', monospace";
      ctx.fillText(tag, rx + 28, dy + 37);
      ctx.fillStyle = GREEN;
      ctx.font = "700 12px 'JetBrains Mono', monospace";
      ctx.fillText(price, rx + rw - 82, dy + 27);
    });
  }

  function renderStudentWinformsDemo(ctx, w, h, p) {
    drawWindowChrome(ctx, w, h, "ITIPR :: Student Management System (C# WinForms)", "EF + SQL SERVER", INDIGO);

    ctx.fillStyle = PANEL;
    roundRect(ctx, 24, 52, 168, h - 76, 10);
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.stroke();

    const tabs = ["Dashboard", "Students", "Departments", "Users", "Reports"];
    const activeTab = Math.floor(p * 4) % 4;
    tabs.forEach((t, i) => {
      const y = 74 + i * 44;
      if (i === activeTab) {
        ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
        roundRect(ctx, 36, y - 16, 144, 34, 7);
        ctx.fill();
      }
      ctx.fillStyle = i === activeTab ? CYAN : MUTED;
      ctx.font = "600 12px 'Inter', sans-serif";
      ctx.fillText(t, 48, y + 6);
    });

    const gx = 208;
    const gw = w - gx - 24;
    ctx.fillStyle = PANEL;
    roundRect(ctx, gx, 52, gw, h - 76, 10);
    ctx.fill();
    ctx.strokeStyle = BORDER;
    ctx.stroke();

    ctx.fillStyle = TEXT;
    ctx.font = "600 14px 'Space Grotesk', sans-serif";
    ctx.fillText(`Academic Records — ${tabs[activeTab]}`, gx + 18, 80);

    const rows = [
      ["#1041", "Omar Khaled", "Computer Science", "Active"],
      ["#1042", "Sara Mahmoud", "Software Eng.", "Active"],
      ["#1043", "Youssef Adel", "Information Sys.", "Active"],
      ["#1044", "Nour Hassan", "AI & Data", "Active"]
    ];

    rows.forEach((r, i) => {
      const y = 104 + i * 54;
      ctx.fillStyle = i === activeTab ? "rgba(129, 140, 248, 0.16)" : "rgba(30, 41, 59, 0.5)";
      roundRect(ctx, gx + 16, y, gw - 32, 42, 7);
      ctx.fill();

      ctx.fillStyle = CYAN;
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      ctx.fillText(r[0], gx + 28, y + 25);
      ctx.fillStyle = TEXT;
      ctx.font = "500 12px 'Inter', sans-serif";
      ctx.fillText(r[1], gx + 94, y + 25);
      ctx.fillStyle = MUTED;
      ctx.fillText(r[2], gx + 235, y + 25);
      ctx.fillStyle = GREEN;
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      ctx.fillText(r[3], gx + gw - 84, y + 25);
    });
  }

  function renderHealthcareDemo(ctx, w, h, p) {
    drawWindowChrome(ctx, w, h, "HealthCare :: Native Android Application (Java)", "API 33 / MATERIAL", GREEN);

    const pw = 230;
    const ph = h - 76;
    const px = w * 0.5 - pw / 2;
    const py = 48;

    ctx.fillStyle = "#0d1628";
    roundRect(ctx, px, py, pw, ph, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#060a12";
    roundRect(ctx, px + 76, py + 8, 78, 12, 6);
    ctx.fill();

    ctx.fillStyle = TEXT;
    ctx.font = "700 14px 'Space Grotesk', sans-serif";
    ctx.fillText("HealthCare Companion", px + 22, py + 48);

    const cards = [
      { title: "Next Appointment", sub: "Dr. Ahmed • 10:30 AM", color: CYAN },
      { title: "Medication Reminder", sub: "Vitamin D3 • Taken ✓", color: GREEN },
      { title: "Health Records", sub: "Lab Results Updated", color: AMBER }
    ];

    const hi = Math.floor(p * 3);
    cards.forEach((c, i) => {
      const cy = py + 68 + i * 74;
      ctx.fillStyle = i === hi ? "rgba(56, 189, 248, 0.16)" : "rgba(30, 41, 59, 0.72)";
      roundRect(ctx, px + 16, cy, pw - 32, 60, 12);
      ctx.fill();
      ctx.strokeStyle = i === hi ? c.color : BORDER;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = c.color;
      ctx.font = "600 12px 'Space Grotesk', sans-serif";
      ctx.fillText(c.title, px + 28, cy + 25);
      ctx.fillStyle = MUTED;
      ctx.font = "400 11px 'Inter', sans-serif";
      ctx.fillText(c.sub, px + 28, cy + 44);
    });
  }

  const RENDERERS = {
    "revit-ifc": renderRevitIfcDemo,
    "ifc-viewer": renderIfcViewerDemo,
    "ecom-api": renderEcomApiDemo,
    "blog-mvc": renderBlogMvcDemo,
    "restaurant-mvc": renderRestaurantDemo,
    "student-winforms": renderStudentWinformsDemo,
    "healthcare-android": renderHealthcareDemo
  };

  window.DemoEngine = {
    startHeroCanvas,
    renderStaticThumbnail(canvas, demoType) {
      const ctx = canvas.getContext("2d");
      const fn = RENDERERS[demoType] || renderEcomApiDemo;
      fn(ctx, canvas.width, canvas.height, 0.55);
    },
    startModalDemo(canvas, demoType, onProgress) {
      const ctx = canvas.getContext("2d");
      const fn = RENDERERS[demoType] || renderEcomApiDemo;
      const DURATION_MS = 15000;
      let elapsed = 0;
      let lastTs = performance.now();
      let paused = false;
      let rafId = null;

      function loop(ts) {
        const dt = ts - lastTs;
        lastTs = ts;
        if (!paused) {
          elapsed = (elapsed + dt) % DURATION_MS;
        }
        const progress = elapsed / DURATION_MS;
        fn(ctx, canvas.width, canvas.height, progress);
        if (onProgress) onProgress(progress, elapsed, DURATION_MS);
        rafId = requestAnimationFrame(loop);
      }

      rafId = requestAnimationFrame(loop);

      return {
        togglePause() {
          paused = !paused;
          return paused;
        },
        replay() {
          elapsed = 0;
          paused = false;
        },
        stop() {
          if (rafId) cancelAnimationFrame(rafId);
        }
      };
    }
  };
})();
