document.addEventListener('DOMContentLoaded', () => {
  const halo = document.getElementById('halo');
  const navLinks = document.querySelectorAll('.side-nav a');
  const slides = document.querySelectorAll('.slide');

  // 初始化光晕位置：封面右上角
  let mouseX = window.innerWidth * 0.82;
  let mouseY = window.innerHeight * 0.18;
  let haloX = mouseX;
  let haloY = mouseY;

  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  // 光晕跟随（仅非触摸设备）
  if (!isTouch) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateHalo() {
      haloX += (mouseX - haloX) * 0.08;
      haloY += (mouseY - haloY) * 0.08;
      halo.style.left = `${haloX}px`;
      halo.style.top = `${haloY}px`;
      requestAnimationFrame(animateHalo);
    }

    animateHalo();
  } else {
    halo.style.display = 'none';
  }

  // 滚动时切换导航高亮
  const observerOptions = {
    root: null,
    rootMargin: '-45% 0px -45% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const num = entry.target.getAttribute('data-num');

        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-num') === num) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  slides.forEach(slide => observer.observe(slide));
});
