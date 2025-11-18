document.addEventListener('DOMContentLoaded', () => {

  /* YEAR FOOTER */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* NAV MOBILE */
  const mobileToggle = document.getElementById('mobileToggle');
  const nav = document.querySelector('.nav');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      nav.classList.toggle('mobile-open');
      document.querySelectorAll('.nav-link').forEach(a => {
        if (window.innerWidth <= 720)
          a.style.display = a.style.display === 'inline-block' ? 'none' : 'inline-block';
      });
    });
  }

  /* MODAL */
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modalClose');
  const cancelBtn = document.getElementById('cancelBtn');
  const serviceInput = document.getElementById('serviceChoice');
  const priceInput = document.getElementById('price');
  const formMsg = document.getElementById('formMsg');
  const requestForm = document.getElementById('requestForm');

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    formMsg.textContent = '';
    requestForm.reset();
  }

  modalClose.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });

  /* LOAD SERVICES FROM JSON */
  fetch("services.json")
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("serviceContainer");
      container.innerHTML = "";

      data.forEach(service => {
        const card = document.createElement("article");
        card.classList.add("service-card");

        card.innerHTML = `
          <img src="${service.image}" alt="${service.title}" />
          <h4>${service.title}</h4>
          <p class="price">₱${service.price}</p>
          <button class="btn-outline book-btn" 
            data-service="${service.serviceName}" 
            data-price="${service.price}">
            BOOK NOW
          </button>
        `;

        container.appendChild(card);
      });

      /* ADD EVENT LISTENERS TO NEW BUTTONS */
      document.querySelectorAll('.book-btn').forEach(btn => {
        btn.addEventListener('click', e => {
          const service = e.currentTarget.getAttribute('data-service');
          const price = e.currentTarget.getAttribute('data-price');
          serviceInput.value = service;
          priceInput.value = `₱${price}`;
          modal.setAttribute('aria-hidden', 'false');
        });
      });
    });

  /* FORM HANDLING */
  requestForm.addEventListener('submit', ev => {
    ev.preventDefault();

    const name = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = serviceInput.value.trim();
    const price = priceInput.value.trim();
    const address = document.getElementById('address').value.trim();

    if (!name || !email || !service || !address) {
      formMsg.textContent = 'Please fill in name, email, service, and address.';
      formMsg.style.color = '#b91c1c';
      return;
    }

    console.log("Booking request:", { name, email, service, price, address });
    formMsg.textContent = `Thanks ${name}! Your ${service} request (${price}) was received. We'll contact you at ${email}.`;
    formMsg.style.color = '#064e3b';

    setTimeout(closeModal, 2500);
  });

  /* LEAFLET MAP */
  const map = L.map('map').setView([8.367830, 124.862122], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  L.marker([8.367830, 124.862122]).addTo(map)
    .bindPopup('<b>Home Service Location</b>')
    .openPopup();
});
