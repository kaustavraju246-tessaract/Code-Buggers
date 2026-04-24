
// ===== USER ACTION =====

function injectIncident() {
  const inputEl = document.getElementById("userInput");
  const input = inputEl.value.toLowerCase().trim();

  if (!input) {
    alert("Please enter an issue");
    return;
  }

  processIncident(input, "User reported");
  inputEl.value = "";
}

function autoDetect() {
  const samples = ["wifi down", "server crash", "power failure"];
  const random = samples[Math.floor(Math.random() * samples.length)];

  document.getElementById("userInput").value = random;
  processIncident(random, "Auto detected");
}

// ===== INCIDENT PIPELINE =====

function processIncident(input, source) {
  const inc = generateIncident(input);

  addIncident(inc);
  addLog(`${source}: ${input}`);

  handleEscalation(inc);
}

// ===== AGENT BRAIN =====

function generateIncident(input) {

  const rules = [
    {
      keyword: "wifi",
      data: {
        title: "📶 WiFi Failure",
        action: "Router restarted automatically",
        severity: "HIGH"
      }
    },
    {
      keyword: "crash",
      data: {
        title: "💻 Server Crash",
        action: "Server restarted and logs analyzed",
        severity: "CRITICAL"
      }
    },
    {
      keyword: "power",
      data: {
        title: "⚡ Power Failure",
        action: "Switched to backup power",
        severity: "CRITICAL"
      }
    }
  ];

  for (let rule of rules) {
    if (input.includes(rule.keyword)) {
      return rule.data;
    }
  }

  return {
    title: "❓ Unknown Issue",
    action: "Investigating...",
    severity: "MEDIUM"
  };
}

// ===== ESCALATION LOGIC =====

function handleEscalation(inc) {
  if (inc.severity === "HIGH" || inc.severity === "CRITICAL") {
    setTimeout(() => {
      addLog(`⚠️ Escalated: ${inc.title} [${inc.severity}]`);
    }, 5000);
  }
}

// ===== UI FUNCTIONS =====

function addIncident(inc) {
  const feed = document.getElementById("feed");

  const severityColor = {
    LOW: "#22c55e",
    MEDIUM: "#eab308",
    HIGH: "#f97316",
    CRITICAL: "#ef4444"
  };

  const div = document.createElement("div");
  div.style.padding = "10px";
  div.style.margin = "10px 0";
  div.style.background = "#1e293b";
  div.style.borderLeft = `5px solid ${severityColor[inc.severity] || "#64748b"}`;

  div.innerHTML = `
    <b>${inc.title}</b><br>
    <small>${getTime()}</small><br>
    Severity: <span style="color:${severityColor[inc.severity]}">${inc.severity}</span><br>
    Action: ${inc.action}
  `;

  feed.prepend(div);
}

function addLog(text) {
  const logs = document.getElementById("logs");

  const div = document.createElement("div");
  div.style.margin = "5px 0";
  div.style.fontSize = "13px";
  div.style.color = "#cbd5f5";

  div.innerText = `[${getTime()}] ${text}`;

  logs.prepend(div);
}

// ===== UTIL =====

function getTime() {
  return new Date().toLocaleTimeString();
}