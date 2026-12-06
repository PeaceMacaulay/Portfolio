// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Live Lagos WAT clock
const clockEl = document.getElementById("lagos-time");
if (clockEl) {
  const updateClock = () => {
    try {
      const now = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
      clockEl.textContent = `${now} WAT`;
    } catch {
      clockEl.textContent = "WAT";
    }
  };
  updateClock();
  setInterval(updateClock, 30000);
}

// Sticky nav border + top scroll progress bar
const navEl = document.getElementById("site-nav");
const progressEl = document.getElementById("scroll-progress");
const onScroll = () => {
  const y = window.scrollY;
  if (navEl) navEl.classList.toggle("is-scrolled", y > 12);
  if (progressEl) {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
    progressEl.style.transform = `scaleX(${pct})`;
  }
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile menu toggle
const toggleBtn = document.querySelector(".nav__toggle");
const mobileMenu = document.getElementById("mobile-menu");
if (toggleBtn && mobileMenu) {
  const setOpen = (open) => {
    toggleBtn.setAttribute("aria-expanded", String(open));
    toggleBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.hidden = !open;
  };

  toggleBtn.addEventListener("click", () => {
    setOpen(toggleBtn.getAttribute("aria-expanded") !== "true");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileMenu.hidden) setOpen(false);
  });
}

// Active nav link highlight
const navLinks = Array.from(document.querySelectorAll(".nav__links a[href^='#']"));
const trackedSections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && trackedSections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  trackedSections.forEach((sec) => navObserver.observe(sec));
}

// Fade sections in and animate the degree ring when in view
const revealTargets = document.querySelectorAll(".bento, .section");
revealTargets.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-in"));
}

// Live Interactive BI Explorer (Real regional figures from Peace's Adidas US Sales report)
const SANDBOX_DATA = [
  { region: "West", revenue: 36, profit: 13, tier: "top", note: "West leads all US territories with $36M in sales and $13M in operating profit (36.1% margin)." },
  { region: "Northeast", revenue: 25, profit: 10, tier: "top", note: "Northeast ranks second in volume at $25M sales and delivers a strong 40.0% operating profit margin." },
  { region: "Southeast", revenue: 21, profit: 8, tier: "top", note: "Southeast matches South in top line sales ($21M) at a 38.1% operating margin." },
  { region: "South", revenue: 21, profit: 9, tier: "growth", note: "South achieves the highest regional profitability across the country at 42.9% operating margin." },
  { region: "Midwest", revenue: 17, profit: 7, tier: "growth", note: "Midwest holds the smallest sales base ($17M) while maintaining a healthy 41.2% margin, signaling room to scale." }
];

