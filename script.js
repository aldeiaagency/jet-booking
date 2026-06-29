const originInput = document.querySelector("#origin");
const destinationInput = document.querySelector("#destination");
const routeSummary = document.querySelector("#routeSummary");
const quoteForm = document.querySelector("#quoteForm");
const formStatus = document.querySelector("#formStatus");

function cleanCity(value, fallback) {
  return value.trim() || fallback;
}

function updateRouteSummary() {
  const origin = cleanCity(originInput.value, "Origin");
  const destination = cleanCity(destinationInput.value, "destination");
  routeSummary.textContent = `${origin} -> ${destination}`;
}

originInput.addEventListener("input", updateRouteSummary);
destinationInput.addEventListener("input", updateRouteSummary);

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const origin = cleanCity(String(data.get("origin") || ""), "origin");
  const destination = cleanCity(String(data.get("destination") || ""), "destination");

  formStatus.textContent = `Route ready: ${origin} -> ${destination}. Next step: connect this form to the secure estimate backend before requesting confirmed pricing.`;
});
