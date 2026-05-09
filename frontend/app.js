async function runAgent() {
  const task = document.getElementById("task").value;

  const output = document.getElementById("output");

  output.innerText = "Running AI Agents...";

  const res = await fetch("http://localhost:3000/run", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task }),
  });

  const data = await res.json();

  output.innerText = JSON.stringify(data, null, 2);
}