const sbBars = document.getElementById("sb-bars");
if (sbBars) {
  const metricBtns = Array.from(document.querySelectorAll("[data-metric]"));
  const regionBtns = Array.from(document.querySelectorAll("[data-region]"));
  const k1Label = document.getElementById("sb-k1-label");
  const k1Val = document.getElementById("sb-k1-val");
  const k1Sub = document.getElementById("sb-k1-sub");
  const k2Label = document.getElementById("sb-k2-label");
  const k2Val = document.getElementById("sb-k2-val");
  const k2Sub = document.getElementById("sb-k2-sub");
  const k3Val = document.getElementById("sb-k3-val");
  const k3Sub = document.getElementById("sb-k3-sub");
  const chartTitle = document.getElementById("sb-chart-title");
  const insightText = document.getElementById("sb-insight-text");

  let activeMetric = "revenue";
  let activeRegion = "all";

  const getFiltered = () => {
    if (activeRegion === "top") return SANDBOX_DATA.slice(0, 3);
    if (activeRegion === "growth") return SANDBOX_DATA.filter((d) => d.tier === "growth");
    return SANDBOX_DATA;
  };

  const renderSandbox = () => {
    const rows = getFiltered().map((d) => ({
      ...d,
      margin: Number(((d.profit / d.revenue) * 100).toFixed(1))
    }));

    const totalRev = rows.reduce((s, d) => s + d.revenue, 0);
    const totalProf = rows.reduce((s, d) => s + d.profit, 0);
    const blendedMargin = ((totalProf / totalRev) * 100).toFixed(1);

    const sorted = [...rows].sort((a, b) => b[activeMetric] - a[activeMetric]);
    const leader = sorted[0];
    const maxVal = activeMetric === "margin" ? 50 : Math.max(...rows.map((d) => d[activeMetric]));

    k1Label.textContent = "Selected Revenue";
    k1Val.textContent = `$${totalRev.toFixed(1)}M`;
    k1Sub.textContent = `Across ${rows.length} US regions`;

    k2Label.textContent = "Operating Profit";
    k2Val.textContent = `$${totalProf.toFixed(1)}M`;
    k2Sub.textContent = `${blendedMargin}% blended margin`;

    k3Val.textContent = leader.region;
    if (activeMetric === "margin") {
      k3Sub.textContent = `${leader.margin}% top operating margin`;
      chartTitle.textContent = "Regional Operating Margin (%)";
    } else if (activeMetric === "profit") {
      const share = ((leader.profit / totalProf) * 100).toFixed(1);
      k3Sub.textContent = `$${leader.profit}.0M profit · ${share}% share`;
      chartTitle.textContent = "Regional Operating Profit (USD)";
    } else {
      const share = ((leader.revenue / totalRev) * 100).toFixed(1);
      k3Sub.textContent = `$${leader.revenue}.0M sales · ${share}% share`;
      chartTitle.textContent = "Regional Revenue Breakdown (USD)";
    }

    sbBars.innerHTML = rows
      .map((d) => {
        const val = d[activeMetric];
        const widthPct = Math.max(18, Math.round((val / maxVal) * 100));
        const valLabel = activeMetric === "margin" ? `${val}%` : `$${val}M`;
        const insideLabel =
          activeMetric === "margin"
            ? `$${d.profit}M of $${d.revenue}M`
            : `${d.margin}% margin`;
        return `
          <div class="sb-row" data-note="${d.note}" tabindex="0">
            <span class="sb-row__name">${d.region}</span>
            <div class="sb-track">
              <div class="sb-fill" style="--w:${widthPct}%"><span>${insideLabel}</span></div>
            </div>
            <span class="sb-row__val">${valLabel}</span>
          </div>
        `;
      })
      .join("");

    const defaultSummary =
      activeMetric === "margin"
        ? `South leads efficiency at 42.9% operating margin, followed by Midwest at 41.2%, showing high profit discipline outside peak volume hubs.`
        : `West ($36M) and Northeast ($25M) deliver 50.8% of total US revenue, while South posts the highest regional operating margin at 42.9%.`;
    insightText.textContent = activeRegion === "all" ? defaultSummary : leader.note;

    sbBars.querySelectorAll(".sb-row").forEach((row) => {
      const show = () => {
        insightText.textContent = row.dataset.note;
      };
      row.addEventListener("mouseenter", show);
      row.addEventListener("focus", show);
      row.addEventListener("click", show);
    });
  };

  metricBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMetric = btn.dataset.metric;
      metricBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderSandbox();
    });
  });

  regionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRegion = btn.dataset.region;
      regionBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderSandbox();
    });
  });

  renderSandbox();
}

// Step 01 interactive Data QA / SQL tab toggle
const miniTabs = Array.from(document.querySelectorAll(".mini-tab"));
const uiPanes = Array.from(document.querySelectorAll(".ui-pane"));
miniTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.pane;
    miniTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });
    uiPanes.forEach((pane) => {
      pane.hidden = pane.dataset.paneContent !== target;
    });
  });
});

// Project tool filtering
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const projectCards = Array.from(document.querySelectorAll(".project"));

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
    });
  });
});

