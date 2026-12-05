    function clearTimers() {
      state.timers.forEach(id => clearTimeout(id));
      state.timers = [];
    }

    function runSampleAudit(sampleKey) {
      state.selectedSample = sampleKey;
      const sample = SAMPLE_DATA[sampleKey] || SAMPLE_DATA.sample1;
      document.getElementById('verify-helper-msg').textContent = `${sample.title} নির্বাচন করা হয়েছে — বিশ্লেষণ শুরু হচ্ছে...`;
      executeMultiStepAudit(sampleKey);
    }

    function startAuditFromForm() {
      const chosenKey = state.selectedSample || 'sample1';
      executeMultiStepAudit(chosenKey);
    }

    function setLoadingStepVisual(stepIndex, pct) {
      document.getElementById('audit-loading-bar').style.width = `${pct}%`;
      document.getElementById('audit-loading-pct').textContent = `${pct}%`;

      const steps = [
        { el: document.getElementById('load-step-1'), badge: document.getElementById('load-badge-1'), num: 1 },
        { el: document.getElementById('load-step-2'), badge: document.getElementById('load-badge-2'), num: 2 },
        { el: document.getElementById('load-step-3'), badge: document.getElementById('load-badge-3'), num: 3 }
      ];

      steps.forEach(s => {
        if (s.num < stepIndex || pct === 100) {
          s.el.className = 'p-3 rounded-lg border border-[#0A0A0A] bg-white flex items-center justify-between gap-2';
          s.badge.textContent = 'সম্পন্ন';
          s.badge.className = 'font-mono-code text-xs font-bold text-[#0A0A0A] shrink-0';
        } else if (s.num === stepIndex) {
          s.el.className = 'p-3 rounded-lg border-[1.5px] border-[#0A0A0A] bg-[#F6F6F6] flex items-center justify-between gap-2 step-pulsing';
          s.badge.textContent = 'চলমান';
          s.badge.className = 'font-mono-code text-xs font-bold text-[#0A0A0A] shrink-0';
        } else {
          s.el.className = 'p-3 rounded-lg border border-[#D4D4D4] bg-white flex items-center justify-between gap-2';
          s.badge.textContent = 'অপেক্ষমাণ';
          s.badge.className = 'font-mono-code text-xs font-bold text-[#4A4A4A] shrink-0';
        }
      });
    }

    function executeMultiStepAudit(sampleKey) {
      clearTimers();

      const loadingPanel = document.getElementById('audit-loading-panel');
      const reportPanel = document.getElementById('audit-report-panel');

      reportPanel.classList.add('hidden');
      reportPanel.innerHTML = '';
      loadingPanel.classList.remove('hidden');
      setLoadingStepVisual(1, 20);
      loadingPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      // ধাপ ১: OCR ও ডেটাবেজ ম্যাচিং
      state.timers.push(setTimeout(() => {
        setLoadingStepVisual(2, 58);
      }, 550));

      // ধাপ ২: BMDC ও মেডিকেল প্রোটোকল যাচাই
      state.timers.push(setTimeout(() => {
        setLoadingStepVisual(3, 88);
      }, 1100));

      // ধাপ ৩: মাল্টি-ফার্মেসি ইউনিট মূল্য তুলনা ও রিপোর্ট প্রকাশ
      state.timers.push(setTimeout(() => {
        setLoadingStepVisual(3, 100);

        state.timers.push(setTimeout(() => {
          loadingPanel.classList.add('hidden');
          renderAuditReport(sampleKey);
          reportPanel.classList.remove('hidden');
          reportPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 260));
      }, 1650));
    }

    function renderAuditReport(sampleKey) {
      const sample = SAMPLE_DATA[sampleKey] || SAMPLE_DATA.sample1;
      const reportPanel = document.getElementById('audit-report-panel');

      const sourceBox = state.uploadedImage
        ? `<div class="p-4 rounded-xl border-[1.5px] border-[#0A0A0A] bg-[#F6F6F6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
             <div class="flex items-center gap-3 min-w-0">
               <img src="${state.uploadedImage}" alt="আপলোডকৃত প্রেসক্রিপশন" class="w-12 h-12 rounded-lg object-cover border border-[#0A0A0A] shrink-0" />
               <div class="min-w-0">
                 <p class="font-bold text-sm text-[#0A0A0A] truncate">আপলোডকৃত ফাইল: ${state.uploadedName || 'প্রেসক্রিপশন ছবি'}</p>
                 <p class="text-xs text-[#4A4A4A]">ভিত্তি কেস: ${sample.title}</p>
               </div>
             </div>
             <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded bg-[#0A0A0A] text-white self-start sm:self-center shrink-0">OCR + AUDIT DONE</span>
           </div>`
        : `<div class="p-4 rounded-xl border-[1.5px] border-[#0A0A0A] bg-[#F6F6F6] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
             <div>
               <p class="font-bold text-sm text-[#0A0A0A]">নির্বাচিত নমুনা: ${sample.title}</p>
               <p class="text-xs text-[#4A4A4A]">লক্ষণ: ${state.symptoms.length > 0 ? state.symptoms.join(' • ') : 'নমুনা প্রেসক্রিপশন অনুযায়ী নির্ধারিত'}</p>
             </div>
             <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded bg-[#0A0A0A] text-white self-start sm:self-center shrink-0">AUDIT COMPLETE</span>
           </div>`;

      const bmdcCard = `
        <div class="p-5 rounded-2xl border-[1.5px] border-[#0A0A0A] ${sample.bmdcValid ? 'bg-white' : 'bg-[#F6F6F6]'}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded ${sample.bmdcValid ? 'bg-[#0A0A0A] text-white' : 'border-[1.5px] border-[#0A0A0A] text-[#0A0A0A]'}">
              ${sample.bmdcValid ? 'BMDC VERIFIED' : 'BMDC UNVERIFIED'}
            </span>
            <span class="font-mono-code text-xs font-bold text-[#0A0A0A]">BMDC: ${sample.bmdcNumber}</span>
          </div>
          <h3 class="text-base sm:text-lg font-extrabold text-[#0A0A0A] mt-3">${sample.doctorName}</h3>
          <p class="text-xs font-bold text-[#0A0A0A] mt-1">${sample.bmdcStatus}</p>
          <p class="text-xs sm:text-sm text-[#4A4A4A] mt-1.5 leading-relaxed">${sample.bmdcNote}</p>
        </div>
      `;

      const alertCard = `
        <div class="p-5 rounded-2xl border-[1.5px] border-[#0A0A0A] bg-[#F6F6F6]">
          <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded bg-[#0A0A0A] text-white">
            ${sample.alertBadge}
          </span>
          <h3 class="text-base sm:text-lg font-extrabold text-[#0A0A0A] mt-3">${sample.alertTitle}</h3>
          <p class="text-xs sm:text-sm text-[#4A4A4A] mt-1.5 leading-relaxed">${sample.alertText}</p>
        </div>
      `;

      const medCards = sample.medicines.map(m => {
        const minUnit = Math.min(m.prices.arogga, m.prices.medeasy, m.prices.chaldal);
        return `
          <div class="p-5 rounded-2xl border-[1.5px] border-[#0A0A0A] ${m.extra ? 'bg-[#F6F6F6]' : 'bg-white'}">
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3 border-b border-[#E5E5E5]">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h4 class="font-extrabold text-base sm:text-lg text-[#0A0A0A]">${m.brand}</h4>
                  <span class="font-mono-code text-xs text-[#4A4A4A]">(${m.generic})</span>
                </div>
                <p class="text-xs sm:text-sm text-[#4A4A4A] mt-1">
                  মাত্রা: <strong class="text-[#0A0A0A]">${m.dosage}</strong> • পরিমাণ: <strong class="font-mono-code text-[#0A0A0A]">${m.qty} পিস</strong>
                </p>
              </div>
              <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded self-start ${m.extra ? 'bg-[#0A0A0A] text-white' : 'border border-[#0A0A0A] text-[#0A0A0A]'}">
                ${m.tag}
              </span>
            </div>

            <div class="pt-3 grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-xs sm:text-sm">
              <div class="md:col-span-8 space-y-1">
                <p class="text-[#4A4A4A]"><strong class="text-[#0A0A0A]">অডিট বিশ্লেষণ:</strong> ${m.note}</p>
                <p class="font-bold text-[#0A0A0A]">${m.genericAlt}</p>
              </div>
              <div class="md:col-span-4 md:text-right font-mono-code">
                <span class="text-xs text-[#4A4A4A] block">সর্বনিম্ন প্রতি পিস</span>
                <span class="text-lg font-extrabold text-[#0A0A0A]">৳${minUnit.toFixed(2)} / পিস</span>
              </div>
            </div>
          </div>
        `;
      }).join('');

      const desktopPriceRows = sample.medicines.map(m => {
        const minUnit = Math.min(m.prices.arogga, m.prices.medeasy, m.prices.chaldal);
        return `
          <tr class="border-b border-[#E5E5E5]">
            <td class="py-3.5 px-4">
              <div class="font-bold text-[#0A0A0A]">${m.brand}</div>
              <div class="font-mono-code text-xs text-[#4A4A4A]">${m.generic}</div>
            </td>
            <td class="py-3.5 px-4 font-mono-code text-center ${m.prices.arogga === minUnit ? 'font-extrabold underline' : ''}">
              ৳${m.prices.arogga.toFixed(2)}
              <a href="https://arogga.com" target="_blank" rel="noopener noreferrer" class="block text-[11px] font-sans font-bold underline mt-0.5">Arogga →</a>
            </td>
            <td class="py-3.5 px-4 font-mono-code text-center ${m.prices.medeasy === minUnit ? 'font-extrabold underline' : ''}">
              ৳${m.prices.medeasy.toFixed(2)}
              <a href="https://medeasy.health" target="_blank" rel="noopener noreferrer" class="block text-[11px] font-sans font-bold underline mt-0.5">MedEasy →</a>
            </td>
            <td class="py-3.5 px-4 font-mono-code text-center ${m.prices.chaldal === minUnit ? 'font-extrabold underline' : ''}">
              ৳${m.prices.chaldal.toFixed(2)}
              <a href="https://chaldal.com" target="_blank" rel="noopener noreferrer" class="block text-[11px] font-sans font-bold underline mt-0.5">Chaldal →</a>
            </td>
            <td class="py-3.5 px-4 font-mono-code text-right font-extrabold text-[#0A0A0A]">৳${minUnit.toFixed(2)}</td>
          </tr>
        `;
      }).join('');

      const mobilePriceCards = sample.medicines.map(m => {
        const minUnit = Math.min(m.prices.arogga, m.prices.medeasy, m.prices.chaldal);
        return `
          <div class="p-4 rounded-xl border-[1.5px] border-[#0A0A0A] bg-[#F6F6F6] space-y-2 text-xs">
            <div class="font-extrabold text-sm text-[#0A0A0A]">${m.brand} <span class="font-mono-code font-normal text-xs text-[#4A4A4A]">(${m.generic})</span></div>
            <div class="flex items-center justify-between py-1 border-b border-[#D4D4D4]">
              <span>Arogga (প্রতি পিস)</span>
              <span class="font-mono-code font-bold">৳${m.prices.arogga.toFixed(2)} • <a href="https://arogga.com" target="_blank" rel="noopener noreferrer" class="underline font-sans">যান</a></span>
            </div>
            <div class="flex items-center justify-between py-1 border-b border-[#D4D4D4]">
              <span>MedEasy (প্রতি পিস)</span>
              <span class="font-mono-code font-bold">৳${m.prices.medeasy.toFixed(2)} • <a href="https://medeasy.health" target="_blank" rel="noopener noreferrer" class="underline font-sans">যান</a></span>
            </div>
            <div class="flex items-center justify-between py-1 border-b border-[#D4D4D4]">
              <span>Chaldal Pharmacy (প্রতি পিস)</span>
              <span class="font-mono-code font-bold">৳${m.prices.chaldal.toFixed(2)} • <a href="https://chaldal.com" target="_blank" rel="noopener noreferrer" class="underline font-sans">যান</a></span>
            </div>
            <div class="flex items-center justify-between pt-1 font-extrabold text-[#0A0A0A]">
              <span>সবচেয়ে কম প্রতি পিস</span>
              <span class="font-mono-code">৳${minUnit.toFixed(2)}</span>
            </div>
          </div>
        `;
      }).join('');

      reportPanel.innerHTML = `
        <div class="p-5 sm:p-8 rounded-2xl border-[1.5px] border-[#0A0A0A] bg-white space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-[1.5px] border-[#0A0A0A]">
            <div>
              <span class="font-mono-code text-xs font-bold text-[#4A4A4A]">PRESCRIPTION AUDIT REPORT</span>
              <h2 class="text-xl sm:text-2xl font-extrabold text-[#0A0A0A]">পূর্ণাঙ্গ প্রেসক্রিপশন অডিট রিপোর্ট</h2>
            </div>
            <button
              type="button"
              onclick="switchView('compare')"
              class="px-4 py-2 rounded-lg border-[1.5px] border-[#0A0A0A] text-xs sm:text-sm font-bold text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors self-start sm:self-center"
            >
              সব ওষুধের মূল্য তালিকা →
            </button>
          </div>

          ${sourceBox}

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${bmdcCard}
            ${alertCard}
          </div>

          <div>
            <h3 class="text-base sm:text-lg font-extrabold text-[#0A0A0A] mb-3">ওষুধের অডিট ও জেনেরিক বিকল্প</h3>
            <div class="space-y-3">
              ${medCards}
            </div>
          </div>

          <div>
            <h3 class="text-base sm:text-lg font-extrabold text-[#0A0A0A] mb-3">মাল্টি-ফার্মেসি প্রতি পিস (Unit Price) তুলনা</h3>
            <div class="hidden md:block rounded-xl border-[1.5px] border-[#0A0A0A] overflow-hidden">
              <table class="w-full text-sm">
                <thead class="bg-[#0A0A0A] text-white">
                  <tr>
                    <th class="py-3 px-4 text-left">ওষুধের নাম</th>
                    <th class="py-3 px-4 text-center">Arogga (১ পিস)</th>
                    <th class="py-3 px-4 text-center">MedEasy (১ পিস)</th>
                    <th class="py-3 px-4 text-center">Chaldal Pharmacy (১ পিস)</th>
                    <th class="py-3 px-4 text-right">সর্বনিম্ন (১ পিস)</th>
                  </tr>
                </thead>
                <tbody>
                  ${desktopPriceRows}
                </tbody>
              </table>
            </div>

            <div class="md:hidden space-y-3">
              ${mobilePriceCards}
            </div>
          </div>
        </div>
      `;
    }

