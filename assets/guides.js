(() => {
  const search = document.querySelector("#query");
  const list = document.querySelector(".results");
  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey ||
        event.target.closest("input,textarea,select,[contenteditable]")) return;
    event.preventDefault();
    if (search.getClientRects().length) search.focus();
    else location.href = "guides.html?focus=1";
  });
  if (!list) return;

  // Keep the search index in the rendered links. Filter existing nodes so links,
  // focus and scroll restoration survive changes to the query.
  const buttons = [...document.querySelectorAll("[data-group]")];
  const rows = [...list.querySelectorAll("article")].map(node => ({
    node, text: [...node.children].map(c => c.textContent).join(" ").toLowerCase(),
    links: [...node.querySelectorAll(".deep")].map(link => ({ link, text: link.textContent.toLowerCase() })),
  }));
  const overview = document.querySelector(".overview");
  const empty = document.querySelector("#none");
  const params = new URLSearchParams(location.search);
  let group = buttons.find(b => b.dataset.group === params.get("topic")) || buttons[0];
  search.value = params.get("q") || "";

  function update(save = true) {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const topic = group.dataset.group;
    overview.hidden = !!topic || !!words.length;
    buttons.forEach(b => b.setAttribute("aria-current", String(b === group)));
    let count = 0;
    for (const {node, text, links} of rows) {
      node.hidden = (topic && topic !== node.dataset.topic) || !words.every(w => text.includes(w));
      if (node.hidden) continue;
      count++;
      for (const item of links) item.link.hidden = !words.length || !words.every(w => item.text.includes(w));
    }
    empty.hidden = count > 0;
    list.querySelector("h2 span").textContent = words.length ? list.dataset.found : group.dataset.title;
    list.querySelector("small").textContent = count;
    if (save && location.protocol !== "file:") {
      const url = new URL(location.href);
      url.search = "";
      if (topic) url.searchParams.set("topic", topic);
      if (words.length) url.searchParams.set("q", search.value.trim());
      history.replaceState(null, "", url);
    }
  }

  search.form.addEventListener("submit", e => {
    e.preventDefault();
    list.querySelector("article:not([hidden]) .res")?.focus();
  });
  search.addEventListener("input", () => update());
  for (const button of buttons) button.addEventListener("click", () => {
    group = button;
    update();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  empty.querySelector("button").addEventListener("click", () => {
    group = buttons[0];
    search.value = "";
    update();
    search.focus();
  });
  update(false);
  if (group.dataset.group) group.scrollIntoView({ block: "nearest", inline: "nearest" });
  if (params.has("focus")) search.focus();
})();
