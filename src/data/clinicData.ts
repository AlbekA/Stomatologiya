export type ServiceCategory = 'all' | 'therapy' | 'implant' | 'veneers' | 'ortho';

export interface ServiceItem {
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  priceFrom: number;
  duration: string;
  warranty: string;
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  patientInfo: string;
  situation: string;
  solution: string;
  resultMetrics: {
    duration: string;
    visits: string;
    totalKgs: number;
  };
  beforeDetails: string[];
  afterDetails: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  education: string;
  credentials: string;
  specialization: string;
  imageSrc: string;
}

export interface WorkStep {
  number: string;
  title: string;
  description: string;
  durationLabel: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  badgeText: string;
  fixedPriceKgs: number;
  installmentMonthlyKgs: number;
  installmentMonths: number;
  pricePrefix: string;
  included: string[];
  recommended?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  meta: string;
  category: 'implant' | 'family' | 'veneers';
  source: string;
  rating: string;
  quote: string;
  outcome: string;
}

export interface DocumentItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  year: string;
  details: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_IMAGES = {
  heroFamily: '/src/assets/images/hero_smiling_family_1795788313790.jpg',
  exterior: '/src/assets/images/clinic_exterior_bishkek_1795785557924.jpg',
  microscopeSuite: '/src/assets/images/dental_microscope_suite_1795785561213.jpg',
  smileVeneers: '/src/assets/images/smile_result_veneers_1795785560048.jpg',
  doctors: {
    implantologist: '/src/assets/images/doctor_implantologist_1795785558042.jpg',
    prosthodontist: '/src/assets/images/doctor_prosthodontist_1795785559534.jpg',
    pediatric: '/src/assets/images/doctor_pediatric_1795785559814.jpg',
    orthodontist: '/src/assets/images/doctor_orthodontist_1795785559998.jpg',
  },
};

