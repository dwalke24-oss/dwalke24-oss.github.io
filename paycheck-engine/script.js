// Paycheck Engine — portfolio demo
// Static prototype. Every opportunity below is FICTIONAL sample data:
// no real employers, listings, links or personal information.
// No network calls are made.

(function () {
  "use strict";

  var opportunities = [
    {
      role: "Growth Strategy Analyst",
      company: "Saguaro Lantern Co.",
      location: "Phoenix, AZ",
      type: "Full-Time",
      deadline: "Dec 28",
      matched: ["strategy", "analysis", "AI/business"],
      description:
        "Support the strategy team in sizing new markets, building simple " +
        "business cases and turning research into clear recommendations for " +
        "leadership. The role sits between finance and operations, with room " +
        "to shape how the team uses AI tools in its analysis.",
      surfaced: [
        "Strong overlap with your strategy and analysis focus",
        "Explicit interest in applying AI to business decisions",
        "Deadline is close enough to act on this week",
        "Location and schedule fit your preferences"
      ]
    },
    {
      role: "Strategy & Operations Associate",
      company: "Quietwater Health Collective",
      location: "Tempe, AZ",
      type: "Full-Time",
      deadline: "Jan 4",
      matched: ["strategy", "operations", "analysis"],
      description:
        "Work with clinic leaders to find where processes slow down, test " +
        "small improvements and report on what changed. Expect a mix of " +
        "data work, interviews and short written briefs.",
      surfaced: [
        "Combines strategy with hands-on operations work",
        "Analysis is central to the day-to-day role",
        "Early-career friendly, with mentorship described"
      ]
    },
    {
      role: "AI Business Analyst",
      company: "Bluehour Freight Works",
      location: "Remote (US)",
      type: "Full-Time",
      deadline: "Jan 9",
      matched: ["AI/business", "analysis", "process design"],
      description:
        "Help a logistics team decide where AI-assisted workflows make sense, " +
        "document current processes and measure results after rollout. " +
        "Comfort explaining technical ideas to non-technical teams matters " +
        "more than deep engineering skills.",
      surfaced: [
        "Directly matches your AI and business interests",
        "Process design is a stated core responsibility",
        "Remote role with a reasonable deadline"
      ]
    },
    {
      role: "Product Insights Analyst",
      company: "Ocotillo & Finch Studio",
      location: "Scottsdale, AZ",
      type: "Full-Time",
      deadline: "Jan 15",
      matched: ["analysis", "strategy", "research"],
      description:
        "Turn customer research and usage data into insights the product " +
        "team can act on. You'll run small studies, synthesize findings and " +
        "help prioritize what gets built next.",
      surfaced: [
        "Analysis and research lead the role",
        "Close to product strategy decisions",
        "Smaller team with broad responsibilities"
      ]
    }
  ];

  var index = 0;

  var $ = function (id) { return document.getElementById(id); };
  var body = $("card-body");
  var saveBtn = $("save");
  var detail = $("detail");

  function current() {
    return opportunities[index];
  }

  function renderCard(item) {
    $("role").textContent = item.role;
    $("company").textContent = item.company;
    $("location").textContent = item.location;
    $("type").textContent = item.type;
    $("deadline").textContent = item.deadline;
    $("matched").textContent = item.matched.join(" · ");
    saveBtn.setAttribute("aria-pressed", "false");
    saveBtn.textContent = "Save";
  }

  function renderDetail(item) {
    $("d-role").textContent = item.role;
    $("d-company").textContent = item.company;
    $("d-location").textContent = item.location;
    $("d-type").textContent = item.type;
    $("d-deadline").textContent = item.deadline;
    $("d-description").textContent = item.description;

    var list = $("d-surfaced");
    list.textContent = "";
    item.surfaced.forEach(function (reason) {
      var li = document.createElement("li");
      li.textContent = reason;
      list.appendChild(li);
    });
  }

  function showClear() {
    $("lede").textContent = "You're clear for today.";
    $("card").innerHTML =
      '<div class="clear">' +
        '<p class="clear-title">That\u2019s everything.</p>' +
        '<p class="clear-text">I\u2019ll keep watching and bring you the next one when it\u2019s worth it.</p>' +
      '</div>';
    $("waiting").textContent = "";
  }

  function advance() {
    if (index >= opportunities.length - 1) {
      showClear();
      return;
    }

    body.classList.add("is-leaving");
    window.setTimeout(function () {
      index += 1;
      renderCard(current());
      body.classList.remove("is-leaving");
    }, 220);
  }

  function openDetail() {
    renderDetail(current());
    if (typeof detail.showModal === "function") {
      detail.showModal();
    } else {
      detail.setAttribute("open", ""); // very old browsers
    }
    detail.scrollTop = 0;
    $("d-role").focus();
  }

  function closeDetail() {
    if (typeof detail.close === "function") {
      detail.close();
    } else {
      detail.removeAttribute("open");
    }
  }

  $("skip").addEventListener("click", advance);
  $("next").addEventListener("click", advance);
  $("view").addEventListener("click", openDetail);
  $("back").addEventListener("click", closeDetail);

  // Clicking the dimmed backdrop also returns to the briefing.
  detail.addEventListener("click", function (e) {
    if (e.target === detail) closeDetail();
  });

  saveBtn.addEventListener("click", function () {
    var saved = saveBtn.getAttribute("aria-pressed") === "true";
    saveBtn.setAttribute("aria-pressed", String(!saved));
    saveBtn.textContent = saved ? "Save" : "Saved";
  });

  renderCard(current());
})();
