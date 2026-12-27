import { Lang } from './themes';

export type ProjectCategory = 'all' | 'solar' | 'industrial' | 'residential';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  image?: string;
  featured?: boolean;
  year: string;
  titleAr: string;
  titleEn: string;
  locationAr: string;
  locationEn: string;
  capacityAr: string;
  capacityEn: string;
  durationAr: string;
  durationEn: string;
  summaryAr: string;
  summaryEn: string;
  outcomeAr: string;
  outcomeEn: string;
  specsAr: string[];
  specsEn: string[];
}

export interface ServiceItem {
  number: string;
  id: Exclude<ProjectCategory, 'all'>;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  image: string;
  deliverablesAr: string[];
  deliverablesEn: string[];
}

export const IMAGES = {
  hero: '/src/assets/images/hero_solar_architecture_1798390097256.jpg',
  switchgear: '/src/assets/images/project_industrial_switchgear_1798390098623.jpg',
  residential: '/src/assets/images/project_residential_lighting_1798390098470.jpg',
  solarFarm: '/src/assets/images/project_solar_farm_1798390098161.jpg',
  factory: '/src/assets/images/project_factory_automation_1798390099272.jpg',
  team: '/src/assets/images/about_engineering_team_1798390099555.jpg',
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'residential',
    titleAr: 'التمديدات الكهربائية المنزلية',
    titleEn: 'Residential Electrical Installations',
    descAr:
      'تأسيس وتنفيذ الشبكات الكهربائية للفلل والمجمعات السكنية وفق أعلى معايير السلامة والعزل الحراري مع أنظمة الإضاءة المعمارية واللوحات الذكية.',
    descEn:
      'Full electrical infrastructure for villas and residential complexes engineered for thermal safety, balanced load distribution, recessed architectural lighting, and smart switchboards.',
    image: IMAGES.residential,
    deliverablesAr: [
      'تصميم وتوزيع الأحمال ومخططات التنفيذ المعتمدة',
      'لوحات توزيع رئيسية وفرعية بقواطع حماية تفاضلية',
      'أنظمة تأريض وحماية من الصواعق وتقلبات الجهد',
      'تمديدات الإنارة المخفية وأنظمة التحكم المنزلي الذكي',
    ],
    deliverablesEn: [
      'Load balancing schedules and approved wiring drawings',
      'Main and sub-distribution boards with RCD/RCBO protection',
      'Earthing grids and surge/lightning arrestor protection',
      'Recessed LED lighting wiring and smart home integration',
    ],
  },
  {
    number: '02',
    id: 'industrial',
    titleAr: 'التمديدات الكهربائية الصناعية',
    titleEn: 'Industrial Electrical Engineering',
    descAr:
      'بناء وتجهيز خطوط الطاقة للمصانع والمستودعات والمنشآت التجارية الكبرى، يشمل لوحات التوزيع الرئيسية LV/MV ومسارات الكابلات المعدنية وأنظمة التحويل الآلي.',
    descEn:
      'Turnkey power distribution for factories, logistics hubs, and commercial plants covering LV/MV switchgear, galvanized cable trays, and automatic transfer systems.',
    image: IMAGES.switchgear,
    deliverablesAr: [
      'تجميع وتركيب لوحات MDB و SMDB ومكثفات تحسين معامل القدرة',
      'تمديد مسارات الكابلات الثقيلة Cable Trays والكابلات المدرعة',
      'أنظمة المولدات الاحتياطية ولوحات التحويل التلقائي ATS',
      'فحوصات العزل الحراري والتشغيل واختبارات القبول بالموقع',
    ],
    deliverablesEn: [
      'MDB/SMDB switchgear assembly and power-factor correction banks',
      'Heavy-duty galvanized cable tray routing and armored cabling',
      'Standby generator synchronization and ATS control panels',
      'Thermal imaging audits, insulation testing, and commissioning',
    ],
  },
  {
    number: '03',
    id: 'solar',
    titleAr: 'أنظمة الطاقة الشمسية',
    titleEn: 'Solar Energy Systems',
    descAr:
      'دراسة وتنفيذ محطات الطاقة الشمسية المتصلة بالشبكة والهجينة والمستقلة للأسطح التجارية والمزارع والمنازل، بأعلى كفاءة تحويل وضمان تشغيل طويل الأمد.',
    descEn:
      'Design and installation of grid-tied, hybrid, and off-grid photovoltaic systems for commercial roofs, industrial campuses, and homes with verifiable yield monitoring.',
    image: IMAGES.solarFarm,
    deliverablesAr: [
      'دراسة الإشعاع الشمسي والمحاكاة الهندسية للإنتاج السنوي',
      'تركيب ألواح أحادية البلورة ومثبتات مقاومة للرياح',
      'محولات طاقة هجينة ومنظومات تخزين بطاريات الليثيوم',
      'ربط الشبكة وإجراءات الاعتماد والصيانة الوقائية الدورية',
    ],
    deliverablesEn: [
      'Solar irradiance modeling and annual yield simulations',
      'Monocrystalline panel arrays on wind-rated mounting frames',
      'Hybrid string inverters and lithium battery storage racks',
      'Utility grid interconnection, permitting, and preventive O&M',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aleppo-industrial-solar',
    category: 'solar',
    image: IMAGES.solarFarm,
    featured: true,
    year: '2026',
    titleAr: 'محطة طاقة شمسية لمنطقة صناعية',
    titleEn: 'Industrial Park Solar Array',
    locationAr: 'المدينة الصناعية الشيخ نجار، حلب',
    locationEn: 'Sheikh Najjar Industrial City, Aleppo',
    capacityAr: '4.2 ميجاوات ذروة',
    capacityEn: '4.2 MWp',
    durationAr: '18 أسبوعاً',
    durationEn: '18 Weeks',
    summaryAr:
      'تصميم وتنفيذ محطة ألواح شمسية أرضية بنظام تتبع أحادي المحور لتغذية أربعة خطوط إنتاج متواصلة على مدار النهار.',
    summaryEn:
      'End-to-end engineering and erection of a ground-mounted single-axis solar tracker plant offsetting daytime demand across four continuous production lines.',
    outcomeAr: 'خفض فاتورة الكهرباء بنسبة 64% سنوياً وتوفير 5,400 طن كربون.',
    outcomeEn: '64% annual electricity bill reduction and 5,400 tonnes CO2 avoided.',
    specsAr: [
      '6,800 لوح شمسي ثنائي الوجه عالي الكفاءة',
      '14 محول طاقة مركزي بقدرة 300 كيلووات',
      'منظومة حماية وتأريض مخصصة للبيئات الحارة والمغبرة',
      'ربط مباشر مع لوحة الجهد المتوسط 20 ك.ف',
    ],
    specsEn: [
      '6,800 high-efficiency bifacial photovoltaic modules',
      '14 string inverters rated at 300 kW each',
      'Heavy-duty surge protection and deep earthing grid',
      'Direct tie-in to the 20 kV medium-voltage switchgear',
    ],
  },
  {
    id: 'lv-switchgear-upgrade',
    category: 'industrial',
    image: IMAGES.switchgear,
    year: '2025',
    titleAr: 'تأهيل غرفة توزيع الجهد المنخفض',
    titleEn: 'Main LV Switchgear Modernization',
    locationAr: 'منطقة الليرمون الصناعية، حلب',
    locationEn: 'Al-Layramoun Industrial Area, Aleppo',
    capacityAr: '3,200 أمبير',
    capacityEn: '3,200 A',
    durationAr: '7 أسابيع',
    durationEn: '7 Weeks',
    summaryAr:
      'تبديل كامل للوحة التوزيع الرئيسية مع قضبان نحاسية معزولة وإعادة ترتيب مسارات التغذية دون إيقاف الإنتاج الرئيسي.',
    summaryEn:
      'Complete replacement of legacy distribution panels with insulated copper busbar assemblies and re-terminated feeders executed with zero unscheduled downtime.',
    outcomeAr: 'رفع استقرار الجهد وتقليص الفقد الحراري داخل الغرفة بنسبة 38%.',
    outcomeEn: 'Stabilized bus voltage and cut switchgear thermal losses by 38%.',
    specsAr: [
      'قضبان نحاس إلكتروليتي بقدرة تحمل تيار قصر 65kA',
      'لوحة تحسين معامل قدرة أوتوماتيكية بقدرة 900 kVAR',
      'فصل قياسي لكل الدوائر مع ترقيم مقاوم للحرارة',
      'تسليم كامل بتقرير فحص بالكاميرا الحرارية',
    ],
    specsEn: [
      'Electrolytic copper busbars rated at 65 kA short-circuit withstand',
      'Automatic 900 kVAR power factor correction bank',
      'Heat-resistant ferrule labeling across every feeder circuit',
      'Full handover package with infrared thermography audit',
    ],
  },
  {
    id: 'architectural-villa',
    category: 'residential',
    image: IMAGES.residential,
    year: '2026',
    titleAr: 'تأسيس فيلا سكنية معمارية ذكية',
    titleEn: 'Smart Architectural Residence Wiring',
    locationAr: 'حي الشهباء، حلب',
    locationEn: 'Al-Shahba District, Aleppo',
    capacityAr: '200 أمبير — 3 فاز',
    capacityEn: '200 A — 3-Phase',
    durationAr: '10 أسابيع',
    durationEn: '10 Weeks',
    summaryAr:
      'تمديدات كهربائية متكاملة لفيلا بمساحة 950 م² تشمل إنارة خطية مخفية ولوحات توزيع مزدوجة وتحكم مركزي بالمشاهد الضوئية.',
    summaryEn:
      'Comprehensive electrical fit-out for a 950 m² residence featuring recessed linear coves, dual distribution panels, and scene-based lighting controls.',
    outcomeAr: 'خفض استهلاك الإنارة 42% مع حماية كاملة لكل الأجهزة الحساسة.',
    outcomeEn: '42% lower lighting consumption with full surge protection on all circuits.',
    specsAr: [
      'كابلات نحاسية معتمدة مقاومة للهب في مواسير UPVC',
      'حماية تفاضلية مستقلة لدوائر المطابخ والحدائق والمسبح',
      'تهيئة كاملة لشاحن سيارة كهربائية 22 كيلووات',
      'لوحة تحكم ذكية للإنارة والتكييف والستائر',
    ],
    specsEn: [
      'Flame-retardant copper cabling inside sealed UPVC conduits',
      'Dedicated RCBO protection for kitchen, garden, and pool lines',
      'Pre-wired 22 kW EV charger bay with dedicated breaker',
      'Centralized dimming, HVAC, and shading control panel',
    ],
  },
  {
    id: 'commercial-rooftop',
    category: 'solar',
    image: IMAGES.hero,
    year: '2025',
    titleAr: 'منظومة شمسية لسطح برج تجاري',
    titleEn: 'Commercial Rooftop Solar Installation',
    locationAr: 'حي الموكامبو، حلب',
    locationEn: 'Mokambo District, Aleppo',
    capacityAr: '850 كيلووات ذروة',
    capacityEn: '850 kWp',
    durationAr: '9 أسابيع',
    durationEn: '9 Weeks',
    summaryAr:
      'تثبيت ألواح شمسية خفيفة الوزن غير نافذة للعزل المائي فوق سطح مبنى إداري زجاجي مع ربط لحظي بنظام إدارة الطاقة.',
    summaryEn:
      'Non-penetrating ballasted solar array engineered above a glass corporate building, integrated with live energy management metering.',
    outcomeAr: 'تغطية 51% من أحمال التكييف والإضاءة خلال ساعات الذروة.',
    outcomeEn: 'Covered 51% of peak daytime HVAC and lighting electricity load.',
    specsAr: [
      'قواعد تثبيت ألمنيوم مؤكسد مقاومة للعوامل الجوية',
      'تمديدات DC داخل مجاري مجلفنة مع قواطع إطفاء سريع',
      'تكامل كامل مع نظام عدادات التبادل الشبكي',
      'صيانة وتنظيف دوري للألواح كل 4 أسابيع',
    ],
    specsEn: [
      'Anodized aluminum mounts rated for year-round outdoor exposure',
      'Rapid-shutdown DC disconnects inside galvanized raceways',
      'Net-metering integration with revenue-grade meters',
      'Scheduled dry-brush and wash maintenance every 4 weeks',
    ],
  },
  {
    id: 'food-plant-power',
    category: 'industrial',
    image: IMAGES.factory,
    year: '2025',
    titleAr: 'شبكة تغذية وإنارة لمصنع أغذية آلي',
    titleEn: 'Automated Food Plant Power & Lighting',
    locationAr: 'المنطقة الصناعية، حلب',
    locationEn: 'Industrial Zone, Aleppo',
    capacityAr: '1.8 ميجاوات',
    capacityEn: '1.8 MW',
    durationAr: '12 أسبوعاً',
    durationEn: '12 Weeks',
    summaryAr:
      'مد مسارات الكابلات العلوية المعلقة وتركيب إنارة صناعية عالية الكفاءة ومخارج طاقة محمية لخطوط التعبئة المؤتمتة.',
    summaryEn:
      'Elevated stainless cable containment, high-bay LED illumination, and IP65 industrial outlets feeding automated packaging lines.',
    outcomeAr: 'زيادة شدة الإضاءة 35% مع خفض استهلاك الكهرباء 48% مقارنة بالنظام السابق.',
    outcomeEn: '35% higher floor lux levels at 48% lower lighting power draw.',
    specsAr: [
      'أكثر من 1,400 متر طولي من مسارات الكابلات المجلفنة',
      'كشافات عالية الكفاءة بتصنيف حماية IP66',
      'فصل تام بين كابلات القدرة وكابلات التحكم والإشارة',
      'شهادة اختبار استمرارية وتأريض لكل نقطة تغذية',
    ],
    specsEn: [
      'Over 1,400 linear meters of galvanized overhead cable trays',
      'IP66 sealed high-bay LED luminaires with daylight dimming',
      'Physical separation between power feeders and PLC signal runs',
      'Signed continuity and earth-loop test sheet per outlet',
    ],
  },
  {
    id: 'residential-complex',
    category: 'residential',
    year: '2026',
    titleAr: 'تمديدات مجمع سكني متكامل',
    titleEn: 'Residential Complex Power Grid',
    locationAr: 'حلب الجديدة، حلب',
    locationEn: 'New Aleppo, Aleppo',
    capacityAr: '16 وحدة سكنية',
    capacityEn: '16 Residential Units',
    durationAr: '16 أسبوعاً',
    durationEn: '16 Weeks',
    summaryAr:
      'مشروع كهربائي متكامل يشمل غرفة العدادات الرئيسية، كابلات التغذية الأرضية لكل وحدة، ونظام إنارة الشوارع الداخلية بالطاقة الشمسية.',
    summaryEn:
      'Turnkey complex electrification including the central meter vault, underground unit feeders, and solar pathway illumination.',
    outcomeAr: 'تسليم المشروع قبل الموعد بأسبوعين واجتياز فحص شركة الكهرباء من المرة الأولى.',
    outcomeEn: 'Delivered 2 weeks ahead of schedule with first-pass utility approval.',
    specsAr: [
      '16 لوحة توزيع رئيسية بترتيب موحد ومخطط جداري واضح',
      'كابلات أرضية مدرعة بعمق دفن قياسي مع أشرطة تحذير',
      'شبكة تأريض حلقية بمقاومة أقل من 1.5 أوم',
      'إنارة ممرات وحدائق مؤتمتة بحساسات الغروب',
    ],
    specsEn: [
      '16 standardized unit panels with laminated circuit directories',
      'Armored underground cables laid at code depth with warning tape',
      'Ring earthing grid tested below 1.5 Ohm resistance',
      'Dusk-to-dawn solar LED bollard lighting across walkways',
    ],
  },
];

