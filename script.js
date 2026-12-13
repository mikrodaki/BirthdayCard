const envelope = document.querySelector("#envelope");
const scene = document.querySelector(".scene");
const letter = document.querySelector("#letter");

envelope.addEventListener("click", () => {
  if (scene.classList.contains("is-open")) {
    return;
  }

  scene.classList.add("is-open");
  envelope.setAttribute("aria-expanded", "true");
  envelope.setAttribute("aria-label", "Birthday card opened");
  letter.setAttribute("aria-hidden", "false");
});