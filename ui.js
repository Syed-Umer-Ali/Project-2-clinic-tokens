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
      "<td>" + esc(t.status) + "</td>";
    tbody.appendChild(tr);
  }
}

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
