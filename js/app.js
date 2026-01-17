document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     REFERENCIAS
     =============================== */
  const serviceItems = document.querySelectorAll('.service-item');
  const stepTwo = document.getElementById('stepTwo');
  const dateInput = document.getElementById('dateInput');
  const hourButtons = document.querySelectorAll('.hours button');
  const confirmBtn = document.querySelector('.main-button');
  const overlay = document.getElementById('successOverlay');

  // Inputs de datos
  const nameInput = document.querySelector('input[type="text"]');
  const phoneInput = document.querySelector('input[type="tel"]');

  let serviceSelected = false;
  let dateSelected = false;
  let hourSelected = false;

  /* ===============================
     ESTADO INICIAL
     =============================== */
  if (stepTwo) stepTwo.classList.add('disabled-step');

  if (dateInput) dateInput.disabled = true;

  hourButtons.forEach(btn => {
    btn.disabled = true;
    btn.classList.add('disabled');
  });

  if (nameInput) nameInput.disabled = true;
  if (phoneInput) phoneInput.disabled = true;

  if (confirmBtn) confirmBtn.disabled = true;

  /* ===============================
     1️⃣ SERVICIO
     =============================== */
  serviceItems.forEach(item => {
    item.addEventListener('click', () => {

      serviceItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      serviceSelected = true;

      if (stepTwo) stepTwo.classList.remove('disabled-step');
      if (dateInput) dateInput.disabled = false;

      // Reset todo lo demás
      dateSelected = false;
      hourSelected = false;

      if (nameInput) nameInput.disabled = true;
      if (phoneInput) phoneInput.disabled = true;
      if (confirmBtn) confirmBtn.disabled = true;

      hourButtons.forEach(btn => {
        btn.disabled = true;
        btn.classList.add('disabled');
        btn.classList.remove('active');
      });
    });
  });

  /* ===============================
     2️⃣ FECHA
     =============================== */
  if (dateInput) {
    dateInput.addEventListener('change', () => {
      if (!serviceSelected || !dateInput.value) return;

      dateSelected = true;

      hourButtons.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('disabled');
      });

      // Reset hora y datos
      hourSelected = false;
      if (nameInput) nameInput.disabled = true;
      if (phoneInput) phoneInput.disabled = true;
      if (confirmBtn) confirmBtn.disabled = true;

      hourButtons.forEach(btn => btn.classList.remove('active'));
    });
  }

  /* ===============================
     3️⃣ HORA
     =============================== */
  hourButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!dateSelected || btn.disabled) return;

      hourButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      hourSelected = true;

      // 🔥 AHORA SÍ SE ACTIVAN LOS DATOS
      if (nameInput) nameInput.disabled = false;
      if (phoneInput) phoneInput.disabled = false;
    });
  });

  /* ===============================
     4️⃣ VALIDAR DATOS
     =============================== */
  function checkFormComplete() {
    if (
      serviceSelected &&
      dateSelected &&
      hourSelected &&
      nameInput.value.trim() !== "" &&
      phoneInput.value.trim() !== ""
    ) {
      confirmBtn.disabled = false;
    } else {
      confirmBtn.disabled = true;
    }
  }

  if (nameInput) nameInput.addEventListener('input', checkFormComplete);
  if (phoneInput) phoneInput.addEventListener('input', checkFormComplete);

  /* ===============================
     5️⃣ CONFIRMAR
     =============================== */
  if (confirmBtn && overlay) {
    confirmBtn.addEventListener('click', () => {
      if (confirmBtn.disabled) return;

      overlay.style.display = 'flex';

      setTimeout(() => {
        overlay.classList.add('fade-out');

        setTimeout(() => {
          window.location.href = "index.html";
        }, 500);

      }, 2000);
    });
  }

});