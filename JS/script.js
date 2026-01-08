// HOME
const menuBtn = document.querySelector('.menu-btn');
const navigation = document.querySelector('.navigation');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  navigation.classList.toggle('active');
});
// slider-navigation
const btns = document.querySelectorAll('.nav-btn');
const slides = document.querySelectorAll('.video-slide');
const contents = document.querySelectorAll('.content');

var sliderNav = function(manual) {
  btns.forEach((btn) => {
    btn.classList.remove('active');
  });

  slides.forEach((slide) => {
    slide.classList.remove('active');
  });

  contents.forEach((content) => {
    content.classList.remove('active');
  });

  btns[manual].classList.add('active');
  slides[manual].classList.add('active');
  contents[manual].classList.add('active');
}

btns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    sliderNav(i);
  });
}); // <-- ¡ERROR CORREGIDO! El bucle se cierra aquí.

/* ============================================= */
/* CÓDIGO PARA MOSTRAR/OCULTAR TEXTO SECCIONES   */
/* ============================================= */

// Espera a que todo el HTML esté cargado antes de ejecutar el script
document.addEventListener('DOMContentLoaded', function() {

  // 1. Selecciona TODOS los títulos h2 dentro de .nueva-seccion
  const titulosSeccion = document.querySelectorAll('.nueva-seccion h2');

  // 2. Recorre cada uno de esos títulos
  titulosSeccion.forEach(titulo => {
    
    // 3. A cada título, le añade un "oyente" de evento 'click'
    titulo.addEventListener('click', () => {

      // 4. Cuando se hace clic, busca el elemento HERMANO (el párrafo <p>)
      const parrafo = titulo.nextElementSibling;

      // 5. Comprueba si el párrafo existe y es un <p>
      if (parrafo && parrafo.tagName === 'P') {
        
        // 6. Alterna (toggle) la clase 'mostrar' en el párrafo
        // Si la tiene, la quita. Si no la tiene, la añade.
        parrafo.classList.toggle('mostrar');

        // 7. (Opcional) Alterna la clase 'activo' en el título (para la flecha)
        titulo.classList.toggle('activo');
      }
      
    });
  });

});

 //GALERIA
document.addEventListener('DOMContentLoaded', () => {
  // Get all necessary elements from the DOM
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('lightbox-modal');
  const modalImage = document.getElementById('lightbox-image');
  const closeBtn = document.querySelector('.close-btn');
  // **NEW** Get the prev and next buttons
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');

  // **NUEVO** Esta variable realizará un seguimiento de la imagen mostrada actualmente
  let currentIndex = 0;

  // --- FUNCTIONS ---

  // Función actualizada para mostrar el modal con una imagen específica
  function showModal(index) {
    currentIndex = index; // Set the current index
    const imgSrc = galleryItems[currentIndex].src;
    modalImage.src = imgSrc;
    modal.style.display = 'flex';
  }

  function closeModal() {
    modal.style.display = 'none';
  }

  // **NUEVO** Función para mostrar la siguiente imagen
  function showNextImage() {
    // The % operator ensures the index loops back to 0
    currentIndex = (currentIndex + 1) % galleryItems.length;
    showModal(currentIndex);
  }

  // **NUEVO** Función para mostrar la imagen anterior
  function showPrevImage() {
    // This formula handles looping backwards correctly
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    showModal(currentIndex);
  }

  // --- EVENT LISTENERS ---

  // Agregue un evento de clic a cada imagen de la galería para ABRIR el moda
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      showModal(index); // Pass the index of the clicked image
    });
  });

  // Agregue un evento de clic al botón 'X' para CERRAR el modal
  closeBtn.addEventListener('click', closeModal);

  // **NUEVO** Agregar eventos de clic para los botones anterior y siguiente
  prevBtn.addEventListener('click', showPrevImage);
  nextBtn.addEventListener('click', showNextImage);

  // Agregue un evento de clic al fondo para CERRAR el modal
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  //**ACTUALIZADA ** Navegación del teclado para flechas y tecla Escape
  document.addEventListener('keydown', (event) => {
    if (modal.style.display === 'flex') { // Check if modal is open
      if (event.key === 'ArrowRight') {
        showNextImage();
      } else if (event.key === 'ArrowLeft') {
        showPrevImage();
      } else if (event.key === 'Escape') {
        closeModal();
      }
    }
  });
});
     //GALERIA
document.addEventListener('DOMContentLoaded', () => {
  // Get all necessary elements from the DOM
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('lightbox-modal');
  const modalImage = document.getElementById('lightbox-image');
  const closeBtn = document.querySelector('.close-btn');
  // **NEW** Get the prev and next buttons
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');

  // **NUEVO** Esta variable realizará un seguimiento de la imagen mostrada actualmente
  let currentIndex = 0;

  // --- FUNCTIONS ---

  // Función actualizada para mostrar el modal con una imagen específica
  function showModal(index) {
    currentIndex = index; // Set the current index
    const imgSrc = galleryItems[currentIndex].src;
    modalImage.src = imgSrc;
    modal.style.display = 'flex';
  }

  function closeModal() {
    modal.style.display = 'none';
  }

  // **NUEVO** Función para mostrar la siguiente imagen
  function showNextImage() {
    // The % operator ensures the index loops back to 0
    currentIndex = (currentIndex + 1) % galleryItems.length;
    showModal(currentIndex);
  }

  // **NUEVO** Función para mostrar la imagen anterior
  function showPrevImage() {
    // This formula handles looping backwards correctly
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    showModal(currentIndex);
  }

  // --- EVENT LISTENERS ---

  // Agregue un evento de clic a cada imagen de la galería para ABRIR el moda
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      showModal(index); // Pass the index of the clicked image
    });
  });

  // Agregue un evento de clic al botón 'X' para CERRAR el modal
  closeBtn.addEventListener('click', closeModal);

  // **NUEVO** Agregar eventos de clic para los botones anterior y siguiente
  prevBtn.addEventListener('click', showPrevImage);
  nextBtn.addEventListener('click', showNextImage);

  // Agregue un evento de clic al fondo para CERRAR el modal
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  //**ACTUALIZADA ** Navegación del teclado para flechas y tecla Escape
  document.addEventListener('keydown', (event) => {
    if (modal.style.display === 'flex') { // Check if modal is open
      if (event.key === 'ArrowRight') {
        showNextImage();
      } else if (event.key === 'ArrowLeft') {
        showPrevImage();
      } else if (event.key === 'Escape') {
        closeModal();
      }
    }
  });
});
    


// --- ULTIMAS NOTICIAS ---

document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('news-container');

    fetch('noticias.json')
        .then(response => {
            if (!response.ok) {
                throw new Error("Error al cargar el JSON. ¿Estás usando Live Server?");
            }
            return response.json();
        })
        .then(datos => {
            let html = '';
            datos.forEach(noticia => {
                html += `
                <article class="news-card">
                    <div class="news-content">
                        <span class="category">${noticia.categoria}</span>
                        <h2>${noticia.titulo}</h2>
                        <p>${noticia.resumen}</p>
                    </div>
                </article>`;
            });
            contenedor.innerHTML = html;
        })
        .catch(error => {
            contenedor.innerHTML = `<p style="color:red; text-align:center;">${error.message}</p>`;
            console.error(error);
        });
});
