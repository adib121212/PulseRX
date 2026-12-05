    let state = {
      view: 'home',
      selectedSample: 'sample1',
      symptoms: [],
      uploadedImage: '',
      uploadedName: '',
      catalogFilter: 'ALL',
      timers: []
    };

    function switchView(viewName) {
      state.view = viewName;

      document.querySelectorAll('.page-view').forEach(sec => {
        if (sec.id === `view-${viewName}`) {
          sec.classList.remove('hidden');
        } else {
          sec.classList.add('hidden');
        }
      });

      document.querySelectorAll('.nav-link').forEach(btn => {
        const isActive = btn.getAttribute('data-nav') === viewName;
        if (isActive) {
          btn.classList.remove('border-transparent', 'text-[#4A4A4A]');
          btn.classList.add('border-[#0A0A0A]', 'text-[#0A0A0A]');
        } else {
          btn.classList.remove('border-[#0A0A0A]', 'text-[#0A0A0A]');
          btn.classList.add('border-transparent', 'text-[#4A4A4A]');
        }
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function scrollToHowItWorks() {
      switchView('home');
      setTimeout(() => {
        const el = document.getElementById('how-it-works-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }

