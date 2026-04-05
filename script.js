document.documentElement.classList.add("js");

const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".dot"));
const planButtons = Array.from(document.querySelectorAll(".plan-btn"));
const planCards = Array.from(document.querySelectorAll(".plan-card, .summer-card"));
const selectedPlan = document.getElementById("selectedPlan");
const bookingForm = document.getElementById("bookingForm");
const captchaQuestion = document.getElementById("captchaQuestion");
const captchaInput = document.getElementById("captchaInput");
const refreshCaptcha = document.getElementById("refreshCaptcha");
const formMessage = document.getElementById("formMessage");
const checklistItems = Array.from(document.querySelectorAll(".booking-side li"));
const revealElements = Array.from(document.querySelectorAll(".reveal"));
const stripItems = Array.from(document.querySelectorAll(".strip-item"));
const customerNameInput = document.getElementById("customerName");
const mobileNumberInput = document.getElementById("mobileNumber");
const altNumberInput = document.getElementById("altNumber");
const connectionTypeInput = document.getElementById("connectionType");
const addressInput = document.getElementById("address");
const landmarkInput = document.getElementById("landmark");
const preferredTimeInput = document.getElementById("preferredTime");
const aiToggle = document.getElementById("aiToggle");
const aiWidget = document.getElementById("aiWidget");
const aiClose = document.getElementById("aiClose");
const aiForm = document.getElementById("aiForm");
const aiInput = document.getElementById("aiInput");
const aiMessages = document.getElementById("aiMessages");
const stripTrack = document.querySelector(".strip-track");
const speedValue = document.getElementById("speedValue");
const countdownLabel = document.getElementById("countdownLabel");
const availabilityChecker = document.getElementById("availabilityChecker");
const availabilityArea = document.getElementById("availabilityArea");
const availabilityPincode = document.getElementById("availabilityPincode");
const availabilityResult = document.getElementById("availabilityResult");
const usageButtons = Array.from(document.querySelectorAll(".usage-chip"));
const usagePlanName = document.getElementById("usagePlanName");
const usagePlanReason = document.getElementById("usagePlanReason");
const usagePlanSpeed = document.getElementById("usagePlanSpeed");
const usagePlanPrice = document.getElementById("usagePlanPrice");
const usagePlanOtt = document.getElementById("usagePlanOtt");
const usagePlanAvailability = document.getElementById("usagePlanAvailability");
const usagePlanInstall = document.getElementById("usagePlanInstall");
const usagePlanBestFor = document.getElementById("usagePlanBestFor");
const usageApply = document.getElementById("usageApply");
const speedComparisonRange = document.getElementById("speedComparisonRange");
const speedLabValue = document.getElementById("speedLabValue");
const speedLabPlan = document.getElementById("speedLabPlan");
const speedLabFill = document.getElementById("speedLabFill");
const speedLabStreaming = document.getElementById("speedLabStreaming");
const speedLabGaming = document.getElementById("speedLabGaming");
const speedLabCalls = document.getElementById("speedLabCalls");
const speedLabHome = document.getElementById("speedLabHome");
const liveCustomerCount = document.getElementById("liveCustomerCount");
const faqQuestions = Array.from(document.querySelectorAll(".faq-question"));
const planNavButtons = Array.from(document.querySelectorAll(".plan-nav__btn"));
const welcomePopup = document.getElementById("welcomePopup");
const welcomeDismiss = document.getElementById("welcomeDismiss");
const welcomeActions = welcomePopup?.querySelectorAll(".welcome-actions a") ?? [];
const isMobileViewport = window.matchMedia("(max-width: 760px)").matches;

let activeSlide = 0;
let captchaAnswer = 0;
let speedIndex = 0;

