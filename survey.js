const form = document.querySelector("form");
const button = form.querySelector("button");
const statusMessage = document.querySelector("#status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (button.disabled) return;

  const { url, publishableKey } = window.surveyConfig;
  if (!url || !publishableKey) {
    statusMessage.textContent = "La conexión con Supabase aún no está configurada.";
    return;
  }

  const fields = new FormData(form);
  button.disabled = true;
  statusMessage.textContent = "Guardando respuestas…";

  try {
    const response = await fetch(new URL("/rest/v1/github_survey_responses", url), {
      method: "POST",
      headers: {
        apikey: publishableKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify({
        frequency: fields.get("frequency"),
        purpose: fields.get("purpose"),
        feedback: fields.get("feedback").trim() || null
      })
    });

    if (!response.ok) throw new Error(`Supabase HTTP ${response.status}`);
    form.reset();
    statusMessage.textContent = "Gracias. Tus respuestas se guardaron.";
  } catch {
    statusMessage.textContent = "No pudimos confirmar el guardado. Puedes volver a intentarlo.";
  } finally {
    button.disabled = false;
  }
});