export const TRUST_METRICS = [
  {
    value: '14 лет',
    label: 'клинической практики',
    sublabel: 'в центре Бишкека с 2012 года',
  },
  {
    value: '18 400+',
    label: 'счастливых пациентов',
    sublabel: 'лечим целыми семьями и поколениями',
  },
  {
    value: '99,2%',
    label: 'приживаемость имплантов',
    sublabel: 'оригинальные системы Straumann и Osstem',
  },
  {
    value: '4,9 / 5',
    label: 'рейтинг в 2ГИС и Google',
    sublabel: 'на основе 680+ подтвержденных отзывов',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'implant-straumann',
    index: '01',
    category: 'implant',
    categoryLabel: 'Имплантация',
    title: 'Навигационная 3D-имплантация под ключ',
    description:
      'Установка титанового импланта по цифровому хирургическому шаблону без разрезов и швов. Включены 3D-снимок КЛКТ, абатмент и циркониевая коронка.',
    priceFrom: 34500,
    duration: '1 визит (40 мин)',
    warranty: 'Пожизненная на имплант',
    featured: true,
  },
  {
    id: 'veneers-emax',
    index: '02',
    category: 'veneers',
    categoryLabel: 'Виниры и эстетика',
    title: 'Керамические виниры E-max (Швейцария)',
    description:
      'Ультратонкие накладки 0,3 мм с естественной прозрачностью эмали. Предварительный 3D-макет будущей улыбки в программе Digital Smile Design до обточки.',
    priceFrom: 26000,
    duration: '7–10 дней',
    warranty: '10 лет по договору',
    featured: true,
  },
  {
    id: 'microscope-endo',
    index: '03',
    category: 'therapy',
    categoryLabel: 'Терапия и дети',
    title: 'Лечение кариеса и каналов под микроскопом Zeiss',
    description:
      'Увеличение до 25x позволяет сохранить живые ткани зуба, пролечить сложные искривленные каналы и спасти зубы, рекомендованные к удалению.',
    priceFrom: 4800,
    duration: '60 мин',
    warranty: '5 лет на пломбу',
  },
  {
    id: 'pediatric-care',
    index: '04',
    category: 'therapy',
    categoryLabel: 'Терапия и дети',
    title: 'Бережная детская стоматология без слез',
    description:
      'Игровая адаптация ребенка, цветные или эстетические пломбы, герметизация фиссур, а при большом объеме — безопасный медикаментозный сон.',
    priceFrom: 3200,
    duration: '40 мин',
    warranty: 'До смены молочного зуба',
  },
  {
    id: 'hygiene-airflow',
    index: '05',
    category: 'therapy',
    categoryLabel: 'Терапия и дети',
    title: 'Швейцарская профгигиена EMS Airflow Prophylaxis',
    description:
      'Деликатное удаление налета и камня теплой водой с порошком эритритола без царапин эмали + реминерализация для всей семьи.',
    priceFrom: 3900,
    duration: '45 мин',
    warranty: 'Контрольный осмотр включен',
  },
  {
    id: 'ortho-aligners',
    index: '06',
    category: 'ortho',
    categoryLabel: 'Брекеты и элайнеры',
    title: 'Цифровые элайнеры и самолигирующие брекеты',
    description:
      'Исправление прикуса у подростков и взрослых с 3D-сканированием 3Shape вместо слепков и прогнозом финального результата на экране.',
    priceFrom: 58000,
    duration: '6–14 месяцев',
    warranty: 'Ретенционный контроль 3 года',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-veneers-smile',
    category: 'veneers',
    categoryLabel: 'Эстетическая реабилитация',
    title: 'Восстановление зоны улыбки 8 ультратонкими винирами E-max',
    patientInfo: 'Айзада, 32 года · Бишкек',
    situation:
      'Сколы режущего края, потемнение старых композитных реставраций и диастема между центральными резцами мешали свободно улыбаться на деловых встречах.',
    solution:
      'Провели 3D-сканирование 3Shape, согласовали форму и оттенок BL3 на цифровом тест-драйве улыбки, установили 8 цельнокерамических виниров E-max под микроскопом с минимальным препарированием 0,3 мм.',
    resultMetrics: {
      duration: '9 дней',
      visits: '3 визита',
      totalKgs: 208000,
    },
    beforeDetails: [
      'Композитные пломбы 6-летней давности с потемневшими краями',
      'Неравномерная высота центральных резцов и щель 1,4 мм',
      'Повышенная чувствительность на холодное',
    ],
    afterDetails: [
      '8 цельнокерамических виниров Ivoclar E-max (оттенок естественный BL3)',
      'Идеальная линия улыбки и закрытие диастемы без брекетов',
      'Полное устранение чувствительности и гарантия 10 лет',
    ],
    imageSrc: CLINIC_IMAGES.smileVeneers,
    imageAlt: 'Результат эстетического протезирования винирами E-max в клинике Saphir Dental',
  },
  {
    id: 'case-implant-microscope',
    category: 'implant',
    categoryLabel: 'Имплантация и микрохирургия',
    title: 'Одномоментная имплантация Straumann + спасение соседнего зуба под микроскопом',
    patientInfo: 'Нурбек, 46 лет · Бишкек',
    situation:
      'Разрушенный корень нижнего моляра и хронический очаг воспаления на соседнем 6-м зубе, который в другой клинике предлагали удалить.',
    solution:
      'Под 25-кратным увеличением микроскопа Zeiss распломбировали и перелечили 4 канала соседнего зуба. На место утраченного зуба установили имплант Straumann BLX с циркониевой коронкой по 3D-шаблону.',
    resultMetrics: {
      duration: '12 недель до постоянной коронки',
      visits: '4 визита',
      totalKgs: 64500,
    },
    beforeDetails: [
      'Полная утрата жевательной эффективности справа',
      'Киста у верхушки корня соседнего зуба диаметром 4 мм',
      'Страх боли перед хирургическим вмешательством',
    ],
    afterDetails: [
      'Имплант Straumann BLX прижился без отека за 10 недель',
      'Соседний зуб полностью сохранен и восстановлен керамической накладкой',
      'Лечение прошло комфортно под компьютерной анестезией STA',
    ],
    imageSrc: CLINIC_IMAGES.microscopeSuite,
    imageAlt: 'Лечение под операционным микроскопом Zeiss в кабинете Saphir Dental',
  },
];

