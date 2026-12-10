(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fields = {
    fullName: { validate: (value) => value.trim().length >= 2, message: "Enter your full name." },
    phone: { validate: (value) => /^[+()?0-9\s-]{7,20}$/.test(value.trim()), message: "Enter a valid phone number." },
    email: { validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()), message: "Enter a valid email address." },
    enquiryType: { validate: (value) => value !== "", message: "Select an enquiry type." },
    message: { validate: (value) => value.trim().length >= 10, message: "Enter at least 10 characters." }
  };

  const setError = (name, message) => {
    const field = form.elements[name];
    const error = document.getElementById(name + "Error");
    if (error) error.textContent = message;
    if (field) field.setAttribute("aria-invalid", String(Boolean(message)));
  };

  Object.keys(fields).forEach((name) => {
    const field = form.elements[name];
    if (!field) return;
    field.addEventListener("input", () => {
      const config = fields[name];
      setError(name, config.validate(field.value) ? "" : config.message);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    Object.keys(fields).forEach((name) => {
      const field = form.elements[name];
      const config = fields[name];
      const isValid = config.validate(field.value);
      setError(name, isValid ? "" : config.message);
      if (!isValid) valid = false;
    });

    if (!valid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const text =
      "Hello Globo Paints,\n\n" +
      "Full Name: " + form.elements.fullName.value.trim() + "\n" +
      "Phone Number: " + form.elements.phone.value.trim() + "\n" +
      "Email Address: " + form.elements.email.value.trim() + "\n" +
      "Enquiry Type: " + form.elements.enquiryType.value + "\n\n" +
      "Message:\n" + form.elements.message.value.trim();

    const submitButton = form.querySelector('button[type="submit"]');
    const originalLabel = submitButton.textContent;
    submitButton.textContent = "Opening WhatsApp...";
    submitButton.disabled = true;
    window.open("https://wa.me/2348066848435?text=" + encodeURIComponent(text), "_blank", "noopener");
    window.setTimeout(() => {
      submitButton.textContent = originalLabel;
      submitButton.disabled = false;
    }, 1200);
  });
})();
