/**
 * SentinelLab — Validación y envío simulado del formulario de contacto
 */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    feedback.className = "form-feedback";

    if (!name || !email || !message) {
      feedback.textContent = "Por favor, completa todos los campos obligatorios antes de enviar.";
      feedback.classList.add("is-error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = "Introduce una dirección de correo electrónico válida.";
      feedback.classList.add("is-error");
      return;
    }

    feedback.textContent = `Gracias, ${name}. Tu consulta ha sido registrada correctamente (entorno estático de demostración).`;
    feedback.classList.add("is-success");
    form.reset();
  });
});
