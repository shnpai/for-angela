const personalDetails = {
  herName: "[her name]",
  yourName: "[your name]",
  playlistUrl: "https://open.spotify.com/search/Filipino%20hip%20hop",
  introGifUrl: "https://media.giphy.com/media/l41YidUdxQ6oVwn2o/giphy.gif",
  readyGifUrl: "https://media.giphy.com/media/LR5GeZFCwDRcpG20PR/giphy.gif",
  readyNoGifUrl: "https://media1.giphy.com/media/GpyS1lJXJYupG/giphy.gif",
};

document.querySelectorAll("[data-her-name]").forEach((element) => {
  element.textContent = personalDetails.herName;
});
document.querySelectorAll("[data-your-name]").forEach((element) => {
  element.textContent = personalDetails.yourName;
});
document.querySelectorAll("[data-playlist-link]").forEach((link) => {
  link.href = personalDetails.playlistUrl;
});

if (personalDetails.introGifUrl) {
  const introGif = document.querySelector("#intro-gif");
  if (introGif) {
    introGif.src = personalDetails.introGifUrl;
    introGif.hidden = false;
    document.querySelector(".smirk-sticker .sticker-face").hidden = true;
  }
}

if (personalDetails.readyGifUrl) {
  const readyGif = document.querySelector("#ready-gif");
  if (readyGif) {
    readyGif.src = personalDetails.readyGifUrl;
    readyGif.hidden = false;
    document.querySelector(".ready-sticker .ready-face").hidden = true;
  }
}

const verdicts = {
  mean: ["😌", "DEFENSE NOTED", "A bold claim from someone who keeps being this lovely. The court is unconvinced."],
  sweet: ["🌷", "SUSPICIOUSLY ACCURATE", "Correct. Please accept this tiny flower and try not to act smug about being understood."],
  both: ["🫶", "THE COURT AGREES", "Fair. A little menace, a little marshmallow. Somehow, a very good combination."],
};

document.querySelectorAll("[data-verdict]").forEach((button) => {
  button.addEventListener("click", () => {
    const [sticker, label, response] = verdicts[button.dataset.verdict];
    document.querySelectorAll("[data-verdict]").forEach((choice) => choice.classList.toggle("is-selected", choice === button));
    document.querySelector("#result-sticker").textContent = sticker;
    document.querySelector("#result-label").textContent = label;
    document.querySelector("#result-text").textContent = response;
  });
});

const softSpotToggle = document.querySelector("#soft-spot-toggle");
if (softSpotToggle) {
  softSpotToggle.addEventListener("click", () => {
    const isExpanded = softSpotToggle.getAttribute("aria-expanded") === "true";
    softSpotToggle.setAttribute("aria-expanded", String(!isExpanded));
    softSpotToggle.querySelector("span").textContent = isExpanded ? "＋" : "−";
    document.querySelector("#soft-spot").hidden = isExpanded;
  });
}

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

const readyTitle = document.querySelector("#ready-title");
const readyMessage = document.querySelector("#ready-message");
const readyChoices = document.querySelector("#ready-choices");
const readyUnlock = document.querySelector("#ready-unlock");
const readySticker = document.querySelector(".ready-sticker");
const readyGif = document.querySelector("#ready-gif");

function showReadyStage(titleStart, titleEnd, message, face, caption) {
  readyTitle.innerHTML = `${titleStart}<br><em>${titleEnd}</em>`;
  readyMessage.textContent = message;
  document.querySelector("#ready-face").textContent = face;
  document.querySelector("#ready-caption").textContent = caption;
  readySticker.classList.remove("is-reacting");
  requestAnimationFrame(() => readySticker.classList.add("is-reacting"));
}

let readyErrorAudioContext;

function playReadyError() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) return;

  if (!readyErrorAudioContext) readyErrorAudioContext = new AudioContextConstructor();
  const context = readyErrorAudioContext;
  const playTone = () => {
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(520, now);
    oscillator.frequency.exponentialRampToValueAtTime(260, now + 0.22);
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(0.08, now + 0.015);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    oscillator.connect(volume);
    volume.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.25);
  };

  if (context.state === "suspended") {
    context.resume().then(playTone).catch((error) => {
      console.error("Could not play the readiness error sound.", error);
    });
  } else {
    playTone();
  }
}

document.querySelectorAll("[data-ready-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.readyChoice === "yes") {
      playReadyError();
      button.classList.remove("is-rejected");
      void button.offsetWidth;
      button.classList.add("is-rejected");
      window.setTimeout(() => button.classList.remove("is-rejected"), 350);
      return;
    }

    const response = ["PAPANSIN KA,", "BABY?", "'wag na kung alanganin!", "🙄", "HWHSHAHAAHAHAHWHHAHA"];
    if (readyGif) {
      readyGif.src = personalDetails.readyNoGifUrl;
      readyGif.alt = "Ryan Gosling laughing";
      readyGif.hidden = false;
      document.querySelector("#ready-face").hidden = true;
    }
    showReadyStage(...response);
    readyChoices.hidden = true;
    readyUnlock.hidden = false;
  });
});

