// Multi-terminal system with per-terminal language
const TerminalManager = (function () {
  let terminals = [];
  let activeId = null;
  let nextId = 1;

  const LANGUAGES = [
    { id: "python", name: "Python 3", prompt: ">>> " },
    { id: "cpp", name: "C++23", prompt: "$ " },
    { id: "java", name: "Java 21", prompt: "$ " },
    { id: "javascript", name: "JavaScript", prompt: "> " },
    { id: "typescript", name: "TypeScript", prompt: "> " },
    { id: "rust", name: "Rust", prompt: "$ " },
    { id: "go", name: "Go", prompt: "$ " },
    { id: "csharp", name: "C#", prompt: "> " },
    { id: "php", name: "PHP", prompt: "php> " },
    { id: "ruby", name: "Ruby", prompt: "irb> " },
    { id: "kotlin", name: "Kotlin", prompt: ">>> " },
    { id: "bash", name: "Bash", prompt: "$ " },
    { id: "sql", name: "SQL", prompt: "sql> " }
  ];

  function createTerminal() {
    const id = nextId++;
    const term = {
      id,
      lang: "bash",
      history: [],
      histIdx: -1,
      lines: [
        `NAX-UI Terminal #${id}  —  type 'help'`,
        ""
      ]
    };
    terminals.push(term);
    renderTabs();
    renderTerminal(term);
    switchTo(id);
    return term;
  }

  function renderTabs() {
    const tabs = document.getElementById("term-tabs");
    const addBtn = document.getElementById("btn-new-term");
    // remove old tabs
    tabs.querySelectorAll(".term-tab").forEach(t => t.remove());

    terminals.forEach(t => {
      const btn = document.createElement("button");
      btn.className = "term-tab" + (t.id === activeId ? " active" : "");
      btn.innerHTML = `T${t.id} <span class="close" data-id="${t.id}">×</span>`;
      btn.addEventListener("click", (e) => {
        if (e.target.classList.contains("close")) {
          closeTerminal(+e.target.dataset.id);
        } else {
          switchTo(t.id);
        }
      });
      tabs.insertBefore(btn, addBtn);
    });
  }

  function renderTerminal(term) {
    const container = document.getElementById("term-container");
    let el = document.getElementById("term-" + term.id);
    if (!el) {
      el = document.createElement("div");
      el.className = "terminal";
      el.id = "term-" + term.id;
      el.innerHTML = `
        <div class="term-toolbar">
          <span>LANG:</span>
          <select class="lang-select" data-id="${term.id}">
            ${LANGUAGES.map(l => `<option value="${l.id}" ${l.id === term.lang ? "selected" : ""}>${l.name}</option>`).join("")}
          </select>
          <span style="margin-left:auto;color:#2e5a42">#${term.id}</span>
        </div>
        <div class="term-out" id="out-${term.id}"></div>
        <div class="term-input-line">
          <span class="prompt" id="prompt-${term.id}">operator@nax:~$</span>
          <input type="text" id="input-${term.id}" autocomplete="off" spellcheck="false" />
        </div>
      `;
      container.appendChild(el);

      // lang change
      el.querySelector(".lang-select").addEventListener("change", (e) => {
        term.lang = e.target.value;
        updatePrompt(term);
        print(term, `[switched to ${LANGUAGES.find(l => l.id === term.lang).name}]`);
      });

      // input
      const input = el.querySelector("input");
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const cmd = input.value;
          print(term, `${getPromptText(term)}${cmd}`);
          if (cmd.trim()) {
            term.history.push(cmd);
            term.histIdx = term.history.length;
            execute(term, cmd.trim());
          }
          input.value = "";
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (term.histIdx > 0) {
            term.histIdx--;
            input.value = term.history[term.histIdx] || "";
          }
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          if (term.histIdx < term.history.length - 1) {
            term.histIdx++;
            input.value = term.history[term.histIdx] || "";
          } else {
            term.histIdx = term.history.length;
            input.value = "";
          }
        }
      });
    }
    // refresh output
    const out = document.getElementById("out-" + term.id);
    if (out) out.textContent = term.lines.join("\n");
    updatePrompt(term);
  }

  function getPromptText(term) {
    const l = LANGUAGES.find(x => x.id === term.lang);
    if (term.lang === "bash") return "operator@nax:~$ ";
    return (l ? l.prompt : "$ ");
  }

  function updatePrompt(term) {
    const p = document.getElementById("prompt-" + term.id);
    if (p) p.textContent = getPromptText(term).trim();
  }

  function print(term, text) {
    term.lines.push(text);
    const out = document.getElementById("out-" + term.id);
    if (out) {
      out.textContent = term.lines.join("\n");
      out.scrollTop = out.scrollHeight;
    }
  }

  function execute(term, cmd) {
    const args = cmd.split(/\s+/);
    const c = args[0].toLowerCase();
    const lang = term.lang;

    // global commands
    if (c === "help") {
      print(term, `Commands:
  help, clear, whoami, date, echo, neofetch, uname, matrix, kali
  ls, pwd, python, node, g++, java, rustc, go ...
  Language mode: ${LANGUAGES.find(l => l.id === lang).name}
  Type code or language-specific commands.
`);
      return;
    }
    if (c === "clear") {
      term.lines = [];
      print(term, "");
      return;
    }
    if (c === "whoami") { print(term, "operator"); return; }
    if (c === "date") { print(term, new Date().toString()); return; }
    if (c === "echo") { print(term, args.slice(1).join(" ")); return; }
    if (c === "pwd") { print(term, "/home/operator"); return; }
    if (c === "uname") { print(term, "NAX-UI 2.0 x86_64"); return; }
    if (c === "matrix") { print(term, "Matrix engine: ACTIVE"); return; }
    if (c === "ls") {
      print(term, "Desktop/  Documents/  projects/  main.py  app.cpp  Main.java");
      return;
    }
    if (c === "neofetch") {
      print(term, `
        .-/+oossssoo+/-.               operator@nax
    \`:+ssssssssssssssssss+:\`           ------------
  -+ssssssssssssssssssyyssss+-         OS: NAX-UI 2.0
.ossssssssssssssssssdMMMNysssso.       Host: Secure Terminal
/ssssssssssshdmmNNmmyNMMMMhssssss/     Kernel: WebAssembly
+ssssssssshmydMMMMMMMNddddyssssssss+   Shell: nax-sh
                                       Terminal: Multi #${term.id}
`);
      return;
    }
    if (c === "kali") {
      print(term, "Kali tools: nmap, metasploit, burpsuite, hashcat, wireshark, sqlmap... (sim)");
      return;
    }

    // Language-specific responses
    const runners = {
      python: () => {
        if (c === "python" || c === "py") {
          print(term, "Python 3.12.3\nType python code or expressions.");
        } else {
          // simple eval simulation
          print(term, `>>> ${cmd}\n[demo] executed in Python runtime`);
        }
      },
      javascript: () => print(term, `> ${cmd}\n[demo] JS result`),
      typescript: () => print(term, `> ${cmd}\n[demo] TS compiled & run`),
      cpp: () => print(term, `g++ -std=c++23\n[demo] compiled successfully\n./a.out\nHello from NAX`),
      java: () => print(term, `javac Main.java && java Main\n[demo] Hello from NAX`),
      rust: () => print(term, `rustc main.rs && ./main\n[demo] Hello from NAX`),
      go: () => print(term, `go run main.go\n[demo] Hello from NAX`),
      bash: () => {
        if (["python", "node", "g++", "java", "rustc", "go", "php", "ruby"].includes(c)) {
          print(term, `${c}: runtime ready (switch LANG for REPL mode)`);
        } else {
          print(term, `nax-sh: ${c}: command not found`);
        }
      },
      php: () => print(term, `php> ${cmd}\n[demo] PHP output`),
      ruby: () => print(term, `irb> ${cmd}\n[demo] Ruby output`),
      kotlin: () => print(term, `[demo] Kotlin executed`),
      csharp: () => print(term, `[demo] C# executed`),
      sql: () => print(term, `sql> ${cmd}\n[demo] 3 rows affected`)
    };

    if (runners[lang]) runners[lang]();
    else print(term, `[${lang}] ${cmd}`);
  }

  function switchTo(id) {
    activeId = id;
    document.querySelectorAll(".terminal").forEach(el => el.classList.remove("active"));
    const el = document.getElementById("term-" + id);
    if (el) {
      el.classList.add("active");
      const input = document.getElementById("input-" + id);
      if (input) setTimeout(() => input.focus(), 50);
    }
    renderTabs();
  }

  function closeTerminal(id) {
    if (terminals.length <= 1) return;
    terminals = terminals.filter(t => t.id !== id);
    const el = document.getElementById("term-" + id);
    if (el) el.remove();
    if (activeId === id) switchTo(terminals[0].id);
    else renderTabs();
  }

  function init() {
    document.getElementById("btn-new-term").addEventListener("click", () => createTerminal());
    createTerminal();
  }

  return { init, createTerminal };
})();