export const DOCTORS_TEAM: DoctorProfile[] = [
  {
    id: 'dr-adil',
    name: 'Адиль Асанович Хан',
    role: 'Главный врач, хирург-имплантолог',
    experienceYears: 14,
    education: 'КГМА, ординатура в Сеуле (Yonsei University)',
    credentials: 'Член Международного конгресса имплантологов ITI · 3 200+ установленных имплантов',
    specialization: 'Навигационная 3D-имплантация, костная пластика, All-on-4 за 1 день',
    imageSrc: CLINIC_IMAGES.doctors.implantologist,
  },
  {
    id: 'dr-aigerim',
    name: 'Айгерим Искакова',
    role: 'Стоматолог-ортопед, эстетист',
    experienceYears: 11,
    education: 'КГМА, стажировка в Цюрихе по Digital Smile Design',
    credentials: 'Сертифицированный специалист Ivoclar Vivadent · 1 400+ установленных виниров',
    specialization: 'Виниры E-max, тотальное протезирование на имплантах, цифровое моделирование улыбки',
    imageSrc: CLINIC_IMAGES.doctors.prosthodontist,
  },
  {
    id: 'dr-gulmira',
    name: 'Гульмира Ахметова',
    role: 'Детский стоматолог, микроскопист',
    experienceYears: 9,
    education: 'КРСУ, повышение квалификации в Москве по детской адаптации',
    credentials: 'Специалист по бережному лечению детей с 2 лет и терапии под микроскопом Zeiss',
    specialization: 'Лечение молочных и постоянных зубов без слез, герметизация, лечение во сне',
    imageSrc: CLINIC_IMAGES.doctors.pediatric,
  },
  {
    id: 'dr-timur',
    name: 'Тимур Бектуров',
    role: 'Ведущий врач-ортодонт',
    experienceYears: 10,
    education: 'КГМА, магистратура по цифровой ортодонтии (Германия)',
    credentials: 'Топ-провайдер элайнеров в Центральной Азии · 750+ завершенных кейсов',
    specialization: 'Элайнеры, брекеты Damon, коррекция прикуса у детей и взрослых без удаления зубов',
    imageSrc: CLINIC_IMAGES.doctors.orthodontist,
  },
];

export const WORK_STEPS: WorkStep[] = [
  {
    number: '01',
    title: 'Заявка и удобный слот',
    description: 'Выбираете время визита на сайте или в WhatsApp — администратор подбирает профильного врача без очередей.',
    durationLabel: '2 мин',
  },
  {
    number: '02',
    title: '3D-диагностика КЛКТ на месте',
    description: 'Делаем цифровой 3D-снимок обеих челюстей и фотопротокол — вы видите состояние каждого зуба на большом экране.',
    durationLabel: '15 мин',
  },
  {
    number: '03',
    title: 'Прозрачный план и смета в сомах',
    description: 'Врач предлагает 2–3 варианта лечения с фиксированной итоговой суммой в KGS. Цена не вырастет в процессе.',
    durationLabel: 'Фикс в договоре',
  },
  {
    number: '04',
    title: 'Лечение без боли и стресса',
    description: 'Работаем с компьютерной анестезией STA, микроскопом Zeiss и при желании под мягкой седацией для взрослых и детей.',
    durationLabel: '1–2 визита',
  },
  {
    number: '05',
    title: 'Гарантия и семейный куратор',
    description: 'Выдаем официальный гарантийный паспорт на работу до 15 лет и приглашаем на бесплатные профилактические осмотры раз в полгода.',
    durationLabel: 'До 15 лет',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-checkup',
    name: 'Семейный чекап и гигиена',
    subtitle: 'Для профилактики кариеса у взрослых и детей',
    badgeText: 'Первый визит',
    pricePrefix: '',
    fixedPriceKgs: 3900,
    installmentMonthlyKgs: 3900,
    installmentMonths: 1,
    included: [
      'Осмотр терапевта и фотопротокол полости рта',
      'Швейцарская чистка EMS Airflow + ультразвук',
      'Реминерализация и укрепление эмали',
      'Подробный план лечения в сомах (если требуется)',
    ],
  },
  {
    id: 'tier-implant',
    name: 'Имплантация под ключ',
    subtitle: 'Полное восстановление зуба с коронкой',
    badgeText: 'Выбор пациентов',
    pricePrefix: 'от ',
    fixedPriceKgs: 34500,
    installmentMonthlyKgs: 5750,
    installmentMonths: 6,
    recommended: true,
    included: [
      '3D-снимок КЛКТ и компьютерный подбор позиции',
      'Имплант Osstem (Корея) или Straumann (Швейцария)',
      'Формирователь десны и индивидуальный абатмент',
      'Эстетическая циркониевая коронка под цвет зубов',
    ],
  },
  {
    id: 'tier-veneers',
    name: 'Эстетика улыбки (6 виниров)',
    subtitle: 'Цельнокерамические виниры E-max без эффекта «унитаза»',
    badgeText: 'Digital Smile Design',
    pricePrefix: 'от ',
    fixedPriceKgs: 156000,
    installmentMonthlyKgs: 13000,
    installmentMonths: 12,
    included: [
      'Цифровое 3D-сканирование 3Shape без слепков',
      'Примерка макета будущей улыбки до обточки',
      '6 ультратонких виниров Ivoclar E-max с естественным микрорельефом',
      'Защитная ночная каппа и 10 лет гарантии',
    ],
  },
  {
    id: 'tier-family',
    name: 'Детская адаптация и лечение',
    subtitle: 'Спокойный прием без удержания и слез',
    badgeText: 'Дети от 2 лет',
    pricePrefix: 'от ',
    fixedPriceKgs: 3200,
    installmentMonthlyKgs: 3200,
    installmentMonths: 1,
    included: [
      'Знакомство с врачом в игровой форме за 15 минут',
      'Аппликационная заморозка «вкусным гелем» перед анестезией',
      'Эстетическая реставрация или герметизация фиссур',
      'Подарок после приема и дневник чистки зубов',
    ],
  },
];

