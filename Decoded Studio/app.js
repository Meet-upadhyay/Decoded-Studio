import { auth, db, googleProvider, signInWithPopup, onAuthStateChanged, signOut, getDoc, doc } from "./firebase.js";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // Parallax effect for phones wrapper on scroll
  gsap.to('.phones-wrapper', {
    y: -300,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });
  
  // Subtle floating animation for phones
  // gsap.to('.phone', {
  //   y: -20,
  //   repeat: -1,
  //   yoyo: true,
  //   ease: 'sine.inOut',
  //   duration: 3,
  //   stagger: 0.3
  // });
  
  // Initial entrance animation for text block
  gsap.timeline()
    .from('.text-block h1', {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power3.out'
    })
    .from('.text-block .tagline', {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: 'power3.out'
    }, '-=0.6')
    .from('.text-block .desc', {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: 'power3.out'
    }, '-=0.4')
    .from('.btn-cta', {
      duration: 0.6,
      y: 20,
      opacity: 0,
      ease: 'power3.out'
    }, '-=0.2');
  
  // Initial entrance animation for phones with stagger
  gsap.from('.phone', {
    duration: 1.2,
    y: 100,
    opacity: 0,
    rotation: 0,
    ease: 'power3.out',
    stagger: 0.2,
    delay: 0.5
  });
  
  // Individual phone rotation animations on hover
  document.querySelectorAll('.phone').forEach(phone => {
    phone.addEventListener('mouseenter', () => {
      gsap.to(phone, {
        duration: 0.3,
        scale: 1.05,
        z: 50,
        ease: 'power2.out'
      });
    });
    
    phone.addEventListener('mouseleave', () => {
      gsap.to(phone, {
        duration: 0.3,
        scale: 1,
        z: 0,
        ease: 'power2.out'
      });
    });
  });
  
  // Add subtle rotation animation to phones on scroll
  gsap.to('.phone1', {
    rotation: -12,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1
    }
  });
  
  gsap.to('.phone2', {
    rotation: 8,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1
    }
  });
  
  gsap.to('.phone3', {
    rotation: -4,
    scrollTrigger: {
      trigger: '#hero',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1
    }
  });
  
  // Button hover animation and functionality
  const button = document.querySelector('.btn-cta');
  
  button.addEventListener('mouseenter', () => {
    gsap.to(button, {
      duration: 0.3,
      scale: 1.05,
      ease: 'power2.out'
    });
  });
  
  button.addEventListener('mouseleave', () => {
    gsap.to(button, {
      duration: 0.3,
      scale: 1,
      ease: 'power2.out'
    });
  });
  
  // Add click handler to button with proper functionality
  button.addEventListener('click', () => {
    // Add a bounce animation on click
    gsap.to(button, {
      duration: 0.1,
      scale: 0.95,
      ease: 'power2.out',
      yoyo: true,
      repeat: 1
    });
    
    // Show a modal or alert for demonstration
    const modal = createModal();
    document.body.appendChild(modal);
    
    // Animate modal in
    gsap.fromTo(modal, 
      { opacity: 0, scale: 0.8 },
      { duration: 0.3, opacity: 1, scale: 1, ease: 'power2.out' }
    );
  });
  
  // Function to create a demo modal
  function createModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      font-family: 'Poppins', sans-serif;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
      background: white;
      padding: 3rem;
      border-radius: 20px;
      text-align: center;
      max-width: 500px;
      margin: 0 1rem;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    `;
    
    modalContent.innerHTML = `
      <h2 style="color: #232323; margin-bottom: 1rem; font-size: 2rem;">Welcome to Decoded Studio!</h2>
      <p style="color: #666; margin-bottom: 2rem; line-height: 1.6;">
        Thanks for your interest! This is a demo of our modern hero section. 
        In a real application, this would navigate to a contact form or pricing page.
      </p>
      <button id="closeModal" style="
        background: #232323;
        color: white;
        border: none;
        padding: 0.8rem 2rem;
        border-radius: 50px;
        cursor: pointer;
        font-weight: 600;
        font-family: 'Poppins', sans-serif;
      ">Close</button>
    `;
    
    modal.appendChild(modalContent);
    
    // Close modal functionality
    const closeBtn = modalContent.querySelector('#closeModal');
    const closeModal = () => {
      gsap.to(modal, {
        duration: 0.3,
        opacity: 0,
        scale: 0.8,
        ease: 'power2.in',
        onComplete: () => {
          if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
          }
        }
      });
    };
    
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    
    return modal;
  }
  
});

// How it Works

document.addEventListener('DOMContentLoaded', function() {
  ScrollTrigger.create({
    trigger: '#how-it-works',
    start: 'top 80%',
    end: 'bottom 20%',
    onEnter: () => document.getElementById('how-it-works').classList.add('active'),
    onEnterBack: () => document.getElementById('how-it-works').classList.add('active'),
    onLeave: () => document.getElementById('how-it-works').classList.remove('active'),
    onLeaveBack: () => document.getElementById('how-it-works').classList.remove('active'),
  });
});

// Our Specialization

 gsap.utils.toArray('#specializations .section').forEach(section => {
    gsap.from(section.querySelector('.content'), {
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'bottom 60%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out'
    });

    gsap.from(section.querySelector('.image'), {
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'bottom 60%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      ease: 'power3.out',
      delay: 0.2
    });
  });

  // niches

  gsap.utils.toArray('.niche-card').forEach(card => {

     gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 80%',
      end: 'bottom 60%',
      toggleActions: 'play none none reverse',
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out'
  });

    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        scale: 1.05,
        boxShadow: "0 20px 40px rgba(231, 125, 76, 0.8)",
        duration: 0.3,
        ease: 'power3.out',
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        scale: 1,
        boxShadow: "0 14px 32px rgba(0,0,0,0.12)",
        duration: 0.3,
        ease: 'power3.out',
      });
    });
    
  });

  // what we offer
  gsap.utils.toArray('.offer-card').forEach(card => {

    gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 80%',
      end: 'bottom 60%',
      toggleActions: 'play none none reverse',
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out'
  });

    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        scale: 1.05,
        boxShadow: "0 24px 40px rgba(251, 211, 192, 0.8)",
        duration: 0.3,
        ease: 'power3.out',
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        scale: 1,
        boxShadow: "0 14px 32px rgba(0,0,0,0.12)",
        duration: 0.3,
        ease: 'power3.out',
      });
    });
  });

  // Explore our Packs

   gsap.utils.toArray('#explore-packs .card').forEach(card => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: 'top 80%',
      end: 'bottom 60%',
        toggleActions: 'play none none reverse',
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.2
    });
  });

//SEO-Optimized, Growth-Driven, Hassle-Free

gsap.utils.toArray('#seo-section > .seo-grid > *').forEach(element => {
  gsap.from(element, {
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      end: 'bottom 60%',
      toggleActions: 'play none none reverse',
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.2
  });
});


// menu
const hamburger = document.getElementById('hamburger-menu');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isVisible = mobileMenu.style.display === 'flex';
  mobileMenu.style.display = isVisible ? 'none' : 'flex';
});

const loginModal = document.getElementById('login-modal');
const signupModal = document.getElementById('signup-modal');

// Google Login
document.getElementById('login-btn').addEventListener('click', googleLogin);
document.getElementById('mobile-login-btn').addEventListener('click', googleLogin);

// Google Sign-up
document.getElementById('signup-btn').addEventListener('click', googleSignUp);
document.getElementById('mobile-signup-btn').addEventListener('click', googleSignUp);

async function googleLogin() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    // Check if user doc exists → dashboard, else → onboarding
    const snap = await getDoc(doc(db, "users", user.uid));
    if (snap.exists()) {
      window.location.href = "dashboard.html";
    } else {
      window.location.href = "onboarding.html";
    }
  } catch (err) {
    console.error("Login error", err);
    alert("Login failed: " + err.message);
  }
}

async function googleSignUp() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    // Always send to onboarding for first-time data
    window.location.href = "onboarding.html";
  } catch (err) {
    console.error("Sign-up error", err);
    alert("Sign-up failed: " + err.message);
  }
}


const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const closeLogin = document.getElementById('close-login');
const closeSignup = document.getElementById('close-signup');



// Close modals on X click
closeLogin.addEventListener('click', () => {
  loginModal.style.display = 'none';
});

closeSignup.addEventListener('click', () => {
  signupModal.style.display = 'none';
});

// Close modals when clicked outside content
window.addEventListener('click', (event) => {
  if (event.target === loginModal) {
    loginModal.style.display = 'none';
  }
  if (event.target === signupModal) {
    signupModal.style.display = 'none';
  }
});
// Attach Google login to the actual Google buttons inside modals
document.getElementById('google-signup-btn')?.addEventListener('click', googleLogin);


