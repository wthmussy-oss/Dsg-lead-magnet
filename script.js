(function () {
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  var form = document.querySelector("[data-lead-form]");
  if (!form) return;

  var status = form.querySelector("[data-form-status]");
  var button = form.querySelector("button[type='submit']");

  function showStatus(message, type) {
    status.textContent = message;
    status.className = "form-status " + type;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var firstName = form.elements.first_name.value.trim();
    var email = form.elements.email.value.trim();
    var emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!firstName) {
      showStatus("Please enter your first name.", "error");
      form.elements.first_name.focus();
      return;
    }
    if (!emailLooksValid) {
      showStatus("Please enter a valid email address.", "error");
      form.elements.email.focus();
      return;
    }

    var config = window.LEAD_MAGNET_CONFIG || {};
    if (!config.formEndpoint) {
      showStatus("Preview mode: connect your email provider in config.js before publishing, so this form can collect signups.", "error");
      return;
    }

    button.disabled = true;
    button.textContent = "Sending your kit…";
    showStatus("", "");

    fetch(config.formEndpoint, {
      method: "POST",
      body: new FormData(form),
      headers: { "Accept": "application/json" }
    })
      .then(function (response) {
        if (!response.ok) throw new Error("Form request failed");
        showStatus("You are in. Check your inbox for your starter kit.", "success");
        window.location.href = config.successUrl || "thank-you.html";
      })
      .catch(function () {
        showStatus("Something went wrong. Please check your email and try again.", "error");
        button.disabled = false;
        button.textContent = "Send my free starter kit →";
      });
  });
})();