export const REVIEWS_LIST: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Эльмира Токтосунова',
    meta: 'Имплантация и коронки · 3 недели назад',
    category: 'implant',
    source: '2ГИС Бишкек',
    rating: '5,0',
    quote:
      'Очень боялась ставить два импланта на нижней челюсти. Доктор Адиль все показал на 3D-модели, объяснил каждый миллиметр. Сама установка заняла меньше часа — вообще без боли, даже на следующий день не пришлось пить обезболивающее.',
    outcome: '2 импланта по 3D-шаблону, цена ровно по смете',
  },
  {
    id: 'rev-2',
    author: 'Данияр и Мээрим К.',
    meta: 'Лечение сына 5 лет · 1 месяц назад',
    category: 'family',
    source: 'Google Карты',
    rating: '5,0',
    quote:
      'После неудачного опыта в поликлинике сын не давал даже заглянуть в рот. Гульмира Ахметова 15 минут просто общалась с ним, показала «космический пылесос», и в итоге вылечили два пульпита за один визит без единой слезинки.',
    outcome: 'Полная адаптация ребенка и сохранение молочных зубов',
  },
  {
    id: 'rev-3',
    author: 'Камилла Садыкова',
    meta: 'Виниры E-max · 2 месяца назад',
    category: 'veneers',
    source: '2ГИС Бишкек',
    rating: '5,0',
    quote:
      'Хотела естественную улыбку, чтобы никто не догадался, что это виниры. Айгерим сделала 3D-примерку, мы скорректировали форму клыков прямо на экране. Цвет BL3 выглядит как идеальные свои зубы с прозрачным краем.',
    outcome: '8 виниров E-max за 9 дней в 3 визита',
  },
  {
    id: 'rev-4',
    author: 'Максат Жумабеков',
    meta: 'Перелечивание под микроскопом · 2 недели назад',
    category: 'implant',
    source: 'Google Карты',
    rating: '5,0',
    quote:
      'В двух клиниках говорили удалять зуб из-за сломанного инструмента в канале. Здесь под микроскопом Zeiss за полтора часа извлекли обломок, перелечили канал и поставили коронку. Сэкономил на импланте и сохранил свой зуб.',
    outcome: 'Спасенный 6-й моляр за 16 500 сом',
  },
];

