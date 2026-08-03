/* ===============================
   IslaDrive — interactions & data
   =============================== */
(function () {
  'use strict';

  /* ---------- Fleet data ---------- */
  var FLEET = [
    {
      name: 'Toyota Wigo', type: 'Economy', cat: 'economy', img: 'assets/images/economy.jpg',
      seats: 5, trans: 'Manual', fuel: 'Gasoline', bags: 2, price: 1500, avail: true, tag: 'Best value'
    },
    {
      name: 'Toyota Vios', type: 'Sedan', cat: 'sedan', img: 'assets/images/sedan.jpg',
      seats: 5, trans: 'Automatic', fuel: 'Gasoline', bags: 3, price: 2200, avail: true, tag: 'Popular'
    },
    {
      name: 'Honda City', type: 'Sedan', cat: 'sedan', img: 'assets/images/sedan.jpg',
      seats: 5, trans: 'Automatic', fuel: 'Gasoline', bags: 3, price: 2400, avail: true, tag: null
    },
    {
      name: 'Toyota Fortuner', type: 'SUV', cat: 'suv', img: 'assets/images/suv.jpg',
      seats: 7, trans: 'Automatic', fuel: 'Diesel', bags: 4, price: 4500, avail: true, tag: 'Adventure'
    },
    {
      name: 'Ford Everest', type: 'SUV', cat: 'suv', img: 'assets/images/suv.jpg',
      seats: 7, trans: 'Automatic', fuel: 'Diesel', bags: 4, price: 4800, avail: false, tag: null
    },
    {
      name: 'Toyota Innova', type: 'MPV', cat: 'mpv', img: 'assets/images/mpv.jpg',
      seats: 8, trans: 'Automatic', fuel: 'Diesel', bags: 4, price: 3500, avail: true, tag: 'Family fave'
    },
    {
      name: 'Suzuki Ertiga', type: 'MPV', cat: 'mpv', img: 'assets/images/mpv.jpg',
      seats: 7, trans: 'Manual', fuel: 'Gasoline', bags: 3, price: 2800, avail: true, tag: null
    },
    {
      name: 'Ford Ranger', type: 'Pickup', cat: 'pickup', img: 'assets/images/pickup.jpg',
      seats: 5, trans: 'Automatic', fuel: 'Diesel', bags: 5, price: 3900, avail: true, tag: 'Off-road'
    },
    {
      name: 'Toyota Alphard', type: 'Premium', cat: 'premium', img: 'assets/images/premium.jpg',
      seats: 7, trans: 'Automatic', fuel: 'Gasoline', bags: 5, price: 9500, avail: true, tag: 'Luxury'
    }
  ];

  var ICONS = {
    seats: '👥', trans: '⚙️', fuel: '⛽', bags: '🧳'
  };

  function peso(n) { return '₱' + n.toLocaleString('en-PH'); }

  function carCard(c) {
    var availCls = c.avail ? 'car__avail--yes' : 'car__avail--soon';
    var availTxt = c.avail ? 'Available' : 'Booked soon';
    var badge = c.tag ? '<span class="car__badge">' + c.tag + '</span>' : '';
    return '' +
      '<article class="car reveal" data-cat="' + c.cat + '">' +
        '<div class="car__media">' +
          badge +
          '<span class="car__avail ' + availCls + '"><span class="dot"></span>' + availTxt + '</span>' +
          '<img src="' + c.img + '" alt="' + c.name + ' — ' + c.type + ' for rent in the Philippines" loading="lazy" />' +
        '</div>' +
        '<div class="car__body">' +
          '<div class="car__head">' +
            '<span class="car__name">' + c.name + '</span>' +
            '<span class="car__type">' + c.type + '</span>' +
          '</div>' +
          '<div class="car__specs">' +
            '<span class="car__spec"><span>' + ICONS.seats + '</span>' + c.seats + ' seats</span>' +
            '<span class="car__spec"><span>' + ICONS.trans + '</span>' + c.trans + '</span>' +
            '<span class="car__spec"><span>' + ICONS.fuel + '</span>' + c.fuel + '</span>' +
            '<span class="car__spec"><span>' + ICONS.bags + '</span>' + c.bags + ' bags</span>' +
          '</div>' +
          '<div class="car__foot">' +
            '<div class="car__price"><strong><span class="peso">₱</span>' + c.price.toLocaleString('en-PH') + '</strong><span>&nbsp;/ day</span></div>' +
            '<button class="btn btn--primary car__book" data-book="' + c.type + '"' + (c.avail ? '' : ' disabled style="opacity:.55;cursor:not-allowed"') + '>' + (c.avail ? 'Book' : 'Notify me') + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* ---------- Render fleet ---------- */
  var carsEl = document.getElementById('cars');
  if (carsEl) {
    carsEl.innerHTML = FLEET.map(carCard).join('');
  }

  /* ---------- Hero + lifestyle images ---------- */
  var heroBg = document.getElementById('heroBg');
  if (heroBg) {
    var pre = new Image();
    pre.onload = function () {
      heroBg.style.backgroundImage =
        "linear-gradient(105deg, rgba(9,44,42,.55), rgba(9,44,42,.2)), url('assets/images/hero.jpg')";
      heroBg.classList.add('loaded');
    };
    pre.src = 'assets/images/hero.jpg';
  }
  var lifestyleImg = document.getElementById('lifestyleImg');
  if (lifestyleImg) { lifestyleImg.src = 'assets/images/lifestyle.jpg'; }

  /* ---------- Filters ---------- */
  var filterBar = document.getElementById('filters');
  if (filterBar) {
    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn) return;
      filterBar.querySelectorAll('.filter').forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      var f = btn.dataset.filter;
      document.querySelectorAll('.car').forEach(function (card) {
        var show = f === 'all' || card.dataset.cat === f;
        card.style.display = show ? 'flex' : 'none';
        if (show) { card.classList.add('in'); }
      });
    });
  }

  /* ---------- Mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.matches('a')) {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  var header = document.getElementById('header');
  window.addEventListener('scroll', function () {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  var counted = false;
  function runCounters() {
    if (counted) return;
    var hero = document.querySelector('.hero__stats');
    if (!hero) return;
    var top = hero.getBoundingClientRect().top;
    if (top < window.innerHeight - 60) {
      counted = true;
      counters.forEach(function (el) {
        var target = +el.dataset.count, cur = 0, step = Math.max(1, Math.ceil(target / 60));
        var t = setInterval(function () {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(t); }
          el.textContent = cur.toLocaleString('en-PH') + (target >= 1000 ? '+' : '');
        }, 24);
      });
    }
  }
  window.addEventListener('scroll', runCounters, { passive: true });
  runCounters();

  /* ---------- Accordion ---------- */
  var accordion = document.getElementById('accordion');
  if (accordion) {
    accordion.addEventListener('click', function (e) {
      var q = e.target.closest('.acc__q');
      if (!q) return;
      var item = q.parentElement;
      var ans = item.querySelector('.acc__a');
      var isOpen = item.classList.contains('open');
      accordion.querySelectorAll('.acc').forEach(function (a) {
        a.classList.remove('open');
        a.querySelector('.acc__a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  }

  /* ---------- Date helpers ---------- */
  var today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(function (d) { d.min = today; });

  function linkDates(form) {
    if (!form) return;
    var start = form.querySelector('[name="start"]');
    var end = form.querySelector('[name="end"]');
    if (start && end) {
      start.addEventListener('change', function () {
        end.min = start.value || today;
        if (end.value && end.value < start.value) end.value = start.value;
      });
    }
  }
  linkDates(document.getElementById('quickForm'));
  linkDates(document.getElementById('bookForm'));

  /* ---------- Quick search → scroll to booking ---------- */
  var quickForm = document.getElementById('quickForm');
  if (quickForm) {
    quickForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(quickForm);
      var bookForm = document.getElementById('bookForm');
      if (bookForm) {
        setSelect(bookForm.querySelector('[name="pickup"]'), data.get('pickup'));
        setInput(bookForm.querySelector('[name="start"]'), data.get('start'));
        setInput(bookForm.querySelector('[name="end"]'), data.get('end'));
      }
      document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
    });
  }

  function setSelect(sel, val) {
    if (!sel || !val) return;
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === val || sel.options[i].text === val) { sel.selectedIndex = i; return; }
    }
  }
  function setInput(inp, val) { if (inp && val) inp.value = val; }

  /* ---------- "Book" buttons on cards → prefill vehicle ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-book]');
    if (!b || b.disabled) return;
    var type = b.dataset.book;
    var bookVehicle = document.getElementById('bookVehicle');
    setSelect(bookVehicle, type);
    document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
    if (bookVehicle) {
      bookVehicle.classList.add('flash');
      setTimeout(function () { bookVehicle.classList.remove('flash'); }, 800);
    }
  });

  /* ---------- Booking form validation + modal ---------- */
  var bookForm = document.getElementById('bookForm');
  var modal = document.getElementById('modal');

  function showModal(title, msg) {
    if (!modal) return;
    if (title) document.getElementById('modalTitle').textContent = title;
    if (msg) document.getElementById('modalMsg').textContent = msg;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }
  function hideModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  ['modalClose', 'modalOk'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', hideModal);
  });
  if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) hideModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideModal(); });

  if (bookForm) {
    bookForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;
      bookForm.querySelectorAll('[required]').forEach(function (field) {
        var wrap = field.closest('.field');
        var ok = field.type === 'checkbox' ? field.checked : String(field.value).trim() !== '';
        if (field.type === 'email' && ok) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        if (wrap) wrap.classList.toggle('invalid', !ok);
        if (!ok) valid = false;
      });
      // date sanity
      var s = bookForm.querySelector('[name="start"]').value;
      var en = bookForm.querySelector('[name="end"]').value;
      if (s && en && en < s) {
        valid = false;
        bookForm.querySelector('[name="end"]').closest('.field').classList.add('invalid');
      }
      if (!valid) {
        var firstBad = bookForm.querySelector('.invalid');
        if (firstBad) firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      var name = bookForm.querySelector('[name="name"]').value.split(' ')[0];
      var vehicle = bookForm.querySelector('[name="vehicle"]').value;
      showModal(
        'Salamat, ' + name + '! 🎉',
        'Your ' + vehicle + ' rental request is in. We\'ll confirm availability and pricing by email within a few minutes.'
      );
      bookForm.reset();
      bookForm.querySelectorAll('.invalid').forEach(function (w) { w.classList.remove('invalid'); });
    });

    // clear invalid state as user fixes fields
    bookForm.addEventListener('input', function (e) {
      var wrap = e.target.closest('.field');
      if (wrap) wrap.classList.remove('invalid');
    });
  }

  /* ---------- Footer year ---------- */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

})();
