const experiences = [
      {
        role: "Senior HR & Administration Executive",
        company: "Matriz Solutions",
        date: "July 2026 – Present",
        points: [
          "End-to-end recruitment, screening, interviewing, and onboarding of employees.",
          "Manpower planning and resource allocation based on business requirements.",
          "Recruited candidates through WorkIndia, Naukri, Indeed, OLX, and WhatsApp—sourcing, calling, scheduling interviews, and managing joining formalities.",
          "Employee attendance, leave management, HR documentation, and payroll coordination.",
          "Employee engagement, grievance handling, conflict resolution, and Performance Management System (PMS) tracking.",
          "Training and development coordination, HR policy implementation, and compliance monitoring.",
          "Vendor and manpower agency coordination, plus full portfolio audit management.",
          "Employee retention monitoring, HR MIS reporting, and coordination with department heads."
        ]
      },
      {
        role: "Senior HR & Admin Executive",
        company: "Roshan Management Services",
        date: "Apr 2025 – June 2026",
        points: [
          "Managed payroll administration, attendance, leave records, and employee documentation.",
          "Coordinated end-to-end recruitment and onboarding via WorkIndia, Naukri, Indeed, OLX, and WhatsApp.",
          "Supported audit documentation, portfolio audit coordination, vendor coordination, and day-to-day office administration.",
          "Prepared HR reports, payroll records, and statutory compliance documentation.",
          "Ensured adherence to company policies and the Code of Conduct; coordinated company events and engagement activities."
        ]
      },
      {
        role: "Assistant Manager",
        company: "Aquatic Diving",
        date: "Dec 2023 – Mar 2025",
        points: [
          "Handled daily HR activities including attendance, shift roster, leave, and headcount for diving and office staff.",
          "Recruited Dive Instructors, Dive Masters, Boat Operators, Lifeguards, and Office Staff through WorkIndia, Naukri, Indeed, OLX, and referrals.",
          "Verified and maintained diving certifications (PADI, SSI, First Aid, Medical Fitness, and license validity).",
          "Prepared and managed HR Audit and Safety Audit documentation, ensuring compliance readiness.",
          "Coordinated batch scheduling, client batches, staff deployment, diving training, safety awareness programs, and team events."
        ]
      },
      {
        role: "Senior HR Executive",
        company: "NINOS IT Solution",
        date: "May 2022 – Nov 2022",
        points: [
          "Managed recruitment activities, candidate screening, and interview coordination.",
          "Coordinated onboarding and maintained employee records and HR reports.",
          "Supported employees with HR policy queries, administrative requirements, and statutory compliance."
        ]
      },
      {
        role: "HR & Admin Executive / Admission Counselor",
        company: "HITECH IAS Academy",
        date: "Jul 2021 – May 2022",
        points: [
          "Handled HR administration, staff attendance, leave, payroll support, and office management.",
          "Counselled students and parents on IAS/UPSC batches, fees, faculty, and timings; converted enquiry leads via calls, WhatsApp, and walk-ins.",
          "Coordinated with faculty for class schedules, test series, study materials, and batch management.",
          "Maintained admission records, fee collection details, and student databases in Excel; organized seminars, demo classes, and orientations."
        ]
      },
      {
        role: "HR & Admin Executive",
        company: "ARASUR BUILDERS",
        date: "Dec 2016 – May 2019",
        points: [
          "Handled complete HR and Admin activities for construction sites and head office.",
          "Managed site attendance, muster roll, shift roster, leave, and daily headcount for workers and staff.",
          "Recruited Site Engineers, Supervisors, Masons, Helpers, and Office Staff via WorkIndia, Naukri, Indeed, OLX, and contractors.",
          "Prepared salary, wages, PF, ESI, labour compliance, HR audit, and safety documents.",
          "Managed site logistics including materials, vehicles, accommodation, food, ID cards, safety training, and festival events."
        ]
      },
      {
        role: "HR & Admin Executive",
        company: "THIRDWARE SOLUTION LIMITED",
        date: "Oct 2013 – Nov 2014",
        points: [
          "Handled complete HR and Admin activities for IT employees and support staff.",
          "Recruited IT and Non-IT candidates through Naukri, Indeed, WorkIndia, and referrals.",
          "Managed attendance, leave, shift roster, onboarding, offer letters, ID cards, exit formalities, and HR audit files.",
          "Took care of office administration including vendor management, stationery, asset management, housekeeping, and employee events."
        ]
      },
      {
        role: "HR & Admin Executive",
        company: "THE CRAM GROUP",
        date: "Jan 2010 – Sep 2013",
        points: [
          "Handled complete HR and Admin activities for office and field employees.",
          "Recruited via Naukri and referrals; scheduled and coordinated online Skype interviews through joining.",
          "Managed daily attendance, leave, shift roster, headcount reports, offer letters, and payroll coordination.",
          "Handled vendor management, facilities, stationery, travel arrangements, training programs, and team engagement."
        ]
      },
      {
        role: "Sr. Customer Support Executive",
        company: "GET IT INFO SERVICES PVT LTD",
        date: "May 2007 – Jan 2010",
        points: [
          "Managed directory services customer calls across Tamil Nadu (Chennai, Coimbatore, Madurai, Trichy, Salem, Tirunelveli, Erode, and more).",
          "Collected, verified, and updated business listing details while achieving daily call targets and maintaining data accuracy.",
          "Maintained daily call reports, area-wise data, and follow-ups in Excel in coordination with sales and data teams."
        ]
      }
    ];

    const list = document.getElementById("exp-list");
    experiences.forEach((item, i) => {
      const open = i < 2;
      const el = document.createElement("article");
      el.className = "glass-card exp-card reveal";
      el.innerHTML = `
        <div class="exp-top" data-idx="${i}">
          <div>
            <div class="exp-role">${item.role}</div>
            <div class="exp-company">${item.company}</div>
          </div>
          <span class="exp-date">${item.date}</span>
        </div>
        <div class="exp-body ${open ? "" : "collapsed"}" id="exp-${i}">
          <ul>${item.points.map((p) => `<li>${p}</li>`).join("")}</ul>
        </div>
        <button class="toggle-btn" data-idx="${i}">${open ? "Hide details ▲" : "View details ▼"}</button>
      `;
      list.appendChild(el);
    });

    list.addEventListener("click", (e) => {
      const t = e.target.closest("[data-idx]");
      if (!t) return;
      const idx = t.dataset.idx;
      const body = document.getElementById(`exp-${idx}`);
      const btn = t.closest(".exp-card").querySelector(".toggle-btn");
      const closed = body.classList.toggle("collapsed");
      btn.textContent = closed ? "View details ▼" : "Hide details ▲";
    });

    const toast = document.getElementById("toast");
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigator.clipboard.writeText(btn.dataset.copy).then(() => {
          toast.textContent = `Copied: ${btn.dataset.copy}`;
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 2200);
        });
      });
    });

    document.addEventListener("mousemove", (e) => {
      document.querySelectorAll(".glass-card").forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        c.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    });

    const obs = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

    document.getElementById("year").textContent = new Date().getFullYear();

    // Soft floating rose-gold bokeh background animation
    const canvas = document.getElementById("ember-canvas");
    const ctx = canvas.getContext("2d");
    let w, h, orbs;

    function initCanvas() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      orbs = Array.from({ length: 28 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 18 + 6,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -Math.random() * 0.22 - 0.05,
        a: Math.random() * 0.09 + 0.03,
        rose: Math.random() > 0.45
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const o of orbs) {
        o.x += o.vx;
        o.y += o.vy;
        if (o.y + o.r < 0) {
          o.y = h + o.r;
          o.x = Math.random() * w;
        }
        const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        g.addColorStop(0, o.rose ? `rgba(230, 168, 149, ${o.a})` : `rgba(243, 220, 200, ${o.a})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", initCanvas);
    initCanvas();
    draw();