export const DOCUMENTS_LIST: DocumentItem[] = [
  {
    id: 'doc-mz',
    code: 'ЛИЦЕНЗИЯ МЗ КР № 04892',
    title: 'Государственная лицензия Министерства здравоохранения КР',
    issuer: 'Министерство здравоохранения Кыргызской Республики',
    year: 'Бессрочная · обновлена 2024',
    details:
      'Разрешение на осуществление терапевтической, хирургической, ортопедической, ортодонтической и детской стоматологической деятельности, а также рентгенодиагностики КЛКТ.',
  },
  {
    id: 'doc-straumann',
    code: 'STRAUMANN GROUP PARTNER',
    title: 'Сертификат официального клинического партнера Straumann',
    issuer: 'Institut Straumann AG (Базель, Швейцария)',
    year: '2025–2026',
    details:
      'Подтверждает использование исключительно оригинальных швейцарских имплантов с индивидуальным серийным паспортом и пожизненной международной гарантией производителя.',
  },
  {
    id: 'doc-zeiss',
    code: 'CARL ZEISS MEDITEC',
    title: 'Аккредитация протоколов микроскопной эндодонтии',
    issuer: 'Carl Zeiss Academy (Оберкохен, Германия)',
    year: '2024',
    details:
      'Оснащение терапевтических кабинетов оптическими системами Zeiss Extaro 300 с 25-кратным увеличением и флуоресцентной диагностикой кариеса.',
  },
  {
    id: 'doc-sanpin',
    code: 'ISO 13485 / СЭС КР',
    title: 'Пятиступенчатая стерилизация класса B (Melag)',
    issuer: 'Центр Госсанэпиднадзора г. Бишкек',
    year: 'Ежеквартальный аудит',
    details:
      'Автоклавирование каждого наконечника после пациента в вакуумном автоклаве Melag (Германия), хранение в крафт-пакетах с индикаторами стерильности.',
  },
];

export const FAQ_LIST: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Будет ли больно во время лечения или имплантации?',
    answer:
      'Нет. Перед уколом мы наносим аппликационный гель, а сам препарат вводим компьютерным шприцем STA с микронной подачей — вы не чувствуете даже давления. Для особо тревожных пациентов и маленьких детей доступна мягкая седация под наблюдением анестезиолога.',
  },
  {
    id: 'faq-2',
    question: 'Из чего складывается цена и может ли она вырасти в процессе?',
    answer:
      'После 3D-диагностики мы составляем письменный план лечения с фиксированной сметой в сомах (KGS). В цену имплантации «под ключ» уже включены работа врача, имплант, абатмент и коронка. Никаких доплат за «анестезию» или «стерильный набор» на кассе нет.',
  },
  {
    id: 'faq-3',
    question: 'Есть ли рассрочка на дорогостоящее лечение в Бишкеке?',
    answer:
      'Да, вы можете оплачивать лечение поэтапно (50% в день установки импланта, 50% через 3 месяца при фиксации коронки) либо оформить внутреннюю рассрочку клиники 0% переплаты на 6–12 месяцев без участия банков при наличии паспорта КР.',
  },
  {
    id: 'faq-4',
    question: 'Как вы гарантируете стерильность инструментов?',
    answer:
      'В клинике выделена отдельная стерилизационная зона за стеклянной витриной. Все инструменты проходят ультразвуковую мойку, дезинфекцию и стерилизацию в немецком автоклаве Melag класса B при 134 °C. Крафт-пакет вскрывается строго при вас перед началом приема.',
  },
  {
    id: 'faq-5',
    question: 'Безопасен ли 3D-снимок КЛКТ для детей и беременных?',
    answer:
      'Наш цифровой томограф последнего поколения работает с ультранизкой лучевой нагрузкой (порядка 15–25 мкЗв, что сопоставимо с двухчасовым авиаперелетом). Для детей используется специальный педиатрический режим с уменьшенной зоной сканирования.',
  },
  {
    id: 'faq-6',
    question: 'Какая гарантия дается на импланты, пломбы и виниры?',
    answer:
      'На оригинальные импланты Straumann и Osstem действует пожизненная гарантия производителя и 15 лет клинической гарантии клиники на работу хирурга. На виниры E-max — 10 лет, на композитные реставрации под микроскопом — 5 лет при соблюдении профгигиены раз в полгода.',
  },
];
