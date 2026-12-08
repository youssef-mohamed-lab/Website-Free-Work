/* ==========================================================================
   script.js — Shared JavaScript for all pages (Vanilla JS, no libraries)

   TABLE OF CONTENTS
   1. CONFIG ............ WhatsApp and telephone number
   2. TRANSLATIONS ...... Arabic / English text (EDIT TEXT HERE)
   3. Language system ... RTL/LTR switching + localStorage
   4. Icons ............. inline SVG icon set
   5. Contact links ..... WhatsApp and telephone links
   6. Header & menu ..... sticky effect, mobile menu, active link
   7. Scroll reveal ..... fade-up animations
   8. Lightbox .......... gallery image viewer
   9. Before/after ...... image comparison slider
   10. Inquiry form ..... validation + WhatsApp message
   11. Start-up
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = {
    phoneIntl: '201099955512',
    phoneDisplay: '+20 109 995 5512'
  };

  /* Pre-filled WhatsApp messages (always Arabic, as the customer talks to an Arabic speaker) */
  const WA_MESSAGES = {
    general: 'السلام عليكم، أرغب في الاستفسار عن خدمات الكهرباء والسباكة.',
    electricity: 'السلام عليكم، أرغب في الاستفسار عن خدمات الكهرباء.',
    plumbing: 'السلام عليكم، أرغب في الاستفسار عن خدمات السباكة.'
  };


  /* ======================================================================
     2. TRANSLATIONS
     Every element with data-i18n="key" gets its text from here.
     Every element with data-i18n-attr="attribute:key" gets that attribute.
     To edit any text on the website, change it here (both languages).
     The Arabic name is intentionally NOT translated and is not in this list.
     ====================================================================== */
  const I18N = {
    /* ----------------------------- ARABIC ----------------------------- */
    ar: {
      'theme.dark': "تفعيل الوضع الليلي",
      'theme.light': "تفعيل الوضع النهاري",
      'rev.badge': "نموذج",
      'detail.title': "من أعمال الكهرباء",
      'detail.panel': "تركيب لوحة الكهرباء",
      'detail.lighting': "الإضاءة بعد التشطيب",
      'detail.plumbing': "تركيب السخان وتوصيلاته",
      'ba.bath': "نفس الحمام أثناء تجهيز المواسير وبعد تركيب الحوض والسخان.",
      'rev.1.name': "مروة",
      'rev.1.area': "القاهرة",
      'rev.1.text': "سألت عن التفاصيل على واتساب، والرد كان واضح. اتفقنا على ميعاد مناسب ليا.",
      'rev.2.name': "أحمد",
      'rev.2.area': "قنا",
      'rev.2.text': "كان عندي سؤال قبل الميعاد وشرحوا لي اللي هيحصل ببساطة. التعامل كان كويس.",
      'photo.profile': "عبدالله محمد عادل يوسف جبريل",
      'photo.electrical-installation-01': "صورة مسائية لعبدالله مع زميل",
      'photo.electrical-lighting-05': "إضاءة السقف المخفية حول غرفة المعيشة",
      'photo.electrical-maintenance-06': "فني يعمل بأدواته داخل تجويف بالحائط",
      'photo.electrical-panel-03': "فني يركّب لوحة كهرباء داخل الحائط",
      'photo.electrical-project-01': "تجهيز مسار للكابلات في حائط من الطوب",
      'photo.electrical-project-02': "فني بجوار لوحة توزيع مفتوحة",
      'photo.electrical-project-03': "تجهيزات الكهرباء داخل غرفة قبل التشطيب",
      'photo.electrical-project-04': "إضاءة محيطية في سقف غرفة معيشة",
      'photo.electrical-project-05': "فني يشير إلى لوحة بجوار مفاتيح الحائط",
      'photo.electrical-project-06': "تجهيز مسار داخل الحائط",
      'photo.electrical-switches-04': "فني بجوار حائط تلفزيون وإضاءة سقف مخفية",
      'photo.electrical-wiring-02': "فني يعرض توصيلات الأسلاك داخل الحائط",
      'photo.plumbing-after-01': "الحمام بعد تركيب الحوض والسخان",
      'photo.plumbing-before-01': "الحمام أثناء تجهيز الحوائط والمواسير",
      'photo.plumbing-drainage-02': "تجهيز المواسير أسفل حائط الحمام",
      'photo.plumbing-fixtures-04': "فني داخل حمام أثناء تجهيز التمديدات",
      'photo.plumbing-bathroom-kitchen-03': "توصيلات المياه وإطار صندوق الطرد داخل الحائط",
      'photo.plumbing-heater-05': "سخان مياه وتوصيلاته في الحائط",
      'photo.plumbing-installation-01': "فني عند مدخل غرفة أثناء العمل",
      'photo.plumbing-leak-repair-06': "فني يعمل على وصلة مياه قرب الأرضية",
      'photo.plumbing-project-01': "شبكة مواسير مياه خضراء مثبتة في حائط من الطوب",
      'photo.plumbing-project-02': "تركيب ماسورة صرف خارجية",
      'photo.plumbing-project-03': "فني في حمام أثناء تركيب الأدوات الصحية",
      'photo.plumbing-project-04': "توصيل المواسير بجوار حوض الحمام",
      'photo.plumbing-project-05': "سخان مياه مثبت أعلى التوصيلات",
      'photo.plumbing-project-06': "تجهيز أرضية الحمام قبل تركيب الأدوات الصحية",
      'meta.index.title': "عبدالله محمد عادل يوسف جبريل | كهرباء وسباكة في القاهرة وقنا ونجع حمادي",
      'meta.index.desc': "فني كهرباء وسباكة بخبرة عملية تزيد عن 10 سنوات. خدمات الكهرباء والسباكة في القاهرة وقنا ونجع حمادي. تواصل عبر واتساب.",
      'meta.about.title': "نبذة عني | عبدالله محمد عادل يوسف جبريل",
      'meta.about.desc': "تعرّف على خبرة ومؤهلات ومناطق عمل فني الكهرباء والسباكة عبدالله محمد عادل يوسف جبريل.",
      'meta.elec.title': "أعمال الكهرباء | عبدالله محمد عادل يوسف جبريل",
      'meta.elec.desc': "خدمات الكهرباء: تأسيس وتمديدات ولوحات توزيع ومفاتيح وإضاءة وصيانة وكشف أعطال في القاهرة وقنا ونجع حمادي.",
      'meta.plumb.title': "أعمال السباكة | عبدالله محمد عادل يوسف جبريل",
      'meta.plumb.desc': "خدمات السباكة: شبكات مياه وصرف وتجهيز الحمامات والمطابخ وتركيب الأدوات الصحية والسخانات وإصلاح التسريبات.",

      'a11y.skip': "تخطي إلى المحتوى",
      'brand.role': "كهرباء وسباكة",
      'nav.home': "الرئيسية",
      'nav.about': "نبذة عني",
      'nav.contact': "تواصل معي",
      'nav.menu': "القائمة",
      'nav.main': "التنقل الرئيسي",
      'lang.switch': "التبديل إلى اللغة الإنجليزية",

      'hero.eyebrow': "فني كهرباء وسباكة",
      'hero.badge': "أكثر من 10 سنوات من الخبرة",
      'hero.title': "الخبرة والإتقان في أعمال الكهرباء والسباكة",
      'hero.desc': "خدمات كهرباء وسباكة بخبرة عملية تزيد عن 10 سنوات، بتنفيذ منظم واهتمام بالتفاصيل في القاهرة وقنا ونجع حمادي.",
      'hero.cta.wa': "تواصل عبر واتساب",
      'hero.cta.services': "استكشف الخدمات",

      'services.eyebrow': "خدماتي",
      'services.title': "اختر الخدمة التي تحتاجها",
      'services.sub': "تفاصيل كل خدمة ومعرض الأعمال وطريقة التواصل في صفحتها الخاصة.",
      'elec.card.title': "أعمال الكهرباء",
      'elec.card.desc': "تأسيس وتمديد وصيانة وإصلاح أعطال الكهرباء للمنازل والمحلات، بتنفيذ منظم واهتمام بالتفاصيل.",
      'elec.card.link': "استكشف أعمال الكهرباء",
      'plumb.card.title': "أعمال السباكة",
      'plumb.card.desc': "تأسيس شبكات المياه والصرف، وتركيب الأدوات الصحية والسخانات، وإصلاح التسريبات والصيانة.",
      'plumb.card.link': "استكشف أعمال السباكة",

      'aboutp.eyebrow': "من أنا",
      'aboutp.title': "خبرة عملية وتعامل واضح",
      'aboutp.text': "أعمل في مجال الكهرباء والسباكة بخبرة عملية متنوعة تزيد عن 10 سنوات، وأحرص على تنفيذ كل عمل بعناية واحترام لوقت العميل.",
      'aboutp.btn': "اقرأ المزيد عني",

      'contactp.eyebrow': "تواصل",
      'contactp.title': "هل لديك عمل كهرباء أو سباكة؟",
      'contactp.text': "تواصل معي مباشرة لمناقشة احتياجك وطلب الخدمة.",
      'contact.call': "اتصل بي",
      'contact.wa': "راسلني على واتساب",
      'contact.coverage': "مناطق الخدمة",
      'loc.cairo': "القاهرة",
      'loc.qena': "قنا",
      'loc.nag': "نجع حمادي",

      'footer.desc': "فني كهرباء وسباكة بخبرة عملية تزيد عن 10 سنوات، يخدم القاهرة وقنا ونجع حمادي.",
      'footer.links': "روابط سريعة",
      'footer.services': "الخدمات",
      'footer.contact': "تواصل معي",
      'footer.rights': "جميع الحقوق محفوظة.",

      /* About page */
      'about.hero.title': "نبذة عني",
      'about.hero.sub': "تعرّف على خبرتي ومؤهلاتي ومناطق عملي.",
      'about.bio.title': "السيرة المهنية",
      'about.bio.p1': "أعمل فني كهرباء وسباكة، ولدي خبرة عملية متنوعة تزيد عن 10 سنوات في تنفيذ أعمال الكهرباء والسباكة وصيانتها.",
      'about.bio.p2': "إلى جانب خبرتي العملية، أحمل مؤهلات دراسية وشهادة ICDL، وأحرص على التعامل بوضوح واحترام مع كل عميل.",
      'about.edu.title': "المؤهلات الدراسية",
      'edu.1.t': "بكالوريوس في اللغة العربية",
      'edu.1.o': "جامعة الأزهر",
      'edu.2.t': "دبلوم تربوي",
      'edu.2.o': "جامعة جنوب الوادي",
      'edu.3.t': "شهادة ICDL",
      'edu.3.o': "الرخصة الدولية لقيادة الحاسب",
      'edu.note': "المؤهلات الدراسية أعلاه عامة وأكاديمية، أما خبرتي في الكهرباء والسباكة فهي خبرة عملية مكتسبة من العمل الميداني.",
      'about.exp.title': "الخبرة العملية",
      'exp.1': "أكثر من 10 سنوات من الخبرة المهنية المتنوعة",
      'exp.2': "خبرة عملية في خدمات الكهرباء",
      'exp.3': "خبرة عملية في خدمات السباكة",
      'about.val.title': "قيمي المهنية",
      'val.1.t': "الأمانة والوضوح",
      'val.1.d': "وضوح في التعامل وصدق في وصف العمل المطلوب.",
      'val.2.t': "الدقة في التنفيذ",
      'val.2.d': "اهتمام بالتفاصيل لضمان عمل منظم ومتقن.",
      'val.3.t': "النظافة والترتيب",
      'val.3.d': "تنفيذ مرتب وترك مكان العمل نظيفًا قدر الإمكان.",
      'val.4.t': "السلامة أولًا",
      'val.4.d': "الالتزام بإجراءات الأمان في أعمال الكهرباء والسباكة.",
      'about.loc.title': "مناطق الخدمة",
      'loc.cairo.full': "القاهرة، مصر",
      'loc.qena.full': "قنا، مصر",
      'loc.nag.full': "نجع حمادي، قنا، مصر",
      'about.cta.title': "هل تحتاج إلى خدمة كهرباء أو سباكة؟",
      'about.cta.text': "تواصل معي لمناقشة احتياجك وطلب الخدمة.",

      /* Shared service-page text */
      'btn.inquiry': "استفسر عبر واتساب",
      'btn.call': "اتصل الآن",
      'ba.title': "قبل وبعد",
      'ba.sub': "حرّك المؤشر لمقارنة الحالة قبل التنفيذ وبعده.",
      'ba.before': "قبل",
      'ba.after': "بعد",
      'ba.aria': "شريط مقارنة بين الصورة قبل التنفيذ وبعده",
      'ba.alt.before': "الحالة قبل تنفيذ العمل",
      'ba.alt.after': "الحالة بعد الانتهاء من العمل",
      'rev.title': "آراء العملاء",
      'form.title': "اطلب الخدمة عبر واتساب",
      'form.name': "الاسم",
      'form.phone': "رقم الهاتف",
      'form.service': "نوع الخدمة",
      'form.service.ph': "اختر نوع الخدمة",
      'form.service.elec': "كهرباء",
      'form.service.plumb': "سباكة",
      'form.location': "الموقع",
      'form.details': "وصف المشكلة",
      'ph.name': "اسمك الكامل",
      'ph.phone': "مثال: 01012345678",
      'ph.location': "مثال: مدينة نصر، القاهرة",
      'ph.details': "اشرح المشكلة أو العمل المطلوب",
      'form.submit': "إرسال عبر واتساب",
      'form.privacy': "لا تُحفظ بياناتك على الموقع، وتُرسل مباشرة إلى واتساب.",
      'form.success': "تم تجهيز رسالتك. إذا لم يفتح واتساب تلقائيًا فاستخدم هذا الرابط:",
      'form.fallback': "افتح واتساب",
      'err.name': "من فضلك اكتب اسمك (3 أحرف على الأقل).",
      'err.phone': "من فضلك اكتب رقم هاتف صحيح.",
      'err.service': "من فضلك اختر نوع الخدمة.",
      'err.location': "من فضلك اكتب موقعك.",
      'err.details': "من فضلك صف المشكلة (10 أحرف على الأقل).",
      'lb.dialog': "عارض الصور",
      'lb.close': "إغلاق",
      'lb.prev': "الصورة السابقة",
      'lb.next': "الصورة التالية",

      /* Electricity page */
      'elec.hero.text': "تأسيس وتمديد وصيانة وإصلاح أعطال الكهرباء للمنازل والمحلات، مع الاهتمام بالتفاصيل واتباع أساليب التنفيذ السليمة.",
      'elec.cat.title': "خدمات الكهرباء",
      'elec.cat.sub': "الأعمال التي أنفذها في مجال الكهرباء.",
      'elec.c1.t': "تأسيس وتركيبات الكهرباء",
      'elec.c1.d': "تأسيس الكهرباء للوحدات السكنية والتجارية وتجهيز التركيبات اللازمة قبل التشطيب.",
      'elec.c2.t': "تمديد الأسلاك والكابلات",
      'elec.c2.d': "تمرير وتوزيع الأسلاك والكابلات بترتيب ومسارات واضحة.",
      'elec.c3.t': "لوحات التوزيع والقواطع",
      'elec.c3.d': "تركيب وتنظيم لوحات التوزيع والقواطع الكهربائية.",
      'elec.c4.t': "المفاتيح والبرايز",
      'elec.c4.d': "تركيب وتبديل المفاتيح ومقابس الكهرباء.",
      'elec.c5.t': "الإضاءة الداخلية والخارجية",
      'elec.c5.d': "تركيب وصيانة وحدات الإضاءة للأماكن الداخلية والخارجية.",
      'elec.c6.t': "الصيانة وكشف الأعطال",
      'elec.c6.d': "فحص الأعطال الكهربائية وإصلاحها وإجراء أعمال الصيانة.",
      'elec.gal.title': "معرض أعمال الكهرباء",
      'elec.gal.sub': "اضغط على أي صورة لعرضها بحجم أكبر.",
      'elec.gal.1': "مشروع تأسيس كهرباء",
      'elec.gal.2': "تنظيم لوحة توزيع",
      'elec.gal.3': "تمديد كابلات",
      'elec.gal.4': "تركيب إضاءة",
      'elec.gal.5': "تركيب مفاتيح وبرايز",
      'elec.gal.6': "صيانة وإصلاح",
      'elec.ba.1.t': "تنظيم لوحة التوزيع",
      'elec.ba.1.d': "مثال: مقارنة بين لوحة التوزيع قبل التنظيم وبعد تبديل القواطع وترتيب الأسلاك.",
      'elec.ba.2.t': "تجديد نقاط الإضاءة",
      'elec.ba.2.d': "مثال: مقارنة بين الحالة القديمة والحالة بعد تركيب نقاط إضاءة جديدة.",
      'elec.form.sub': "اكتب تفاصيل العمل الكهربائي المطلوب وسيفتح واتساب برسالة جاهزة.",
      'cross.toPlumb.title': "تحتاج أيضًا إلى أعمال السباكة؟",
      'cross.toPlumb.text': "تعرّف على خدمات السباكة المتاحة وشاهد معرض الأعمال.",

      /* Plumbing page */
      'plumb.hero.text': "تأسيس شبكات المياه والصرف وتجهيز الحمامات والمطابخ وتركيب الأدوات الصحية والسخانات وإصلاح التسريبات.",
      'plumb.cat.title': "خدمات السباكة",
      'plumb.cat.sub': "الأعمال التي أنفذها في مجال السباكة.",
      'plumb.c1.t': "تأسيس شبكات المياه",
      'plumb.c1.d': "تمديد وتأسيس خطوط مياه الشرب في الوحدات السكنية والتجارية.",
      'plumb.c2.t': "أنظمة الصرف",
      'plumb.c2.d': "تأسيس وتمديد خطوط الصرف وتسليكها وصيانتها.",
      'plumb.c3.t': "سباكة الحمامات والمطابخ",
      'plumb.c3.d': "تجهيز نقاط المياه والصرف للحمامات والمطابخ.",
      'plumb.c4.t': "تركيب الأدوات الصحية",
      'plumb.c4.d': "تركيب الأحواض والمراحيض والخلاطات وباقي الأدوات الصحية.",
      'plumb.c5.t': "تركيب السخانات",
      'plumb.c5.d': "تركيب وتوصيل سخانات المياه وصيانتها.",
      'plumb.c6.t': "الصيانة وإصلاح التسريبات",
      'plumb.c6.d': "كشف التسريبات وإصلاحها وإجراء أعمال الصيانة.",
      'plumb.gal.title': "معرض أعمال السباكة",
      'plumb.gal.sub': "اضغط على أي صورة لعرضها بحجم أكبر.",
      'plumb.gal.1': "تأسيس شبكة مياه",
      'plumb.gal.2': "تمديد خطوط الصرف",
      'plumb.gal.3': "تجهيز حمام",
      'plumb.gal.4': "تركيب أدوات صحية",
      'plumb.gal.5': "تركيب سخان",
      'plumb.gal.6': "إصلاح تسريب",
      'plumb.ba.1.t': "تجهيز حمام",
      'plumb.ba.1.d': "مثال: مقارنة بين الحمام قبل تجهيز السباكة وبعد تركيب الأدوات الصحية.",
      'plumb.ba.2.t': "إصلاح التسريبات",
      'plumb.ba.2.d': "مثال: مقارنة بين الحالة قبل إصلاح التسريب وبعد الانتهاء منه.",
      'plumb.form.sub': "اكتب تفاصيل عمل السباكة المطلوب وسيفتح واتساب برسالة جاهزة.",
      'cross.toElec.title': "تحتاج أيضًا إلى أعمال الكهرباء؟",
      'cross.toElec.text': "تعرّف على خدمات الكهرباء المتاحة وشاهد معرض الأعمال."
    },

    /* ----------------------------- ENGLISH ---------------------------- */
    en: {
      'theme.dark': "Switch to dark mode",
      'theme.light': "Switch to light mode",
      'rev.badge': "Sample",
      'detail.title': "Electrical work in detail",
      'detail.panel': "Fitting an electrical panel",
      'detail.lighting': "Lighting after finishing",
      'detail.plumbing': "Water heater and pipe connections",
      'ba.bath': "The same bathroom during pipework and after the basin and water heater were fitted.",
      'rev.1.name': "Marwa",
      'rev.1.area': "Cairo",
      'rev.1.text': "I asked for details on WhatsApp and got a clear reply. We agreed on a time that suited me.",
      'rev.2.name': "Ahmed",
      'rev.2.area': "Qena",
      'rev.2.text': "I had a question before the appointment and they explained what to expect. They were easy to deal with.",
      'photo.profile': "Abdullah Mohamed Adel Youssef Gebril",
      'photo.electrical-installation-01': "Abdullah with a colleague outdoors in the evening",
      'photo.electrical-lighting-05': "Recessed ceiling lighting around a living room",
      'photo.electrical-maintenance-06': "Technician working with tools in a wall recess",
      'photo.electrical-panel-03': "Technician fitting a recessed electrical panel",
      'photo.electrical-project-01': "Preparing a route for cables in a brick wall",
      'photo.electrical-project-02': "Technician beside an open distribution board",
      'photo.electrical-project-03': "Electrical work in a room before finishing",
      'photo.electrical-project-04': "Perimeter ceiling lighting in a living room",
      'photo.electrical-project-05': "Technician pointing to a wall panel beside switches",
      'photo.electrical-project-06': "Preparing a route in an interior wall",
      'photo.electrical-switches-04': "Technician beside a TV wall and recessed ceiling lights",
      'photo.electrical-wiring-02': "Technician showing wiring inside a wall",
      'photo.plumbing-after-01': "The bathroom after the basin and water heater were fitted",
      'photo.plumbing-before-01': "The bathroom during wall preparation and pipework",
      'photo.plumbing-drainage-02': "Preparing pipework along the bottom of a bathroom wall",
      'photo.plumbing-fixtures-04': "Technician in a bathroom during preparation work",
      'photo.plumbing-bathroom-kitchen-03': "Water lines and a concealed cistern frame",
      'photo.plumbing-heater-05': "Wall-mounted water heater and connections",
      'photo.plumbing-installation-01': "Technician in a doorway during a job",
      'photo.plumbing-leak-repair-06': "Technician working on a water connection near the floor",
      'photo.plumbing-project-01': "Green water lines fixed to a brick wall",
      'photo.plumbing-project-02': "Fitting an exterior drainpipe",
      'photo.plumbing-project-03': "Technician fitting bathroom fixtures",
      'photo.plumbing-project-04': "Connecting pipework beside a bathroom basin",
      'photo.plumbing-project-05': "Water heater mounted above its connections",
      'photo.plumbing-project-06': "Preparing a bathroom floor before fitting fixtures",
      'meta.index.title': "Electrician & Plumber in Cairo, Qena & Nag Hammadi | عبدالله محمد عادل يوسف جبريل",
      'meta.index.desc': "Electrician and plumber with over 10 years of hands-on experience. Electrical and plumbing services in Cairo, Qena and Nag Hammadi. Contact on WhatsApp.",
      'meta.about.title': "About | عبدالله محمد عادل يوسف جبريل",
      'meta.about.desc': "Learn about the experience, qualifications and service areas of electrician and plumber عبدالله محمد عادل يوسف جبريل.",
      'meta.elec.title': "Electrical Works | عبدالله محمد عادل يوسف جبريل",
      'meta.elec.desc': "Electrical services: installations, wiring, distribution boards, switches, lighting, maintenance and troubleshooting in Cairo, Qena and Nag Hammadi.",
      'meta.plumb.title': "Plumbing Works | عبدالله محمد عادل يوسف جبريل",
      'meta.plumb.desc': "Plumbing services: water supply, drainage, bathroom and kitchen plumbing, sanitary fixtures, water heaters and leak repairs.",

      'a11y.skip': "Skip to content",
      'brand.role': "Electrical & Plumbing",
      'nav.home': "Home",
      'nav.about': "About",
      'nav.contact': "Contact",
      'nav.menu': "Menu",
      'nav.main': "Main navigation",
      'lang.switch': "Switch to Arabic",

      'hero.eyebrow': "Electrician & Plumber",
      'hero.badge': "10+ years of experience",
      'hero.title': "Expertise and Precision in Electrical and Plumbing Work",
      'hero.desc': "Electrical and plumbing services backed by more than 10 years of hands-on experience, carried out neatly and with attention to detail in Cairo, Qena and Nag Hammadi.",
      'hero.cta.wa': "Chat on WhatsApp",
      'hero.cta.services': "Explore services",

      'services.eyebrow': "My services",
      'services.title': "Choose the service you need",
      'services.sub': "Details, project gallery and contact options are on each service page.",
      'elec.card.title': "Electrical Works",
      'elec.card.desc': "Installation, wiring, maintenance and troubleshooting for homes and shops, carried out neatly and with attention to detail.",
      'elec.card.link': "Explore electrical works",
      'plumb.card.title': "Plumbing Works",
      'plumb.card.desc': "Water supply and drainage installations, sanitary fixtures and water heaters, leak repairs and maintenance.",
      'plumb.card.link': "Explore plumbing works",

      'aboutp.eyebrow': "About me",
      'aboutp.title': "Hands-on experience, clear dealings",
      'aboutp.text': "I work in electrical and plumbing services with more than 10 years of diverse hands-on experience, and I take care to do every job properly and respect my clients' time.",
      'aboutp.btn': "Read more about me",

      'contactp.eyebrow': "Contact",
      'contactp.title': "Have an electrical or plumbing job?",
      'contactp.text': "Contact me directly to discuss what you need and request the service.",
      'contact.call': "Call me",
      'contact.wa': "Message me on WhatsApp",
      'contact.coverage': "Service areas",
      'loc.cairo': "Cairo",
      'loc.qena': "Qena",
      'loc.nag': "Nag Hammadi",

      'footer.desc': "Electrician and plumber with over 10 years of hands-on experience, serving Cairo, Qena and Nag Hammadi.",
      'footer.links': "Quick links",
      'footer.services': "Services",
      'footer.contact': "Contact me",
      'footer.rights': "All rights reserved.",

      'about.hero.title': "About me",
      'about.hero.sub': "Get to know my experience, qualifications and service areas.",
      'about.bio.title': "Professional profile",
      'about.bio.p1': "I work as an electrician and plumber with more than 10 years of diverse hands-on experience in carrying out and maintaining electrical and plumbing work.",
      'about.bio.p2': "Alongside my practical experience, I hold academic qualifications and an ICDL certificate, and I aim to deal with every client clearly and respectfully.",
      'about.edu.title': "Education & qualifications",
      'edu.1.t': "Bachelor's degree in Arabic Language",
      'edu.1.o': "Al-Azhar University",
      'edu.2.t': "Educational Diploma",
      'edu.2.o': "South Valley University",
      'edu.3.t': "ICDL Certificate",
      'edu.3.o': "International Computer Driving Licence",
      'edu.note': "The qualifications above are general academic ones. My electrical and plumbing skills come from hands-on field experience.",
      'about.exp.title': "Professional experience",
      'exp.1': "More than 10 years of diverse professional experience",
      'exp.2': "Hands-on experience in electrical services",
      'exp.3': "Hands-on experience in plumbing services",
      'about.val.title': "Professional values",
      'val.1.t': "Honesty and clarity",
      'val.1.d': "Clear dealings and an honest description of the work needed.",
      'val.2.t': "Precision",
      'val.2.d': "Attention to detail for neat and well-finished work.",
      'val.3.t': "Cleanliness and order",
      'val.3.d': "Tidy execution, leaving the workplace as clean as possible.",
      'val.4.t': "Safety first",
      'val.4.d': "Following safety practices in electrical and plumbing work.",
      'about.loc.title': "Service areas",
      'loc.cairo.full': "Cairo, Egypt",
      'loc.qena.full': "Qena, Egypt",
      'loc.nag.full': "Nag Hammadi, Qena, Egypt",
      'about.cta.title': "Need an electrical or plumbing service?",
      'about.cta.text': "Get in touch to discuss what you need and request the service.",

      'btn.inquiry': "Inquire on WhatsApp",
      'btn.call': "Call now",
      'ba.title': "Before & After",
      'ba.sub': "Drag the handle to compare the work before and after.",
      'ba.before': "Before",
      'ba.after': "After",
      'ba.aria': "Comparison slider between the before and after images",
      'ba.alt.before': "The area before the work",
      'ba.alt.after': "The area after the work was completed",
      'rev.title': "Client reviews",
      'form.title': "Request a service on WhatsApp",
      'form.name': "Name",
      'form.phone': "Phone number",
      'form.service': "Service type",
      'form.service.ph': "Choose a service",
      'form.service.elec': "Electricity",
      'form.service.plumb': "Plumbing",
      'form.location': "Location",
      'form.details': "Problem description",
      'ph.name': "Your full name",
      'ph.phone': "e.g. 01012345678",
      'ph.location': "e.g. Nasr City, Cairo",
      'ph.details': "Describe the problem or the work you need",
      'form.submit': "Send via WhatsApp",
      'form.privacy': "Your details are not stored on this site; they go straight to WhatsApp.",
      'form.success': "Your message is ready. If WhatsApp does not open automatically, use this link:",
      'form.fallback': "Open WhatsApp",
      'err.name': "Please enter your name (at least 3 characters).",
      'err.phone': "Please enter a valid phone number.",
      'err.service': "Please choose a service type.",
      'err.location': "Please enter your location.",
      'err.details': "Please describe the problem (at least 10 characters).",
      'lb.dialog': "Image viewer",
      'lb.close': "Close",
      'lb.prev': "Previous image",
      'lb.next': "Next image",

      'elec.hero.text': "Installation, wiring, maintenance and troubleshooting for homes and shops, with attention to detail and sound working practices.",
      'elec.cat.title': "Electrical services",
      'elec.cat.sub': "The electrical work I carry out.",
      'elec.c1.t': "Electrical installations",
      'elec.c1.d': "Electrical first-fix for homes and commercial units, preparing the installations needed before finishing.",
      'elec.c2.t': "Wiring and cable routing",
      'elec.c2.d': "Running and distributing wires and cables along tidy, clear routes.",
      'elec.c3.t': "Distribution boards and breakers",
      'elec.c3.d': "Installing and organizing distribution boards and circuit breakers.",
      'elec.c4.t': "Switches and sockets",
      'elec.c4.d': "Installing and replacing switches and electrical sockets.",
      'elec.c5.t': "Indoor and outdoor lighting",
      'elec.c5.d': "Installing and maintaining lighting for indoor and outdoor spaces.",
      'elec.c6.t': "Maintenance and troubleshooting",
      'elec.c6.d': "Diagnosing electrical faults, repairing them and carrying out maintenance.",
      'elec.gal.title': "Electrical projects gallery",
      'elec.gal.sub': "Tap any image to view it larger.",
      'elec.gal.1': "Electrical installation project",
      'elec.gal.2': "Distribution board tidy-up",
      'elec.gal.3': "Cable routing",
      'elec.gal.4': "Lighting installation",
      'elec.gal.5': "Switches and sockets",
      'elec.gal.6': "Maintenance and repair",
      'elec.ba.1.t': "Distribution board tidy-up",
      'elec.ba.1.d': "Example: a board before organizing, and after replacing breakers and tidying the wiring.",
      'elec.ba.2.t': "Lighting points renewal",
      'elec.ba.2.d': "Example: the old condition compared with new lighting points once installed.",
      'elec.form.sub': "Describe the electrical work you need and WhatsApp will open with a ready-made message.",
      'cross.toPlumb.title': "Need plumbing work as well?",
      'cross.toPlumb.text': "See the plumbing services available and browse the project gallery.",

      'plumb.hero.text': "Water supply and drainage installations, bathroom and kitchen plumbing, sanitary fixtures, water heaters and leak repairs.",
      'plumb.cat.title': "Plumbing services",
      'plumb.cat.sub': "The plumbing work I carry out.",
      'plumb.c1.t': "Water supply installations",
      'plumb.c1.d': "Running and installing drinking-water lines in homes and commercial units.",
      'plumb.c2.t': "Drainage systems",
      'plumb.c2.d': "Installing drainage lines, clearing blockages and maintaining them.",
      'plumb.c3.t': "Bathroom and kitchen plumbing",
      'plumb.c3.d': "Preparing water and drainage points for bathrooms and kitchens.",
      'plumb.c4.t': "Sanitary fixtures installation",
      'plumb.c4.d': "Installing basins, toilets, mixers and other sanitary fixtures.",
      'plumb.c5.t': "Water heaters installation",
      'plumb.c5.d': "Installing, connecting and maintaining water heaters.",
      'plumb.c6.t': "Maintenance and leak repairs",
      'plumb.c6.d': "Locating and repairing leaks and carrying out maintenance.",
      'plumb.gal.title': "Plumbing projects gallery",
      'plumb.gal.sub': "Tap any image to view it larger.",
      'plumb.gal.1': "Water supply installation",
      'plumb.gal.2': "Drainage lines",
      'plumb.gal.3': "Bathroom plumbing",
      'plumb.gal.4': "Sanitary fixtures installation",
      'plumb.gal.5': "Water heater installation",
      'plumb.gal.6': "Leak repair",
      'plumb.ba.1.t': "Bathroom plumbing",
      'plumb.ba.1.d': "Example: a bathroom before the plumbing was prepared, and after the fixtures were installed.",
      'plumb.ba.2.t': "Leak repair",
      'plumb.ba.2.d': "Example: the condition before the leak was repaired, and after the work was completed.",
      'plumb.form.sub': "Describe the plumbing work you need and WhatsApp will open with a ready-made message.",
      'cross.toElec.title': "Need electrical work as well?",
      'cross.toElec.text': "See the electrical services available and browse the project gallery."
    }
  };


  /* ======================================================================
     3. LANGUAGE SYSTEM
     ====================================================================== */
  const LANG_KEY = 'site-lang';
  const root = document.documentElement;

  function getStoredLang() {
    try {
      const v = localStorage.getItem(LANG_KEY);
      return v === 'en' || v === 'ar' ? v : 'ar';   // Arabic is the default
    } catch (e) { return 'ar'; }
  }

  let currentLang = getStoredLang();

  /* Runs immediately (script is in <head>) so the page never flashes the wrong direction */
  function setDirection(lang) {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
  root.classList.add('js');
  setDirection(currentLang);

  /* Translate helper with Arabic fallback */
  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ar[key] || key;
  }

  /* Apply all translations to the page */
  function translatePage() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.dataset.i18nAttr.split(';').forEach(function (pair) {
        const i = pair.indexOf(':');
        if (i < 1) return;
        el.setAttribute(pair.slice(0, i).trim(), t(pair.slice(i + 1).trim()));
      });
    });
    const left = document.querySelector('.lb-left');
    const right = document.querySelector('.lb-right');
    if (left && right) {
      left.setAttribute('aria-label', t(root.dir === 'rtl' ? 'lb.next' : 'lb.prev'));
      right.setAttribute('aria-label', t(root.dir === 'rtl' ? 'lb.prev' : 'lb.next'));
    }
    updateLangButton();
    updateThemeButton();
  }

  function updateLangButton() {
    const btn = document.getElementById('lang-toggle');
    if (!btn) return;
    const label = btn.querySelector('.lang-label');
    // The button shows the language you can switch TO
    label.textContent = currentLang === 'ar' ? 'English' : 'العربية';
    label.lang = currentLang === 'ar' ? 'en' : 'ar';
    btn.setAttribute('aria-label', t('lang.switch'));
  }

  function updateThemeButton() {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const key = root.dataset.theme === 'dark' ? 'theme.light' : 'theme.dark';
    button.setAttribute('aria-label', t(key));
    button.title = t(key);
  }

  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    setDirection(currentLang);
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) { /* storage blocked: ignore */ }
    translatePage();
  }

  function initLanguage() {
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        setLanguage(currentLang === 'ar' ? 'en' : 'ar');
      });
    }
    // Keep several open tabs in sync
    window.addEventListener('storage', function (e) {
      if (e.key === LANG_KEY) { currentLang = getStoredLang(); setDirection(currentLang); translatePage(); }
    });
  }


  /* ======================================================================
     4. ICONS — <i data-icon="name"></i> is replaced with an inline SVG
     ====================================================================== */
  const ICONS = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    whatsapp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    drop: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    chevL: '<polyline points="15 18 9 12 15 6"/>',
    chevR: '<polyline points="9 18 15 12 9 6"/>',
    grad: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    zoom: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
    quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2H4c-1.25 0-2 .76-2 2v6c0 1.25.76 2 2 2h3c0 3-1 4-4 4z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.76-2-2-2h-4c-1.25 0-2 .76-2 2v6c0 1.25.76 2 2 2h3c0 3-1 4-4 4z"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'
  };

  function injectIcons(scope) {
    (scope || document).querySelectorAll('i[data-icon]').forEach(function (el) {
      const body = ICONS[el.dataset.icon];
      if (!body || el.firstChild) return;
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<svg viewBox="0 0 24 24" focusable="false">' + body + '</svg>';
    });
  }


  /* ======================================================================
     5. CONTACT LINKS (phone and WhatsApp) — all values come from CONFIG
     ====================================================================== */
  function waUrl(message) {
    return 'https://wa.me/' + CONFIG.phoneIntl + '?text=' + encodeURIComponent(message);
  }

  function applyContactConfig() {
    // WhatsApp buttons: <a data-wa="general|electricity|plumbing">
    document.querySelectorAll('[data-wa]').forEach(function (a) {
      a.href = waUrl(WA_MESSAGES[a.dataset.wa] || WA_MESSAGES.general);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
    // Phone links
    document.querySelectorAll('[data-contact="tel"]').forEach(function (a) { a.href = 'tel:+' + CONFIG.phoneIntl; });
    document.querySelectorAll('[data-contact-text="phone"]').forEach(function (el) { el.textContent = CONFIG.phoneDisplay; });
  }


  /* ======================================================================
     6. HEADER: sticky effect, mobile menu, active link
     ====================================================================== */
  function initHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    // Subtle background effect once the page is scrolled
    let ticking = false;
    function update() { header.classList.toggle('scrolled', window.scrollY > 10); ticking = false; }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    // Mobile menu
    const toggle = document.getElementById('nav-toggle');
    const panel = document.getElementById('nav-panel');
    if (toggle && panel) {
      const icon = toggle.querySelector('i[data-icon]');
      function setOpen(open) {
        panel.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        icon.innerHTML = '<svg viewBox="0 0 24 24" focusable="false">' + ICONS[open ? 'close' : 'menu'] + '</svg>';
      }
      toggle.addEventListener('click', function () { setOpen(!panel.classList.contains('open')); });
      // Close when a link is chosen, Escape is pressed, or the user clicks outside
      panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
      document.addEventListener('click', function (e) {
        if (panel.classList.contains('open') && !e.composedPath().includes(header)) setOpen(false);
      });
      window.addEventListener('resize', function () { if (window.innerWidth >= 900) setOpen(false); });
    }

    // Active navigation link (works with "about.html" and with clean URLs like "/about")
    const file = location.pathname.split('/').pop().replace('.html', '');
    const page = file === '' ? 'index' : file;
    document.querySelectorAll('.main-nav a[data-nav]').forEach(function (a) {
      if (a.dataset.nav === page) a.setAttribute('aria-current', 'page');
    });
  }


  /* ======================================================================
     7. SCROLL REVEAL — elements with class "reveal" fade in when visible
     ====================================================================== */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in-view'); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }


  /* ======================================================================
     8. LIGHTBOX — links with data-lightbox="group-name" open in an overlay
     ====================================================================== */
  function initLightbox() {
    const links = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox]'));
    if (!links.length) return;

    // Build the overlay once
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('data-i18n-attr', 'aria-label:lb.dialog');
    box.innerHTML =
      '<button type="button" class="lb-btn lb-close" data-i18n-attr="aria-label:lb.close"><i data-icon="close"></i></button>' +
      '<button type="button" class="lb-btn lb-left"  data-i18n-attr="aria-label:lb.prev"><i data-icon="chevL"></i></button>' +
      '<figure class="lb-figure"><img class="lb-img" alt=""><figcaption class="lb-cap"></figcaption></figure>' +
      '<button type="button" class="lb-btn lb-right" data-i18n-attr="aria-label:lb.next"><i data-icon="chevR"></i></button>';
    document.body.appendChild(box);
    injectIcons(box);   // labels are translated by translatePage() in init()

    const img = box.querySelector('.lb-img');
    const cap = box.querySelector('.lb-cap');
    const btnClose = box.querySelector('.lb-close');
    const btnLeft = box.querySelector('.lb-left');
    const btnRight = box.querySelector('.lb-right');

    let group = [];
    let index = 0;
    let lastFocus = null;

    // In RTL the "next" image is on the left, so directions are mirrored
    function dirFactor() { return root.dir === 'rtl' ? -1 : 1; }

    function show(i) {
      index = (i + group.length) % group.length;
      const link = group[index];
      const thumb = link.querySelector('img');
      img.src = link.href;
      img.width = Number(thumb.getAttribute('width'));
      img.height = Number(thumb.getAttribute('height'));
      img.alt = thumb ? thumb.alt : '';
      cap.textContent = thumb ? thumb.alt : '';
    }
    function open(link) {
      group = links.filter(function (l) { return l.dataset.lightbox === link.dataset.lightbox; });
      lastFocus = document.activeElement;
      show(group.indexOf(link));
      box.hidden = false;
      document.body.classList.add('no-scroll');
      btnClose.focus();
    }
    function close() {
      box.hidden = true;
      document.body.classList.remove('no-scroll');
      img.removeAttribute('src');
      if (lastFocus) lastFocus.focus();
    }
    function move(step) { show(index + step); }

    links.forEach(function (link) {
      link.addEventListener('click', function (e) { e.preventDefault(); open(link); });
    });
    btnClose.addEventListener('click', close);
    btnLeft.addEventListener('click', function () { move(-dirFactor()); });
    btnRight.addEventListener('click', function () { move(dirFactor()); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });  // click on the dark backdrop

    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') move(-dirFactor());
      else if (e.key === 'ArrowRight') move(dirFactor());
      else if (e.key === 'Tab') {                       // keep keyboard focus inside the dialog
        const f = [btnClose, btnLeft, btnRight];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });

    // Swipe on touch screens
    let startX = null;
    box.addEventListener('touchstart', function (e) { startX = e.changedTouches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) move(dx < 0 ? dirFactor() : -dirFactor());
    }, { passive: true });
  }


  /* ======================================================================
     9. BEFORE / AFTER SLIDER — elements with [data-compare]
     Works with mouse, touch (Pointer Events) and the keyboard.
     ====================================================================== */
  function initCompare() {
    document.querySelectorAll('[data-compare]').forEach(function (el) {
      let dragging = false;

      function setPos(percent) {
        const p = Math.max(0, Math.min(100, percent));
        el.style.setProperty('--pos', p + '%');
        el.setAttribute('aria-valuenow', String(Math.round(p)));
      }
      function fromPointer(e) {
        const r = el.getBoundingClientRect();
        setPos(((e.clientX - r.left) / r.width) * 100);
      }

      el.addEventListener('pointerdown', function (e) {
        dragging = true;
        el.setPointerCapture(e.pointerId);
        fromPointer(e);
      });
      el.addEventListener('pointermove', function (e) { if (dragging) fromPointer(e); });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (name) {
        el.addEventListener(name, function () { dragging = false; });
      });

      el.addEventListener('keydown', function (e) {
        const now = Number(el.getAttribute('aria-valuenow'));
        if (e.key === 'ArrowLeft') { setPos(now - 5); e.preventDefault(); }
        else if (e.key === 'ArrowRight') { setPos(now + 5); e.preventDefault(); }
        else if (e.key === 'Home') { setPos(0); e.preventDefault(); }
        else if (e.key === 'End') { setPos(100); e.preventDefault(); }
      });

      setPos(50);
    });
  }


  /* ======================================================================
     10. INQUIRY FORM — validate, then open WhatsApp with a pre-filled message
     ====================================================================== */
  function initForm() {
    const form = document.querySelector('[data-inquiry-form]');
    if (!form) return;

    // Convert Arabic-Indic digits to Western digits so validation works with any keyboard
    function normalizeDigits(s) {
      return s.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
              .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 1776); });
    }

    // One rule per field: returns true when valid. "err" is the translation key of the message.
    const rules = {
      customerName: { err: 'err.name', test: function (v) { return v.trim().length >= 3; } },
      customerPhone: { err: 'err.phone', test: function (v) { return /^\d{8,15}$/.test(normalizeDigits(v).replace(/[\s\-().+]/g, '')); } },
      serviceType: { err: 'err.service', test: function (v) { return v === 'electricity' || v === 'plumbing'; } },
      location: { err: 'err.location', test: function (v) { return v.trim().length >= 2; } },
      details: { err: 'err.details', test: function (v) { return v.trim().length >= 10; } }
    };

    const status = form.querySelector('.form-status');
    const serviceNames = { electricity: 'كهرباء', plumbing: 'سباكة' };   // always Arabic in the message

    // Pre-select the service on each service page
    if (form.dataset.defaultService) form.elements.serviceType.value = form.dataset.defaultService;

    function field(name) { return form.elements[name]; }

    function showError(name) {
      const input = field(name);
      const msg = document.getElementById('err-' + name);
      msg.dataset.i18n = rules[name].err;       // so the message is re-translated if the language changes
      msg.textContent = t(rules[name].err);
      msg.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', msg.id);
    }
    function clearError(name) {
      const input = field(name);
      const msg = document.getElementById('err-' + name);
      msg.hidden = true;
      msg.textContent = '';
      delete msg.dataset.i18n;
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
    function validate(name) {
      const ok = rules[name].test(field(name).value);
      if (ok) clearError(name); else showError(name);
      return ok;
    }

    // Validate a field when the user leaves it, and re-check while typing once it was flagged
    Object.keys(rules).forEach(function (name) {
      const input = field(name);
      input.addEventListener('blur', function () { if (input.value !== '') validate(name); });
      input.addEventListener('input', function () { if (input.getAttribute('aria-invalid') === 'true') validate(name); });
      input.addEventListener('change', function () { if (input.getAttribute('aria-invalid') === 'true') validate(name); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let firstInvalid = null;
      Object.keys(rules).forEach(function (name) {
        if (!validate(name) && !firstInvalid) firstInvalid = field(name);
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      const message = [
        'السلام عليكم، أرغب في طلب خدمة.',
        '',
        'الاسم: ' + field('customerName').value.trim(),
        'رقم الهاتف: ' + field('customerPhone').value.trim(),
        'نوع الخدمة: ' + serviceNames[field('serviceType').value],
        'الموقع: ' + field('location').value.trim(),
        'وصف المشكلة: ' + field('details').value.trim(),
        '',
        'تم إرسال الطلب من موقعك الإلكتروني.'
      ].join('\n');
      const url = waUrl(message);

      // Open WhatsApp in a new tab (a temporary link is the most reliable way on phones)
      const a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      document.body.appendChild(a); a.click(); a.remove();

      // Show a fallback link in case the browser blocked the new tab
      status.innerHTML = '';
      const text = document.createElement('span');
      text.dataset.i18n = 'form.success';
      const link = document.createElement('a');
      link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.dataset.i18n = 'form.fallback';
      status.appendChild(text); status.appendChild(document.createTextNode(' ')); status.appendChild(link);
      translatePage();
    });
  }


  /* ======================================================================
     11. START-UP
     ====================================================================== */
  function setYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  function init() {
    injectIcons();
    applyContactConfig();
    initLightbox();      // builds the overlay before translations run
    translatePage();
    initLanguage();
    const themeButton = document.getElementById('theme-toggle');
    if (themeButton) {
      themeButton.addEventListener('click', function () {
        const choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
        root.dataset.theme = choice;
        root.style.colorScheme = choice;
        try { localStorage.setItem('site-theme', choice); } catch {}
      });
      new MutationObserver(updateThemeButton).observe(root, {attributes: true, attributeFilter: ['data-theme']});
    }
    initHeader();
    initReveal();
    initCompare();
    initForm();
    setYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