const usagePlans = {
  student: {
    plan: "Data + OTT Monthly - 30 Mbps - Rs 299 - 2 TB + 10 OTT",
    title: "Data + OTT Monthly",
    reason: "A compact pick for lighter home browsing and entertainment with bundled OTT access.",
    speed: "30 Mbps",
    price: "Rs 299 / monthly",
    ott: "10 OTT included",
    availability: "Quick callback zone support",
    install: "Free installation",
    bestFor: "Students and light home use",
  },
  family: {
    plan: "Data + OTT Yearly 50 - 50 Mbps - Rs 4239 - 1 TB/month + 14 OTT",
    title: "Data + OTT Yearly 50",
    reason: "Balanced yearly plan for families that want regular speed with a richer OTT bundle.",
    speed: "50 Mbps",
    price: "Rs 4239 / yearly",
    ott: "14 OTT included",
    availability: "Fast setup guidance in active areas",
    install: "Free installation",
    bestFor: "Families, TV rooms, and mixed usage",
  },
  shop: {
    plan: "FUP 50 - 50 Mbps - Rs 2990 - 1.5 TB/month",
    title: "FUP 50",
    reason: "Good for billing systems, camera access, WhatsApp, browsing, and light customer traffic.",
    speed: "50 Mbps",
    price: "Rs 2990 / yearly",
    ott: "No OTT bundle",
    availability: "Local support with quick callback",
    install: "Free installation",
    bestFor: "Shops and billing counter setups",
  },
  office: {
    plan: "FUP 100 - 100 Mbps - Rs 5868 - 3 TB/month",
    title: "FUP 100",
    reason: "Best for teams, uploads, shared devices, office calls, and stronger daily workload stability.",
    speed: "100 Mbps",
    price: "Rs 5868 / yearly",
    ott: "No OTT bundle",
    availability: "Priority support and stronger provisioning",
    install: "Free installation",
    bestFor: "Offices, creators, and multi-user work",
  },
  streamer: {
    plan: "Data + OTT Yearly 100 - 100 Mbps - Rs 5929 - 2 TB/month + 14 OTT",
    title: "Data + OTT Yearly 100",
    reason: "Made for TV-heavy homes, OTT lovers, and faster entertainment-focused usage.",
    speed: "100 Mbps",
    price: "Rs 5929 / yearly",
    ott: "14 OTT included",
    availability: "Great fit for entertainment-focused homes",
    install: "Free installation",
    bestFor: "Streamers, OTT lovers, and 4K homes",
  },
};

const speedProfiles = [
  {
    value: "30 Mbps",
    plan: "Data + OTT Monthly",
    streaming: "Daily OTT and normal home streaming feel easy",
    gaming: "Light gaming and regular responsiveness",
    calls: "Single-user calls stay stable",
    home: "Best for compact home use",
    fill: "20%",
  },
  {
    value: "50 Mbps",
    plan: "Data + OTT Yearly 50",
    streaming: "Family OTT and HD use feel comfortable",
    gaming: "Good for casual gaming and regular downloads",
    calls: "Daily meetings stay smooth",
    home: "Best for 3 to 6 active devices",
    fill: "40%",
  },
  {
    value: "60 Mbps",
    plan: "FUP 60",
    streaming: "Longer OTT sessions and family streaming feel better",
    gaming: "Improved ping feel for normal gaming",
    calls: "Parallel home calls work more comfortably",
    home: "Best for medium family use",
    fill: "55%",
  },
  {
    value: "100 Mbps",
    plan: "Data + OTT Yearly 100 / FUP 100",
    streaming: "Heavy OTT and faster multi-screen streaming feel smooth",
    gaming: "Gaming plus streaming overlaps more easily",
    calls: "Family work-from-home use gets breathing room",
    home: "Best for heavy homes and office-style usage",
    fill: "78%",
  },
  {
    value: "150 Mbps",
    plan: "FUP 150",
    streaming: "Large homes, 4K TVs, and fast downloads feel premium",
    gaming: "Fast multi-user gaming and stronger download comfort",
    calls: "Office-like usage feels very open",
    home: "Best for bigger homes and heavy traffic",
    fill: "100%",
  },
];

function showSlide(index) {
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === index);
  });

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === index);
  });

  activeSlide = index;
}

function nextSlide() {
  const nextIndex = (activeSlide + 1) % slides.length;
  showSlide(nextIndex);
}

