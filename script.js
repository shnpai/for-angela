const personalDetails = {
  herName: "[her name]",
  yourName: "[your name]",
  playlists: {
    gengGeng: {
      title: "Her current rotation",
      embedUrl: "",
      openUrl: "https://open.spotify.com/search/Filipino%20hip%20hop",
    },
  },
};

const verdicts = {
  mean: {
    sticker: "😌",
    label: "DEFENSE NOTED",
    text: "A bold claim from someone who keeps being this lovely. The court is unconvinced.",
  },
  sweet: {
    sticker: "🌷",
    label: "SUSPICIOUSLY ACCURATE",
    text: "Correct. Please accept this tiny flower and try not to act smug about being understood.",
  },
  both: {
    sticker: "🫶",
    label: "THE COURT AGREES",
    text: "Fair. A little menace, a little marshmallow. Somehow, a very good combination.",
  },
};

function applyPersonalDetails() {
  document.querySelectorAll("[data-her-name]").forEach((element) => {
    element.textContent = personalDetails.herName;
  });
  document.querySelectorAll("[data-your-name]").forEach((element) => {
    element.textContent = personalDetails.yourName;
  });

  const playlist = personalDetails.playlists.gengGeng;
  const slot = document.querySelector("[data-playlist-slot='gengGeng']");
  const link = slot.querySelector("[data-playlist-link]");
  link.href = playlist.openUrl;
  if (playlist.embedUrl) {
    const frame = document.createElement("iframe");
    frame.src = playlist.embedUrl;
    frame.title = playlist.title;
    frame.width = "100%";
    frame.height = "152";
    frame.style.border = "0";
    frame.allow = "clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    frame.loading = "lazy";
    slot.classList.add("is-embedded");
    slot.replaceChildren(frame);
  }
}

document.querySelector("[data-scroll-to]").addEventListener("click", (event) => {
  document.getElementById(event.currentTarget.dataset.scrollTo).scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#letter-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  button.innerHTML = isExpanded ? 'Open the little note <span aria-hidden="true">💌</span>' : 'Close the little note <span aria-hidden="true">✕</span>';
  document.querySelector("#final-letter").hidden = isExpanded;
  if (!isExpanded) document.querySelector("#final-letter").scrollIntoView({ behavior: "smooth", block: "center" });
});

document.querySelectorAll("[data-verdict]").forEach((button) => {
  button.addEventListener("click", () => {
    const verdict = verdicts[button.dataset.verdict];
    document.querySelectorAll("[data-verdict]").forEach((choice) => choice.classList.toggle("is-selected", choice === button));
    document.querySelector("#result-sticker").textContent = verdict.sticker;
    document.querySelector("#result-label").textContent = verdict.label;
    document.querySelector("#result-text").textContent = verdict.text;
  });
});

const softSpotToggle = document.querySelector("#soft-spot-toggle");
softSpotToggle.addEventListener("click", () => {
  const isExpanded = softSpotToggle.getAttribute("aria-expanded") === "true";
  softSpotToggle.setAttribute("aria-expanded", String(!isExpanded));
  softSpotToggle.querySelector("span").textContent = isExpanded ? "＋" : "−";
  document.querySelector("#soft-spot").hidden = isExpanded;
});

document.querySelectorAll(".lesson-item").forEach((lesson) => {
  lesson.addEventListener("click", () => {
    const isExpanded = lesson.getAttribute("aria-expanded") === "true";
    lesson.setAttribute("aria-expanded", String(!isExpanded));
    lesson.querySelector(".lesson-meaning").hidden = isExpanded;
  });
});

const tattooResponses = {
  tulip: "A tiny tulip. Cute enough to be suspicious. Still only a prototype.",
  spark: "One little spark. Minimal, tasteful, and not legally binding.",
  chaos: "Matching question marks. At least the uncertainty would match.",
};
document.querySelectorAll("[data-tattoo]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-tattoo]").forEach((option) => option.classList.toggle("is-selected", option === button));
    document.querySelector("#tattoo-response").textContent = tattooResponses[button.dataset.tattoo];
  });
});

applyPersonalDetails();
