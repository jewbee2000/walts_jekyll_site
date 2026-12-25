(() => {
  const article = document.getElementById("crate-guide");
  if (!article) return;
  const calculator = article.querySelector(".bc-calc");
  const length = calculator.querySelector("input");
  const output = calculator.querySelector("output");
  const size = () => {
    const inches = length.valueAsNumber;
    if (!Number.isFinite(inches) || inches <= 0) {
      output.textContent = "Enter a positive length in decimal inches.";
    } else if (inches > 80) {
      output.textContent = "Beyond this cut layout. Redesign for your bass before cutting.";
    } else {
      const cut = Math.max(84, Math.ceil((inches + 7.5) * 2) / 2);
      const outside = Math.floor(cut + 11/16) + (cut % 1 ? " 3/16" : " 11/16");
      output.textContent = "Cut A, B and D to " + Math.floor(cut) + (cut % 1 ? "½" : "") + "″.\nOutside length " + outside + "″.";
    }
  };
  length.addEventListener("input", size);
  size();
  calculator.hidden = false;
  const drill = article.querySelector("#drill");
  const showDrill = () => { if (location.hash === "#drill") drill.open = true; };
  showDrill();
  window.addEventListener("hashchange", showDrill);
  article.querySelector('a[href="#drill"]').addEventListener("click", () => { drill.open = true; });

  // The ordinary image links still work without dialog support or JavaScript.
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const viewer = document.createElement("dialog");
  viewer.className = "bc-viewer";
  viewer.setAttribute("aria-label", "Enlarged project image");
  viewer.innerHTML = '<div><button type="button" aria-pressed="false">Zoom in</button><button type="button" autofocus>Close ×</button></div><section tabindex="0"><span class="bc-zoom"><img alt=""></span></section>';
  document.body.append(viewer);
  const [zoom, close] = viewer.querySelectorAll("button");
  const viewport = viewer.querySelector("section");
  const picture = viewer.querySelector("img");
  const resetZoom = active => {
    viewport.classList.toggle("zoomed", active);
    zoom.textContent = active ? "Fit image" : "Zoom in";
    zoom.setAttribute("aria-pressed", String(active));
    viewport.scrollTop = viewport.scrollLeft = 0;
  };
  zoom.onclick = () => resetZoom(!viewport.classList.contains("zoomed"));
  close.onclick = () => viewer.close();
  viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener("close", () => document.documentElement.classList.remove("bc-modal"));
  article.querySelectorAll("figure > a").forEach(link => {
    link.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const frame = picture.parentElement;
      frame.classList.toggle("bc-marked", link.classList.contains("bc-marked"));
      frame.querySelectorAll(".bc-pin").forEach(pin => pin.remove());
      link.querySelectorAll(".bc-pin").forEach(pin => frame.append(pin.cloneNode(true)));
      picture.src = link.href;
      picture.alt = link.querySelector("img").alt;
      resetZoom(false);
      viewer.showModal();
      document.documentElement.classList.add("bc-modal");
    });
  });
})();