export const UI_COPY: Record<
  Lang,
  {
    brand: string;
    nav: {
      services: string;
      projects: string;
      about: string;
      contact: string;
    };
    ctaQuote: string;
    langSwitch: string;
    settingsLabel: string;
    hero: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      scrollHint: string;
      stats: Array<{ value: string; label: string }>;
    };
    services: {
      kicker: string;
      title: string;
      subtitle: string;
      viewProjects: string;
    };
    projects: {
      kicker: string;
      title: string;
      subtitle: string;
      filters: Record<ProjectCategory, string>;
      viewModes: { carousel: string; bento: string; grid: string; list: string };
      searchPlaceholder: string;
      sortLabel: string;
      sortOptions: { featured: string; newest: string; oldest: string };
      emptyTitle: string;
      resetFilters: string;
      prev: string;
      next: string;
      viewDetails: string;
      close: string;
      capacityLabel: string;
      durationLabel: string;
      locationLabel: string;
      outcomeLabel: string;
      specsTitle: string;
      requestSimilar: string;
      schematicBadge: string;
    };
    about: {
      kicker: string;
      title: string;
      p1: string;
      p2: string;
      principles: Array<{ num: string; title: string; body: string }>;
      metrics: Array<{ value: string; label: string }>;
      certTitle: string;
      certList: string[];
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      infoTitle: string;
      addressLabel: string;
      addressValue: string;
      phoneLabel: string;
      phoneValue: string;
      emailLabel: string;
      emailValue: string;
      hoursLabel: string;
      hoursValue: string;
      socialTitle: string;
      socialSubtitle: string;
      social: {
        whatsapp: { name: string; handle: string; desc: string };
        facebook: { name: string; handle: string; desc: string };
        x: { name: string; handle: string; desc: string };
        instagram: { name: string; handle: string; desc: string };
      };
    };
    footer: {
      tagline: string;
      rights: string;
      linksTitle: string;
      contactTitle: string;
    };
    settings: {
      title: string;
      subtitle: string;
      close: string;
      reset: string;
      language: string;
      colorTheme: string;
      filterAll: string;
      filterDark: string;
      filterLight: string;
      customAccent: string;
      clearAccent: string;
      layoutTitle: string;
      density: string;
      densityOptions: { compact: string; comfortable: string; spacious: string };
      radius: string;
      radiusOptions: { sharp: string; soft: string; rounded: string };
      projectsLayout: string;
      projectsLayoutOptions: { carousel: string; bento: string; grid: string; list: string };
      containerWidth: string;
      containerWidthOptions: { standard: string; wide: string };
      bgTitle: string;
      bgMode: string;
      bgModeOptions: { grid: string; minimal: string };
      bgIntensity: string;
      motion: string;
      motionOn: string;
      motionOff: string;
    };
  }
