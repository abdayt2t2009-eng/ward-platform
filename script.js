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
});
