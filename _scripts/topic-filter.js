/*
  Publications page: show only papers in the chosen research topic.
  The topic lists come from _data/projects.yaml, built into data-topics.
*/
{
  const setup = () => {
    const box = document.querySelector(".topic-filter[data-topics]");
    if (!box) return;
    const topics = JSON.parse(box.dataset.topics);
    const select = box.querySelector("select");

    const apply = () => {
      const ids = select.value ? new Set(topics[select.value] || []) : null;
      document.querySelectorAll(".citation-container").forEach((el) => {
        const idEl = el.querySelector(".citation-id");
        const id = idEl ? idEl.textContent.trim() : "";
        el.style.display = ids && !ids.has(id) ? "none" : "";
      });
      document.querySelectorAll("main h3").forEach((h) => {
        let el = h.nextElementSibling;
        let any = false;
        while (el && el.tagName !== "H3") {
          if (
            el.classList.contains("citation-container") &&
            el.style.display !== "none"
          )
            any = true;
          el = el.nextElementSibling;
        }
        h.style.display = any ? "" : "none";
      });
      const url = new URL(window.location);
      if (select.value) url.searchParams.set("topic", select.value);
      else url.searchParams.delete("topic");
      window.history.replaceState(null, "", url);
    };

    const start = new URLSearchParams(window.location.search).get("topic");
    if (start && topics[start]) select.value = start;
    select.addEventListener("change", apply);
    apply();
  };

  if (document.readyState === "loading")
    window.addEventListener("DOMContentLoaded", setup);
  else setup();
}