// Interactive Case Study Modal (Business Question, Approach, Findings, Recommendation)
const PROJECTS = [
  {
    title: "Adidas US Sales & Margin Dashboard",
    tool: "Power BI",
    toolClass: "pill-tag--pbi",
    domain: "Retail Analytics",
    img: "assets/projects/adidas-sales.jpg",
    question:
      "Which regions, product lines, states, and retail partners contribute the highest operating profit across $120.17M in US sales?",
    approach:
      "Cleaned retail transaction tables in Power Query, created DAX measures for total revenue, operating profit, and unit share, and designed a six visual executive overview.",
    findings: [
      "West ($36M sales and $13M profit) and Northeast ($25M sales) accounted for more than half of total US revenue.",
      "Men's Street Footwear ($28M) and Women's Apparel ($24M) led product line revenue, outperforming Women's Athletic Footwear ($14M) by 2x.",
      "New York ($8.7M) and California ($8.6M) topped state demand, while In Store (37.9%) and Outlet (34.3%) drove 72% of unit volume."
    ],
    recommendation:
      "Prioritise inventory allocation for Men's Street Footwear across West Gear and Foot Locker in New York, California, and Florida while auditing Online conversion to lift digital share beyond 27.8%."
  },
  {
    title: "Enterprise Project Management Report",
    tool: "Power BI",
    toolClass: "pill-tag--pbi",
    domain: "Operations & PMO",
    img: "assets/projects/project-management.jpg",
    question:
      "Where is enterprise capital creating measurable value across departments, and why are nearly half of portfolio projects stalled or cancelled?",
    approach:
      "Structured 99 departmental project records across Admin & BI, Ecommerce, Sales & Marketing, and Supply Chain with DAX status gauges, regional benefit splits, and manager cost rankings.",
    findings: [
      "Quantified four primary value pillars: 238M Income Generation, 222M Process Improvement, 219M Working Capital, and 195M Cost Reduction.",
      "Surfaced major execution drag via KPI gauges: 30.30% Completed and 25.25% In Progress compared to 27.27% Cancelled and 17.17% On Hold.",
      "North led regional benefit contribution at 34.43%, while high complexity projects consumed the largest share of manager budgets."
    ],
    recommendation:
      "Introduce a formal stage gate review before the Develop phase on high complexity initiatives to reduce the 27.3% cancellation rate and reallocate funds toward top performing North region programs."
  },
  {
    title: "Tuye Gadget Electronics Sales Report",
    tool: "Power BI",
    toolClass: "pill-tag--pbi",
    domain: "Ecommerce",
    img: "assets/projects/tuye-gadgets.jpg",
    question:
      "Which SKUs drive total revenue versus order volume across US cities, and which hours and days produce peak demand?",
    approach:
      "Processed 185.95K electronics order lines covering 19 products in Power BI, adding time of day slicers (Morning, Afternoon, Night, Midnight) and daily and monthly trend curves.",
    findings: [
      "Flagship devices generated the highest revenue (MacBook Pro 8.0M, iPhone 4.8M, ThinkPad 4.1M), whereas low cost accessories led unit volume (AAA Batteries 31K, AA Batteries 28K).",
      "San Francisco (8.3M), Los Angeles (5.5M), and New York City (4.7M) emerged as the top three metro revenue hubs.",
      "Daily revenue peaked on Tuesday (5.09M) and dipped on Thursday (4.84M), alongside strong year end seasonality."
    ],
    recommendation:
      "Bundle high volume accessories (charging cables and AirPods) at checkout with MacBook and iPhone orders, and schedule promotional ad spend around peak afternoon hours and Tuesday demand spikes."
  },
  {
    title: "Nigerian Shipping & Logistics Report",
    tool: "Power BI",
    toolClass: "pill-tag--pbi",
    domain: "Logistics & Supply Chain",
    img: "assets/projects/shipping-analysis.jpg",
    question:
      "Which interstate courier corridors generate the highest charges, and where are delivery delays hurting SLA reliability?",
    approach:
      "Aggregated 77 shipment records totaling ₦580K across Nigerian origin and destination hubs in Power BI, pairing interactive Delivery Status and Revenue Category slicers with weekly delay trends.",
    findings: [
      "Measured delivery performance at 75.32% On Time, 16.88% Delayed, and 7.79% Pending across all active shipments.",
      "Abuja to Ibadan, Kano to Enugu, and Abuja to Benin ranked as the top revenue routes, with Abuja leading origin volume and Ibadan leading destination charges.",
      "Delay days spiked sharply every Tuesday before dropping to near zero on Thursday, exposing a recurring weekly dispatch bottleneck."
    ],
    recommendation:
      "Rebalance Tuesday fleet capacity on the Abuja to Ibadan and Kano to Enugu corridors to bring delayed orders below 10% and lift overall on time SLA above 85%."
  },
  {
    title: "Multi Region Sales & Segment Dashboard",
    tool: "Power BI",
    toolClass: "pill-tag--pbi",
    domain: "Global Retail",
    img: "assets/projects/global-sales.jpg",
    question:
      "How do customer segments and international markets compare on unit demand, category mix, and net profit?",
    approach:
      "Modeled global order transactions covering ₦14.1M in revenue and 158K units in Power BI with dynamic city filtering, customer segment donuts, and regional profit comparisons.",
    findings: [
      "Consumer accounts generated 50.86% of revenue, followed by Corporate at 30.79% and Home Office at 18.35%.",
      "LATAM and Europe produced nearly all market profitability, while Pacific Asia and Africa contributed minimal net profit relative to footprint.",
      "Cardio Equipment, Fishing, and Camping led category revenue, with noticeable monthly drops in November and December."
    ],
    recommendation:
      "Focus retention campaigns on high margin Consumer and Corporate buyers in LATAM and Europe while reviewing fulfillment costs in underperforming Pacific Asia and Africa markets."
  },
  {
    title: "Vrinda Store 2022 Annual Sales Report",
    tool: "Microsoft Excel",
    toolClass: "pill-tag--excel",
    domain: "Customer Analytics",
    img: "assets/projects/vrinda-store.jpg",
    question:
      "Which customer demographics, states, and ecommerce marketplaces drove annual store revenue in 2022?",
    approach:
      "Cleaned raw retail sales logs in Microsoft Excel, built linked Pivot Tables across gender, age bracket, order status, state, and category, and connected them to an interactive Channel slicer.",
    findings: [
      "Women accounted for 65% of total 2022 sales compared to 35% for men, with buyers aged 30 to 49 placing the largest share of orders.",
      "Amazon, Myntra, and Flipkart generated the overwhelming majority of marketplace revenue, while Delivered orders dominated fulfillment status.",
      "Maharashtra, Karnataka, and Uttar Pradesh led state level sales, with Set, Kurta, and Western Dress ranking as the top categories."
    ],
    recommendation:
      "Direct seasonal marketing budgets toward women aged 30 to 49 in the top five states, focusing promotional inventory on Sets and Kurtas across Amazon, Myntra, and Flipkart."
  }
];

