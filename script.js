/* =========================================================
   Learning Lab — Pure JavaScript
   - Dynamic to-do list (add / toggle / remove)
   - Contact form validation (required + email format)
   ========================================================= */

(function () {
  "use strict";

  /* ----------------- To-Do List ----------------- */
  const todoForm  = document.getElementById("todoForm");
  const todoInput = document.getElementById("todoInput");
  const todoList  = document.getElementById("todoList");
  const taskBadge = document.getElementById("taskBadge");

  /** @type {{id:number,text:string,done:boolean}[]} */
  let todos = [
    { id: 1, text: "Refine the interface", done: false },
    { id: 2, text: "Master vanilla CSS",   done: true  },
    { id: 3, text: "Send a kind message",  done: false },
  ];

  function renderTodos() {
    todoList.innerHTML = "";

    if (todos.length === 0) {
      const empty = document.createElement("li");
      empty.className = "todo-empty";
      empty.textContent = "All clear. Time for tea.";
      todoList.appendChild(empty);
    } else {
      todos.forEach((t) => {
        const li = document.createElement("li");
        li.className = "todo-item" + (t.done ? " done" : "");

        // Checkbox button
        const check = document.createElement("button");
        check.type = "button";
        check.className = "todo-check";
        check.setAttribute("aria-pressed", String(t.done));
        check.setAttribute("aria-label", "Toggle task");
        check.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>';
        check.addEventListener("click", () => toggleTodo(t.id));

        // Text
        const text = document.createElement("span");
        text.className = "todo-text";
        text.textContent = t.text;

        // Remove
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "todo-remove";
        remove.setAttribute("aria-label", "Remove task");
        remove.textContent = "✕";
        remove.addEventListener("click", () => removeTodo(t.id));

        li.append(check, text, remove);
        todoList.appendChild(li);
      });
    }

    const remaining = todos.filter((t) => !t.done).length;
    taskBadge.textContent = remaining + " to go";
  }

  function addTodo(text) {
    todos.push({ id: Date.now(), text: text, done: false });
    renderTodos();
  }

  function toggleTodo(id) {
    todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    renderTodos();
  }

  function removeTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    renderTodos();
  }

  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = todoInput.value.trim();
    if (!value) return;
    addTodo(value);
    todoInput.value = "";
    todoInput.focus();
  });

  renderTodos();

  /* ----------------- Contact Form Validation ----------------- */
  const contactForm    = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  const emailRegex     = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(name, message) {
    const el = contactForm.querySelector('.error[data-for="' + name + '"]');
    if (el) el.textContent = message || "";
  }

  function clearErrors() {
    contactForm.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
  }

  function validate(values) {
    const errors = {};
    if (!values.name)    errors.name    = "Tell me your name.";
    if (!values.email)   errors.email   = "An email helps me reply.";
    else if (!emailRegex.test(values.email)) errors.email = "That email looks off.";
    if (!values.message) errors.message = "Don't leave the message empty.";
    else if (values.message.length < 10) errors.message = "A few more words?";
    return errors;
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();
    contactSuccess.hidden = true;

    const data = new FormData(contactForm);
    const values = {
      name:    String(data.get("name")    || "").trim(),
      email:   String(data.get("email")   || "").trim(),
      message: String(data.get("message") || "").trim(),
    };

    const errors = validate(values);
    const keys = Object.keys(errors);

    if (keys.length > 0) {
      keys.forEach((k) => setError(k, errors[k]));
      const first = contactForm.querySelector("#" + keys[0]);
      if (first) first.focus();
      return;
    }

    // Success — in a real app, send to a server here.
    contactForm.reset();
    contactSuccess.hidden = false;
    setTimeout(() => { contactSuccess.hidden = true; }, 4000);
  });

  // Clear an individual error as the user types
  ["name", "email", "message"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => setError(id, ""));
  });
})();
