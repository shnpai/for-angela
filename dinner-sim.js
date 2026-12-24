const carButton = document.querySelector("#car-button");

if (carButton) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const carPrompt = document.querySelector("#car-prompt");
  const carHorn = document.querySelector("#car-horn");
  let departureStarted = false;
  let hornStarted = false;
  let hornPlayAttempt;

  function playCarHorn() {
    if (!carHorn || hornStarted || hornPlayAttempt) return;
    carHorn.currentTime = 0;
    hornPlayAttempt = carHorn.play().then(() => {
      hornStarted = true;
    }).catch((error) => {
      hornPlayAttempt = null;
      if (error.name !== "NotAllowedError") {
        console.error("Could not play the car horn sound.", error);
      }
    });
  }

  carButton.disabled = true;
  playCarHorn();
  requestAnimationFrame(() => document.body.classList.add("is-loaded"));
  window.setTimeout(() => {
    if (!departureStarted) carButton.disabled = false;
  }, reducedMotion ? 50 : 1650);

  carButton.addEventListener("click", () => {
    if (departureStarted) return;
    playCarHorn();
    departureStarted = true;
    carButton.disabled = true;
    document.body.classList.add("is-entering");
    carPrompt.firstChild.textContent = "You’re getting in ";

    window.setTimeout(() => {
      document.body.classList.add("is-departing");
      window.setTimeout(() => window.location.assign("ride.html"), reducedMotion ? 120 : 1450);
    }, reducedMotion ? 120 : 2300);
  });
}

document.querySelectorAll(".menu-photo-placeholder img").forEach((image) => {
  const placeholder = image.parentElement;
  const updatePlaceholder = () => {
    if (image.naturalWidth > 0) {
      placeholder.classList.add("has-image");
    } else {
      image.hidden = true;
    }
  };

  if (image.complete) {
    updatePlaceholder();
  } else {
    image.addEventListener("load", updatePlaceholder, { once: true });
    image.addEventListener("error", updatePlaceholder, { once: true });
  }
});

const rideProgress = document.querySelector("#ride-progress");

if (rideProgress) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reducedMotion ? 450 : 5000;
  const progressFill = rideProgress.querySelector(".progress-fill");
  const progressValue = document.querySelector("#progress-value");
  const startedAt = performance.now();

  function updateRideProgress(now) {
    const progress = Math.min(1, (now - startedAt) / duration);
    const percentage = Math.round(progress * 100);
    progressFill.style.width = `${percentage}%`;
    progressValue.textContent = `${percentage}%`;
    rideProgress.setAttribute("aria-valuenow", String(percentage));

    if (progress < 1) requestAnimationFrame(updateRideProgress);
  }

  requestAnimationFrame(updateRideProgress);
  window.setTimeout(() => window.location.replace("restaurant.html"), duration + 180);
}

const restaurantCard = document.querySelector(".restaurant-card");

