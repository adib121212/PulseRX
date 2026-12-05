    const SAMPLE_DATA = {
      sample1: {
        id: 'sample1',
        title: 'নমুনা ০১ — সাধারণ জ্বর ও গ্যাস্ট্রিক',
        doctorName: 'ডা. তানভীর আহমেদ (MBBS, BCS Health)',
        bmdcNumber: 'A-48219',
        bmdcStatus: 'যাচাইকৃত (BMDC নিবন্ধিত)',
        bmdcValid: true,
        bmdcNote: 'BMDC রেজিস্ট্রেশন নম্বর A-48219 সক্রিয় এবং সাধারণ জ্বর ও গ্যাস্ট্রিক উপসর্গের প্রাথমিক ব্যবস্থাপনার সাথে সামঞ্জস্যপূর্ণ।',
        alertBadge: 'SECOND OPINION & GENERIC TIP',
        alertTitle: 'সেকেন্ড-অপিনিয়ন সতর্কতা: বাড়তি কম্বিনেশন ট্যাবলেট ও জেনেরিক বিকল্প',
        alertText: 'সাধারণ জ্বরে Paracetamol 665mg-এর পাশাপাশি অতিরিক্ত কম্বিনেশন ব্যথানাশক রাখা হয়েছে। প্রয়োজন না হলে একক জেনেরিক ওষুধ ও সাশ্রয়ী প্যাক বেছে নিলে খরচ কমবে।',
        medicines: [
          {
            brand: 'Napa Extend 665mg',
            generic: 'Paracetamol 665mg',
            dosage: '১টি করে দিনে ৩ বার (জ্বর থাকলে)',
            packSizeNote: 'বক্স (১০০ পিস) / পাতা (১০ পিস) → প্রতি পিস মূল্য',
            qty: 12,
            tag: 'প্রয়োজনীয়',
            extra: false,
            note: 'জ্বর ও সাধারণ শরীর ব্যথা নিয়ন্ত্রণে প্রাথমিক ওষুধ।',
            genericAlt: 'জেনেরিক বিকল্প: যেকোনো অনুমোদিত Paracetamol 665mg (সমান কার্যকারিতা)',
            prices: { arogga: 1.20, medeasy: 1.25, chaldal: 1.30 }
          },
          {
            brand: 'Sergel 20mg',
            generic: 'Esomeprazole 20mg',
            dosage: 'সকালে খালি পেটে ১টি করে ১৪ দিন',
            packSizeNote: 'পাতা (১৪ ক্যাপসুল) → প্রতি ক্যাপসুল মূল্য',
            qty: 14,
            tag: 'প্রয়োজনীয়',
            extra: false,
            note: 'অ্যাসিডিটি ও গ্যাস্ট্রিক উপসর্গে কার্যকর।',
            genericAlt: 'জেনেরিক বিকল্প: Esomeprazole 20mg (প্রতি পিসে সাশ্রয়ী ব্র্যান্ড)',
            prices: { arogga: 6.40, medeasy: 6.60, chaldal: 6.75 }
          },
          {
            brand: 'Ace Plus Extra',
            generic: 'Paracetamol 500mg + Caffeine 65mg',
            dosage: 'প্রয়োজনে ১টি (সতর্কতার সাথে)',
            packSizeNote: 'পাতা (১০ ট্যাবলেট) → প্রতি পিস মূল্য',
            qty: 10,
            tag: 'বাড়তি / দ্বৈত ডোজ সতর্কতা',
            extra: true,
            note: 'ইতোমধ্যে Paracetamol নির্ধারিত থাকায় ক্যাফেইনযুক্ত বাড়তি ট্যাবলেট দ্বৈত ডোজ তৈরি করতে পারে।',
            genericAlt: 'পরামর্শ: চিকিৎসকের সাথে নিশ্চিত হয়ে বাড়তি ট্যাবলেট বাদ দিন বা একক প্যারাসিটামল রাখুন',
            prices: { arogga: 2.30, medeasy: 2.40, chaldal: 2.50 }
          }
        ]
      },
      sample2: {
        id: 'sample2',
        title: 'নমুনা ০২ — একাধিক অ্যান্টিবায়োটিক ও অতিরিক্ত ওষুধ সতর্কতা',
        doctorName: 'ডা. রাকিবুল হাসান',
        bmdcNumber: 'A-61904',
        bmdcStatus: 'যাচাইকৃত (BMDC নিবন্ধিত)',
        bmdcValid: true,
        bmdcNote: 'ডাক্তারের BMDC নম্বর নিবন্ধিত রয়েছে, তবে সাধারণ সর্দি-কাশির উপসর্গে একাধিক অ্যান্টিবায়োটিক ও বাড়তি ওষুধ যুক্ত থাকায় পুনর্বিবেচনা জরুরি।',
        alertBadge: 'ANTIBIOTIC & OVER-PRESCRIPTION ALERT',
        alertTitle: 'সতর্কতা: একাধিক অ্যান্টিবায়োটিক ও অতিরিক্ত ওষুধের ঝুঁকি',
        alertText: 'ব্যাকটেরিয়াল সংক্রমণের সুনির্দিষ্ট ল্যাব বা ক্লিনিক্যাল প্রমাণ ছাড়া একাধিক অ্যান্টিবায়োটিক এবং একাধিক সর্দি-কাশির ওষুধ একসাথে ব্যবহার করলে পার্শ্বপ্রতিক্রিয়া ও অ্যান্টিবায়োটিক রেজিস্ট্যান্সের ঝুঁকি বাড়ে। অবিলম্বে সেকেন্ড অপিনিয়ন নিন।',
        medicines: [
          {
            brand: 'Azithro 500mg',
            generic: 'Azithromycin 500mg',
            dosage: 'দিনে ১টি করে ৫ দিন',
            packSizeNote: 'পাতা (৬ ট্যাবলেট) → প্রতি পিস মূল্য',
            qty: 5,
            tag: 'অ্যান্টিবায়োটিক সতর্কতা #১',
            extra: true,
            note: 'ভাইরাল সর্দি-কাশিতে অপ্রয়োজনীয় অ্যান্টিবায়োটিক ব্যবহার এড়িয়ে চলা উচিত।',
            genericAlt: 'জেনেরিক তথ্য: Azithromycin 500mg (শুধুমাত্র চিকিৎসকের সুস্পষ্ট নির্দেশনায়)',
            prices: { arogga: 32.00, medeasy: 33.50, chaldal: 34.00 }
          },
          {
            brand: 'Cefixim 200mg',
            generic: 'Cefixime 200mg',
            dosage: 'সকাল-সন্ধ্যা ১টি করে ৭ দিন',
            packSizeNote: 'পাতা (১০ ক্যাপসুল) → প্রতি পিস মূল্য',
            qty: 14,
            tag: 'দ্বৈত অ্যান্টিবায়োটিক সতর্কতা #২',
            extra: true,
            note: 'একই সাথে দুটি ভিন্ন অ্যান্টিবায়োটিক যুক্ত করা হয়েছে—সেকেন্ড অপিনিয়ন অত্যন্ত জরুরি।',
            genericAlt: 'জেনেরিক তথ্য: Cefixime 200mg',
            prices: { arogga: 27.50, medeasy: 28.20, chaldal: 29.00 }
          },
          {
            brand: 'Fexo 120mg',
            generic: 'Fexofenadine HCl 120mg',
            dosage: 'রাতে ১টি করে ৭ দিন',
            packSizeNote: 'পাতা (১০ ট্যাবলেট) → প্রতি পিস মূল্য',
            qty: 7,
            tag: 'প্রয়োজনীয় (লক্ষণভিত্তিক)',
            extra: false,
            note: 'হাঁচি ও অ্যালার্জিক সর্দিতে লক্ষণ উপশমে সহায়ক।',
            genericAlt: 'জেনেরিক বিকল্প: Fexofenadine 120mg (প্রতি পিসে সাশ্রয়ী)',
            prices: { arogga: 8.20, medeasy: 8.50, chaldal: 8.40 }
          }
        ]
      },
      sample3: {
        id: 'sample3',
        title: 'নমুনা ০৩ — অযাচাইকৃত রেজিস্ট্রেশন নম্বর সতর্কতা',
        doctorName: 'অস্পষ্ট / অযাচাইকৃত চিকিৎসক তথ্য',
        bmdcNumber: 'UNVERIFIED / MISSING',
        bmdcStatus: 'সতর্কতা: BMDC নম্বর যাচাই করা যায়নি',
        bmdcValid: false,
        bmdcNote: 'প্রেসক্রিপশনে বৈধ BMDC রেজিস্ট্রেশন নম্বর পাওয়া যায়নি বা নম্বরটি অসম্পূর্ণ। ভুয়া বা অননুমোদিত প্রেসক্রিপশন থেকে স্বাস্থ্যঝুঁকি থাকতে পারে।',
        alertBadge: 'UNVERIFIED REGISTRATION ALERT',
        alertTitle: 'উচ্চ সতর্কতা: অযাচাইকৃত রেজিস্ট্রেশন নম্বর — সেকেন্ড অপিনিয়ন আবশ্যক',
        alertText: 'চিকিৎসকের নিবন্ধন নম্বর যাচাই করা সম্ভব হয়নি। এই প্রেসক্রিপশনের ওষুধ কেনার বা সেবনের আগে অনুমোদিত হাসপাতাল বা রেজিস্টার্ড চিকিৎসকের সাথে পরামর্শ করুন।',
        medicines: [
          {
            brand: 'Montair 10mg',
            generic: 'Montelukast Sodium 10mg',
            dosage: 'রাতে ১টি করে ১০ দিন',
            packSizeNote: 'পাতা (১৫ ট্যাবলেট) → প্রতি পিস মূল্য',
            qty: 10,
            tag: 'যাচাই সাপেক্ষ',
            extra: false,
            note: 'শ্বাসতন্ত্রের লক্ষণে ব্যবহৃত হলেও রেজিস্টার্ড চিকিৎসকের অনুমোদন প্রয়োজন।',
            genericAlt: 'জেনেরিক বিকল্প: Montelukast 10mg',
            prices: { arogga: 14.50, medeasy: 15.00, chaldal: 14.80 }
          },
          {
            brand: 'Napa 500mg',
            generic: 'Paracetamol 500mg',
            dosage: 'জ্বর থাকলে ১টি করে',
            packSizeNote: 'বক্স (৫০০ পিস) / পাতা (২০ পিস) → প্রতি পিস মূল্য',
            qty: 10,
            tag: 'প্রাথমিক উপসর্গ',
            extra: false,
            note: 'জ্বরের প্রাথমিক উপশমে সাধারণভাবে ব্যবহৃত।',
            genericAlt: 'জেনেরিক বিকল্প: Paracetamol 500mg',
            prices: { arogga: 0.75, medeasy: 0.80, chaldal: 0.80 }
          }
        ]
      }
    };

