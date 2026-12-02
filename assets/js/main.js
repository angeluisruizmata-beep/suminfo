/**
 * SUMINFO - Suministros Informáticos ZM Betancourt, F.P.
 * Funcionalidad Interactiva en Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Navegación Móvil
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
      menuToggle.innerHTML = isOpen ? '✕' : '☰';
    });
    
    // Cerrar al hacer clic en un enlace
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.innerHTML = '☰';
      });
    });
  }

  // 2. Header con sombra al hacer scroll
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 3. Galería Interactiva de PesaPlus
  const mainPreviewImg = document.getElementById('pesaplusMainPreview');
  const mainPreviewCaption = document.getElementById('pesaplusCaption');
  const thumbBtns = document.querySelectorAll('.pesaplus-thumb-btn');

  if (mainPreviewImg && thumbBtns.length > 0) {
    thumbBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remover clase activa
        thumbBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const newSrc = btn.getAttribute('data-img');
        const newCaption = btn.getAttribute('data-caption');

        mainPreviewImg.style.opacity = '0';
        setTimeout(() => {
          mainPreviewImg.src = newSrc;
          if (mainPreviewCaption) {
            mainPreviewCaption.textContent = newCaption;
          }
          mainPreviewImg.style.opacity = '1';
        }, 150);
      });
    });
  }

  // 4. Filtrado del Catálogo de Productos
  const filterBtns = document.querySelectorAll('.catalog-filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (filterBtns.length > 0 && productCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        productCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 5. Selector Interactivo del Cotizador Rápido
  const quoteCards = document.querySelectorAll('.quote-select-card');
  const quoteServiceInput = document.getElementById('quoteServiceInput');
  const quoteForm = document.getElementById('quoteForm');

  if (quoteCards.length > 0) {
    quoteCards.forEach(card => {
      card.addEventListener('click', () => {
        quoteCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const selectedValue = card.getAttribute('data-value');
        if (quoteServiceInput) {
          quoteServiceInput.value = selectedValue;
        }
      });
    });
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = quoteServiceInput ? quoteServiceInput.value : 'PesaPlus';
      const company = document.getElementById('quoteCompany') ? document.getElementById('quoteCompany').value : '';
      const name = document.getElementById('quoteName') ? document.getElementById('quoteName').value : '';
      const notes = document.getElementById('quoteNotes') ? document.getElementById('quoteNotes').value : '';

      const phone = '584122993094'; // Teléfono Ing. Angel Luis Ruiz
      const message = `Hola SUMINFO, solicito información y cotización sobre:\n` +
                      `• Solución: ${service}\n` +
                      `• Empresa: ${company || 'Particular'}\n` +
                      `• Contacto: ${name || 'Cliente'}\n` +
                      `• Comentarios: ${notes || 'Quiero conocer más detalles'}`;

      const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  // 6. Formulario de Contacto Principal
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value || '';
      const email = document.getElementById('contactEmail')?.value || '';
      const phoneUser = document.getElementById('contactPhone')?.value || '';
      const subject = document.getElementById('contactSubject')?.value || 'Consulta General';
      const msg = document.getElementById('contactMessage')?.value || '';

      const phoneTarget = '584122993094';
      const text = `Hola Ing. Angel Ruiz / SUMINFO,\n` +
                   `Nombre: ${name}\n` +
                   `Correo: ${email}\n` +
                   `Teléfono: ${phoneUser}\n` +
                   `Asunto: ${subject}\n` +
                   `Mensaje: ${msg}`;

      const url = `https://wa.me/${phoneTarget}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    });
  }

  // 7. Acordeón de Preguntas Frecuentes (FAQ)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    if (question && answer) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Cerrar otros
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('active');
            const otherAnswer = other.querySelector('.faq-answer');
            if (otherAnswer) otherAnswer.style.maxHeight = null;
          }
        });

        // Toggle actual
        if (isActive) {
          item.classList.remove('active');
          answer.style.maxHeight = null;
        } else {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // 8. Modales Interactivos
  const modalOpenBtns = document.querySelectorAll('[data-open-modal]');
  const modalCloseBtns = document.querySelectorAll('[data-close-modal]');
  const modalOverlays = document.querySelectorAll('.modal-overlay');

  modalOpenBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-open-modal');
      const targetModal = document.getElementById(targetId);
      if (targetModal) {
        targetModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeModal = (modal) => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) closeModal(modal);
    });
  });

  modalOverlays.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modalOverlays.forEach(m => closeModal(m));
    }
  });

  // 9. Manejo de Tabs en Servicios
  const serviceTabBtns = document.querySelectorAll('.service-tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  if (serviceTabBtns.length > 0 && serviceCards.length > 0) {
    serviceTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        serviceTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-service-filter');
        serviceCards.forEach(card => {
          const cat = card.getAttribute('data-service-cat');
          if (filter === 'all' || cat === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
});