const backgroundMusic = document.querySelector("#background-music");
const musicToggle = document.querySelector("#music-toggle");

if (backgroundMusic && musicToggle) {
  const musicToggleText = musicToggle.querySelector(".music-toggle-text");
  const musicTrackId = backgroundMusic.dataset.trackId || "";
  const musicTitle = backgroundMusic.dataset.trackTitle || "music";
  let musicUnavailable = false;
  let pageLeaving = false;

  function setMusicPlaying(isPlaying) {
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    musicToggle.classList.toggle("is-playing", isPlaying);
    if (!musicUnavailable) {
      musicToggle.setAttribute("aria-label", `${isPlaying ? "Pause" : "Play"} ${musicTitle}`);
      if (musicToggleText) musicToggleText.textContent = isPlaying ? "music on" : "play music";
    }
  }

  function saveMusicState() {
    sessionStorage.setItem("backgroundMusicTrack", musicTrackId);
    sessionStorage.setItem("backgroundMusicTime", String(backgroundMusic.currentTime || 0));
    sessionStorage.setItem("backgroundMusicPlaying", String(!backgroundMusic.paused && !backgroundMusic.ended));
  }

  function showMusicError(error) {
    if (musicUnavailable) return;
    musicUnavailable = true;
    setMusicPlaying(false);
    if (musicToggleText) musicToggleText.textContent = "music unavailable";
    musicToggle.setAttribute("aria-label", "Music unavailable. Check the audio file.");
    console.error("Music playback failed.", error);
  }

  backgroundMusic.addEventListener("play", () => {
    setMusicPlaying(true);
    sessionStorage.setItem(`backgroundMusicUserPaused:${musicTrackId}`, "false");
    saveMusicState();
  });
  backgroundMusic.addEventListener("pause", () => {
    setMusicPlaying(false);
    if (!pageLeaving) saveMusicState();
  });
  backgroundMusic.addEventListener("timeupdate", saveMusicState);
  backgroundMusic.addEventListener("error", () => showMusicError(backgroundMusic.error));
  window.addEventListener("pagehide", () => {
    pageLeaving = true;
    saveMusicState();
  });

  async function startMusic(resumePosition) {
    musicUnavailable = false;
    setMusicPlaying(false);
    try {
      if (resumePosition && sessionStorage.getItem("backgroundMusicTrack") === musicTrackId) {
        const savedTime = Number(sessionStorage.getItem("backgroundMusicTime"));
        if (Number.isFinite(savedTime) && savedTime > 0) {
          if (backgroundMusic.readyState === 0) {
            await new Promise((resolve, reject) => {
              backgroundMusic.addEventListener("loadedmetadata", resolve, { once: true });
              backgroundMusic.addEventListener("error", () => reject(backgroundMusic.error), { once: true });
              backgroundMusic.load();
            });
          }
          if (Number.isFinite(backgroundMusic.duration)) {
            backgroundMusic.currentTime = Math.min(savedTime, Math.max(0, backgroundMusic.duration - 0.05));
          }
        }
      }
      await backgroundMusic.play();
    } catch (error) {
      if (error.name === "AbortError" && backgroundMusic.paused) {
        setMusicPlaying(false);
        return;
      }
      if (error.name === "NotAllowedError") {
        if (musicToggleText) musicToggleText.textContent = "tap to play";
      } else {
        showMusicError(error);
      }
    }
  }

  musicToggle.addEventListener("click", async () => {
    if (!backgroundMusic.paused) {
      sessionStorage.setItem(`backgroundMusicUserPaused:${musicTrackId}`, "true");
      backgroundMusic.pause();
      return;
    }

    sessionStorage.setItem(`backgroundMusicUserPaused:${musicTrackId}`, "false");
    await startMusic(false);
  });

  const playAfterKiss =
    backgroundMusic.dataset.autoplayAfterKiss === "true" &&
    sessionStorage.getItem("playUlitAgad") === "true";
  const continueMusic =
    backgroundMusic.dataset.autoplayContinuation === "true" &&
    sessionStorage.getItem("backgroundMusicTrack") === musicTrackId &&
    sessionStorage.getItem("backgroundMusicPlaying") === "true";
  const autoplayMusic = backgroundMusic.dataset.autoplay === "true";
  const musicUserPausedKey = `backgroundMusicUserPaused:${musicTrackId}`;
  const musicUserPaused = sessionStorage.getItem(musicUserPausedKey) === "true";

  if (playAfterKiss) {
    sessionStorage.removeItem("playUlitAgad");
    startMusic(false);
  } else if (continueMusic) {
    startMusic(true);
  } else if (autoplayMusic) {
    sessionStorage.removeItem(musicUserPausedKey);
    startMusic(false);
  } else if (!musicUserPaused) {
    setMusicPlaying(false);
  }

  const startMusicOnFirstGesture = () => {
    if (backgroundMusic.paused && !musicUserPaused) {
      startMusic(false);
    }
  };

  window.addEventListener("pointerdown", startMusicOnFirstGesture, { once: true });
  window.addEventListener("keydown", startMusicOnFirstGesture, { once: true });
}
