/*
 * Quiz component.
 * Markup:
 *   <form class="quiz" data-quiz>
 *     <fieldset>
 *       <legend>Question</legend>
 *       <label><input type="radio" name="q1" value="a"> Option</label>
 *       <label><input type="radio" name="q1" value="b" data-correct> Option</label>
 *       <p class="explain">Why the answer is what it is.</p>
 *     </fieldset>
 *     ...
 *     <p class="score" aria-live="polite"></p>
 *   </form>
 * Each fieldset gets a "Check" button and a live feedback line. Feedback is immediate.
 */
(function () {
  function setup(form) {
    const sets = Array.from(form.querySelectorAll("fieldset"));
    const score = form.querySelector(".score");
    let answered = 0, right = 0;

    sets.forEach((fs, i) => {
      const feedback = document.createElement("p");
      feedback.className = "feedback";
      feedback.setAttribute("aria-live", "polite");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn secondary";
      btn.textContent = "Check answer";
      const explain = fs.querySelector(".explain");
      fs.insertBefore(btn, explain);
      fs.insertBefore(feedback, explain);

      btn.addEventListener("click", () => {
        const chosen = fs.querySelector("input:checked");
        if (!chosen) {
          feedback.className = "feedback bad";
          feedback.textContent = "Pick an answer first.";
          return;
        }
        const firstTry = !fs.classList.contains("answered");
        fs.querySelectorAll("label").forEach(l => l.classList.remove("is-correct", "is-wrong"));
        const ok = chosen.hasAttribute("data-correct");
        chosen.closest("label").classList.add(ok ? "is-correct" : "is-wrong");
        fs.querySelector("input[data-correct]").closest("label").classList.add("is-correct");
        feedback.className = "feedback " + (ok ? "good" : "bad");
        feedback.textContent = ok ? "Correct." : "Not quite. The correct answer is highlighted.";
        fs.classList.add("answered");
        if (firstTry) {
          answered++;
          if (ok) right++;
          if (score) score.textContent = `First-try score: ${right} / ${answered} answered (of ${sets.length}).`;
        }
      });
    });
  }
  document.querySelectorAll("form[data-quiz]").forEach(setup);
})();
