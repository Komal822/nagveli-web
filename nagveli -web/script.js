
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");

  btn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });




function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const bar1 = document.getElementById('bar1');
    const bar2 = document.getElementById('bar2');
    const bar3 = document.getElementById('bar3');
    const isOpen = menu.classList.contains('open');
    menu.classList.toggle('open');
    if (!isOpen) {
        bar1.style.transform = 'translateY(6.5px) rotate(45deg)';
        bar2.style.opacity = '0';
        bar3.style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
        bar1.style.transform = '';
        bar2.style.opacity = '1';
        bar3.style.transform = '';
    }
}

function toggleAccordion(id) {
    const content = document.getElementById(id);
    const icon = document.getElementById(id + '-icon');
    const isOpen = content.classList.contains('open');

    const isNested = id === 'downloads-acc';

    if (!isNested) {
        ['about-acc', 'whatwedo-acc', 'impact-acc', 'connect-acc'].forEach(accId => {
            document.getElementById(accId)?.classList.remove('open');
            document.getElementById(accId + '-icon')?.classList.remove('open');
        });
        document.getElementById('downloads-acc')?.classList.remove('open');
        document.getElementById('downloads-acc-icon')?.classList.remove('open');
    } else {
        document.getElementById('downloads-acc')?.classList.remove('open');
        document.getElementById('downloads-acc-icon')?.classList.remove('open');
    }

    if (!isOpen) {
        content.classList.add('open');
        icon.classList.add('open');
    }
}



const counters = document.querySelectorAll('.counter');

if (counters.length > 0) {
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target')) || 0;
    let count = 0;

    const updateCount = () => {
      const increment = target / 100;

      if (count < target) {
        count += increment;
        counter.innerText = Math.floor(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target + "+";
      }
    };

    updateCount();
  });
}


