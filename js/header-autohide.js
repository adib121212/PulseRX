/* হেডারের উপরের সারি (AetherMed লোগো-লেখা + "প্রেসক্রিপশন আপলোড করুন") সবসময় স্থির থাকে।
   নিচের মেনু (হোম / যাচাই / দাম তুলনা / বিজ্ঞাপন) লুকানো থাকে; মাউস হেডারে গেলে নেমে আসে, সরলে আবার লুকায়।
   টাচ ডিভাইসে (মোবাইল/ট্যাবলেট) মেনু আগের মতোই সবসময় দেখা যায়। */
(function () {
  const header = document.getElementById('site-header');
  if (!header) return;

  const root = document.documentElement;
  const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
  let timer = null;

  function show() {
    clearTimeout(timer);
    header.classList.add('nav-open');
  }
  function hide() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (header.querySelector(':focus-visible')) return; // কীবোর্ডে থাকলে খোলা থাকবে
      header.classList.remove('nav-open');
    }, 260);
  }
  function apply() {
    root.classList.toggle('autohide', mq.matches);
    if (!mq.matches) header.classList.remove('nav-open');
  }

  apply();
  if (mq.addEventListener) mq.addEventListener('change', apply);
  else if (mq.addListener) mq.addListener(apply);

  header.addEventListener('mouseenter', show);
  header.addEventListener('mouseleave', hide);
  header.addEventListener('focusin', function () { if (root.classList.contains('autohide')) show(); });
  header.addEventListener('focusout', hide);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('autohide')) {
      if (document.activeElement && header.contains(document.activeElement)) document.activeElement.blur();
      header.classList.remove('nav-open');
    }
  });
})();
