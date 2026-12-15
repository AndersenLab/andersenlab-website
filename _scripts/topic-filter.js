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
        el.classList.toggle("topic-hidden", !!ids && !ids.has(id));
      });
      document.querySelectorAll("main h3").forEach((h) => {
        let el = h.nextElementSibling;
        let any = false;
        while (el && el.tagName !== "H3") {
          if (
            el.classList.contains("citation-container") &&
            !el.classList.contains("topic-hidden")
          )
            any = true;
          el = el.nextElementSibling;
        }
        h.classList.toggle("topic-hidden", !any);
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
