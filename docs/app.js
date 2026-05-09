const tiers = [
  {
    kicker: "Tier 1: Commodity / No Real Float",
    name: "Visibility starts the clock.",
    trigger: "Existence or visibility.",
    duration: "Days to months.",
    evidence: "Speed, distribution, and clear execution proof."
  },
  {
    kicker: "Tier 2: Weak Float",
    name: "Disclosure starts the clock.",
    trigger: "Disclosure, reverse engineering, or leak.",
    duration: "Months to 1-2 years.",
    evidence: "Secrecy posture, operating cadence, and a realistic conversion window."
  },
  {
    kicker: "Tier 3: Moderate Float",
    name: "Replication effort starts the clock.",
    trigger: "Meaningful replication attempt requiring investment.",
    duration: "2-5 years.",
    evidence: "Path dependence, market context, operational proof, and comparable systems."
  },
  {
    kicker: "Tier 4: Strong Float",
    name: "Partial constraint symmetry starts the clock.",
    trigger: "Sustained operation under partial constraint symmetry.",
    duration: "5-10+ years.",
    evidence: "Governance, irreversible state, live operation, and constraint disclosure."
  },
  {
    kicker: "Tier 5: Deep / Constitutional Float",
    name: "Full symmetry starts the clock.",
    trigger: "Sustained correct operation under full constraint symmetry.",
    duration: "Asymmetric longevity, not permanence.",
    evidence: "Invariant equivalence, ordering equivalence, responsibility equivalence, and no shortcut paths."
  }
];

const setTier = (index) => {
  const tier = tiers[index];
  document.querySelectorAll(".tier-tab").forEach((tab, tabIndex) => {
    tab.classList.toggle("active", tabIndex === index);
    tab.setAttribute("aria-selected", String(tabIndex === index));
  });
  document.getElementById("tier-kicker").textContent = tier.kicker;
  document.getElementById("tier-name").textContent = tier.name;
  document.getElementById("tier-trigger").textContent = tier.trigger;
  document.getElementById("tier-duration").textContent = tier.duration;
  document.getElementById("tier-evidence").textContent = tier.evidence;
};

document.querySelectorAll(".tier-tab").forEach((tab) => {
  tab.addEventListener("click", () => setTier(Number(tab.dataset.tier)));
});

const formatScore = (score) => Number(score).toFixed(1);

fetch("fundscore-report.json")
  .then((response) => response.json())
  .then((report) => {
    const scores = report.scores;
    document.getElementById("hero-score").textContent = formatScore(scores.overallScore);
    document.getElementById("overall-score").textContent = formatScore(scores.overallScore);
    document.getElementById("coverage-score").textContent = formatScore(scores.coverageScore);
    document.getElementById("quality-score").textContent = formatScore(scores.qualityScore);
    document.getElementById("score-status").textContent = report.status;
    document.querySelector(".score-ring").style.setProperty("--score", String(scores.overallScore * 10));

    const list = document.getElementById("check-list");
    list.innerHTML = "";
    report.coverage.checks.forEach((check) => {
      const item = document.createElement("div");
      item.className = "check-item";
      item.textContent = check.label;
      list.appendChild(item);
    });
  })
  .catch(() => {
    document.getElementById("check-list").textContent = "Fundscore snapshot unavailable.";
  });

