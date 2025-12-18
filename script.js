let month = "",
  year = "";

function updateNumber(el) {
  let v = el.value.replace(/\D/g, "").slice(0, 16);
  el.value = v.replace(/(.{4})/g, "$1 ").trim();
  let first = v.slice(0, 4),
    last = v.slice(-3),
    show = "1234 XXXX XXXX 345";
  if (v.length <= 4) show = first;
  else if (v.length <= 13) show = first + " XXXX XXXX";
  else show = first + " XXXX XXXX " + last;
  document.getElementById("cardNumber").innerText = show;
  moveHighlight("cardNumber");
}

function updateName(el) {
  document.getElementById("cardName").innerText =
    el.value.toUpperCase() || "CARD HOLDER";
  moveHighlight("cardName");
}

function updateMonth(el) {
  month = el.value;
  document.getElementById("cardDate").innerText = `${month}/${year}`;
  moveHighlight("cardDate");
}

function updateYear(el) {
  year = el.value;
  document.getElementById("cardDate").innerText = `${month}/${year}`;
  moveHighlight("cardDate");
}

function updateCVV(el) {
  document.getElementById("cardCVV").innerText = el.value || "***";
  moveHighlight("cardCVV");
}

function flipCard(state) {
  document.getElementById("cardInner").classList.toggle("flip", state);
}

function moveHighlight(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const containerRect = document
    .querySelector(".container")
    .getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  const highlight = document.getElementById("highlightBox");
  highlight.style.top = `${rect.top - containerRect.top - 5}px`;
  highlight.style.left = `${rect.left - containerRect.left - 5}px`;
  highlight.style.width = `${rect.width + 10}px`;
  highlight.style.height = `${rect.height + 10}px`;
  highlight.style.opacity = 1;
}

document
  .querySelectorAll(".card-form input, .card-form select")
  .forEach((input) => {
    input.addEventListener("focus", (e) =>
      moveHighlight(e.target.dataset.target)
    );
    input.addEventListener(
      "blur",
      (e) => (document.getElementById("highlightBox").style.opacity = 0)
    );
  });
