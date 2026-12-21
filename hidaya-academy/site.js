(function () {
  'use strict';

  var whatsappNumber = '923014541098';
  var pageMap = {
    'home/HomePage.html': 'index.html',
    'about-us/AboutUs.html': 'about.html',
    'courses/Courses.html': 'coueses.html',
    'course-details/CourseDetails.html': 'coursrsdetail.html',
    'teachers/OurTeachers.html': 'teacher.html',
    'pricing/Pricing.html': 'pricing.html',
    'blog/Blog.html': 'blog.html',
    'contact/ContactUs.html': 'contact-us.html',
    'free-trial/FreeTrial.html': 'trial-clases.html',
    'admission/Admission.html': 'admission-enrolment.html',
    'faq/FAQ.html': 'faq.html',
    'testimonials/Testimonials.html': 'index.html#testimonials',
    'privacy/PrivacyPolicy.html': 'privacy.html',
    'terms/TermsConditions.html': 'terms&condition.html'
  };
  var fieldLabels = {
    fullName: 'Parent / Student Name',
    email: 'Email Address',
    whatsapp: 'WhatsApp Number',
    country: 'Country',
    age: 'Student Age',
    course: 'Preferred Course',
    teacher: 'Preferred Teacher',
    days: 'Preferred Days',
    time: 'Preferred Time & Time Zone',
    message: 'Additional Message',
    name: 'Your Name',
    subject: 'Subject',
    studentName: 'Student Full Name',
    studentAgeGender: 'Student Age & Gender',
    parentName: 'Parent / Guardian Name',
    phone: 'WhatsApp / Phone Number',
    countryTimeZone: 'Country & Time Zone',
    courseSelection: 'Course Selection',
    teacherPreference: 'Teacher Preference',
    schedule: 'Preferred Class Schedule',
    requirements: 'Additional Requirements'
  };

  function rewriteInternalLinks() {
    var links = document.querySelectorAll('a[href]');

    for (var i = 0; i < links.length; i += 1) {
      var link = links[i];
      var href = link.getAttribute('href');
      var match = href && href.match(/^\.\.\/([^?#]+)(?:[?#].*)?$/);

      if (match && pageMap[match[1]]) {
        link.setAttribute('href', pageMap[match[1]]);
      }

      var label = (link.getAttribute('aria-label') || '').toLowerCase();
      var text = (link.textContent || '').toLowerCase();
      if (label.indexOf('whatsapp') !== -1 || text.indexOf('whatsapp') !== -1) {
        link.setAttribute('href', 'https://wa.me/' + whatsappNumber);
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener');
      }
    }
  }

  function formTitle(form) {
    if (form.id === 'trial-form') {
      return 'Free Trial Class Request';
    }
    if (form.id === 'contact-form') {
      return 'Contact Us Message';
    }
    if (form.id === 'enroll-form') {
      return 'Admission & Enrollment Application';
    }
    return 'Website Form Submission';
  }

  function buildMessage(form) {
    var data = new FormData(form);
    var lines = ['Assalamu Alaikum!', '', formTitle(form), ''];

    data.forEach(function (value, key) {
      var cleanValue = String(value).trim();
      if (cleanValue) {
        var label = fieldLabels[key] || key;
        if (form.id === 'contact-form' && key === 'message') {
          label = 'Message';
        }
        lines.push(label + ': ' + cleanValue);
      }
    });

    return lines.join('\n');
  }

  function openWhatsApp(form) {
    var message = form.__whatsappMessage || buildMessage(form);
    var url = 'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(message);
    window.location.href = url;
  }

  function attachFormHandler(form) {
    form.addEventListener('submit', function () {
      form.__whatsappMessage = buildMessage(form);
    }, true);

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      openWhatsApp(form);
    });
  }

  rewriteInternalLinks();

  var forms = document.querySelectorAll('#trial-form, #contact-form, #enroll-form');
  for (var j = 0; j < forms.length; j += 1) {
    attachFormHandler(forms[j]);
  }

  function initMenu() {
    var btn = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    if (!btn || !menu) { return; }

    var backdrop = document.createElement('div');
    backdrop.className = 'offcanvas-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    menu.insertAdjacentElement('beforebegin', backdrop);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'offcanvas-close';
    closeBtn.setAttribute('aria-label', 'Close navigation menu');
    closeBtn.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">close</span>';
    menu.insertBefore(closeBtn, menu.firstChild);

    menu.classList.add('offcanvas-menu');
    menu.removeAttribute('hidden');
    menu.setAttribute('aria-hidden', 'true');

    function setOpen(open) {
      menu.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      document.body.classList.toggle('offcanvas-open', open);
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        closeBtn.focus();
      } else {
        btn.focus();
      }
    }

    btn.addEventListener('click', function () {
      setOpen(!menu.classList.contains('is-open'));
    });
    closeBtn.addEventListener('click', function () { setOpen(false); });
    backdrop.addEventListener('click', function () { setOpen(false); });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) { setOpen(false); }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) {
        setOpen(false);
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && menu.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  function initHeaderShadow() {
    var header = document.querySelector('header');
    if (!header) { return; }
    function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initCarousel(root) {
    var track = root.querySelector('[data-carousel-track]');
    var slides = [].slice.call(track.children);
    var dotsBox = root.querySelector('[data-carousel-dots]');
    var prev = root.querySelector('[data-carousel-prev]');
    var next = root.querySelector('[data-carousel-next]');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var index = 0, per = 1, timer = null, startX = null;

    if (reduce) { track.style.transition = 'none'; }

    function perView() { return window.innerWidth >= 1024 ? 3 : (window.innerWidth >= 768 ? 2 : 1); }
    function maxIndex() { return Math.max(0, slides.length - per); }

    function buildDots() {
      dotsBox.innerHTML = '';
      for (var i = 0; i <= maxIndex(); i += 1) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Show reviews from ' + (i + 1));
        (function (n) { b.addEventListener('click', function () { go(n); restart(); }); }(i));
        dotsBox.appendChild(b);
      }
    }

    function paint() {
      var w = slides[0].getBoundingClientRect().width;
      track.style.transform = 'translateX(' + (-index * w) + 'px)';
      var dots = dotsBox.children;
      for (var i = 0; i < dots.length; i += 1) {
        dots[i].className = 'h-2.5 rounded-full transition-all duration-300 ' + (i === index ? 'w-6 bg-primary' : 'w-2.5 bg-outline-variant hover:bg-outline');
        dots[i].setAttribute('aria-current', i === index ? 'true' : 'false');
      }
      slides.forEach(function (s, i) { s.setAttribute('aria-hidden', (i < index || i >= index + per) ? 'true' : 'false'); });
    }

    function go(n) { var m = maxIndex(); index = n > m ? 0 : (n < 0 ? m : n); paint(); }
    function start() { if (!reduce && !timer) { timer = setInterval(function () { go(index + 1); }, 5500); } }
    function stop() { clearInterval(timer); timer = null; }
    function restart() { stop(); start(); }

    prev.addEventListener('click', function () { go(index - 1); restart(); });
    next.addEventListener('click', function () { go(index + 1); restart(); });
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);
    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', start);
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { go(index - 1); } else if (e.key === 'ArrowRight') { go(index + 1); }
    });
    root.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; stop(); }, { passive: true });
    root.addEventListener('touchend', function (e) {
      if (startX === null) { return; }
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); }
      startX = null; start();
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { stop(); } else { start(); } });
    window.addEventListener('resize', function () {
      per = perView();
      if (index > maxIndex()) { index = maxIndex(); }
      buildDots(); paint();
    });

    per = perView();
    buildDots(); paint(); start();
  }

  initMenu();
  initHeaderShadow();
  var carousels = document.querySelectorAll('[data-carousel]');
  for (var c = 0; c < carousels.length; c += 1) { initCarousel(carousels[c]); }
}());
