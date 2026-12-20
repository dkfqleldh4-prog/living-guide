/* StudioNoun Living Guide — checklist progress (stored only in this browser) */
(function () {
  "use strict";

  var key = "studionoun-guide:" + location.pathname;
  var boxes = Array.prototype.slice.call(
    document.querySelectorAll(".check-item input[type='checkbox']")
  );
  if (!boxes.length) return;

  var fill = document.querySelector("[data-progress-fill]");
  var count = document.querySelector("[data-progress-count]");
  var total = boxes.length;

  function readSaved() {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function save() {
    try {
      var checked = [];
      boxes.forEach(function (box, index) {
        if (box.checked) checked.push(index);
      });
      window.localStorage.setItem(key, JSON.stringify(checked));
    } catch (err) {
      /* private mode or storage blocked: checklist still works without saving */
    }
  }

  function render() {
    var done = 0;
    boxes.forEach(function (box) {
      var item = box.closest(".check-item");
      if (box.checked) done += 1;
      if (item) item.classList.toggle("done", box.checked);
    });
    if (fill) fill.style.width = (done / total) * 100 + "%";
    if (count) count.textContent = done + " / " + total;
  }

  var saved = readSaved();
  saved.forEach(function (index) {
    if (typeof index === "number" && boxes[index]) boxes[index].checked = true;
  });

  boxes.forEach(function (box) {
    box.addEventListener("change", function () {
      render();
      save();
    });
  });

  render();
})();