const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbTool = document.getElementById("lb-tool");
  const lbDomain = document.getElementById("lb-domain");
  const lbQuestion = document.getElementById("lb-question");
  const lbApproach = document.getElementById("lb-approach");
  const lbFindings = document.getElementById("lb-findings");
  const lbRec = document.getElementById("lb-rec");
  const prevBtn = document.getElementById("lb-prev");
  const nextBtn = document.getElementById("lb-next");
  let currentIndex = 0;

  const renderModal = (idx) => {
    currentIndex = (idx + PROJECTS.length) % PROJECTS.length;
    const item = PROJECTS[currentIndex];
    lbImg.src = item.img;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbTool.textContent = item.tool;
    lbTool.className = `pill-tag ${item.toolClass}`;
    lbDomain.textContent = item.domain;
    lbQuestion.textContent = item.question;
    lbApproach.textContent = item.approach;
    lbFindings.innerHTML = item.findings.map((f) => `<li>${f}</li>`).join("");
    lbRec.textContent = item.recommendation;
  };

  const openModal = (idx) => {
    renderModal(idx);
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
  };

  const closeModal = () => {
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
  };

  projectCards.forEach((card) => {
    const idx = Number(card.dataset.index);
    card.addEventListener("click", () => openModal(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(idx);
      }
    });
  });

  lightbox.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeModal));
  if (prevBtn) prevBtn.addEventListener("click", () => renderModal(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderModal(currentIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") renderModal(currentIndex - 1);
    if (e.key === "ArrowRight") renderModal(currentIndex + 1);
  });
}

// One-click copy email button
const copyBtn = document.querySelector(".copy-btn");
if (copyBtn) {
  const tagEl = copyBtn.querySelector(".copy-btn__tag");
  let timer;
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email");
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.classList.add("is-copied");
      if (tagEl) tagEl.textContent = "Copied!";
      clearTimeout(timer);
      timer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        if (tagEl) tagEl.textContent = "Copy";
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