> = {
  ar: {
    brand: 'تيار',
    nav: {
      services: 'الخدمات',
      projects: 'المشاريع',
      about: 'من نحن',
      contact: 'تواصل معنا',
    },
    ctaQuote: 'اطلب عرض سعر',
    langSwitch: 'EN',
    settingsLabel: 'الإعدادات',
    hero: {
      kicker: 'حلول كهربائية وطاقة متجددة · منذ 2014',
      title: 'شبكات كهرباء دقيقة وطاقة شمسية تدوم لعقود',
      subtitle:
        'ننفّذ التمديدات الكهربائية المنزلية والصناعية ونبني محطات الطاقة الشمسية بمعايير هندسية صارمة واختبارات سلامة موثّقة لكل دائرة كهربائية.',
      primaryCta: 'اطلب دراسة وعرض سعر',
      secondaryCta: 'استعرض مشاريعنا',
      scrollHint: 'مرّر للأسفل لاستكشاف الأعمال',
      stats: [
        { value: '+340', label: 'مشروع سكني وصناعي منفّذ' },
        { value: '18.5 MW', label: 'قدرة شمسية قيد التشغيل' },
        { value: '12+', label: 'سنة خبرة هندسية متخصصة' },
        { value: '24/7', label: 'دعم فني وصيانة طارئة' },
      ],
    },
    services: {
      kicker: 'الخدمات الهندسية',
      title: 'ثلاثة تخصصات متكاملة تحت سقف واحد',
      subtitle:
        'من المخطط التنفيذي واختيار مقاطع الكابلات وحتى التشغيل الرسمي وتسليم شهادات الفحص والسلامة.',
      viewProjects: 'عرض مشاريع هذا القسم',
    },
    projects: {
      kicker: 'سجل الأعمال السابقة',
      title: 'مشاريع حقيقية بنتائج قابلة للقياس',
      subtitle:
        'استعرض أعمالنا بالطريقة التي تناسبك: معرض شرائح تفاعلي، شبكة بنتو، بطاقات متوازنة، أو قائمة مقارنة سريعة مع بحث وفرز فوري.',
      filters: {
        all: 'الكل',
        solar: 'الطاقة الشمسية',
        industrial: 'صناعية',
        residential: 'منزلية',
      },
      viewModes: {
        carousel: 'معرض',
        bento: 'بنتو',
        grid: 'شبكة',
        list: 'قائمة',
      },
      searchPlaceholder: 'ابحث باسم المشروع أو المدينة أو القدرة...',
      sortLabel: 'ترتيب:',
      sortOptions: {
        featured: 'الأبرز',
        newest: 'الأحدث',
        oldest: 'الأقدم',
      },
      emptyTitle: 'لا توجد مشاريع مطابقة لبحثك الحالي.',
      resetFilters: 'إعادة ضبط الفلاتر',
      prev: 'السابق',
      next: 'التالي',
      viewDetails: 'التفاصيل الفنية',
      close: 'إغلاق',
      capacityLabel: 'القدرة / النطاق',
      durationLabel: 'مدة التنفيذ',
      locationLabel: 'الموقع',
      outcomeLabel: 'النتيجة المحققة',
      specsTitle: 'المواصفات المنفذة',
      requestSimilar: 'اطلب مشروعاً مماثلاً',
      schematicBadge: 'مخطط توزيع هندسي',
    },
    about: {
      kicker: 'عن شركة تيار',
      title: 'هندسة واضحة، تنفيذ منضبط، وسلامة لا تقبل المساومة',
      p1: 'تأسست شركة تيار لتقديم مقاولات كهربائية عالية الدقة للمنازل والمصانع ومشاريع الطاقة الشمسية. نعتمد في كل موقع على مهندسين معتمدين ومواد أصلية موثّقة المنشأ.',
      p2: 'قبل تسليم أي مشروع، تخضع كل لوحة ودائرة لفحص مقاومة العزل، قياس جودة التأريض، وتصوير حراري موثق يضمن عملاً آمناً ومستقراً تحت أقصى أحمال التشغيل.',
      principles: [
        {
          num: '01',
          title: 'دراسة أحمال قبل التنفيذ',
          body: 'نحسب كل دائرة وهبوط جهد بدقة لتفادي السخونة الزائدة وتكلفة التعديلات اللاحقة.',
        },
        {
          num: '02',
          title: 'مواد معتمدة وترقيم واضح',
          body: 'نستخدم كابلات وقواطع أصلية مع ترقيم دائم ومخطط أحادي الخط داخل كل لوحة.',
        },
        {
          num: '03',
          title: 'التزام صارم بالمواعيد',
          body: 'جدول زمني محدد بالمراحل مع تقارير مصوّرة أسبوعية حتى التشغيل النهائي.',
        },
      ],
      metrics: [
        { value: '99.4%', label: 'اجتياز فحص الاستلام من المرة الأولى' },
        { value: '10 سنوات', label: 'ضمان أداء على تركيبات الطاقة الشمسية' },
      ],
      certTitle: 'الاعتمادات ومعايير التنفيذ',
      certList: ['IEC 60364', 'EN 50110', 'IEEE 1547', 'ISO 9001:2015', 'IP66 Industrial'],
    },
    contact: {
      kicker: 'تواصل معنا',
      title: 'ابدأ مشروعك بدراسة فنية واضحة',
      subtitle:
        'تواصل معنا مباشرة عبر القنوات الرسمية أو منصات التواصل الاجتماعي وسيرد عليك مهندس مختص لترتيب المعاينة وتقديم العرض المناسب.',
      infoTitle: 'بيانات التواصل المباشر',
      addressLabel: 'العنوان',
      addressValue: 'سوريا، حلب',
      phoneLabel: 'الهاتف',
      phoneValue: '+963 944 123 456',
      emailLabel: 'البريد الإلكتروني',
      emailValue: 'tayar@gmail.com',
      hoursLabel: 'ساعات العمل',
      hoursValue: 'السبت – الخميس · 09:00 صباحاً – 06:00 مساءً',
      socialTitle: 'قنوات التواصل الاجتماعي',
      socialSubtitle: 'اختر المنصة الأنسب للتواصل السريع ومتابعة أحدث مشاريعنا المنفّذة.',
      social: {
        whatsapp: {
          name: 'واتساب',
          handle: '+963 944 123 456',
          desc: 'محادثة مباشرة لطلبات المعاينة وعروض الأسعار',
        },
        facebook: {
          name: 'فيسبوك',
          handle: '@tayar.power',
          desc: 'أخبار المشاريع والتقارير الفنية المصوّرة',
        },
        x: {
          name: 'X',
          handle: '@tayar_power',
          desc: 'تحديثات سريعة ونصائح هندسية في الطاقة الشمسية',
        },
        instagram: {
          name: 'إنستغرام',
          handle: '@tayar.power',
          desc: 'توثيق يومي لأعمال التمديدات ولوحات التوزيع',
        },
      },
    },
    footer: {
      tagline: 'شركة تيار — حلول الكهرباء المنزلية والصناعية وأنظمة الطاقة الشمسية.',
      rights: '© 2026 تيار للهندسة الكهربائية. جميع الحقوق محفوظة.',
      linksTitle: 'الأقسام',
      contactTitle: 'التواصل',
    },
    settings: {
      title: 'الألوان والتنسيق',
      subtitle: 'خصّص ألوان الموقع وشكل العرض والخلفية التفاعلية',
      close: 'إغلاق الإعدادات',
      reset: 'استعادة الافتراضي',
      language: 'اللغة',
      colorTheme: 'لوحات الألوان المتناسقة (18 لوحة)',
      filterAll: 'الكل',
      filterDark: 'داكنة',
      filterLight: 'فاتحة',
      customAccent: 'لون مميز مخصص',
      clearAccent: 'إلغاء التخصيص',
      layoutTitle: 'التنسيق والعرض',
      density: 'تباعد الأقسام',
      densityOptions: { compact: 'مكثف', comfortable: 'مريح', spacious: 'واسع' },
      radius: 'استدارة الزوايا',
      radiusOptions: { sharp: 'حادة', soft: 'متوسطة', rounded: 'ناعمة' },
      projectsLayout: 'طريقة عرض المشاريع',
      projectsLayoutOptions: { carousel: 'معرض', bento: 'بنتو', grid: 'شبكة', list: 'قائمة' },
      containerWidth: 'عرض الصفحة',
      containerWidthOptions: { standard: 'قياسي', wide: 'عريض' },
      bgTitle: 'الخلفية ثلاثية الأبعاد (Three.js)',
      bgMode: 'نمط الخلفية',
      bgModeOptions: { grid: 'الشبكة والأبراج', minimal: 'هادئة' },
      bgIntensity: 'كثافة الإضاءة والخطوط',
      motion: 'حركة الخلفية مع التمرير',
      motionOn: 'مفعّلة',
      motionOff: 'متوقفة',
    },
  },
  en: {
    brand: 'Tayar',
    nav: {
      services: 'Services',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
    },
    ctaQuote: 'Request Quote',
    langSwitch: 'عربي',
    settingsLabel: 'Settings',
    hero: {
      kicker: 'Electrical & Solar Engineering · Est. 2014',
      title: 'Precision Electrical Grids & Solar Power Built to Last',
      subtitle:
        'We execute residential and industrial electrical installations and engineer commercial solar plants with rigorous load calculations, certified hardware, and documented safety testing.',
      primaryCta: 'Request Site Assessment',
      secondaryCta: 'Explore Projects',
      scrollHint: 'Scroll to explore our work',
      stats: [
        { value: '340+', label: 'Delivered residential & industrial sites' },
        { value: '18.5 MW', label: 'Installed solar capacity in operation' },
        { value: '12+', label: 'Years of electrical engineering' },
        { value: '24/7', label: 'Emergency dispatch & O&M support' },
      ],
    },
    services: {
      kicker: 'Core Capabilities',
      title: 'Three Integrated Electrical Disciplines',
      subtitle:
        'From single-line schematics and cable sizing through formal utility inspection and thermal commissioning.',
      viewProjects: 'View Related Projects',
    },
    projects: {
      kicker: 'Project Portfolio',
      title: 'Completed Installations With Measurable Results',
      subtitle:
        'Explore our delivered work the way you prefer: interactive showcase slider, asymmetric bento, clean grid, or compact index list with live search and sorting.',
      filters: {
        all: 'All',
        solar: 'Solar Energy',
        industrial: 'Industrial',
        residential: 'Residential',
      },
      viewModes: {
        carousel: 'Showcase',
        bento: 'Bento',
        grid: 'Grid',
        list: 'List',
      },
      searchPlaceholder: 'Search by title, city, or capacity...',
      sortLabel: 'Sort:',
      sortOptions: {
        featured: 'Featured',
        newest: 'Newest',
        oldest: 'Oldest',
      },
      emptyTitle: 'No projects match your current filter.',
      resetFilters: 'Reset Filters',
      prev: 'Previous',
      next: 'Next',
      viewDetails: 'Technical Specs',
      close: 'Close',
      capacityLabel: 'Capacity / Scope',
      durationLabel: 'Timeline',
      locationLabel: 'Location',
      outcomeLabel: 'Measured Outcome',
      specsTitle: 'Delivered Specifications',
      requestSimilar: 'Request Similar Scope',
      schematicBadge: 'Distribution Blueprint',
    },
    about: {
      kicker: 'About Tayar',
      title: 'Clear Engineering, Disciplined Execution, Zero Shortcuts',
      p1: 'Tayar delivers dependable electrical contracting for residences, factories, and solar energy installations. Every site is staffed by licensed engineers using verified, original-manufacturer equipment.',
      p2: 'Before handover, every switchboard and circuit undergoes insulation-resistance testing, earth-loop verification, and infrared thermography to ensure safe operation at peak load.',
      principles: [
        {
          num: '01',
          title: 'Load Studies Before Installation',
          body: 'We calculate voltage drop, cable ampacity, and short-circuit ratings up front to eliminate overheating and rework.',
        },
        {
          num: '02',
          title: 'Certified Hardware & Labeling',
          body: 'Original copper cabling and protective switchgear paired with heat-resistant circuit tags and laminated diagrams.',
        },
        {
          num: '03',
          title: 'Predictable Milestones',
          body: 'Phased execution schedules with weekly photo reports through final testing and utility sign-off.',
        },
      ],
      metrics: [
        { value: '99.4%', label: 'First-pass utility inspection rate' },
        { value: '10 Years', label: 'Workmanship warranty on solar installs' },
      ],
      certTitle: 'Standards & Compliance',
      certList: ['IEC 60364', 'EN 50110', 'IEEE 1547', 'ISO 9001:2015', 'IP66 Industrial'],
    },
    contact: {
      kicker: 'Contact',
      title: 'Start With a Clear Technical Assessment',
      subtitle:
        'Reach our engineering team directly via our official contact details or social channels to schedule a site visit and quote.',
      infoTitle: 'Direct Contact Details',
      addressLabel: 'Office',
      addressValue: 'Aleppo, Syria',
      phoneLabel: 'Phone',
      phoneValue: '+963 944 123 456',
      emailLabel: 'Email',
      emailValue: 'tayar@gmail.com',
      hoursLabel: 'Working Hours',
      hoursValue: 'Sat – Thu · 09:00 AM – 06:00 PM',
      socialTitle: 'Social Media Channels',
      socialSubtitle: 'Choose your preferred channel for quick inquiries and recent project updates.',
      social: {
        whatsapp: {
          name: 'WhatsApp',
          handle: '+963 944 123 456',
          desc: 'Direct chat for site assessments and quotes',
        },
        facebook: {
          name: 'Facebook',
          handle: '@tayar.power',
          desc: 'Project highlights and engineering updates',
        },
        x: {
          name: 'X',
          handle: '@tayar_power',
          desc: 'Quick updates and solar efficiency insights',
        },
        instagram: {
          name: 'Instagram',
          handle: '@tayar.power',
          desc: 'Daily wiring, switchgear, and solar site photos',
        },
      },
    },
    footer: {
      tagline: 'Tayar — Residential, industrial electrical installations and solar energy systems.',
      rights: '© 2026 Tayar Electrical Engineering. All rights reserved.',
      linksTitle: 'Sections',
      contactTitle: 'Contact',
    },
    settings: {
      title: 'Colors & Layout',
      subtitle: 'Customize color palettes, layout formatting, and the 3D scene',
      close: 'Close settings',
      reset: 'Reset Defaults',
      language: 'Language',
      colorTheme: 'Harmonious Color Palettes (18)',
      filterAll: 'All',
      filterDark: 'Dark',
      filterLight: 'Light',
      customAccent: 'Custom Accent Color',
      clearAccent: 'Reset',
      layoutTitle: 'Layout & Formatting',
      density: 'Section Spacing',
      densityOptions: { compact: 'Compact', comfortable: 'Comfortable', spacious: 'Spacious' },
      radius: 'Corner Radius',
      radiusOptions: { sharp: 'Sharp', soft: 'Soft', rounded: 'Rounded' },
      projectsLayout: 'Projects Layout',
      projectsLayoutOptions: { carousel: 'Showcase', bento: 'Bento', grid: 'Grid', list: 'List' },
      containerWidth: 'Container Width',
      containerWidthOptions: { standard: 'Standard', wide: 'Wide' },
      bgTitle: '3D Background (Three.js)',
      bgMode: 'Scene Mode',
      bgModeOptions: { grid: 'Grid & Towers', minimal: 'Minimal' },
      bgIntensity: 'Intensity & Contrast',
      motion: 'Scroll-Reactive Motion',
      motionOn: 'Enabled',
      motionOff: 'Paused',
    },
  },
};
