(function () {
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  var form = document.querySelector("[data-lead-form]");
  if (!form) return;

  var status = form.querySelector("[data-form-status]");
  var button = form.querySelector("button[type='submit']");
  var firstNameInput = document.getElementById("first-name");
  var emailInput = document.getElementById("email-address");

  function showStatus(message, type) {
    status.textContent = message;
    status.className = "form-status " + type;
  }

  form.addEventListener("submit", function (event) {
    var firstName = firstNameInput.value.trim();
    var email = emailInput.value.trim();
    var emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!firstName) {
      event.preventDefault();
      showStatus("Please enter your first name.", "error");
      firstNameInput.focus();
      return;
    }
    if (!emailLooksValid) {
      event.preventDefault();
      showStatus("Please enter a valid email address.", "error");
      emailInput.focus();
      return;
    }

    var config = window.LEAD_MAGNET_CONFIG || {};
    if (!config.kitFormAction) {
      event.preventDefault();
      showStatus("Preview mode: add your Kit form action in config.js before publishing, so this form can collect signups.", "error");
      return;
    }

    // Send the signup straight to Kit with Kit's own field names.
    // Kit then shows its success message or redirect and sends the
    // incentive email that delivers the starter kit PDF.
    form.action = config.kitFormAction;
    form.method = "post";
    button.disabled = true;
    button.textContent = "Sending your kit…";
    showStatus("Sending you to Kit to confirm your signup…", "success");
  });
})();
