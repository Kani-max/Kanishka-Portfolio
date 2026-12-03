const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector("#terminal-form");
const input = document.querySelector("#terminal-input");
const output = document.querySelector("#terminal-output");
const responses = {
  help: ["Available commands:", "about — a short introduction", "skills — current technical toolkit", "projects — selected work", "contact — ways to connect", "clear — clear the terminal"],
  about: ["I'm Kanishka, an Information Technology undergraduate in Tamil Nadu.", "I'm learning by building projects in software, cloud computing and AI."],
  skills: ["Programming: Python, C, C++", "Web: HTML, CSS, JavaScript", "Cloud & AI: AWS, generative AI, Ollama", "Tools: Git, GitHub, Flask"],
  projects: ["AgentX — Smart Action Guardian: github.com/Kani-max/AgentX", "EduNexa — Learning Companion: github.com/Kani-max/EduNexa"],
  contact: ["GitHub: github.com/Kani-max", "LinkedIn: linkedin.com/in/kanishka-k-906055380/", "Use the contact section to send an email."]
};
function addLine(className, text) {
  const p = document.createElement("p");
  p.className = className;
  p.textContent = text;
  output.appendChild(p);
}
form?.addEventListener("submit", event => {
  event.preventDefault();
  const command = input.value.trim().toLowerCase();
  if (!command) return;
  addLine("command-line", "$ " + command);
  if (command === "clear") {
    output.replaceChildren();
  } else if (responses[command]) {
    responses[command].forEach(line => addLine("response", line));
  } else {
    addLine("response", `Command not found: ${command}. Type "help" to see available commands.`);
  }
  input.value = "";
  output.scrollTop = output.scrollHeight;
});
document.querySelector("#clear-terminal")?.addEventListener("click", () => {
  output.replaceChildren();
  addLine("terminal-welcome", 'Terminal cleared. Type "help" to begin.');
});
