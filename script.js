document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll("button");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const title = button.parentElement.querySelector("h3");

      if (title) {
        alert("مرحبًا بك في " + title.textContent + " 🌿");
      }
    });
  });

  const tasks = document.querySelectorAll(
    'input[type="checkbox"]'
  );

  tasks.forEach(function (task, index) {
    const key = "ward_task_" + index;

    task.checked = localStorage.getItem(key) === "true";

    task.addEventListener("change", function () {
      localStorage.setItem(key, task.checked);
    });
  });
});
