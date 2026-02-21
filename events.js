(function () {
  "use strict";

  // ----- Click: button + card -----
  var clickCount = 0;
  var countEl = document.getElementById("click-count");
  var clickBtn = document.getElementById("click-btn");
  var clickSection = document.getElementById("click-section");

  function updateCount() {
    clickCount += 1;
    countEl.textContent = String(clickCount);
  }

  if (clickBtn) {
    clickBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      updateCount();
    });
  }

  if (clickSection) {
    clickSection.addEventListener("click", function () {
      updateCount();
    });
  }

  // ----- Hover: mouseenter / mouseleave + mousemove -----
  var hoverZone = document.getElementById("hover-zone");
  var hoverXy = document.getElementById("hover-xy");

  if (hoverZone && hoverXy) {
    hoverZone.addEventListener("mouseenter", function () {
      hoverZone.classList.add("inside");
    });

    hoverZone.addEventListener("mouseleave", function () {
      hoverZone.classList.remove("inside");
      hoverXy.textContent = "move over me";
    });

    hoverZone.addEventListener("mousemove", function (e) {
      if (!hoverZone.classList.contains("inside")) return;
      var rect = hoverZone.getBoundingClientRect();
      var x = Math.round(e.clientX - rect.left);
      var y = Math.round(e.clientY - rect.top);
      hoverXy.textContent = "x: " + x + "  y: " + y;
    });
  }

  // ----- Keypress: keydown on input -----
  var keyInput = document.getElementById("key-input");
  var keyLog = document.getElementById("key-log");

  if (keyInput && keyLog) {
    keyInput.addEventListener("keydown", function (e) {
      var key = e.key;
      var code = e.code;
      if (key === " ") key = "Space";
      keyLog.textContent = "Last key: \"" + key + "\"  (code: " + code + ")";
    });
  }

  // ----- Submit: form submit, prevent default, show result -----
  var form = document.getElementById("demo-form");
  var submitResult = document.getElementById("submit-result");

  if (form && submitResult) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var nameInput = form.querySelector('input[name="name"]');
      var moodSelect = form.querySelector('select[name="mood"]');
      var name = nameInput ? nameInput.value.trim() : "";
      var mood = moodSelect ? moodSelect.value : "";

      submitResult.classList.remove("filled", "error");

      if (!name) {
        submitResult.classList.add("error");
        submitResult.textContent = "Please enter your name.";
        return;
      }

      if (!mood) {
        submitResult.classList.add("error");
        submitResult.textContent = "Please pick a mood.";
        return;
      }

      var moodLabel = moodSelect && moodSelect.options[moodSelect.selectedIndex]
        ? moodSelect.options[moodSelect.selectedIndex].text
        : mood;

      submitResult.classList.add("filled");
      submitResult.textContent = "Hey " + name + ", you're feeling " + moodLabel.toLowerCase() + ". Thanks for submitting!";

      form.reset();
    });
  }
})();
