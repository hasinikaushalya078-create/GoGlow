document.addEventListener('DOMContentLoaded', () => {
  // Constants
  const WHATSAPP_NUMBER = '94762768184';
  const DEFAULT_MESSAGE = "Hi Go Glow, I'd like to inquire about your personalized concierge services!";

  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      // Toggle menu icon state (hamburger vs close)
      const burgerIcon = mobileMenuBtn.querySelector('.burger-icon');
      const closeIcon = mobileMenuBtn.querySelector('.close-icon');
      if (burgerIcon && closeIcon) {
        burgerIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
      }
    });

    // Close menu when a link is clicked
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const burgerIcon = mobileMenuBtn.querySelector('.burger-icon');
        const closeIcon = mobileMenuBtn.querySelector('.close-icon');
        if (burgerIcon && closeIcon) {
          burgerIcon.classList.remove('hidden');
          closeIcon.classList.add('hidden');
        }
      });
    });
  }

  // 2. Sticky Header Effects
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('shadow-md', 'py-3', 'bg-glass');
        header.classList.remove('py-5', 'bg-transparent');
      } else {
        header.classList.remove('shadow-md', 'py-3', 'bg-glass');
        header.classList.add('py-5', 'bg-transparent');
      }
    }
  });

  // 3. Floating WhatsApp Icon Custom Action
  const floatingWhatsapp = document.getElementById('floating-whatsapp');
  if (floatingWhatsapp) {
    floatingWhatsapp.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`);
  }

  // 4. Inquiry Form Handler with WhatsApp Integration
  const inquiryForm = document.getElementById('inquiry-form');
  const formSuccessMessage = document.getElementById('form-success');
  const formErrorMessage = document.getElementById('form-error');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Reset feedback messages
      if (formSuccessMessage) formSuccessMessage.classList.add('hidden');
      if (formErrorMessage) formErrorMessage.classList.add('hidden');

      // Form fields
      const nameInput = document.getElementById('client-name');
      const whatsappInput = document.getElementById('client-whatsapp');
      const serviceInput = document.getElementById('client-service');

      const name = nameInput ? nameInput.value.trim() : '';
      const whatsapp = whatsappInput ? whatsappInput.value.trim() : '';
      const service = serviceInput ? serviceInput.value : '';

      // Simple validation
      if (!name || !whatsapp || !service) {
        if (formErrorMessage) {
          formErrorMessage.textContent = 'Please fill out all fields and select a service.';
          formErrorMessage.classList.remove('hidden');
        }
        return;
      }

      // LocalStorage Backup Log
      try {
        const submissions = JSON.parse(localStorage.getItem('goglow_inquiries') || '[]');
        submissions.push({
          name,
          whatsapp,
          service,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem('goglow_inquiries', JSON.stringify(submissions));
      } catch (err) {
        console.error('Error logging submission locally:', err);
      }

      // WhatsApp Message Formatting
      const template = `Hi Go Glow,\n\nI would like to inquire about your personalized concierge services!\n\nHere are my details:\n• Name: ${name}\n• Contact Number: ${whatsapp}\n• Desired Service: ${service}\n\nLooking forward to speaking with a Go Glow consultant.`;
      
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(template)}`;

      // Show success feedback
      if (formSuccessMessage) {
        formSuccessMessage.classList.remove('hidden');
      }

      // Reset form
      inquiryForm.reset();

      // Redirect to WhatsApp after a brief delay so they see the success message
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);
    });
  }

  // 5. Scroll Reveal Effect
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      if (elTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  };

  // Run once on load and bind to scroll
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);

  // 6. Interactive Pricing Calculators
  // A. Trial Consultation Fee Selector
  const trialFeeSelector = document.getElementById('trial-fee-selector');
  const trialStandardFee = document.getElementById('trial-standard-fee');

  if (trialFeeSelector && trialStandardFee) {
    trialFeeSelector.addEventListener('change', (e) => {
      const selectedValue = e.target.value;
      trialStandardFee.textContent = `Standard: ${Number(selectedValue).toLocaleString()} LKR`;
    });
    // Set initial state
    trialStandardFee.textContent = `Standard: ${Number(trialFeeSelector.value).toLocaleString()} LKR`;
  }

  // B. Premium Package Customization Calculator
  const premiumPriceDisplay = document.getElementById('premium-price-display');
  const premiumCheckboxes = document.querySelectorAll('.premium-calc-cb');
  const BASE_PREMIUM_PRICE = 2500;

  const calculatePremiumPrice = () => {
    let total = BASE_PREMIUM_PRICE;
    premiumCheckboxes.forEach(cb => {
      if (cb.checked) {
        total += Number(cb.value);
      }
    });
    if (premiumPriceDisplay) {
      premiumPriceDisplay.textContent = total.toLocaleString();
    }
  };

  if (premiumCheckboxes.length > 0) {
    premiumCheckboxes.forEach(cb => {
      cb.addEventListener('change', calculatePremiumPrice);
    });
    // Set initial price calculation
    calculatePremiumPrice();
  }

  // C. Monthly Subscription Tier Selector
  const subTierButtons = document.querySelectorAll('.sub-tier-btn');
  const subPriceDisplay = document.getElementById('sub-price-display');
  const subFeaturesList = document.getElementById('sub-features-list');

  const subscriptionTiersData = {
    Crystal: {
      price: 1000,
      features: [
        'Coordinated monthly beauty calendar',
        'Basic skincare & haircare guidelines',
        'Monthly email newsletter with trends'
      ]
    },
    Platinum: {
      price: 2500,
      features: [
        'All Crystal benefits included',
        'Ongoing wardrobe rotation reviews',
        'Direct chat with styling advisor (business hours)',
        '1 VIP reservation scheduling per month'
      ]
    },
    VIP: {
      price: 5000,
      features: [
        'All Platinum benefits included',
        '24/7 priority concierge support',
        'Unlimited booking modifications & support',
        'Holistic fitness & nutrition partner matching'
      ]
    }
  };

  const updateSubscriptionTier = (tierName, buttonEl) => {
    // 1. Update button styling
    subTierButtons.forEach(btn => {
      btn.classList.remove('bg-blush-soft', 'text-rose-gold-dark');
      btn.classList.add('text-charcoal-light/70', 'hover:text-rose-gold');
    });
    buttonEl.classList.add('bg-blush-soft', 'text-rose-gold-dark');
    buttonEl.classList.remove('text-charcoal-light/70', 'hover:text-rose-gold');

    // 2. Update price display
    const tier = subscriptionTiersData[tierName];
    if (subPriceDisplay && tier) {
      subPriceDisplay.textContent = tier.price.toLocaleString();
    }

    // 3. Update features list
    if (subFeaturesList && tier) {
      subFeaturesList.innerHTML = tier.features.map(feat => `
        <li class="flex items-center text-sm font-light">
          <i data-lucide="check" class="text-rose-gold-dark w-4 h-4 mr-2.5 shrink-0"></i>
          <span>${feat}</span>
        </li>
      `).join('');
      
      // Re-initialize newly rendered icons
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  };

  if (subTierButtons.length > 0) {
    subTierButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tierName = e.target.getAttribute('data-tier');
        updateSubscriptionTier(tierName, e.target);
      });
    });
    // Set initial state to Crystal
    const initialActiveBtn = document.querySelector('.sub-tier-btn[data-tier="Crystal"]');
    if (initialActiveBtn) {
      updateSubscriptionTier('Crystal', initialActiveBtn);
    }
  }

  // 7. Interactive Reviews & Feedback Submission
  const ratingStarsContainer = document.getElementById('rating-stars-container');
  const feedbackForm = document.getElementById('feedback-form');
  const testimonialsList = document.getElementById('testimonials-list');
  const feedbackSuccess = document.getElementById('feedback-success');

  // Handle Interactive Star Clicks
  if (ratingStarsContainer) {
    const starButtons = ratingStarsContainer.querySelectorAll('.rating-star-btn');
    const ratingInput = document.getElementById('review-rating');

    const updateStarUI = (ratingValue) => {
      starButtons.forEach(btn => {
        const btnVal = Number(btn.getAttribute('data-val'));
        const icon = btn.querySelector('i');
        if (icon) {
          if (btnVal <= ratingValue) {
            icon.classList.add('fill-current');
          } else {
            icon.classList.remove('fill-current');
          }
        }
      });
      if (ratingInput) ratingInput.value = ratingValue;
    };

    starButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = Number(btn.getAttribute('data-val'));
        updateStarUI(val);
      });
    });

    // Default to 5 stars on load
    updateStarUI(5);
  }

  // Render a Testimonial Element
  const renderTestimonial = (name, role, rating, comment, isPrepend = true) => {
    if (!testimonialsList) return;
    
    // Get initials for profile badge
    const initials = name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'GC';

    // Build rating stars HTML
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        starsHtml += `<i data-lucide="star" class="w-4 h-4 fill-current"></i>`;
      } else {
        starsHtml += `<i data-lucide="star" class="w-4 h-4 text-gray-300"></i>`;
      }
    }

    const card = document.createElement('div');
    card.className = 'bg-white border border-blush/40 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform translate-y-4 opacity-0';
    card.innerHTML = `
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-full bg-blush flex items-center justify-center font-bold text-rose-gold-dark text-sm">
            ${initials}
          </div>
          <div>
            <h4 class="font-serif font-bold text-sm text-deep-charcoal">${name}</h4>
            <p class="text-[10px] text-charcoal-light/60 uppercase tracking-widest">${role}</p>
          </div>
        </div>
        <div class="flex text-amber-400">
          ${starsHtml}
        </div>
      </div>
      <p class="text-sm text-charcoal-light font-light leading-relaxed italic">
        "${comment}"
      </p>
    `;

    if (isPrepend) {
      testimonialsList.prepend(card);
    } else {
      testimonialsList.appendChild(card);
    }

    // Trigger animate-in
    setTimeout(() => {
      card.classList.remove('translate-y-4', 'opacity-0');
      card.classList.add('translate-y-0', 'opacity-100');
    }, 50);

    // Render newly generated Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  };

  // Load Existing Feedback from LocalStorage
  const loadSavedReviews = () => {
    try {
      const savedReviews = JSON.parse(localStorage.getItem('goglow_reviews') || '[]');
      savedReviews.forEach(rev => {
        renderTestimonial(rev.name, rev.role, rev.rating, rev.comment, true);
      });
    } catch (err) {
      console.error('Error loading saved reviews:', err);
    }
  };

  // Handle Review Submission
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (feedbackSuccess) feedbackSuccess.classList.add('hidden');

      const nameInput = document.getElementById('review-name');
      const roleInput = document.getElementById('review-role');
      const ratingInput = document.getElementById('review-rating');
      const commentInput = document.getElementById('review-comment');

      const name = nameInput ? nameInput.value.trim() : '';
      const role = roleInput ? roleInput.value.trim() : '';
      const rating = ratingInput ? Number(ratingInput.value) : 5;
      const comment = commentInput ? commentInput.value.trim() : '';

      if (!name || !role || !comment) return;

      // Save to LocalStorage
      try {
        const savedReviews = JSON.parse(localStorage.getItem('goglow_reviews') || '[]');
        savedReviews.push({ name, role, rating, comment, timestamp: new Date().toISOString() });
        localStorage.setItem('goglow_reviews', JSON.stringify(savedReviews));
      } catch (err) {
        console.error('Error logging review locally:', err);
      }

      // Add to UI
      renderTestimonial(name, role, rating, comment, true);

      // Show Success Indicator
      if (feedbackSuccess) {
        feedbackSuccess.classList.remove('hidden');
      }

      // Reset Form & Stars
      feedbackForm.reset();
      if (ratingStarsContainer) {
        const starButtons = ratingStarsContainer.querySelectorAll('.rating-star-btn');
        starButtons.forEach(btn => {
          const icon = btn.querySelector('i');
          if (icon) icon.classList.add('fill-current');
        });
      }
      if (ratingInput) ratingInput.value = '5';
    });
  }

  // Load reviews on startup
  loadSavedReviews();
});
