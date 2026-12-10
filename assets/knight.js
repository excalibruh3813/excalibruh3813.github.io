// A small armored figure in the bottom-left corner. Her eyes follow the pointer.
// The drawing is inline SVG, so there is no image file to load.

(function () {
  var host = document.getElementById("knight");
  if (!host) return;

  var style = document.createElement("style");
  style.textContent =
    "#knight{position:fixed;left:6px;bottom:0;width:96px;z-index:40;pointer-events:none;user-select:none}" +
    "#knight svg{display:block;width:100%;height:auto}" +
    "#knight .eye{transition:transform .09s ease-out}" +
    "@media (max-width:640px){#knight{display:none}}";
  document.head.appendChild(style);

  host.innerHTML = `
<svg viewBox="0 0 100 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 130 C12 108 14 84 24 68 L76 68 C86 84 88 108 80 130 Z" fill="#141414"/>
  <path d="M28 90 C32 79 40 75 50 75 C60 75 68 79 72 90 L78 130 L22 130 Z" fill="#262626"/>
  <path d="M42 79 L50 93 L58 79" fill="none" stroke="#4a4a4a" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M50 93 L50 130" stroke="#1b1b1b" stroke-width="2.2"/>
  <path d="M24 94 C18 84 24 74 36 72 L34 88 Z" fill="#333333"/>
  <path d="M76 94 C82 84 76 74 64 72 L66 88 Z" fill="#333333"/>
  <g id="head">
    <path d="M28 62 C28 40 38 30 50 30 C62 30 72 40 72 62 C72 74 64 82 50 82 C36 82 28 74 28 62 Z" fill="#c9c6bf"/>
    <path d="M30 62 C30 66 31 72 34 76" fill="none" stroke="#b5b5b5" stroke-width="3" stroke-linecap="round"/>
    <path d="M70 62 C70 66 69 72 66 76" fill="none" stroke="#b5b5b5" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="50" cy="62" rx="15" ry="17" fill="#e9e4dc"/>
    <path d="M34 58 C34 44 41 37 50 37 C59 37 66 44 66 58 C62 49 57 45 50 45 C43 45 38 49 34 58 Z" fill="#d9d6cf"/>
    <ellipse cx="43.5" cy="62" rx="5.2" ry="4.2" fill="#f7f4ec"/>
    <ellipse cx="56.5" cy="62" rx="5.2" ry="4.2" fill="#f7f4ec"/>
    <g class="eye">
      <circle cx="43.5" cy="62" r="3.1" fill="#bdbdbd"/>
      <circle cx="43.5" cy="62" r="1.3" fill="#14110c"/>
    </g>
    <g class="eye">
      <circle cx="56.5" cy="62" r="3.1" fill="#bdbdbd"/>
      <circle cx="56.5" cy="62" r="1.3" fill="#14110c"/>
    </g>
    <path d="M38.5 55.5 L47 54.5" stroke="#8a8a8a" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M61.5 55.5 L53 54.5" stroke="#8a8a8a" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M47.5 70.5 Q50 71.6 52.5 70.5" fill="none" stroke="#b0b0b0" stroke-width="1.2" stroke-linecap="round"/>
  </g>
</svg>`;

  var head = host.querySelector("#head");
  var eyes = Array.prototype.slice.call(host.querySelectorAll(".eye"));
  var cx = 0, cy = 0, mx = 0, my = 0, queued = false, moved = false;

  function measure() {
    var r = host.getBoundingClientRect();
    cx = r.left + r.width / 2;
    cy = r.top + r.height * 0.52;
    if (!moved) {
      mx = window.innerWidth / 2;
      my = window.innerHeight * 0.35;
    }
  }

  function draw() {
    queued = false;
    var dx = mx - cx;
    var dy = my - cy;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var px = (dx / len) * 1.5;
    var py = (dy / len) * 1.15;

    for (var i = 0; i < eyes.length; i++) {
      eyes[i].style.transform = "translate(" + px.toFixed(2) + "px," + py.toFixed(2) + "px)";
    }

    var rot = Math.max(-6, Math.min(6, (dx / Math.max(window.innerWidth * 0.5, 1)) * 6));
    head.setAttribute("transform", "rotate(" + rot.toFixed(2) + " 50 76)");
  }

  function onMove(e) {
    moved = true;
    mx = e.clientX;
    my = e.clientY;
    if (!queued) {
      queued = true;
      requestAnimationFrame(draw);
    }
  }

  measure();
  draw();
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("resize", function () { measure(); draw(); }, { passive: true });
})();