function generateCaptcha() {
  const first = Math.floor(Math.random() * 9) + 1;
  const second = Math.floor(Math.random() * 9) + 1;
  captchaAnswer = first + second;
  captchaQuestion.textContent = `${first} + ${second} = ?`;
  captchaInput.value = "";
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/919879669892?text=${encodeURIComponent(message)}`;
}

function normalizeMobile(input) {
  const digitsOnly = (input.value || "").replace(/\D/g, "").slice(0, 10);
  input.value = digitsOnly;
  input.classList.toggle("valid-length", digitsOnly.length === 10);
  return digitsOnly;
}

function validateMobileField(input) {
  return normalizeMobile(input).length === 10;
}

function addChatMessage(text, sender) {
  const message = document.createElement("article");
  message.className = `ai-message ai-message--${sender}`;
  message.textContent = text;
  aiMessages.appendChild(message);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function getAiReply(question) {
  const normalized = question.toLowerCase();

  if (normalized.includes("plan") || normalized.includes("price") || normalized.includes("cost")) {
    return "Current highlights: 30 Mbps at Rs 299 with 2 TB plus 10 OTT, 50 Mbps at Rs 4239 with 14 OTT, FUP 50 at Rs 2990, FUP 60 at Rs 4500, 100 Mbps plans at Rs 5868 or Rs 5929, FUP 150 at Rs 6588, and the Rs 6799 yearly offer.";
  }

  if (normalized.includes("ott") || normalized.includes("prime") || normalized.includes("hotstar") || normalized.includes("zee") || normalized.includes("shemaroo")) {
    return "OTT-friendly picks are the Data plus OTT plans: 30 Mbps monthly, 50 Mbps yearly, and 100 Mbps yearly. The yearly OTT plans include 14 OTT.";
  }

  if (normalized.includes("install") || normalized.includes("installation") || normalized.includes("setup")) {
    return "Installation flow is simple: Book, Confirm, Setup, then Go Live. After booking, the team checks your area and guides the next step quickly.";
  }

  if (normalized.includes("whatsapp") || normalized.includes("contact") || normalized.includes("number")) {
    return "You can proceed with the form and continue directly on WhatsApp at 9879669892 for booking support.";
  }

  if (normalized.includes("bsnl") || normalized.includes("provider")) {
    return "K&B NET SERVICE helps customers with broadband booking support, plan guidance, and installation follow-up.";
  }

  if (normalized.includes("summer") || normalized.includes("offer") || normalized.includes("deal")) {
    return "Featured offers include the Data plus OTT plans, the FUP plans, and the Rs 6799 yearly power deal with free installation.";
  }

  if (normalized.includes("student") || normalized.includes("family") || normalized.includes("shop") || normalized.includes("office") || normalized.includes("streamer")) {
    return "Use the Choose Your Usage section to auto-pick a plan. It now points to the new Data plus OTT and FUP plans based on customer type.";
  }

  if (normalized.includes("availability") || normalized.includes("pincode") || normalized.includes("area")) {
    return "Use the availability checker near the hero. Enter your area or 6-digit pincode and the site shows a quick setup-style result instantly.";
  }

  if (normalized.includes("speed") || normalized.includes("youtube") || normalized.includes("gaming") || normalized.includes("meeting")) {
    return "Use the speed comparison slider to compare 40, 75, 125, and 200 Mbps for OTT, gaming, work calls, and home usage.";
  }

  if (normalized.includes("address") || normalized.includes("document") || normalized.includes("details")) {
    return "Have these ready: customer name, 10-digit mobile, installation address, plan choice, captcha. Optional: alternate number, landmark, preferred callback time.";
  }

  if (normalized.includes("router") || normalized.includes("faq")) {
    return "The FAQ section answers installation timing, booking details, OTT plans, router support, and WhatsApp follow-up questions.";
  }

  return "I can help with plans, OTT bundles, FUP plans, availability, speed comparison, installation steps, booking details, and WhatsApp support.";
}

function markInvalid(field, isInvalid) {
  field.classList.toggle("invalid", isInvalid);
}

function clearValidationState() {
  [
    customerNameInput,
    mobileNumberInput,
    altNumberInput,
    selectedPlan,
    connectionTypeInput,
    addressInput,
    landmarkInput,
    preferredTimeInput,
    captchaInput,
  ].forEach((field) => markInvalid(field, false));
}

function validateFormFields() {
  clearValidationState();

  const customerName = customerNameInput.value.trim();
  const mobileNumberValid = validateMobileField(mobileNumberInput);
  const altNumberNormalized = normalizeMobile(altNumberInput);
  const altNumber = altNumberInput.value.trim();
  const connectionType = connectionTypeInput.value;
  const address = addressInput.value.trim();
  const plan = selectedPlan.value;
  const captchaValue = Number(captchaInput.value.trim());

  if (customerName.length < 3) {
    markInvalid(customerNameInput, true);
    return "Please enter a valid customer name.";
  }

  if (!mobileNumberValid) {
    markInvalid(mobileNumberInput, true);
    return "Please enter a valid 10-digit mobile number.";
  }

  if (altNumber && altNumberNormalized.length !== 10) {
    markInvalid(altNumberInput, true);
    return "Alternate number should be a valid 10-digit mobile number.";
  }

  if (!plan) {
    markInvalid(selectedPlan, true);
    return "Please select a plan before proceeding.";
  }

  if (!connectionType) {
    markInvalid(connectionTypeInput, true);
    return "Please choose the connection type.";
  }

  if (address.length < 10) {
    markInvalid(addressInput, true);
    return "Please enter a complete installation address.";
  }

  if (!captchaInput.value.trim()) {
    markInvalid(captchaInput, true);
    return "Please solve the captcha before proceeding.";
  }

  if (captchaValue !== captchaAnswer) {
    markInvalid(captchaInput, true);
    generateCaptcha();
    return "Captcha is incorrect. Please try again.";
  }

  return "";
}

function updateChecklist() {
  checklistItems.forEach((item) => {
    const fieldName = item.dataset.field;
    const optional = item.dataset.optional === "true";
    const field = {
      customerName: customerNameInput,
      mobileNumber: mobileNumberInput,
      altNumber: altNumberInput,
      selectedPlan,
      connectionType: connectionTypeInput,
      address: addressInput,
      landmark: landmarkInput,
      preferredTime: preferredTimeInput,
      captchaInput,
    }[fieldName];

    if (!field) {
      return;
    }

    let filled = field.value && field.value.trim().length > 0;

    if (fieldName === "mobileNumber" || fieldName === "altNumber") {
      filled = validateMobileField(field);
    }

    if (fieldName === "captchaInput") {
      filled = Number(captchaInput.value.trim()) === captchaAnswer;
    }

    item.classList.remove("status-ok", "status-missing");

    if (optional) {
      return;
    }

    item.classList.add(filled ? "status-ok" : "status-missing");
  });
}

function applyPlanSelection(planValue) {
  selectedPlan.value = planValue;
  highlightSelectedPlan(planValue);
  updateChecklist();
}

function scrollToExactPlan(planValue) {
  const targetButton = planButtons.find((button) => button.dataset.plan === planValue);
  const targetCard = targetButton?.closest(".plan-card, .summer-card");

  if (!targetCard) {
    document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" });
    return;
  }

  targetCard.scrollIntoView({
    behavior: "smooth",
    block: "nearest",
    inline: "center",
  });
}

function setupRevealAnimations() {
  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((element) => {
    if (!element.classList.contains("is-visible")) {
      observer.observe(element);
    }
  });
}

function highlightSelectedPlan(selectedValue) {
  planCards.forEach((card) => {
    const button = card.querySelector(".plan-btn");
    card.classList.toggle("selected", button?.dataset.plan === selectedValue);
  });
}

function setupStripAnimation() {
  stripItems.forEach((item, index) => {
    item.style.setProperty("--item-index", index);
  });

  if (stripTrack && !stripTrack.dataset.enhanced) {
    stripTrack.dataset.enhanced = "true";
    stripTrack.innerHTML += stripTrack.innerHTML;
  }
}

function startSpeedPulse() {
  if (!speedValue) {
    return;
  }

  const speedMarks = [132, 148, 166, 154, 172, 140];
  speedValue.textContent = isMobileViewport ? "148" : String(speedMarks[0]);

  if (isMobileViewport) {
    return;
  }

  window.setInterval(() => {
    speedIndex = (speedIndex + 1) % speedMarks.length;
    speedValue.textContent = speedMarks[speedIndex];
  }, 1400);
}

function updateUsageRecommendation(usageKey) {
  const match = usagePlans[usageKey];
  if (!match) {
    return;
  }

  usageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.usage === usageKey);
  });

  usagePlanName.textContent = match.title;
  usagePlanReason.textContent = match.reason;
  usagePlanSpeed.textContent = match.speed;
  usagePlanPrice.textContent = match.price;
  usagePlanOtt.textContent = match.ott;
  usagePlanAvailability.textContent = match.availability;
  usagePlanInstall.textContent = match.install;
  usagePlanBestFor.textContent = match.bestFor;
  usageApply.dataset.plan = match.plan;
}

function scrollPlanRail(targetId, direction) {
  const rail = document.getElementById(targetId);
  if (!rail) {
    return;
  }

  const distance = Math.max(rail.clientWidth * 0.82, 260);
  rail.scrollBy({
    left: direction === "left" ? -distance : distance,
    behavior: "smooth",
  });
}

function updateSpeedLab(index) {
  const profile = speedProfiles[index];
  if (!profile) {
    return;
  }

  speedLabValue.textContent = profile.value;
  speedLabPlan.textContent = profile.plan;
  speedLabStreaming.textContent = profile.streaming;
  speedLabGaming.textContent = profile.gaming;
  speedLabCalls.textContent = profile.calls;
  speedLabHome.textContent = profile.home;
  speedLabFill.style.width = profile.fill;
}

function updateCountdown() {
  if (!countdownLabel) {
    return;
  }

  if (isMobileViewport) {
    countdownLabel.textContent = "";
    return;
  }

  const target = new Date("2026-07-31T23:59:59+05:30").getTime();
  const distance = target - Date.now();

  if (distance <= 0) {
    countdownLabel.textContent = "Featured plan board is live. Ask on WhatsApp for the latest deal.";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  countdownLabel.textContent = `${days}d ${hours}h ${minutes}m left for the current featured plan board`;
}

function sanitizePincodeInput() {
  if (!availabilityPincode) {
    return;
  }

  availabilityPincode.value = availabilityPincode.value.replace(/\D/g, "").slice(0, 6);
}

function checkAvailability(event) {
  event.preventDefault();

  const area = availabilityArea.value.trim();
  sanitizePincodeInput();
  const pincode = availabilityPincode.value.trim();

  if (!area && pincode.length !== 6) {
    availabilityResult.textContent = "Enter an area name or a valid 6-digit pincode to check setup vibes.";
    return;
  }

  const quickSet = new Set(["382721", "382729", "382722", "382715"]);
  if (quickSet.has(pincode)) {
    availabilityResult.textContent = `Fast setup possible around ${pincode}. This looks like a strong callback zone for quick follow-up.`;
    return;
  }

  if (area) {
    availabilityResult.textContent = `${area} looks service-friendly. Share your address in the booking form and the team will confirm the next step quickly.`;
    return;
  }

  availabilityResult.textContent = `Pincode ${pincode} can still be checked manually. Send the booking request and the team will confirm availability on WhatsApp.`;
}

function startLiveActivity() {
  if (!liveCustomerCount) {
    return;
  }

  let count = Number(liveCustomerCount.textContent) || 12;

  if (isMobileViewport) {
    liveCustomerCount.textContent = String(count);
    return;
  }

  window.setInterval(() => {
    count += Math.random() > 0.5 ? 1 : 0;
    liveCustomerCount.textContent = String(count);
  }, 6500);
}

function setupFaq() {
  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const answer = question.nextElementSibling;
      const isOpen = question.getAttribute("aria-expanded") === "true";

      faqQuestions.forEach((item) => {
        item.setAttribute("aria-expanded", "false");
        if (item.nextElementSibling) {
          item.nextElementSibling.hidden = true;
        }
      });

      question.setAttribute("aria-expanded", String(!isOpen));
      if (answer) {
        answer.hidden = isOpen;
      }
    });
  });
}

function showWelcome() {
  if (!welcomePopup || !welcomeDismiss) {
    return;
  }

  if (isMobileViewport) {
    welcomePopup.hidden = true;
    return;
  }

  setTimeout(() => {
    welcomePopup.classList.add("is-visible");
  }, 420);

  const hideToast = () => {
    welcomePopup.classList.add("hide");
    setTimeout(() => {
      welcomePopup.hidden = true;
    }, 260);
  };

  welcomeDismiss.addEventListener("click", hideToast);
  welcomeActions.forEach((link) => {
    link.addEventListener("click", hideToast);
  });

  setTimeout(hideToast, 10500);
}

function openAiWidget() {
  aiWidget.hidden = false;
  aiWidget.classList.add("is-open");
  aiInput.focus();
}

function closeAiWidget() {
  aiWidget.classList.remove("is-open");
  aiWidget.hidden = true;
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});

if (!isMobileViewport) {
  setInterval(nextSlide, 4000);
}

planButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyPlanSelection(button.dataset.plan);
    document.getElementById("book").scrollIntoView({ behavior: "smooth" });
  });
});

refreshCaptcha.addEventListener("click", generateCaptcha);
refreshCaptcha.addEventListener("click", updateChecklist);

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const customerName = customerNameInput.value.trim();
  const mobileNumber = mobileNumberInput.value.trim();
  const altNumber = altNumberInput.value.trim();
  const connectionType = connectionTypeInput.value;
  const address = addressInput.value.trim();
  const landmark = landmarkInput.value.trim();
  const preferredTime = preferredTimeInput.value.trim();
  const plan = selectedPlan.value;

  const validationMessage = validateFormFields();
  if (validationMessage) {
    formMessage.textContent = validationMessage;
    updateChecklist();
    return;
  }

  const message = [
    "Hello K&B NET SERVICE, I want to book an internet connection.",
    "",
    `Customer Name: ${customerName}`,
    `Mobile Number: ${mobileNumber}`,
    `Alternate Number: ${altNumber || "Not provided"}`,
    `Preferred Plan: ${plan}`,
    `Connection Type: ${connectionType}`,
    `Installation Address: ${address}`,
    `Landmark: ${landmark || "Not provided"}`,
    `Preferred Callback Time: ${preferredTime || "Anytime"}`,
  ].join("\n");

  const waUrl = buildWhatsAppUrl(message);
  formMessage.innerHTML = `Redirecting to WhatsApp... <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Open manually</a>`;

  try {
    window.location.assign(waUrl);
  } catch (error) {
    const newTab = window.open(waUrl, "_blank", "noopener,noreferrer");
    if (!newTab) {
      formMessage.innerHTML = `If WhatsApp did not open, <a href="${waUrl}" target="_blank" rel="noopener noreferrer">click here</a>.`;
    }
  }
});

[
  customerNameInput,
  mobileNumberInput,
  altNumberInput,
  selectedPlan,
  connectionTypeInput,
  addressInput,
  landmarkInput,
  preferredTimeInput,
  captchaInput,
].forEach((field) => {
  field.addEventListener("input", () => {
    if (field === mobileNumberInput || field === altNumberInput) {
      normalizeMobile(field);
    }

    markInvalid(field, false);
    if (formMessage.textContent) {
      formMessage.textContent = "";
    }
    updateChecklist();
  });

  field.addEventListener("change", () => {
    markInvalid(field, false);
    if (formMessage.textContent) {
      formMessage.textContent = "";
    }
    updateChecklist();
  });
});

selectedPlan.addEventListener("change", () => {
  highlightSelectedPlan(selectedPlan.value);
  updateChecklist();
});

usageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    updateUsageRecommendation(button.dataset.usage);
  });
});

if (usageApply) {
  usageApply.addEventListener("click", () => {
    const chosenPlan = usageApply.dataset.plan;
    applyPlanSelection(chosenPlan);
    scrollToExactPlan(chosenPlan);
  });
}

if (speedComparisonRange) {
  speedComparisonRange.addEventListener("input", () => {
    updateSpeedLab(Number(speedComparisonRange.value));
  });
}

if (availabilityChecker) {
  availabilityChecker.addEventListener("submit", checkAvailability);
}

if (availabilityPincode) {
  availabilityPincode.addEventListener("input", sanitizePincodeInput);
}

planNavButtons.forEach((button) => {
  button.addEventListener("click", () => {
    scrollPlanRail(button.dataset.scrollTarget, button.dataset.direction);
  });
});

aiToggle.addEventListener("click", () => {
  if (aiWidget.hidden) {
    openAiWidget();
  } else {
    closeAiWidget();
  }
});

aiClose.addEventListener("click", closeAiWidget);

aiForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const question = aiInput.value.trim();
  if (!question) {
    return;
  }

  addChatMessage(question, "user");
  aiInput.value = "";

  window.setTimeout(() => {
    addChatMessage(getAiReply(question), "bot");
  }, 320);
});

generateCaptcha();
showSlide(0);
setupRevealAnimations();
setupStripAnimation();
startSpeedPulse();
updateUsageRecommendation("student");
updateSpeedLab(0);
updateCountdown();
if (!isMobileViewport) {
  window.setInterval(updateCountdown, 60000);
}
startLiveActivity();
setupFaq();
showWelcome();
highlightSelectedPlan(selectedPlan.value);
updateChecklist();
