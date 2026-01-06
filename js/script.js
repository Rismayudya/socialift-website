const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const navMenu = document.querySelector('.nav-menu');
const header = document.querySelector('header');

function updateActiveNav() {
  let current = '';
  const headerHeight = header.offsetHeight;
  const scrollPosition = window.pageYOffset + headerHeight + 100;

  if (window.pageYOffset < 200) {
    current = 'home';
  } else {

    let closestSection = null;
    let closestDistance = Infinity;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      const sectionCenter = sectionTop + (sectionHeight / 2);
      
      const distance = Math.abs(scrollPosition - sectionCenter);
      
      const isInSection = scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight);
      
      if (isInSection || distance < closestDistance) {
        if (isInSection) {
          current = section.getAttribute('id');
          closestSection = section;
          closestDistance = 0;
        } else if (closestDistance !== 0) {
          closestSection = section;
          closestDistance = distance;
          current = section.getAttribute('id');
        }
      }
    });
  }

  let activeLink = null;
  navLinks.forEach(link => {
    link.classList.remove('active');
    
    const href = link.getAttribute('href');
    if ((current === 'home' && href === 'index.html') || 
        (href.includes('#') && href.includes(current))) {
      link.classList.add('active');
      activeLink = link;
    }
  });

  if (activeLink && window.innerWidth > 768) {
    const linkRect = activeLink.getBoundingClientRect();
    const menuRect = navMenu.getBoundingClientRect();
    const offsetLeft = linkRect.left - menuRect.left;
    
    navMenu.classList.add('has-active');
    
    const style = document.createElement('style');
    style.textContent = `
      .nav-menu::before {
        left: ${offsetLeft}px;
        width: ${linkRect.width}px;
      }
    `;
    
    const oldStyle = document.querySelector('#nav-indicator-style');
    if (oldStyle) oldStyle.remove();
    
    style.id = 'nav-indicator-style';
    document.head.appendChild(style);
  } else if (!activeLink) {
    navMenu.classList.remove('has-active');
  }
}

function handleHeaderScroll() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    
    if (href.includes('#')) {
      e.preventDefault();
      
      const targetId = href.split('#')[1];
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        const headerHeight = header.offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
    
    if (window.innerWidth <= 768) {
      navMenu.classList.remove('active');
    }
  });
});

let scrollTimeout;
window.addEventListener('scroll', () => {
  if (scrollTimeout) {
    window.cancelAnimationFrame(scrollTimeout);
  }
  scrollTimeout = window.requestAnimationFrame(() => {
    updateActiveNav();
    handleHeaderScroll();
  });
});

window.addEventListener('load', () => {
  updateActiveNav();
  handleHeaderScroll();
});

const hamburger = document.querySelector('.hamburger');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

window.addEventListener('resize', updateActiveNav);

function scrollTestimonials(direction) {
    const wrapper = document.getElementById('testiWrapper');
    const scrollAmount = 410; // card width + gap
    
    if (direction === 'left') {
        wrapper.scrollLeft -= scrollAmount;
    } else {
        wrapper.scrollLeft += scrollAmount;
    }
}