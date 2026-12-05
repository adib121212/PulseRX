    // ফিল্টার নির্বাচন: খালি তালিকা = "সব ওষুধ" (ডিফল্ট)। অন্য বাটনে ক্লিক করলে সেটা তালিকায় যোগ হয় (আবার ক্লিকে বাদ),
    // আর "সব ওষুধ" নির্বাচন থেকে সরে যায়। কিছুই নির্বাচিত না থাকলে আবার "সব ওষুধ" চালু হয়।
    state.catalogFilters = state.catalogFilters || [];

    const CATALOG_BTN_ACTIVE_CLASSES = ['bg-[#1F63B0]', 'border-[#1F63B0]', 'text-white'];
    const CATALOG_BTN_INACTIVE_CLASSES = ['bg-white', 'border-[#1F63B0]', 'text-[#1F63B0]', 'hover:bg-[#1F63B0]', 'hover:text-white'];
    const CATALOG_BTN_ALL_STATE_CLASSES = [
      'bg-white', 'bg-blue-600', 'bg-[#0A0A0A]', 'bg-[#1F63B0]',
      'border-blue-600', 'border-[#0A0A0A]', 'border-[#1F63B0]',
      'text-white', 'text-blue-700', 'text-[#0A0A0A]', 'text-[#1F63B0]',
      'hover:bg-blue-600', 'hover:bg-blue-700', 'hover:bg-[#0A0A0A]', 'hover:bg-[#1F63B0]', 'hover:text-white'
    ];
    // সক্রিয় বাটনের গাঢ় নীল টেক্সচার (হালকা নীল নয়)
    const CATALOG_BTN_ACTIVE_BG =
      'radial-gradient(rgba(255,255,255,.16) 1px, transparent 1.3px), linear-gradient(160deg, #1F63B0 0%, #174F95 55%, #0F3A70 100%)';

    function syncCatalogFilterButtons() {
      const filters = state.catalogFilters;
      document.querySelectorAll('.catalog-filter-btn').forEach(btn => {
        const key = btn.getAttribute('data-filter');
        const isCurrent = key === 'ALL' ? filters.length === 0 : filters.includes(key);

        btn.classList.remove(...CATALOG_BTN_ALL_STATE_CLASSES);
        if (isCurrent) {
          btn.classList.add(...CATALOG_BTN_ACTIVE_CLASSES);
          btn.style.backgroundImage = CATALOG_BTN_ACTIVE_BG;
          btn.style.backgroundSize = '4px 4px, auto';
        } else {
          btn.classList.add(...CATALOG_BTN_INACTIVE_CLASSES);
          btn.style.backgroundImage = 'none';
        }
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });
    }

    function setCatalogFilter(filterKey) {
      if (filterKey === 'ALL') {
        state.catalogFilters = [];
      } else {
        const idx = state.catalogFilters.indexOf(filterKey);
        if (idx === -1) {
          state.catalogFilters.push(filterKey);
        } else {
          state.catalogFilters.splice(idx, 1);
        }
      }

      syncCatalogFilterButtons();
      renderComparisonCatalog();
    }

    function renderComparisonCatalog() {
      const container = document.getElementById('comparison-catalog-container');
      const queryInput = document.getElementById('compare-search-input');
      const query = (queryInput ? queryInput.value : '').trim().toLowerCase();

      const filtered = PRICE_CATALOG.filter(item => {
        const matchesFilter = state.catalogFilters.length === 0 || state.catalogFilters.includes(item.category);
        const matchesQuery =
          !query ||
          item.brand.toLowerCase().includes(query) ||
          item.generic.toLowerCase().includes(query) ||
          item.categoryLabel.toLowerCase().includes(query);
        return matchesFilter && matchesQuery;
      });

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="p-6 rounded-2xl border-[1.5px] border-[#0A0A0A] bg-[#F6F6F6] text-center text-sm font-bold text-[#0A0A0A]">
            আপনার অনুসন্ধানের সাথে মিলে এমন কোনো ওষুধ পাওয়া যায়নি।
          </div>
        `;
        return;
      }

      container.innerHTML = filtered.map(med => {
        const minUnit = Math.min(med.arogga, med.medeasy, med.chaldal);
        const lowestPartners = [];
        if (med.arogga === minUnit) lowestPartners.push('Arogga');
        if (med.medeasy === minUnit) lowestPartners.push('MedEasy');
        if (med.chaldal === minUnit) lowestPartners.push('Chaldal Pharmacy');

        return `
          <div class="p-5 sm:p-6 rounded-2xl border-[1.5px] border-[#0A0A0A] bg-white">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-[#E5E5E5]">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h2 class="text-lg sm:text-xl font-extrabold text-[#0A0A0A]">${med.brand}</h2>
                  <span class="font-mono-code text-xs px-2 py-0.5 rounded border border-[#0A0A0A] text-[#0A0A0A]">${med.categoryLabel}</span>
                </div>
                <p class="font-mono-code text-xs sm:text-sm text-[#4A4A4A] mt-1">${med.generic} • ${med.packComparison}</p>
              </div>
              <div class="font-mono-code text-xs font-bold px-3 py-1.5 rounded bg-[#0A0A0A] text-white self-start md:self-center">
                সেরা প্রতি পিস: ৳${minUnit.toFixed(2)} (${lowestPartners.join(', ')})
              </div>
            </div>

            <div class="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div class="p-4 rounded-xl border ${med.arogga === minUnit ? 'border-[1.5px] border-[#0A0A0A] bg-[#F6F6F6]' : 'border-[#D4D4D4] bg-white'} flex items-center justify-between gap-2">
                <div>
                  <span class="font-bold text-sm text-[#0A0A0A] block">Arogga</span>
                  <span class="text-xs text-[#4A4A4A]">প্রতি পিস (Unit Price)</span>
                </div>
                <div class="text-right">
                  <span class="font-mono-code text-base font-extrabold text-[#0A0A0A] block">৳${med.arogga.toFixed(2)}</span>
                  <a href="${med.links.arogga}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold underline text-[#0A0A0A]">ফার্মেসিতে যান →</a>
                </div>
              </div>

              <div class="p-4 rounded-xl border ${med.medeasy === minUnit ? 'border-[1.5px] border-[#0A0A0A] bg-[#F6F6F6]' : 'border-[#D4D4D4] bg-white'} flex items-center justify-between gap-2">
                <div>
                  <span class="font-bold text-sm text-[#0A0A0A] block">MedEasy</span>
                  <span class="text-xs text-[#4A4A4A]">প্রতি পিস (Unit Price)</span>
                </div>
                <div class="text-right">
                  <span class="font-mono-code text-base font-extrabold text-[#0A0A0A] block">৳${med.medeasy.toFixed(2)}</span>
                  <a href="${med.links.medeasy}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold underline text-[#0A0A0A]">ফার্মেসিতে যান →</a>
                </div>
              </div>

              <div class="p-4 rounded-xl border ${med.chaldal === minUnit ? 'border-[1.5px] border-[#0A0A0A] bg-[#F6F6F6]' : 'border-[#D4D4D4] bg-white'} flex items-center justify-between gap-2">
                <div>
                  <span class="font-bold text-sm text-[#0A0A0A] block">Chaldal Pharmacy</span>
                  <span class="text-xs text-[#4A4A4A]">প্রতি পিস (Unit Price)</span>
                </div>
                <div class="text-right">
                  <span class="font-mono-code text-base font-extrabold text-[#0A0A0A] block">৳${med.chaldal.toFixed(2)}</span>
                  <a href="${med.links.chaldal}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold underline text-[#0A0A0A]">ফার্মেসিতে যান →</a>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // পেজ লোডের সময় ডিফল্ট অবস্থা ("সব ওষুধ" নীল) বসানো
    syncCatalogFilterButtons();
