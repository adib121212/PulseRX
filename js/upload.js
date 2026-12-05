    function handleDragOver(e) {
      e.preventDefault();
      document.getElementById('dropzone-area').classList.add('bg-[#F6F6F6]');
    }

    function handleDragLeave(e) {
      e.preventDefault();
      document.getElementById('dropzone-area').classList.remove('bg-[#F6F6F6]');
    }

    function handleDrop(e) {
      e.preventDefault();
      document.getElementById('dropzone-area').classList.remove('bg-[#F6F6F6]');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) readPrescriptionFile(file);
    }

    function handleFileChange(e) {
      const file = e.target.files && e.target.files[0];
      if (file) readPrescriptionFile(file);
    }

    function readPrescriptionFile(file) {
      if (!file.type.startsWith('image/')) {
        document.getElementById('verify-helper-msg').textContent = 'অনুগ্রহ করে একটি বৈধ ছবি (JPG/PNG/WEBP) নির্বাচন করুন।';
        return;
      }

      const reader = new FileReader();
      reader.onload = function(evt) {
        state.uploadedImage = evt.target.result;
        state.uploadedName = file.name;

        document.getElementById('upload-preview-img').src = state.uploadedImage;
        document.getElementById('upload-preview-filename').textContent = state.uploadedName;
        document.getElementById('upload-preview-card').classList.remove('hidden');
        document.getElementById('verify-helper-msg').textContent = `"${file.name}" আপলোড হয়েছে। এখন "প্রেসক্রিপশন বিশ্লেষণ করুন" বাটনে ক্লিক করুন।`;
      };
      reader.readAsDataURL(file);
    }

    function clearUploadedPrescription() {
      state.uploadedImage = '';
      state.uploadedName = '';
      const input = document.getElementById('prescription-file-input');
      if (input) input.value = '';
      document.getElementById('upload-preview-card').classList.add('hidden');
      document.getElementById('verify-helper-msg').textContent = '';
    }

    function toggleSymptomChip(btn) {
      const sym = btn.getAttribute('data-symptom');
      const mark = btn.querySelector('.chip-mark');
      const idx = state.symptoms.indexOf(sym);

      if (idx === -1) {
        state.symptoms.push(sym);
        btn.classList.remove('bg-white', 'text-[#0A0A0A]');
        btn.classList.add('bg-[#0A0A0A]', 'text-white');
        if (mark) mark.textContent = '✓';
      } else {
        state.symptoms.splice(idx, 1);
        btn.classList.remove('bg-[#0A0A0A]', 'text-white');
        btn.classList.add('bg-white', 'text-[#0A0A0A]');
        if (mark) mark.textContent = '+';
      }
    }

