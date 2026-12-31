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
  {
    id: 'damascene-salon-lighting',
    category: 'residential',
    image: '/assets/aistudio/IMG-20261227-WA0014_6465ff1d.jpg',
    year: '2026',
    titleAr: 'إنارة معمارية لصالة استقبال خشبية',
    titleEn: 'Architectural Lighting for Wood-Paneled Reception Hall',
    locationAr: 'حلب، سوريا',
    locationEn: 'Aleppo, Syria',
    capacityAr: 'إنارة LED متعددة الدوائر',
    capacityEn: 'Multi-Circuit LED Lighting',
    durationAr: '3 أسابيع',
    durationEn: '3 Weeks',
    summaryAr:
      'تنفيذ منظومة إنارة داخلية متكاملة لصالة سكنية فاخرة بأسقف خشبية مزخرفة تشمل سبوتات غاطسة، إنارة مخفية محيطية دافئة، وإضاءة داخلية لخزائن العرض الزجاجية.',
    summaryEn:
      'Integrated interior lighting installation for a custom wood-paneled residential hall featuring recessed ceiling downlights, warm indirect perimeter cove strips, and backlit glass display cabinets.',
    outcomeAr: 'توزيع ضوئي متوازن يبرز التفاصيل الخشبية والهندسية بأعلى كفاءة طاقة.',
    outcomeEn:
      'Balanced layered illumination highlighting custom woodwork with high energy efficiency.',
    specsAr: [
      'إنارة مخفية محيطية دافئة (Warm LED Strip) حول الأسقف الخشبية',
      'سبوتات غاطسة عالية الكفاءة موزعة بشكل متناظر في الألواح السقفية',
      'تجهيز وإنارة داخلية للواجهات والخزائن الزجاجية الجانبية',
      'فصل دوائر الإنارة لمشاهد ضوئية مستقلة وسهولة التحكم والصيانة',
    ],
    specsEn: [
      'Warm indirect LED cove strips framing the recessed ceiling panels',
      'Symmetrically spaced high-efficiency recessed ceiling downlights',
      'Integrated interior backlighting across the glass display cabinets',
      'Separated switching circuits for independent lighting scenes and easy maintenance',
    ],
  },
  {
    id: 'recessed-home-panel',
    category: 'residential',
    image: '/assets/aistudio/IMG-20261227-WA0029_cc4dcec7.jpg',
    year: '2025',
    titleAr: 'تجميع وتوصيل لوحة توزيع منزلية غاطسة',
    titleEn: 'Recessed Residential Distribution Panel Wiring',
    locationAr: 'حلب، سوريا',
    locationEn: 'Aleppo, Syria',
    capacityAr: '6 دوائر حماية (4A – 32A)',
    capacityEn: '6 MCB Circuits (4A – 32A)',
    durationAr: 'يومان',
    durationEn: '2 Days',
    summaryAr:
      'تركيب وتنظيم لوحة قواطع فرعية غاطسة داخل الجدار مع ترتيب احترافي للأسلاك وحزمها بأربطة قياسية واستخدام نهايات معزولة (Ferrules) لضمان أعلى مستويات الأمان.',
    summaryEn:
      'Clean assembly and wiring of a flush-mounted residential distribution panel featuring color-coded insulated ferrules, neatly bundled conductors, and rated MCB branch protection.',
    outcomeAr: 'توصيلات محكمة وخالية من التماس أو الفوضى مع سهولة تتبع الأعطال مستقبلاً.',
    outcomeEn:
      'Tidy, secure terminations minimizing loose contacts and simplifying future servicing.',
    specsAr: [
      'قاطع GACIA C4 وقواطع JOUD بتيارات B32 و B20 و 3×B16',
      'تركيب نهايات سلكية معزولة (Wire Ferrules) على جميع الموصلات',
      'ترتيب وتثبيت حزم الكابلات بأربطة نايلون قياسية داخل العلبة',
      'توزيع متوازن لمغذيات الإنارة والمقابس والأحمال المنزلية',
    ],
    specsEn: [
      'GACIA C4 breaker paired with JOUD B32, B20, and 3×B16 MCBs',
      'Color-coded insulated wire ferrules crimped across terminations',
      'Clean cable harnessing with standard zip ties inside the recessed enclosure',
      'Balanced distribution for residential lighting, socket, and appliance circuits',
    ],
  },
  {
    id: 'home-breaker-upgrade',
    category: 'residential',
    image: '/assets/aistudio/IMG-20261227-WA0021_c00d2a5a.jpg',
    year: '2025',
    titleAr: 'تأهيل وترتيب لوحة قواطع منزلية مع بارة نتر',
    titleEn: 'Residential Breaker Board & Neutral Bar Wiring',
    locationAr: 'حلب، سوريا',
    locationEn: 'Aleppo, Syria',
    capacityAr: '8 دوائر حماية (رئيسي 40A)',
    capacityEn: '8 MCB Circuits (40A Main)',
    durationAr: 'يوم واحد',
    durationEn: '1 Day',
    summaryAr:
      'إعادة تأهيل وتوصيل لوحة توزيع منزلية من 8 قواطع مع إضافة بارة تجميع نتر معزولة وتنظيم الأسلاك بنهايات معزولة ومقاسات تيار مناسبة لكل دائرة.',
    summaryEn:
      'Refurbishment and termination of an 8-way residential breaker panel featuring a dedicated green neutral busbar, crimped wire ferrules, and rated protection up to a 40A main breaker.',
    outcomeAr: 'تحسين استقرار التغذية وحماية الخطوط المنزلية بمسارات واضحة ومنظمة.',
    outcomeEn: 'Improved circuit reliability and clean separation of line and neutral terminations.',
    specsAr: [
      'قاطع رئيسي CNC C40 مع قواطع فرعية C25 و 3×C16 و C6 و 2×C2',
      'بارة تجميع نتر خضراء سفلية لربط وتنظيم الخطوط الزرقاء بأمان',
      'نهايات نحاسية معزولة (Ferrules) لإحكام ربط الأسلاك داخل القواطع',
      'توزيع منظم لتغذية الإنارة والمآخذ الكهربائية المنزلية',
    ],
    specsEn: [
      'CNC C40 main breaker with C25, 3×C16, C6, and 2×C2 branch MCBs',
      'Dedicated lower neutral busbar organizing all blue neutral return conductors',
      'Crimped insulated ferrules ensuring solid contact in every breaker terminal',
      'Clearly routed branch feeds protecting lighting and household power outlets',
    ],
  },
  {
    id: 'ebla-power-tubular-solar',
    category: 'solar',
    image: '/assets/aistudio/IMG-20261227-WA0042_fc1f4057.jpg',
    year: '2025',
    titleAr: 'منظومة طاقة شمسية EBLA-POWER ببطاريات أنبوبية',
    titleEn: 'EBLA-POWER Solar System With Tubular Batteries',
    locationAr: 'حلب، سوريا',
    locationEn: 'Aleppo, Syria',
    capacityAr: 'عاكس هجين + بطاريتان أنبوبيتان',
    capacityEn: 'Hybrid Inverter + 2 Tubular Batteries',
    durationAr: 'يومان',
    durationEn: '2 Days',
    summaryAr:
      'تركيب منظومة طاقة شمسية منزلية تعتمد على عاكس هجين EBLA-POWER مع بطاريتين أنبوبيتين عميقتي التفريغ، لوحة حماية ومراقبة جهد وتيار رقمية، وتمديد كابلات DC/AC مثبتة بنظام واضح.',
    summaryEn:
      'Residential solar backup installation combining an EBLA-POWER hybrid inverter, two green tubular deep-cycle batteries, a digital voltage/current protection box, and neatly clipped DC/AC cabling.',
    outcomeAr: 'تغذية مستقرة وآمنة للأحمال المنزلية الأساسية مع حماية متكاملة من تقلبات الجهد.',
    outcomeEn: 'Reliable backup power for essential home loads with digital voltage/current protection.',
    specsAr: [
      'عاكس هجين EBLA-POWER جداري بشاشة عرض رقمية للحالة والشحن',
      'بنك بطاريات مكوّن من بطاريتين أنبوبيتين عميقتي التفريغ',
      'علبة حماية مزودة بقاطع وجهاز عرض رقمي للجهد والتيار',
      'تمديد وتثبيت كابلات البطارية والألواح بمشابك جدارية منظمة',
    ],
    specsEn: [
      'Wall-mounted EBLA-POWER hybrid inverter with backlit status LCD',
      'Battery bank of two deep-cycle green tubular lead-acid batteries',
      'AC protection enclosure with digital voltage and amperage monitor',
      'Neatly clipped red and black DC/battery cables along the wall',
    ],
  },
  {
    id: 'felicity-multi-inverter-room',
    category: 'solar',
    image: '/assets/aistudio/IMG-20261227-WA0047_e5d3b449.jpg',
    year: '2026',
    titleAr: 'غرفة طاقة شمسية متعددة العواكس Felicitysolar',
    titleEn: 'Felicitysolar Multi-Inverter Solar Room',
    locationAr: 'حلب، سوريا',
    locationEn: 'Aleppo, Syria',
    capacityAr: '3 عواكس + خزانة بطاريات ليثيوم',
    capacityEn: '3 Inverters + LiFePO4 Cabinet',
    durationAr: '5 أيام',
    durationEn: '5 Days',
    summaryAr:
      'تجهيز غرفة طاقة شمسية متكاملة تضم ثلاثة عواكس Felicitysolar مع خزانة تخزين طاقة أرضية ليثيوم (Low Voltage LiFePO4)، مجاري كابلات معدنية منظمة، ولوحات حماية ومراقبة رقمية للجهد والتيار.',
    summaryEn:
      'Integrated solar power room featuring three wall-mounted Felicitysolar inverters paired with a floor-standing Felicitysolar low-voltage energy storage cabinet, horizontal cable trunking, and dual monitoring/protection panels.',
    outcomeAr: 'توزيع أحمال عالي الاعتمادية وتنظيم احترافي يسهل التوسعة والصيانة الدورية.',
    outcomeEn: 'High-reliability load distribution with clean trunking designed for easy expansion and maintenance.',
    specsAr: [
      '3 عواكس Felicitysolar جدارية بشاشات مراقبة رقمية دائرية',
      'خزانة تخزين طاقة Felicitysolar ليثيوم أرضية منخفضة الجهد',
      'لوحات حماية مزدوجة بقواطع وعدادات رقمية للجهد والأمبير',
      'مجاري كابلات أفقية منظمة لعزل وترتيب مسارات التغذية والبطاريات',
    ],
    specsEn: [
      'Three wall-mounted Felicitysolar inverters with circular LCD monitors',
      'Floor-standing Felicitysolar low-voltage energy storage cabinet',
      'Dual breaker enclosures with digital voltage and current indicators',
      'Horizontal wall trunking cleanly organizing all inverter and battery feeds',
    ],
  },
  {
    id: 'felicity-compact-wall-system',
    category: 'solar',
    image: '/assets/aistudio/IMG-20261227-WA0024_95a6de66.jpg',
    year: '2026',
    titleAr: 'منظومة Felicitysolar مدمجة ببطارية ليثيوم جدارية',
    titleEn: 'Compact Felicitysolar Wall-Mounted Solar & Lithium Kit',
    locationAr: 'حلب، سوريا',
    locationEn: 'Aleppo, Syria',
    capacityAr: 'عاكس جداري + بطارية ليثيوم جدارية',
    capacityEn: 'Wall Inverter + Lithium Battery',
    durationAr: 'يوم واحد',
    durationEn: '1 Day',
    summaryAr:
      'تركيب منزلي أنيق وموفر للمساحة يجمع عاكس Felicitysolar مع بطارية ليثيوم جدارية مثبّتة داخل تجويف علوي مخصص، مع تمديد كابلات قصيرة المسار ومجاري بلاستيكية أنيقة.',
    summaryEn:
      'Space-saving residential installation pairing a Felicitysolar inverter with a wall-mounted lithium battery neatly fitted inside an elevated alcove with short-run DC cables and clean PVC trunking.',
    outcomeAr: 'استثمار مثالي للمساحة الداخلية مع تقليص الفقد الكهربائي في كابلات البطارية.',
    outcomeEn: 'Optimal use of interior wall space with minimal voltage drop across battery leads.',
    specsAr: [
      'عاكس Felicitysolar جداري بشاشة تحكم ومراقبة رقمية',
      'بطارية ليثيوم جدارية مثبّتة بشكل آمن داخل التجويف العلوي',
      'توصيلات بطارية قصيرة ومباشرة لتقليل هبوط الجهد والفقد الحراري',
      'مجرى كابلات جداري لإخفاء وتنظيم أسلاك التغذية المنزلية',
    ],
    specsEn: [
      'Wall-mounted Felicitysolar solar inverter with backlit LCD display',
      'Securely mounted wall lithium battery tucked inside the upper alcove',
      'Short-run heavy-duty red/black battery interconnects reducing losses',
      'Flush PVC trunking keeping AC/DC cabling neat and unobtrusive',
    ],
  },
  {
    id: 'dual-solar-room-triplea-royal',
    category: 'solar',
    image: '/assets/aistudio/IMG-20261227-WA0028_30604ff4.jpg',
    year: '2025',
    titleAr: 'غرفة طاقة شمسية مزدوجة TRIPLE A و ROYAL SOLAR',
    titleEn: 'Dual Solar Power Room: TRIPLE A & ROYAL SOLAR',
    locationAr: 'حلب، سوريا',
    locationEn: 'Aleppo, Syria',
    capacityAr: 'عاكسان + بطاريتا ليثيوم LiFePO4',
    capacityEn: 'Dual Inverters + 2× LiFePO4 Banks',
    durationAr: '4 أيام',
    durationEn: '4 Days',
    summaryAr:
      'تجهيز غرفتي تغذية شمسيتين متكاملتين في موقع واحد: عاكس TRIPLE A مع بطارية MUST | TRIPLE A جدارية، وعاكس ROYAL SOLAR مع خزانة بطارية ليثيوم OUYAO بجهد 51.2V وسعة 200Ah على قاعدة فولاذية مرتفعة.',
    summaryEn:
      'Dual-line solar room pairing a TRIPLE A inverter with a wall-mounted MUST | TRIPLE A LiFePO4 battery alongside a ROYAL SOLAR inverter and an OUYAO 51.2V 200Ah Wi-Fi LiFePO4 cabinet on a raised steel stand.',
    outcomeAr: 'استقلالية عالية وتوزيع أحمال مزدوج مع مراقبة لحظية للجهد والأمبير.',
    outcomeEn: 'Redundant dual-system power backup with live voltage and load monitoring.',
    specsAr: [
      'عاكس TRIPLE A مع بطارية ليثيوم MUST | TRIPLE A جدارية بشاشة عرض',
      'عاكس ROYAL SOLAR مع بطارية ليثيوم OUYAO Wi-Fi 51.2V 200Ah',
      'لوحة حماية مركزية بشاشتي قياس رقمي للجهد والتيار (217V / 218V)',
      'مجاري كابلات أفقية ورفع البطارية الأرضية على قاعدة معدنية للحماية',
    ],
    specsEn: [
      'TRIPLE A inverter paired with a wall-mounted MUST | TRIPLE A LiFePO4 pack',
      'ROYAL SOLAR inverter paired with an OUYAO 51.2V 200Ah Wi-Fi LiFePO4 cabinet',
      'Central protection box with dual digital voltage/current monitors (217V / 218V)',
      'Horizontal trunking and raised steel stand protecting the floor battery unit',
    ],
  },
  {
    id: 'triplea-touch-lithium-system',
    category: 'solar',
    image: '/assets/aistudio/IMG-20261227-WA0025_ed1b7215.jpg',
    year: '2026',
    titleAr: 'منظومة TRIPLE A الهجينة ببطارية ليثيوم 51.2V',
    titleEn: 'TRIPLE A Hybrid Inverter & 51.2V LiFePO4 System',
    locationAr: 'حلب، سوريا',
    locationEn: 'Aleppo, Syria',
    capacityAr: 'عاكس TRIPLE A + بطارية LiFePO4 51.2V',
    capacityEn: 'TRIPLE A Inverter + 51.2V LiFePO4',
    durationAr: 'يومان',
    durationEn: '2 Days',
    summaryAr:
      'تركيب متكامل لعاكس طاقة شمسية هجين TRIPLE A مع خزانة بطارية ليثيوم LiFePO4 51.2V من TRIPLE A بشاشة لمس مضيئة ومفتاح تشغيل أمامي، وتوصيلات مخفية داخل مجاري بلاستيكية مع قاطع حماية جداري.',
    summaryEn:
      'Turnkey residential setup pairing a TRIPLE A hybrid solar inverter with a TRIPLE A 51.2V LiFePO4 battery cabinet featuring a large illuminated display, wall breaker box, and clean PVC cable trunking.',
    outcomeAr: 'تشغيل هادئ وآمن بسعة تخزين عالية وسهولة متابعة حالة الشحن عبر الشاشة.',
    outcomeEn: 'Quiet, safe high-capacity storage with clear real-time monitoring on the front display.',
    specsAr: [
      'عاكس هجين TRIPLE A جداري بشاشة عرض وإعدادات رقمية متكاملة',
      'بطارية ليثيوم أرضية TRIPLE A بتقنية LiFePO4 وجهد 51.2V',
      'شاشة أمامية مضيئة لمراقبة الجهد وحالة الشحن مع زر تشغيل/إيقاف',
      'لوحة حماية جدارية ومجاري PVC قياسية لإخفاء وحماية الكابلات',
    ],
    specsEn: [
      'Wall-mounted TRIPLE A hybrid inverter with digital control LCD',
      'Floor-standing TRIPLE A 51.2V LiFePO4 lithium battery cabinet',
      'Illuminated front status display with dedicated ON/OFF power switch',
      'Wall-mounted breaker box and sealed PVC trunking protecting all cabling',
    ],
  },
  {
    id: 'industrial-motor-control-panel',
    category: 'industrial',
    image: '/assets/aistudio/IMG-20261227-WA0057_7f8c277a.jpg',
    year: '2026',
    titleAr: 'تجميع لوحة تحكم محركات صناعية (4 كونتاكتورات)',
    titleEn: 'Industrial Motor Control Panel (4-Contactor Assembly)',
    locationAr: 'المنطقة الصناعية، حلب',
    locationEn: 'Industrial Zone, Aleppo',
    capacityAr: '4 خطوط تحكم + قواطع حماية',
    capacityEn: '4 Control Lines + MCB Bank',
    durationAr: '3 أيام',
    durationEn: '3 Days',
    summaryAr:
      'تصميم وتجميع لوحة تحكم صناعية داخل خزانة معدنية مع مجاري كابلات مخرّمة تضم صف قواطع حماية (ABB)، أربعة كونتاكتورات، روزتات توصيل ملونة ومفاتيح تشغيل Telemecanique على الباب.',
    summaryEn:
      'Custom industrial control cabinet built with slotted wiring ducts, an ABB/MCB breaker bank, four power contactors, color-coded DIN terminal blocks, and door-mounted Telemecanique control switches.',
    outcomeAr: 'تشغيل موثوق لدوائر التحكم والمحركات مع سهولة الفحص والتوسعة المستقبلية.',
    outcomeEn: 'Dependable motor and load switching with clear routing for quick diagnostics.',
    specsAr: [
      '4 كونتاكتورات صناعية موزعة بانتظام مع أسلاك ترميز لوني واضح',
      'قواطع حماية فرعية ورئيسية ومفاتيح باب Telemecanique ZB2-BE102C',
      'مجموعة روزتات توصيل (Terminal Blocks) ملونة للأرضي والنتر والفازات',
      'تمديد داخلي كامل ضمن مجاري PVC مخرّمة مع شد قياسي للكابلات',
    ],
    specsEn: [
      'Four industrial contactors wired with consistent phase color coding',
      'Bank of MCB protection breakers and door-mounted Telemecanique ZB2-BE102C switches',
      'Color-coded DIN rail terminal blocks for earth, neutral, and power phases',
      'Clean slotted PVC wiring ducts with strapped door harness routing',
    ],
  },
  {
    id: 'industrial-switching-cabinet-4c',
    category: 'industrial',
    image: '/assets/aistudio/IMG-20261227-WA0054_7f3ef906.jpg',
    year: '2026',
    titleAr: 'لوحة تحكم وتبديل صناعية مع مفاتيح باب أمامية',
    titleEn: 'Wall-Mounted Industrial Switching & Control Cabinet',
    locationAr: 'المنطقة الصناعية، حلب',
    locationEn: 'Industrial Zone, Aleppo',
    capacityAr: '4 كونتاكتورات + أزرار تشغيل/إيقاف',
    capacityEn: '4 Contactors + Door Pushbuttons',
    durationAr: '3 أيام',
    durationEn: '3 Days',
    summaryAr:
      'تجهيز وتوصيل لوحة تحكم جدارية للمعدات الصناعية تحتوي على صف قواطع حماية علوي، أربعة كونتاكتورات متوسطة، روزتات مخارج سفلية ملونة وأزرار تحكم وإشارة على الباب مع نهايات معزولة.',
    summaryEn:
      'Wall-mounted industrial control enclosure featuring a top bank of MCB breakers, four central power contactors, bottom color-coded terminal blocks, and door pushbuttons wired with insulated ferrules.',
    outcomeAr: 'تنظيم مثالي لدوائر القوى والتحكم يقلل زمن الصيانة ويرفع أمان المشغّل.',
    outcomeEn: 'Structured power and control layout reducing downtime and enhancing operator safety.',
    specsAr: [
      '4 كونتاكتورات تشغيل مع ترتيب قياسي للربط عبر مجاري مخرّمة',
      'صف قواطع حماية متعددة الدوائر للتحكم والقدرة',
      'أزرار تشغيل وإيقاف صناعية على الباب بأسلاك صفراء ونهايات معزولة',
      'روزتات خرج سفلية ملونة (أرضي/نتر/فازات) لتسهيل ربط الكابلات',
    ],
    specsEn: [
      'Four power contactors neatly interconnected through slotted ducts',
      'Full upper row of MCB breakers protecting power and control lines',
      'Industrial door pushbuttons wired with yellow control leads and orange ferrules',
      'Lower color-coded terminal block strip for clean field cable landing',
    ],
  },
  {
    id: 'industrial-ssr-heating-panel',
    category: 'industrial',
    image: '/assets/aistudio/IMG-20261227-WA0044_fde68422.jpg',
    year: '2025',
    titleAr: 'لوحة تحكم حراري بريليهات الحالة الصلبة (SSR)',
    titleEn: 'Industrial SSR Heating & Automation Control Panel',
    locationAr: 'المنطقة الصناعية، حلب',
    locationEn: 'Industrial Zone, Aleppo',
    capacityAr: '3 ريليهات FOTEK SSR-40 DA + كونتاكتورات',
    capacityEn: '3× FOTEK SSR-40 DA + Contactors',
    durationAr: '4 أيام',
    durationEn: '4 Days',
    summaryAr:
      'تنفيذ وتوصيل لوحة تحكم لخطوط التسخين والأتمتة الصناعية تعتمد على ثلاثة ريليهات حالة صلبة FOTEK SSR-40 DA مركبة على مشتتات حرارية، إضافة إلى كونتاكتورات وقواطع حماية وروزتات مغطاة.',
    summaryEn:
      'Industrial heating and automation panel incorporating three heatsink-mounted FOTEK SSR-40 DA solid state relays, power and auxiliary contactors, MCB breakers, and a shrouded screw terminal strip.',
    outcomeAr: 'تبديل صامت ودقيق لأحمال التسخين دون شرارة مع عمر تشغيلي طويل.',
    outcomeEn: 'Silent, arc-free precision switching for heating elements with extended service life.',
    specsAr: [
      '3 ريليهات حالة صلبة FOTEK SSR-40 DA مع مشتتات حرارية مخصصة',
      '3 كونتاكتورات للقدرة والتحكم المساعد مع صف قواطع حماية',
      'ترمينال بلوك علوي محمي بغطاء شفاف للعزل والأمان',
      'كابلات مرقّمة بنهايات نحاسية معزولة ضمن مجاري مخرّمة داكنة',
    ],
    specsEn: [
      'Three FOTEK SSR-40 DA solid state relays mounted on cooling heatsinks',
      'Main and auxiliary contactors paired with branch MCB protection',
      'Upper screw terminal block protected by a transparent insulated cover',
      'Crimped color-coded ferrules routed inside dark slotted PVC wiring ducts',
    ],
  },
  {
    id: 'three-phase-mdb-busbar-panel',
    category: 'industrial',
    image: '/assets/aistudio/IMG-20261227-WA0050_2e1b0dd8.jpg',
    year: '2026',
    titleAr: 'لوحة توزيع رئيسية ثلاثية الطور بقضبان نحاسية (MDB)',
    titleEn: 'Three-Phase Main Distribution Board With Copper Busbars',
    locationAr: 'المدينة الصناعية، حلب',
    locationEn: 'Industrial City, Aleppo',
    capacityAr: '3 فاز + بارات نحاس + محولات تيار',
    capacityEn: '3-Phase Copper Busbar + CT Metering',
    durationAr: '7 أيام',
    durationEn: '7 Days',
    summaryAr:
      'بناء لوحة توزيع رئيسية ثلاثية الطور متكاملة بقضبان نحاسية معزولة ومميزة لونياً (أحمر/أصفر/أسود/أزرق)، ثلاث محولات تيار للقياس، قواطع حماية وتفاضلية، جهازي حماية جهد رقميين ومرحلات حماية حرارية.',
    summaryEn:
      'Heavy-duty three-phase MDB assembled with insulated copper busbars (R/S/T/N), three current transformers for metering, MCB and differential breakers, dual digital voltage/current protectors, and thermal relay modules.',
    outcomeAr: 'توزيع متوازن وآمن لأحمال المنشأة مع مراقبة دقيقة وحماية متعددة المراحل.',
    outcomeEn: 'Balanced facility power distribution with CT metering and multi-stage fault protection.',
    specsAr: [
      'قضبان نحاسية ثلاثية الطور ونتر مميزة بالألوان القياسية للتفريعات',
      '3 محولات تيار (CTs) مثبتة جانبياً لأنظمة القياس والمراقبة',
      'جهازان رقميان للحماية من ارتفاع وانخفاض الجهد والتيار',
      'صف قواطع وحماية تفاضلية + 5 وحدات ريليهات/حماية حرارية وروزتات سفلية',
    ],
    specsEn: [
      'Color-coded copper busbars (R/S/T/N) feeding organized branch risers',
      'Three side-mounted current transformers (CTs) for live phase metering',
      'Two digital over/under-voltage and over-current protection relays',
      'MCB/RCD top row, five thermal control relays, and lower terminal blocks',
    ],
  },
  {
    id: 'compact-industrial-smdb',
    category: 'industrial',
    image: '/assets/aistudio/IMG-20261227-WA0062_f016c7f2.jpg',
    year: '2026',
    titleAr: 'لوحة توزيع فرعية صناعية (SMDB) بقواطع ABB و Moeller',
    titleEn: 'Compact Industrial SMDB Panel (ABB & Moeller)',
    locationAr: 'المنطقة الصناعية، حلب',
    locationEn: 'Industrial Zone, Aleppo',
    capacityAr: '3 فاز + روزتات توزيع ملونة',
    capacityEn: '3-Phase Sub-Distribution Board',
    durationAr: 'يومان',
    durationEn: '2 Days',
    summaryAr:
      'تجميع لوحة توزيع فرعية صناعية داخل خزانة معدنية مدمجة مزودة بقواطع ABB و Moeller و Merlin Gerin، روزتات توصيل ملونة ومجاري كابلات مخرّمة مع غلاف لولبي لحماية ضفيرة الباب.',
    summaryEn:
      'Compact steel sub-distribution panel wired with ABB, Moeller, and Merlin Gerin circuit breakers, color-coded terminal blocks, slotted PVC trunking, and spiral-wrapped door loom protection.',
    outcomeAr: 'توزيع فرعي نظيف وآمن يضمن استمرارية التغذية وسهولة ربط المعدات.',
    outcomeEn: 'Clean, compact sub-distribution ensuring reliable feeds and fast commissioning.',
    specsAr: [
      'قواطع حماية معتمدة من ABB و Moeller و Merlin Gerin',
      'روزتات DIN ملونة لفصل واضح بين الفازات والنتر والأرضي',
      'توصيلات قصيرة بنهايات معزولة (Ferrules) داخل مجاري PVC مخرّمة',
      'تغليف لولبي واقٍ للأسلاك الداخلة نحو باب اللوحة المعدنية',
    ],
    specsEn: [
      'Certified ABB, Moeller, and Merlin Gerin MCB/RCD protective devices',
      'Color-coded DIN rail terminal blocks separating phases, neutral, and earth',
      'Short crimped-ferrule leads housed cleanly inside slotted PVC ducts',
      'Spiral wrap protecting incoming conductor looms crossing the enclosure door',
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
    serviceRequest: {
      backHome: string;
      pageTitle: string;
      stepCounter: string;
      stepTitles: { s1: string; s2: string; s3: string; s4: string };
      serviceLabel: string;
      services: {
        residential: string;
        industrial: string;
        solar: string;
        maintenance: string;
      };
      descriptionLabel: string;
      descriptionPlaceholder: string;
      presets: Array<{
        label: string;
        service: 'residential' | 'industrial' | 'solar' | 'maintenance';
        text: string;
      }>;
      timings: {
        asap: string;
        today: string;
        tomorrow: string;
        this_week: string;
        custom: string;
      };
      customDateLabel: string;
      timeSlotLabel: string;
      timeSlots: { morning: string; afternoon: string; evening: string };
      cityLabel: string;
      cities: { aleppo: string; aleppo_countryside: string; other: string };
      customCityPlaceholder: string;
      districtLabel: string;
      districtPlaceholder: string;
      gpsLabel: string;
      optionalTag: string;
      gpsButton: string;
      gpsLocating: string;
      gpsAccuracy: string;
      gpsOpenMap: string;
      gpsClear: string;
      gpsUnsupported: string;
      gpsDenied: string;
      gpsError: string;
      gpsManualPlaceholder: string;
      nameLabel: string;
      namePlaceholder: string;
      noteLabel: string;
      notePlaceholder: string;
      continueBtn: string;
      backBtn: string;
      reviewBtn: string;
      editBtn: string;
      sendWhatsappBtn: string;
      copyBtn: string;
      copiedBtn: string;
      privacyNote: string;
      summary: {
        service: string;
        description: string;
        timing: string;
        location: string;
        gps: string;
        name: string;
        note: string;
      };
      validation: {
        description: string;
        date: string;
        city: string;
        district: string;
        name: string;
      };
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
    ctaQuote: 'اطلب الخدمة الآن',
    langSwitch: 'EN',
    settingsLabel: 'الإعدادات',
    hero: {
      kicker: 'حلول كهربائية وطاقة متجددة · منذ 2014',
      title: 'شبكات كهرباء دقيقة وطاقة شمسية تدوم لعقود',
      subtitle:
        'ننفّذ التمديدات الكهربائية المنزلية والصناعية ونبني محطات الطاقة الشمسية بمعايير هندسية صارمة واختبارات سلامة موثّقة لكل دائرة كهربائية.',
      primaryCta: 'اطلب الخدمة الآن',
      secondaryCta: 'استعرض خدماتنا',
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
        'مختارات من أبرز مشاريعنا المنفّذة في الطاقة الشمسية والتمديدات الصناعية والمنزلية مع التفاصيل الفنية الكاملة.',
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
      phoneValue: '+963 943 123 813',
      emailLabel: 'البريد الإلكتروني',
      emailValue: 'tayars.sy@gmail.com',
      hoursLabel: 'ساعات العمل',
      hoursValue: 'السبت – الخميس · 09:00 صباحاً – 06:00 مساءً',
      socialTitle: 'قنوات التواصل الاجتماعي',
      socialSubtitle: 'اختر المنصة الأنسب للتواصل السريع ومتابعة أحدث مشاريعنا المنفّذة.',
      social: {
        whatsapp: {
          name: 'واتساب',
          handle: '+963 943 123 813',
          desc: 'محادثة مباشرة لطلبات المعاينة وعروض الأسعار',
        },
        facebook: {
          name: 'فيسبوك',
          handle: '@tayar.power',
          desc: 'أخبار المشاريع والتقارير الفنية المصوّرة',
        },
        instagram: {
          name: 'إنستغرام',
          handle: '@tay_ar11',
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
    serviceRequest: {
      backHome: 'العودة إلى الصفحة الرئيسية',
      pageTitle: 'طلب خدمة جديد',
      stepCounter: 'الخطوة {current} من {total}',
      stepTitles: {
        s1: 'ما الذي تحتاجه؟',
        s2: 'متى تفضّل تنفيذ الخدمة؟',
        s3: 'الموقع والتواصل',
        s4: 'راجع طلبك',
      },
      serviceLabel: 'نوع الخدمة',
      services: {
        residential: 'تمديدات منزلية',
        industrial: 'تمديدات صناعية',
        solar: 'طاقة شمسية',
        maintenance: 'أعطال وصيانة',
      },
      descriptionLabel: 'وصف الطلب',
      descriptionPlaceholder:
        'مثال: انقطعت الكهرباء عن جزء من المنزل وأحتاج كهربائياً لفحص العطل.',
      presets: [
        {
          label: 'عطل كهرباء طارئ',
          service: 'maintenance',
          text: 'انقطعت الكهرباء عن جزء من المنزل وأحتاج كهربائياً لفحص العطل وإصلاحه.',
        },
        {
          label: 'تأسيس شقة أو فيلا',
          service: 'residential',
          text: 'أحتاج تنفيذ تمديدات كهربائية كاملة وتوزيع لوحة قواطع لمنزل أو شقة.',
        },
        {
          label: 'تركيب طاقة شمسية',
          service: 'solar',
          text: 'أرغب بدراسة وتركيب منظومة طاقة شمسية متكاملة مع عاكس وبطاريات.',
        },
        {
          label: 'لوحة قواطع وتوزيع',
          service: 'industrial',
          text: 'أحتاج تجميع أو تأهيل لوحة توزيع قواطع وحماية للمنشأة أو المعمل.',
        },
        {
          label: 'صيانة عاكس أو بطارية',
          service: 'solar',
          text: 'أواجه مشكلة في عاكس الطاقة الشمسية أو البطاريات وأحتاج فحصاً فنياً.',
        },
        {
          label: 'إنارة داخلية ومخفية',
          service: 'residential',
          text: 'أرغب بتركيب إنارة مخفية وسبوتات LED وتوزيع دوائر الإضاءة.',
        },
      ],
      timings: {
        asap: 'في أقرب وقت',
        today: 'اليوم',
        tomorrow: 'غداً',
        this_week: 'خلال هذا الأسبوع',
        custom: 'تحديد تاريخ معين',
      },
      customDateLabel: 'اختر التاريخ',
      timeSlotLabel: 'الفترة المفضلة',
      timeSlots: {
        morning: 'صباحاً',
        afternoon: 'ظهراً',
        evening: 'مساءً',
      },
      cityLabel: 'المدينة',
      cities: {
        aleppo: 'حلب',
        aleppo_countryside: 'ريف حلب',
        other: 'مدينة أخرى',
      },
      customCityPlaceholder: 'اكتب اسم المدينة',
      districtLabel: 'المنطقة أو الحي',
      districtPlaceholder: 'مثال: الفرقان، حلب الجديدة، الشهباء...',
      gpsLabel: 'تحديد الموقع عبر GPS',
      optionalTag: 'اختياري',
      gpsButton: 'تحديد موقعي الحالي (GPS)',
      gpsLocating: 'جاري تحديد موقعك...',
      gpsAccuracy: 'دقة التحديد التقريبية: ±{m} م',
      gpsOpenMap: 'عرض على الخريطة',
      gpsClear: 'إزالة',
      gpsUnsupported: 'المتصفح الحالي لا يدعم تحديد الموقع تلقائياً. يمكنك لصق رابط خرائط قوقل بالأسفل.',
      gpsDenied: 'تم رفض إذن الموقع. يمكنك السماح به من إعدادات المتصفح أو لصق رابط الخريطة بالأسفل.',
      gpsError: 'تعذر تحديد الموقع حالياً. يرجى المحاولة مرة أخرى أو لصق رابط الخريطة بالأسفل.',
      gpsManualPlaceholder: 'أو الصق رابط الموقع من خرائط Google (اختياري)',
      nameLabel: 'الاسم',
      namePlaceholder: 'الاسم الكامل',
      noteLabel: 'ملاحظة لمقدم الخدمة',
      notePlaceholder: 'طابق مرتفع، مصعد، موقف، موعد اتصال...',
      continueBtn: 'متابعة',
      backBtn: 'رجوع',
      reviewBtn: 'مراجعة الطلب',
      editBtn: 'تعديل',
      sendWhatsappBtn: 'إرسال عبر واتساب',
      copyBtn: 'نسخ نص الرسالة',
      copiedBtn: 'تم نسخ نص الرسالة',
      privacyNote:
        'لا يُحفظ طلبك في الموقع. عند الضغط يُفتح واتساب برسالة جاهزة ومنسّقة إلى فريق تيار، وتستطيع إرفاق صور للموقع أو المشكلة في المحادثة نفسها.',
      summary: {
        service: 'الخدمة',
        description: 'الوصف',
        timing: 'الموعد',
        location: 'الموقع',
        gps: 'موقع GPS',
        name: 'الاسم',
        note: 'ملاحظة',
      },
      validation: {
        description: 'يرجى كتابة وصف مختصر للخدمة المطلوبة أو اختيار أحد الخيارات السريعة.',
        date: 'يرجى اختيار التاريخ المطلوب.',
        city: 'يرجى إدخال اسم المدينة.',
        district: 'يرجى إدخال المنطقة أو الحي.',
        name: 'يرجى إدخال اسمك الكامل.',
      },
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
    ctaQuote: 'Request Service Now',
    langSwitch: 'عربي',
    settingsLabel: 'Settings',
    hero: {
      kicker: 'Electrical & Solar Engineering · Est. 2014',
      title: 'Precision Electrical Grids & Solar Power Built to Last',
      subtitle:
        'We execute residential and industrial electrical installations and engineer commercial solar plants with rigorous load calculations, certified hardware, and documented safety testing.',
      primaryCta: 'Request Service Now',
      secondaryCta: 'Explore Services',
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
        'Selected solar, industrial, and residential installations presented with full technical specifications.',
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
      phoneValue: '+963 943 123 813',
      emailLabel: 'Email',
      emailValue: 'tayars.sy@gmail.com',
      hoursLabel: 'Working Hours',
      hoursValue: 'Sat – Thu · 09:00 AM – 06:00 PM',
      socialTitle: 'Social Media Channels',
      socialSubtitle: 'Choose your preferred channel for quick inquiries and recent project updates.',
      social: {
        whatsapp: {
          name: 'WhatsApp',
          handle: '+963 943 123 813',
          desc: 'Direct chat for site assessments and quotes',
        },
        facebook: {
          name: 'Facebook',
          handle: '@tayar.power',
          desc: 'Project highlights and engineering updates',
        },
        instagram: {
          name: 'Instagram',
          handle: '@tay_ar11',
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
    serviceRequest: {
      backHome: 'Back to Home',
      pageTitle: 'New Service Request',
      stepCounter: 'Step {current} of {total}',
      stepTitles: {
        s1: 'What do you need?',
        s2: 'When would you like service?',
        s3: 'Location & Contact',
        s4: 'Review Your Request',
      },
      serviceLabel: 'Service Type',
      services: {
        residential: 'Residential Wiring',
        industrial: 'Industrial Electrical',
        solar: 'Solar Energy',
        maintenance: 'Faults & Maintenance',
      },
      descriptionLabel: 'Request Description',
      descriptionPlaceholder:
        'Example: Power is out in part of the house and I need an electrician to inspect the fault.',
      presets: [
        {
          label: 'Urgent Electrical Fault',
          service: 'maintenance',
          text: 'Power is out in part of the property and I need an electrician to diagnose and repair the fault.',
        },
        {
          label: 'Home / Villa Wiring',
          service: 'residential',
          text: 'I need full electrical wiring and distribution panel setup for a house or apartment.',
        },
        {
          label: 'Solar System Install',
          service: 'solar',
          text: 'I would like a site assessment and complete solar system installation with inverter and batteries.',
        },
        {
          label: 'Breaker / MDB Panel',
          service: 'industrial',
          text: 'I need assembly or modernization of a breaker/MDB distribution panel for a facility.',
        },
        {
          label: 'Inverter / Battery Service',
          service: 'solar',
          text: 'I have an issue with a solar inverter or battery bank and need technical inspection.',
        },
        {
          label: 'Interior & LED Lighting',
          service: 'residential',
          text: 'I want to install recessed LED lighting, indirect strips, and separate lighting circuits.',
        },
      ],
      timings: {
        asap: 'As soon as possible',
        today: 'Today',
        tomorrow: 'Tomorrow',
        this_week: 'This week',
        custom: 'Pick a specific date',
      },
      customDateLabel: 'Select Date',
      timeSlotLabel: 'Preferred Time',
      timeSlots: {
        morning: 'Morning',
        afternoon: 'Afternoon',
        evening: 'Evening',
      },
      cityLabel: 'City',
      cities: {
        aleppo: 'Aleppo',
        aleppo_countryside: 'Aleppo Countryside',
        other: 'Other city',
      },
      customCityPlaceholder: 'Enter city name',
      districtLabel: 'District or Neighborhood',
      districtPlaceholder: 'Example: Al-Furqan, New Aleppo, Al-Shahba...',
      gpsLabel: 'Pin Location via GPS',
      optionalTag: 'Optional',
      gpsButton: 'Use My Current Location (GPS)',
      gpsLocating: 'Detecting location...',
      gpsAccuracy: 'Estimated accuracy: ±{m} m',
      gpsOpenMap: 'Open on Map',
      gpsClear: 'Remove',
      gpsUnsupported: 'Your browser does not support automatic GPS detection. You can paste a Google Maps link below.',
      gpsDenied: 'Location permission was denied. Enable it in browser settings or paste a map link below.',
      gpsError: 'Unable to capture GPS coordinates right now. Please try again or paste a map link below.',
      gpsManualPlaceholder: 'Or paste a Google Maps link (optional)',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      noteLabel: 'Note for the engineer',
      notePlaceholder: 'High floor, elevator, parking, best time to call...',
      continueBtn: 'Continue',
      backBtn: 'Back',
      reviewBtn: 'Review Request',
      editBtn: 'Edit',
      sendWhatsappBtn: 'Send via WhatsApp',
      copyBtn: 'Copy message text',
      copiedBtn: 'Message copied to clipboard',
      privacyNote:
        'Your request is not saved on this website. Tapping the button opens WhatsApp with a cleanly formatted message to the tayar team, where you can also attach photos of the site or issue.',
      summary: {
        service: 'Service',
        description: 'Description',
        timing: 'Timing',
        location: 'Location',
        gps: 'GPS Pin',
        name: 'Name',
        note: 'Note',
      },
      validation: {
        description: 'Please enter a short description or choose one of the quick options.',
        date: 'Please select your preferred date.',
        city: 'Please enter your city name.',
        district: 'Please enter your district or neighborhood.',
        name: 'Please enter your full name.',
      },
    },
  },
};
