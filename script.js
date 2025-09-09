// Apply form
document.getElementById("applyForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fullName = document.getElementById("fullName").value;
  const idNumber = document.getElementById("idNumber").value;
  const grade = document.getElementById("grade").value;
  const marks = document.getElementById("marks").value;

  const res = await fetch("/apply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName, idNumber, grade, marks }),
  });
  const data = await res.json();
  document.getElementById("referenceResult").innerText =
    data.reference
      ? "Your reference number: " + data.reference
      : "Error: " + data.error;
  e.target.reset();
});

// Check status form
document.getElementById("statusForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const idNumber = document.getElementById("statusIdNumber").value;
  const reference = document.getElementById("statusReference").value;

  const res = await fetch("/check-status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idNumber, reference }),
  });
  const data = await res.json();
  document.getElementById("statusResult").innerText =
    data.status || "Error: " + data.error;
});

// Admin login
document.getElementById("adminLoginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const pin = document.getElementById("adminPin").value;
  const res = await fetch("/admin-login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pin }),
  });
  const data = await res.json();
  if (data.success) {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    loadApplicants();
  } else {
    document.getElementById("loginMessage").innerText = "Wrong PIN!";
  }
});

// Load applicants
async function loadApplicants() {
  const res = await fetch("/admin/applicants");
  const applicants = await res.json();
  const tbody = document.getElementById("applicantsTable");
  tbody.innerHTML = "";
  applicants.forEach((app) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${app.id}</td>
      <td>${app.fullName}</td>
      <td>${app.idNumber}</td>
      <td>${app.grade}</td>
      <td>${app.marks}</td>
      <td>${app.reference}</td>
      <td>${app.status}</td>
      <td>
        <button onclick="updateStatus(${app.id}, 'Accepted')">Accept</button>
        <button onclick="updateStatus(${app.id}, 'Declined')">Decline</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

async function updateStatus(id, status) {
  await fetch("/admin/update-status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, status }),
  });
  loadApplicants();
}