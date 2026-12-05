    function openAdDetails(title, body) {
      document.getElementById('ad-modal-title').textContent = title;
      document.getElementById('ad-modal-body').textContent = body;
      const modal = document.getElementById('ad-info-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeAdDetails() {
      const modal = document.getElementById('ad-info-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

