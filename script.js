const API = "/api";

async function joinQueue() {
  const name = document.getElementById("name").value.trim();
  const issue = document.getElementById("issue").value.trim();
  if (!name || !issue) return alert("Please fill in both fields.");

  await fetch(API + "/join", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, issue }),
  });

  document.getElementById("name").value = "";
  document.getElementById("issue").value = "";
  loadQueue();
}

async function serveUser(id) {
  await fetch(`${API}/serve?id=${id}`, { method: "DELETE" });
  loadQueue();
}

async function loadQueue() {
  const res = await fetch(API + "/queue");
  const data = await res.json();
  const list = document.getElementById("queueList");
  list.innerHTML = "";

  if (data.length === 0) {
    list.innerHTML = '<li class="empty">No one in the queue yet.</li>';
    return;
  }

  data.forEach((user, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${index + 1}. <strong>${user.name}</strong> — ${user.issue} &nbsp;⏱ ~${index * 5} min</span>
      <button class="serve-btn" onclick="serveUser('${user._id}')">✓ Serve</button>
    `;
    list.appendChild(li);
  });
}

loadQueue();
setInterval(loadQueue, 3000);
