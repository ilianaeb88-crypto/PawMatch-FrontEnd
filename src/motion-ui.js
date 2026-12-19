// Shared Motion effects for every PawMatch page, based on the Motion JS button
// examples (https://motion.dev/examples?platform=js&category=buttons):
//   - Material-style ripple from the press point on the main action buttons
//     (not on answer options, and nothing changes a button's size or position
//     while it is pressed, so every click lands on the button it started on)
//   - staggered entrances for headings, forms and pet cards (answer options
//     stay still so they can be clicked straight away)
//   - a spring lift on pet cards, a pop and spark burst when a pet is liked
//   - spring entrances for dialogs and cross-fades between pages (View Transitions)
// Only visuals change: no click handler, link or stored value is touched.
// Everything is skipped for people who ask their system for reduced motion.
import { animate, hover, stagger } from "motion";
import "./motion-ui.css";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const RIPPLE = [
  ".welcome-signup-button",
  ".questionnaire-next",
  ".profile-save-button",
  ".logout-button",
  ".liked-filter",
  ".account-form button",
  ".btn",
].join(",");

const ENTRANCE = [
  ".choice-bubble > h1",
  ".account-form-card",
  ".account-overlay-card",
  ".profile-card",
  ".profile-settings-card",
  ".available-pet-card",
].join(",");

const LIFT = ".available-pet-card, .profile-card";

const liftSpring = { type: "spring", stiffness: 350, damping: 22 };

const bound = new WeakSet();

function bindLift(card) {
  if (bound.has(card)) return;
  bound.add(card);
  card.classList.add("m-fx");

  hover(card, (target) => {
    animate(target, { "--m-y": "-6px" }, liftSpring);
    return () => animate(target, { "--m-y": "0px" }, liftSpring);
  });
}

function ripple(host, event) {
  if (getComputedStyle(host).position === "static") host.classList.add("m-ripple-host");
  let layer = host.querySelector(":scope > .m-ripple-layer");
  if (!layer) {
    layer = document.createElement("span");
    layer.className = "m-ripple-layer";
    layer.setAttribute("aria-hidden", "true");
    host.append(layer);
  }

  const box = host.getBoundingClientRect();
  // Keyboard "clicks" have no pointer position, so ripple from the centre.
  const x = event.clientX ? event.clientX - box.left : box.width / 2;
  const y = event.clientY ? event.clientY - box.top : box.height / 2;
  const reach = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));

  const dot = document.createElement("span");
  dot.className = "m-ripple";
  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;
  layer.append(dot);

  animate(dot, { scale: [0, reach / 5], opacity: [0.28, 0] }, { duration: 0.6, ease: [0.22, 1, 0.36, 1] })
    .then(() => dot.remove());
}

function likeBurst(button) {
  animate(button, { "--m-scale": [1, 1.45, 0.9, 1] }, { duration: 0.5, ease: "easeOut" });

  const sparks = Array.from({ length: 6 }, (_, index) => {
    const spark = document.createElement("span");
    spark.className = "m-spark";
    spark.setAttribute("aria-hidden", "true");
    spark.dataset.angle = String((index / 6) * Math.PI * 2);
    button.append(spark);
    return spark;
  });

  sparks.forEach((spark) => {
    const angle = Number(spark.dataset.angle);
    animate(
      spark,
      { x: [0, Math.cos(angle) * 22], y: [0, Math.sin(angle) * 22], scale: [1, 0], opacity: [1, 0] },
      { duration: 0.5, ease: "easeOut" },
    ).then(() => spark.remove());
  });
}

function enter(elements) {
  const targets = elements.filter((element) => !element.dataset.mEntered);
  if (!targets.length) return;
  targets.forEach((element) => {
    element.dataset.mEntered = "true";
    element.classList.add("m-fx");
  });
  animate(
    targets,
    { opacity: [0, 1], "--m-y": ["14px", "0px"] },
    { delay: stagger(0.04, { startDelay: 0.05 }), duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  );
}

function popIn(panel) {
  panel.classList.add("m-fx");
  animate(
    panel,
    { opacity: [0, 1], "--m-scale": [0.92, 1], "--m-y": ["12px", "0px"] },
    { type: "spring", stiffness: 420, damping: 28 },
  );
}

function bindWithin(root) {
  if (!(root instanceof Element)) return [];
  const match = (selector) => [
    ...(root.matches(selector) ? [root] : []),
    ...root.querySelectorAll(selector),
  ];
  match(LIFT).forEach(bindLift);
  return match(ENTRANCE);
}

if (!reduceMotion) {
  enter(bindWithin(document.body));

  document.addEventListener("pointerdown", (event) => {
    const host = event.target.closest?.(RIPPLE);
    if (host && !host.disabled && event.button === 0) ripple(host, event);
  });

  // Runs after the page's own click handler (which flips aria-pressed).
  document.addEventListener("click", (event) => {
    const like = event.target.closest?.(".pet-like");
    if (like && like.getAttribute("aria-pressed") === "true") likeBurst(like);
  });

  new MutationObserver((mutations) => {
    const fresh = [];
    for (const mutation of mutations) {
      if (mutation.type === "childList") {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element && !node.matches(".m-ripple-layer, .m-ripple, .m-spark")) {
            fresh.push(...bindWithin(node));
          }
        });
      } else if (mutation.attributeName === "open" && mutation.target.open) {
        popIn(mutation.target);
      } else if (mutation.attributeName === "hidden" && !mutation.target.hidden) {
        const panel = mutation.target.matches(".reset-overlay")
          ? mutation.target.querySelector(".reset-modal")
          : null;
        if (panel) popIn(panel);
      }
    }
    enter(fresh);
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open", "hidden"] });
}
