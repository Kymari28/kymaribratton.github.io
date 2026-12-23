/* Pro bono application (Work with me page).
   The site has no server, so the answers become an email draft that the
   applicant sends. Copying the answers is the fallback. */
(function () {
  var form = document.getElementById("pro-bono-form");
  if (!form) return;

  // A link to #pro-bono should arrive with the application open.
  function openFromHash() {
    if (window.location.hash === "#pro-bono") document.getElementById("apply").open = true;
  }
  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  var done = form.querySelector("[data-apply-done]");
  var status = form.querySelector("[data-apply-status]");

  function answers() {
    return Array.prototype.filter
      .call(form.elements, function (field) { return field.name; })
      .map(function (field) {
        return field.name + ":\n" + (field.value.trim() || "Not answered");
      })
      .join("\n\n");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var subject = "Pro bono website application: " + form.elements.Organization.value.trim();
    done.hidden = false;
    status.textContent = "Look for a draft in your email app, then press send.";
    window.location.href =
      "mailto:kymaribratton@gmail.com?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(answers().replace(/\n/g, "\r\n"));
  });

  form.querySelector("[data-apply-copy]").addEventListener("click", function () {
    if (!navigator.clipboard) {
      status.textContent = "Copying isn't available in this browser. Please email me directly.";
      return;
    }
    navigator.clipboard.writeText(answers()).then(
      function () { status.textContent = "Copied. Paste your answers into an email to me."; },
      function () { status.textContent = "Couldn't copy your answers. Please email me directly."; }
    );
  });
})();
