// Single source of truth for Hassan Zidan's Portfolio Projects.
// To attach a real recorded video to any project later, simply set `videoUrl`
// to a local MP4 path (e.g. "demos/ecom.mp4") or a YouTube embed URL.
// When `videoUrl` is empty, the portfolio automatically runs the bespoke
// interactive animated demo built for that project.

window.PORTFOLIO_PROJECTS = [
  {
    id: "export-ifc-multi-addin",
    title: "Export-IFC-Multi-Addin",
    category: "aec",
    domain: "AEC / AUTODESK REVIT PLUGIN",
    isPublic: false,
    githubUrl: "",
    videoUrl: "",
    demoType: "revit-ifc",
    shortDesc:
      "Multi-document IFC export automation plugin for Autodesk Revit that streamlines batch BIM deliverables with consistent export presets.",
    summary:
      "Built in C# on top of the Autodesk Revit API to eliminate repetitive manual IFC exports across multi-discipline BIM models (Architectural, Structural, and MEP). Automates batch queuing, coordinate settings, and export verification logs.",
    highlights: [
      "Batch-exports multiple Revit (.rvt) models to IFC 4.0 in a single automated workflow.",
      "Preserves shared coordinates, view filters, and project-specific IFC export configurations.",
      "Thread-safe WPF interface aligned with Revit's single-threaded ExternalEvent API model."
    ],
    stack: ["C#", ".NET", "Revit API", "IFC", "WPF"]
  },
  {
    id: "ifc-cad-viewers",
    title: "IfcWebViewer & AutoCadViewer",
    category: "aec",
    domain: "BIM / 3D WEB & CAD VIEWERS",
    isPublic: false,
    githubUrl: "",
    videoUrl: "",
    demoType: "ifc-viewer",
    shortDesc:
      "Interactive 3D IFC web viewer and AutoCAD desktop viewer for inspecting BIM geometry, layers, and element properties without native CAD licenses.",
    summary:
      "A pair of engineering visualization tools bridging desktop CAD and browser-based BIM workflows. Enables stakeholders to inspect 3D IFC models directly in the browser via Web-IFC alongside C# AutoCAD viewing utilities.",
    highlights: [
      "Browser-based 3D IFC model inspection using Web-IFC / JavaScript with layer visibility controls.",
      "Interactive element picking displaying IFC class, level, material, and geometric quantities.",
      "Companion C# AutoCAD viewer tool for rapid drawing inspection."
    ],
    stack: ["C#", "JavaScript", "Web-IFC", "AutoCAD API", "3D Graphics"]
  },
  {
    id: "ecom-api",
    title: "Ecom — ASP.NET Core 8 E-Commerce API",
    category: "web",
    domain: ".NET 8 / CLEAN ARCHITECTURE API",
    isPublic: true,
    githubUrl: "https://github.com/Hasnzidan/Ecom",
    videoUrl: "",
    demoType: "ecom-api",
    shortDesc:
      "Modular RESTful E-Commerce Web API built with .NET 8, EF Core 8, SQL Server, and layered Clean Architecture ready for Angular frontends.",
    summary:
      "A production-structured E-Commerce backend separated into Core, Infrastructure, and API layers. Features centralized .NET 8 IExceptionHandler middleware, Repository + UnitOfWork patterns, AutoMapper DTO projection, CORS, and Swagger/OpenAPI docs.",
    highlights: [
      "Clean 3-layer separation: Ecom.core, Ecom.infrastructure, and Ecom.API.",
      "Centralized .NET 8 GlobalExceptionHandler & standardized RESTful HTTP status codes (200/201/404/500).",
      "AutoMapper DTOs, EF Core 8 with SQL Server, CORS for Angular, and Swagger UI."
    ],
    stack: [".NET 8", "ASP.NET Core", "EF Core 8", "SQL Server", "AutoMapper", "Angular"]
  },
  {
    id: "blog-platform",
    title: "Blog — Bilingual ASP.NET Core MVC Platform",
    category: "web",
    domain: "ASP.NET CORE MVC / FULL-STACK",
    isPublic: true,
    githubUrl: "https://github.com/Hasnzidan/Blog",
    videoUrl: "",
    demoType: "blog-mvc",
    shortDesc:
      "Full-featured Arabic/English blogging platform with ASP.NET Core Identity, role-based Admin Area, localization, search, and hardened file uploads.",
    summary:
      "A complete content management and blogging web application built with ASP.NET Core MVC. Supports full Arabic (ar-SA) & English (en-US) localization, secure Identity authentication, unique SEO slugs, and an Admin management area.",
    highlights: [
      "Full bilingual support (Arabic & English) via IStringLocalizer & Resource files.",
      "ASP.NET Core Identity with Admin/User roles and dedicated Areas/Admin dashboard.",
      "Hardened image upload pipeline (extension allowlist, 2MB limit, GUID filenames) & unique slug generation."
    ],
    stack: ["C#", "ASP.NET Core MVC", "Identity", "EF Core", "SQL Server", "Localization"]
  },
  {
    id: "restaurant-management",
    title: "Restaurant Management System",
    category: "web",
    domain: ".NET 8 / ASP.NET CORE MVC",
    isPublic: true,
    githubUrl: "https://github.com/Hasnzidan/Restaurant-Management-System",
    videoUrl: "",
    demoType: "restaurant-mvc",
    shortDesc:
      "Web-based restaurant operations platform managing menus, daily specials, chef profiles, galleries, and customer table reservations.",
    summary:
      "Built on .NET 8 ASP.NET Core MVC with Identity and SQL Server to streamline both back-of-house menu administration and front-of-house customer reservations and inquiries.",
    highlights: [
      "End-to-end management for Products, Specials, Tables, Chefs, Customers, and Galleries.",
      "Integrated ASP.NET Core Identity authentication with dedicated Areas.",
      "Entity Framework Core 8 with SQL Server and code-first Migrations."
    ],
    stack: [".NET 8", "ASP.NET Core MVC", "EF Core 8", "Identity", "SQL Server", "Bootstrap"]
  },
  {
    id: "student-management",
    title: "Student Management System",
    category: "desktop-mobile",
    domain: "C# WINFORMS / DESKTOP APP",
    isPublic: true,
    githubUrl: "https://github.com/Hasnzidan/Student-Management-System",
    videoUrl: "",
    demoType: "student-winforms",
    shortDesc:
      "Windows desktop portal built with C# WinForms, Entity Framework (EDMX), and SQL Server for managing students, departments, and users.",
    summary:
      "A desktop academic management application enabling staff to authenticate, administer user accounts, organize academic departments, and maintain student records backed by SQL Server.",
    highlights: [
      "Dedicated WinForms modules for Login, SignUp, Departments, Users, and Student Details.",
      "Database-First Entity Framework (.edmx) model with strongly-typed entities and stored procedures.",
      "SQL Server integration via ADO.NET DataSets and EF context."
    ],
    stack: ["C#", "WinForms", "Entity Framework", "SQL Server", "Visual Studio"]
  },
  {
    id: "healthcare-android",
    title: "HealthCare — Android Mobile App",
    category: "desktop-mobile",
    domain: "ANDROID / JAVA MOBILE APP",
    isPublic: true,
    githubUrl: "https://github.com/Hasnzidan/HealthCare",
    videoUrl: "",
    demoType: "healthcare-android",
    shortDesc:
      "Native Android healthcare companion built with Java and Material Design for appointment scheduling, medication reminders, and health records.",
    summary:
      "A native Android mobile application designed to strengthen communication between patients and healthcare providers with a clean Material Components UI and Gradle build setup.",
    highlights: [
      "Patient-centric workflows for appointments, medication schedules, and personal health records.",
      "Built with AndroidX AppCompat, Material Components, and ConstraintLayout.",
      "Configured with JUnit and Espresso testing dependencies."
    ],
    stack: ["Java", "Android SDK", "Material Design", "Gradle", "AndroidX"]
  }
];
