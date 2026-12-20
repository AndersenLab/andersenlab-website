// Andersen Lab addition (Dec 2026, at the switch to the new site).
// Loaded only by the 404 page (404.md). The old site is saved at
// andersenlab.github.io. If someone follows an old link to a file that only
// the old site had (an old paper PDF under /publications/, a page under
// /pages/), or to another AndersenLab Pages site such as /dry-guide/, send
// them to the same address on andersenlab.github.io. Runs only on
// andersenlab.org, so it does nothing on previews or after a switch back
// (see SWITCH-BACK.md).
  (function () {
    var host = window.location.hostname.replace(/^www\./, "");
    if (host !== "andersenlab.org") return;
    var path = window.location.pathname;
    // old-site folders and other AndersenLab Pages sites
    var oldFolders = /^\/(pages|pub|Tools|feeds|assets|dry-guide|people\/[^\/]+\.(jpe?g|png|gif))(\/|$)/;
    // any file address (PDF, image, data file, old .html page)
    var fileLike = /\.(pdf|png|jpe?g|gif|zip|tsv|csv|txt|html?|xml|r|gz|docx?|pptx?|xlsx?)$/i;
    if (oldFolders.test(path) || fileLike.test(path)) {
      window.location.replace("https://andersenlab.github.io" + path + window.location.search + window.location.hash);
    }
  })();
