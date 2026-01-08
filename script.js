// PLUGINS
gsap.registerPlugin(Draggable, Observer);

// ELEMENTS
const slideZone = document.querySelector(".slide");
const slideItems = gsap.utils.toArray(".slide_item");

// SECURITE - Vérification que les éléments existent
if (!slideZone || slideItems.length === 0) {
  console.error("Slide zone ou items introuvables");
} else {
  // CONFIGURATION
  let currentIndex = 0;
  const totalSlides = slideItems.length;
  let isHovering = false;

  // Position initiale des slides
  gsap.set(slideItems, {
    xPercent: (i) => (i - currentIndex) * 70, // 70% pour voir les images adjacentes
    scale: (i) => i === currentIndex ? 1 : 0.8, // Image active plus grande
    zIndex: (i) => i === currentIndex ? 10 : 5, // Image active au premier plan
    opacity: (i) => {
      const distance = Math.abs(i - currentIndex);
      if (distance === 0) return 1;
      if (distance === 1) return 0.7;
      return 0.3;
    }
  });

  // Fonction pour mettre à jour les slides
  function updateSlides(index) {
    slideItems.forEach((item, i) => {
      const distance = Math.abs(i - index);
      
      gsap.to(item, {
        xPercent: (i - index) * 70,
        scale: i === index ? 1 : 0.8,
        zIndex: i === index ? 10 : 5,
        opacity: distance === 0 ? 1 : distance === 1 ? 0.7 : 0.3,
        duration: 0.6,
        ease: "power2.out"
      });
    });
  }

  // Fonction pour aller à un slide spécifique
  function goToSlide(index) {
    currentIndex = index;
    updateSlides(currentIndex);
  }

  // Fonction slide suivant
  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlides(currentIndex);
  }

  // Fonction slide précédent
  function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlides(currentIndex);
  }

  // CLICK sur les images pour les rendre actives
  slideItems.forEach((item, index) => {
    item.style.cursor = "pointer";
    item.addEventListener("click", function() {
      if (index !== currentIndex) {
        goToSlide(index);
      }
    });
  });

  // GESTION DU HOVER
  slideZone.addEventListener("mouseenter", function() {
    isHovering = true;
  });

  slideZone.addEventListener("mouseleave", function() {
    isHovering = false;
  });

  // OBSERVER pour la molette et le touch
  Observer.create({
    target: slideZone,
    type: "wheel,touch",
    onUp: function() {
      if (isHovering) {
        prevSlide();
      }
    },
    onDown: function() {
      if (isHovering) {
        nextSlide();
      }
    }
  });

  // DRAGGABLE (optionnel - pour glisser avec la souris)
  Draggable.create(slideZone, {
    type: "x",
    onDragEnd: function() {
      if (!isHovering) return;
      
      if (this.getDirection() === "left") {
        nextSlide();
      } else if (this.getDirection() === "right") {
        prevSlide();
      }
      
      gsap.to(slideZone, { x: 0, duration: 0.3 });
    }
  });
}