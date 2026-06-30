import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. Navbar Scroll Effect
  // ==========================================================================
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // ==========================================================================
  // 2. Intersection Observer for Scroll Reveals
  // ==========================================================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const fadeElements = document.querySelectorAll('.fade-in-scroll');
  fadeElements.forEach(el => observer.observe(el));

  // ==========================================================================
  // 3. Smooth Scroll for Anchor Links
  // ==========================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================================================
  // 4. Mobile Menu Drawer Logic
  // ==========================================================================
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerOverlay = document.getElementById('drawerOverlay');

  if (mobileMenuBtn && mobileMenuDrawer) {
    const openMenu = () => {
      mobileMenuDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
      mobileMenuDrawer.classList.remove('open');
      document.body.style.overflow = '';
    };

    mobileMenuBtn.addEventListener('click', openMenu);
    
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeMenu);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeMenu);

    // Close menu when clicking nav links inside drawer
    mobileMenuDrawer.querySelectorAll('.drawer-nav a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // ==========================================================================
  // 5. Booking Widget redirection (Homepage)
  // ==========================================================================
  const widgetSearchBtn = document.getElementById('widget-search-btn');
  if (widgetSearchBtn) {
    widgetSearchBtn.addEventListener('click', () => {
      const checkin = document.getElementById('widget-checkin').value;
      const checkout = document.getElementById('widget-checkout').value;
      const guests = document.getElementById('widget-guests').value;
      
      // Redirect to booking page with parameters
      window.location.href = `/booking/?checkin=${checkin}&checkout=${checkout}&guests=${guests}`;
    });
  }

  // ==========================================================================
  // 6. Interactive Booking Calculator (Booking Page)
  // ==========================================================================
  const isBookingPage = window.location.pathname.includes('/booking/');
  
  if (isBookingPage) {
    const checkinInput = document.getElementById('booking-checkin');
    const checkoutInput = document.getElementById('booking-checkout');
    const roomSelect = document.getElementById('booking-room');
    const guestsSelect = document.getElementById('booking-guests');
    
    const serviceFood = document.getElementById('booking-service-food');
    const serviceSpa = document.getElementById('booking-service-spa');
    const serviceGrill = document.getElementById('booking-service-grill');
    
    const summaryRoomType = document.getElementById('summary-room-type');
    const summaryNights = document.getElementById('summary-nights');
    const summaryBasePrice = document.getElementById('summary-base-price');
    
    const summaryFoodRow = document.getElementById('summary-food-row');
    const summaryFoodGuests = document.getElementById('summary-food-guests');
    const summaryFoodPrice = document.getElementById('summary-food-price');
    
    const summarySpaRow = document.getElementById('summary-spa-row');
    const summarySpaPrice = document.getElementById('summary-spa-price');
    
    const summaryGrillRow = document.getElementById('summary-grill-row');
    const summaryGrillPrice = document.getElementById('summary-grill-price');
    
    const summaryTotalPrice = document.getElementById('summary-total-price');
    
    const roomRates = {
      standard: { name: 'Стандарт', price: 3500 },
      suite: { name: 'Семейный Люкс', price: 5800 },
      chalet: { name: 'Коттедж «Лесной»', price: 12000 }
    };
    
    // Set default dates if not provided
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);
    
    const formatDate = (date) => {
      const d = new Date(date);
      let month = '' + (d.getMonth() + 1);
      let day = '' + d.getDate();
      const year = d.getFullYear();
      if (month.length < 2) month = '0' + month;
      if (day.length < 2) day = '0' + day;
      return [year, month, day].join('-');
    };
    
    // Parse URL parameters
    const getUrlParams = () => {
      const params = {};
      const parser = new URL(window.location.href);
      const searchParams = parser.searchParams;
      
      if (searchParams.has('checkin')) params.checkin = searchParams.get('checkin');
      if (searchParams.has('checkout')) params.checkout = searchParams.get('checkout');
      if (searchParams.has('guests')) params.guests = searchParams.get('guests');
      
      return params;
    };
    
    const urlParams = getUrlParams();
    
    // Apply values to elements
    if (checkinInput) {
      checkinInput.value = urlParams.checkin || formatDate(tomorrow);
      // Disable previous dates for checkin
      checkinInput.min = formatDate(today);
    }
    
    if (checkoutInput) {
      checkoutInput.value = urlParams.checkout || formatDate(nextWeek);
      // Disable checkout dates before checkin
      if (checkinInput) {
        const checkinDate = new Date(checkinInput.value);
        const dayAfter = new Date(checkinDate);
        dayAfter.setDate(dayAfter.getDate() + 1);
        checkoutInput.min = formatDate(dayAfter);
      }
    }
    
    if (guestsSelect && urlParams.guests) {
      guestsSelect.value = urlParams.guests;
    }
    
    // Listeners to update checkout min date when checkin changes
    if (checkinInput && checkoutInput) {
      checkinInput.addEventListener('change', () => {
        const checkinDate = new Date(checkinInput.value);
        const dayAfter = new Date(checkinDate);
        dayAfter.setDate(dayAfter.getDate() + 1);
        checkoutInput.min = formatDate(dayAfter);
        
        if (new Date(checkoutInput.value) <= checkinDate) {
          checkoutInput.value = formatDate(dayAfter);
        }
        calculateBooking();
      });
      
      checkoutInput.addEventListener('change', calculateBooking);
    }
    
    if (roomSelect) roomSelect.addEventListener('change', calculateBooking);
    if (guestsSelect) guestsSelect.addEventListener('change', calculateBooking);
    
    if (serviceFood) serviceFood.addEventListener('change', calculateBooking);
    if (serviceSpa) serviceSpa.addEventListener('change', calculateBooking);
    if (serviceGrill) serviceGrill.addEventListener('change', calculateBooking);
    
    function calculateBooking() {
      if (!checkinInput || !checkoutInput || !roomSelect || !guestsSelect) return;
      
      const checkin = new Date(checkinInput.value);
      const checkout = new Date(checkoutInput.value);
      
      // Calculate nights
      const timeDiff = checkout.getTime() - checkin.getTime();
      let nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
      if (isNaN(nights) || nights < 0) nights = 0;
      
      const roomKey = roomSelect.value;
      const roomInfo = roomRates[roomKey];
      const rate = roomInfo.price;
      const name = roomInfo.name;
      
      const guests = parseInt(guestsSelect.value);
      
      // Base Price
      const basePrice = rate * nights;
      
      // Services
      let foodPrice = 0;
      if (serviceFood && serviceFood.checked) {
        foodPrice = parseInt(serviceFood.dataset.price) * nights * guests;
        summaryFoodRow.classList.remove('display-none');
        summaryFoodGuests.textContent = guests;
        summaryFoodPrice.textContent = formatCurrency(foodPrice);
      } else {
        summaryFoodRow.classList.add('display-none');
      }
      
      let spaPrice = 0;
      if (serviceSpa && serviceSpa.checked) {
        spaPrice = parseInt(serviceSpa.dataset.price) * nights * guests;
        summarySpaRow.classList.remove('display-none');
        summarySpaPrice.textContent = formatCurrency(spaPrice);
      } else {
        summarySpaRow.classList.add('display-none');
      }
      
      let grillPrice = 0;
      if (serviceGrill && serviceGrill.checked) {
        grillPrice = parseInt(serviceGrill.dataset.price);
        summaryGrillRow.classList.remove('display-none');
        summaryGrillPrice.textContent = formatCurrency(grillPrice);
      } else {
        summaryGrillRow.classList.add('display-none');
      }
      
      // Total price
      const totalPrice = basePrice + foodPrice + spaPrice + grillPrice;
      
      // Update displays
      summaryRoomType.textContent = name;
      summaryNights.textContent = nights;
      summaryBasePrice.textContent = formatCurrency(basePrice);
      summaryTotalPrice.textContent = formatCurrency(totalPrice);
    }
    
    function formatCurrency(val) {
      return val.toLocaleString('ru-RU') + ' ₽';
    }
    
    // Initial calculation
    calculateBooking();
    
    // Form submission & success modal
    const bookingForm = document.getElementById('bookingForm');
    const bookingModalBackdrop = document.getElementById('bookingModalBackdrop');
    const bookingModalCloseBtn = document.getElementById('bookingModalCloseBtn');
    const bookingPhoneInput = document.getElementById('booking-phone');
    const modalConfirmedPhone = document.getElementById('modal-confirmed-phone');
    
    if (bookingForm && bookingModalBackdrop) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (modalConfirmedPhone && bookingPhoneInput) {
          modalConfirmedPhone.textContent = bookingPhoneInput.value;
        }
        
        bookingModalBackdrop.classList.add('open');
      });
    }
    
    if (bookingModalCloseBtn && bookingModalBackdrop) {
      const closeModal = () => {
        bookingModalBackdrop.classList.remove('open');
        bookingForm.reset();
        calculateBooking();
      };
      
      bookingModalCloseBtn.addEventListener('click', closeModal);
      bookingModalBackdrop.addEventListener('click', (e) => {
        if (e.target === bookingModalBackdrop) {
          closeModal();
        }
      });
    }
  }
});
