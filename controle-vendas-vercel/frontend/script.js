async function login() {
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;

  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario, senha })
  });

  const data = await res.json();
  const msg = document.getElementById("msg");

  if (data.success) {
    msg.style.color = "green";
    msg.innerText = "✅ Login realizado como " + data.role;
  } else {
    msg.style.color = "red";
    msg.innerText = "❌ " + data.message;
  }
}