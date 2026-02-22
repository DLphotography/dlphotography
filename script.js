const questions = document.querySelectorAll(".question");

questions.forEach((q) => {
  q.addEventListener("click", () => {
    q.classList.toggle("active"); // rotates arrow

    const answer = q.nextElementSibling;

    if (answer.style.maxHeight) {
      // Close it
      answer.style.maxHeight = null;
    } else {
      // Open it
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});