if (restaurantCard) {
  const stages = Array.from(document.querySelectorAll(".restaurant-stage"));
  const chapterLabel = document.querySelector("#chapter-label");
  const sitButton = document.querySelector("#sit-button");
  const seatTransition = document.querySelector("#seat-transition");
  const bouquet = document.querySelector(".bouquet-art");
  const giveTulipsButton = document.querySelector("#give-tulips");
  const tableOrderButton = document.querySelector("#table-order-next");
  const servedMeal = document.querySelector("#served-meal");
  const servedPlate = document.querySelector("#served-plate");
  const mainButtons = Array.from(document.querySelectorAll("[data-main]"));
  const sideButtons = Array.from(document.querySelectorAll("[data-side]"));
  const wineButtons = Array.from(document.querySelectorAll("[data-wine]"));
  const orderStatus = document.querySelector("#order-status");
  const placeOrderButton = document.querySelector("#place-order");
  const letterScene = document.querySelector("#letter-table-scene");
  const letterStage = document.querySelector("#letter-stage");
  const letterSceneTitle = document.querySelector("#letter-scene-title");
  const herBubble = document.querySelector("#her-bubble");
  const meBubble = document.querySelector("#me-bubble");
  const letterPeople = Array.from(letterScene.querySelectorAll(".letter-person"));
  const letterExclamation = document.querySelector("#letter-exclamation");
  const letterEnvelopeWrap = document.querySelector("#letter-envelope-wrap");
  const loveLetter = document.querySelector("#love-letter");
  const letterMessage = document.querySelector("#letter-message");
  const letterClose = document.querySelector("#letter-close");
  const finishLetterButton = document.querySelector("#finish-letter");
  const dinnerFinale = document.querySelector("#dinner-finale");
  const finaleKissBurst = document.querySelector("#final-kiss-burst");
  const sendKissButton = document.querySelector("#send-kiss");
  const restartDinnerLetter = document.querySelector("#restart-dinner-letter");
  const selectedMains = new Set();
  const selectedSides = new Set();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let selectedWine = "";
  let seatingStarted = false;
  let letterTransitionTimer;
  let dialogueTimers = [];

  function showStage(stageId, chapter, total = 4) {
    stages.forEach((stage) => {
      stage.hidden = stage.id !== stageId;
    });
    chapterLabel.textContent = `· Chapter ${chapter} of ${total}`;
  }

  function resetLetterScene() {
    window.clearTimeout(letterTransitionTimer);
    letterTransitionTimer = null;
    dialogueTimers.forEach(window.clearTimeout);
    dialogueTimers = [];
    [herBubble, meBubble].forEach((bubble) => {
      bubble.classList.remove("is-visible");
      bubble.setAttribute("aria-hidden", "true");
    });
    letterPeople.forEach((person) => person.classList.remove("is-speaking"));
    letterExclamation.hidden = true;
    letterEnvelopeWrap.hidden = true;
    dinnerFinale.hidden = true;
    dinnerFinale.classList.remove("is-revealed");
    finaleKissBurst.replaceChildren();
    sendKissButton.classList.remove("is-kissing");
    letterStage.classList.remove("is-finished");
    letterSceneTitle.hidden = false;
    letterStage.setAttribute("aria-labelledby", "letter-scene-title");
    servedMeal.hidden = true;
    loveLetter.hidden = false;
    letterMessage.hidden = true;
    letterMessage.classList.remove("is-open");
    letterScene.classList.remove("letter-is-open");
    document.body.classList.remove("letter-is-open");
    document.documentElement.classList.remove("letter-is-open");
  }

  function revealBubble(bubble, speaker) {
    [herBubble, meBubble].forEach((item) => item.classList.remove("is-visible"));
    bubble.classList.add("is-visible");
    letterPeople.forEach((person) => person.classList.toggle("is-speaking", person === speaker));
  }

  function sendKissBurst() {
    const kissEmojis = ["💋", "💖", "💋", "💗", "💕", "💘", "💋", "♡"];

    kissEmojis.forEach((emoji) => {
      const particle = document.createElement("span");
      const angle = Math.random() * Math.PI * 2;
      const distance = 90 + Math.random() * 85;
      particle.className = "kiss-particle";
      particle.textContent = emoji;
      particle.style.setProperty("--kiss-x", `${Math.cos(angle) * distance}px`);
      particle.style.setProperty("--kiss-y", `${Math.sin(angle) * distance}px`);
      particle.style.setProperty("--kiss-turn", `${(Math.random() - 0.5) * 90}deg`);
      particle.style.setProperty("--kiss-delay", `${Math.random() * 100}ms`);
      finaleKissBurst.append(particle);

      if (reducedMotion) {
        particle.classList.add("is-static");
        window.setTimeout(() => particle.remove(), 1200);
      } else {
        particle.addEventListener("animationend", () => particle.remove(), { once: true });
      }
    });
  }

  sitButton.addEventListener("click", () => {
    if (seatingStarted) return;
    seatingStarted = true;
    sitButton.disabled = true;
    seatTransition.hidden = false;
    seatTransition.setAttribute("aria-hidden", "false");

    window.setTimeout(() => {
      seatTransition.hidden = true;
      seatTransition.setAttribute("aria-hidden", "true");
      showStage("flowers-stage", 2);
      seatingStarted = false;
      sitButton.disabled = false;
    }, reducedMotion ? 120 : 3200);
  });

  giveTulipsButton.addEventListener("click", () => {
    bouquet.classList.add("is-gifted");
    giveTulipsButton.disabled = true;
    window.setTimeout(() => {
      showStage("table-stage", 3);
    }, reducedMotion ? 120 : 2200);
  });

  tableOrderButton.addEventListener("click", () => {
    showStage("order-stage", 4);
  });

  function updateOrderStatus() {
    const remainingMains = 2 - selectedMains.size;
    const remainingSides = 2 - selectedSides.size;

    if (remainingMains > 0 && remainingSides > 0) {
      orderStatus.textContent = `Choose ${remainingMains} more ${remainingMains === 1 ? "main" : "mains"} and ${remainingSides} more ${remainingSides === 1 ? "side" : "sides"}.`;
    } else if (remainingMains > 0) {
      orderStatus.textContent = `Choose ${remainingMains} more ${remainingMains === 1 ? "main" : "mains"}.`;
    } else if (remainingSides > 0) {
      orderStatus.textContent = `Choose ${remainingSides} more ${remainingSides === 1 ? "side" : "sides"}.`;
    } else {
      orderStatus.textContent = `${Array.from(selectedMains).join(" and ")} with two sides is ready to order.`;
    }

    placeOrderButton.disabled = selectedMains.size !== 2 || selectedSides.size !== 2;
  }

  function populateServedMeal() {
    servedPlate.textContent = "";
    const selectedDishes = [
      ...mainButtons
        .filter((button) => selectedMains.has(button.dataset.main))
        .map((button) => ({ button, iconSelector: ".menu-photo-placeholder > span" })),
      ...sideButtons
        .filter((button) => selectedSides.has(button.dataset.side))
        .map((button) => ({ button, iconSelector: "span" })),
    ];

    selectedDishes.forEach(({ button, iconSelector }) => {
      const item = document.createElement("li");
      item.className = "served-item";

      const icon = document.createElement("span");
      icon.className = "served-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = button.querySelector(iconSelector).textContent.trim();

      const name = document.createElement("span");
      name.className = "served-name";
      name.textContent = button.dataset.label;

      item.append(icon, name);
      servedPlate.append(item);
    });
  }

  mainButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const main = button.dataset.main;

      if (selectedMains.has(main)) {
        selectedMains.delete(main);
      } else if (selectedMains.size < 2) {
        selectedMains.add(main);
      } else {
        orderStatus.textContent = "You already chose two mains. Unselect one to swap it.";
        return;
      }

      const isSelected = selectedMains.has(main);
      button.setAttribute("aria-pressed", String(isSelected));
      button.classList.toggle("is-selected", isSelected);
      updateOrderStatus();
    });
  });

  sideButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const side = button.dataset.side;

      if (selectedSides.has(side)) {
        selectedSides.delete(side);
      } else if (selectedSides.size < 2) {
        selectedSides.add(side);
      } else {
        orderStatus.textContent = "Two extras are already on your tray. Unselect one to swap it.";
        return;
      }

      const isSelected = selectedSides.has(side);
      button.setAttribute("aria-pressed", String(isSelected));
      button.classList.toggle("is-selected", isSelected);
      updateOrderStatus();
    });
  });

  wineButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedWine = selectedWine === button.dataset.label ? "" : button.dataset.label;
      wineButtons.forEach((choice) => {
        const isSelected = choice.dataset.label === selectedWine;
        choice.setAttribute("aria-pressed", String(isSelected));
        choice.classList.toggle("is-selected", isSelected);
      });
    });
  });

  placeOrderButton.addEventListener("click", () => {
    populateServedMeal();
    document.querySelector("#receipt-main").textContent = mainButtons
      .filter((button) => selectedMains.has(button.dataset.main))
      .map((button) => button.dataset.label)
      .join(" · ");
    document.querySelector("#receipt-sides").textContent = sideButtons
      .filter((button) => selectedSides.has(button.dataset.side))
      .map((button) => button.dataset.label)
      .join(" · ");
    document.querySelector("#receipt-wine").textContent = selectedWine || "No wine";
    placeOrderButton.disabled = true;
    showStage("receipt-stage", 4);
    letterTransitionTimer = window.setTimeout(() => {
      letterTransitionTimer = null;
      showStage("letter-stage", 5, 5);
      resetLetterScene();
      servedMeal.hidden = false;
      requestAnimationFrame(() => {
        revealBubble(herBubble, herBubble.parentElement);
        dialogueTimers.push(window.setTimeout(() => {
          revealBubble(meBubble, meBubble.parentElement);
        }, reducedMotion ? 0 : 750));
        dialogueTimers.push(window.setTimeout(() => {
          revealBubble(herBubble, herBubble.parentElement);
        }, reducedMotion ? 0 : 1500));
        dialogueTimers.push(window.setTimeout(() => {
          revealBubble(meBubble, meBubble.parentElement);
        }, reducedMotion ? 0 : 2250));
        dialogueTimers.push(window.setTimeout(() => {
          [herBubble, meBubble].forEach((bubble) => bubble.classList.remove("is-visible"));
          letterPeople.forEach((person) => person.classList.remove("is-speaking"));
          letterExclamation.hidden = false;
        }, reducedMotion ? 0 : 3100));
      });
    }, 1800);
  });

  letterExclamation.addEventListener("click", () => {
    letterExclamation.hidden = true;
    servedMeal.hidden = true;
    letterEnvelopeWrap.hidden = false;
  });

  loveLetter.addEventListener("click", () => {
    loveLetter.hidden = true;
    letterMessage.hidden = false;
    letterScene.classList.add("letter-is-open");
    document.body.classList.add("letter-is-open");
    document.documentElement.classList.add("letter-is-open");
    requestAnimationFrame(() => {
      letterMessage.classList.add("is-open");
      letterClose.focus();
    });
  });

  letterClose.addEventListener("click", () => {
    letterMessage.classList.remove("is-open");
    letterScene.classList.remove("letter-is-open");
    document.body.classList.remove("letter-is-open");
    document.documentElement.classList.remove("letter-is-open");
    letterMessage.hidden = true;
    loveLetter.hidden = false;
    loveLetter.focus();
  });

  finishLetterButton.addEventListener("click", () => {
    letterMessage.classList.remove("is-open");
    letterMessage.hidden = true;
    letterScene.classList.remove("letter-is-open");
    document.body.classList.remove("letter-is-open");
    document.documentElement.classList.remove("letter-is-open");
    letterEnvelopeWrap.hidden = true;
    letterStage.classList.add("is-finished");
    letterSceneTitle.hidden = true;
    letterStage.setAttribute("aria-labelledby", "dinner-finale-title");
    dinnerFinale.hidden = false;
    requestAnimationFrame(() => {
      dinnerFinale.classList.add("is-revealed");
      sendKissBurst();
      sendKissButton.focus();
    });
  });

  sendKissButton.addEventListener("click", () => {
    sendKissBurst();
    sendKissButton.classList.remove("is-kissing");
    void sendKissButton.offsetWidth;
    sendKissButton.classList.add("is-kissing");
  });

  function restartDinner() {
    selectedMains.clear();
    selectedWine = "";
    selectedSides.clear();
    mainButtons.concat(sideButtons, wineButtons).forEach((button) => {
      button.setAttribute("aria-pressed", "false");
      button.classList.remove("is-selected");
    });
    bouquet.classList.remove("is-gifted");
    giveTulipsButton.hidden = false;
    giveTulipsButton.disabled = false;
    document.querySelector("#tulip-button-label").textContent = "Take it";
    document.querySelector("#flower-message").textContent = "For you, baby";
    tableOrderButton.hidden = false;
    placeOrderButton.disabled = true;
    resetLetterScene();
    sitButton.disabled = false;
    seatingStarted = false;
    updateOrderStatus();
    showStage("seat-stage", 1);
  }

  restartDinnerLetter.addEventListener("click", restartDinner);
}
