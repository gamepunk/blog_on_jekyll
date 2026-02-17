// Instapaper Blog Theme JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll for anchor links
  initSmoothScroll();
  
  // Newsletter form handling
  initNewsletter();
});

/**
 * Initialize smooth scrolling for anchor links
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href === '#') return;
      
      e.preventDefault();
      
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * Initialize newsletter form
 */
function initNewsletter() {
  const form = document.querySelector('.newsletter__form');
  
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const input = this.querySelector('.newsletter__input');
    const button = this.querySelector('.newsletter__btn');
    const email = input.value;
    
    if (!email) return;
    
    // Show loading state
    const originalText = button.textContent;
    button.textContent = 'Subscribing...';
    button.disabled = true;
    
    // Simulate subscription (replace with actual API call)
    setTimeout(() => {
      button.textContent = 'Subscribed!';
      input.value = '';
      
      setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
      }, 2000);
    }, 1000);
  });
}

/**
 * Audio player functionality (for posts with audio)
 */
function initAudioPlayer() {
  const playButtons = document.querySelectorAll('.audio-player__play');
  
  playButtons.forEach(button => {
    button.addEventListener('click', function() {
      const player = this.closest('.audio-player');
      const progressFill = player.querySelector('.audio-player__fill');
      const isPlaying = this.dataset.playing === 'true';
      
      if (isPlaying) {
        this.dataset.playing = 'false';
        this.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#1A1A1A">
            <polygon points="5,3 19,12 5,21" />
          </svg>
        `;
      } else {
        this.dataset.playing = 'true';
        this.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#1A1A1A">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        `;
      }
    });
  });
}
