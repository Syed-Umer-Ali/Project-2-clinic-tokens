const clinic = createClinic({ tokens: loadTokens() });

function loadTokens() {
  try {
    const raw = localStorage.getItem("clinic-tokens");
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveTokens() {
  localStorage.setItem("clinic-tokens", JSON.stringify(clinic.getTokens()));
}

function showMessage(text, isError) {
  const m = document.getElementById("msg");
  m.textContent = text;
  m.className = "msg" + (isError ? " err" : " ok");
}

function esc(s) {
  return String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
}

function render() {
  const tbody = document.getElementById("tokenList");
  tbody.innerHTML = "";
  for (const t of clinic.getTokens()) {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + esc(t.token) + "</td>" +
      "<td>" + esc(t.name) + "</td>" +
      "<td>" + esc(t.phone) + "</td>" +
      "<td>" + esc(t.status) + "</td>" +
      '<td><button class="btnPrint" data-token="' + esc(t.token) + '">Print</button></td>';
    tbody.appendChild(tr);
  }
}

function printTicket(token) {
  const t = clinic.getTokens().find(x => x.token === token);
  if (!t) {
    showMessage("Token not found", true);
    return;
  }
  const win = window.open("", "ticket", "width=400,height=500");
  win.document.write(
    "<html><head><title>Token Ticket</title>" +
    "<style>body{font-family:Arial,sans-serif;text-align:center;padding:40px}" +
    ".ticket{border:2px solid #333;padding:30px;display:inline-block}" +
    ".big{font-size:40px;font-weight:bold;margin:15px 0}</style>" +
    "</head><body>" +
    "<div class='ticket'>" +
    "<h2>Clinic Token</h2>" +
    "<div class='big'>Token #" + esc(t.token) + "</div>" +
    "<p><strong>Name:</strong> " + esc(t.name) + "</p>" +
    "<p><strong>Phone:</strong> " + esc(t.phone) + "</p>" +
    "<p><strong>Status:</strong> " + esc(t.status) + "</p>" +
    "</div>" +
    "<script>window.print();window.close();</script>" +
    "</body></html>"
  );
  win.document.close();
}

document.getElementById("tokenList").addEventListener("click", (e) => {
  if (e.target.classList.contains("btnPrint")) {
    const token = Number(e.target.getAttribute("data-token"));
    printTicket(token);
  }
});

document.getElementById("btnBook").addEventListener("click", () => {
  const name = document.getElementById("bookName").value.trim();
  const phone = document.getElementById("bookPhone").value.trim();
  const r = clinic.book({ name, phone });
  if (r.ok) {
    saveTokens();
    render();
    showMessage("Booked token " + r.token + " for " + esc(name), false);
    document.getElementById("bookName").value = "";
    document.getElementById("bookPhone").value = "";
  } else {
    showMessage(r.error, true);
  }
});

document.getElementById("btnCancel").addEventListener("click", () => {
  const token = Number(document.getElementById("cancelToken").value);
  const r = clinic.cancel(token);
  if (r.ok) {
    saveTokens();
    render();
    showMessage("Token " + token + " cancelled", false);
    document.getElementById("cancelToken").value = "";
  } else {
    showMessage(r.error, true);
  }
});

document.getElementById("btnCallNext").addEventListener("click", () => {
  const r = clinic.callNext();
  if (r.ok) {
    saveTokens();
    render();
    showMessage("Calling token " + r.token, false);
  } else {
    showMessage(r.error, true);
  }
});

render();
