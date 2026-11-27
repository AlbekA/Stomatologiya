import React, { useState } from 'react';
import { ArrowRight, Calendar, Check, MapPin, ShieldCheck } from 'lucide-react';
import {
  CASE_STUDIES,
  CLINIC_IMAGES,
  DOCTORS_TEAM,
  SERVICES_LIST,
  ServiceCategory,
  TRUST_METRICS,
  WORK_STEPS,
} from '../data/clinicData';
import { Reveal, RevealMount } from './Reveal';

interface SectionsTopProps {
  onOpenBooking: (service?: string, doctor?: string) => void;
}

const SERVICE_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Все направления' },
  { id: 'therapy', label: 'Терапия и дети' },
  { id: 'implant', label: 'Имплантация' },
  { id: 'veneers', label: 'Виниры и эстетика' },
  { id: 'ortho', label: 'Брекеты и элайнеры' },
];

function formatKgs(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} сом`;
}

export const SectionsTop: React.FC<SectionsTopProps> = ({ onOpenBooking }) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [caseModes, setCaseModes] = useState<Record<string, 'before' | 'after'>>({
    'case-veneers-smile': 'after',
    'case-implant-microscope': 'after',
  });

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => s.category === activeCategory);

  const toggleCaseMode = (caseId: string, mode: 'before' | 'after') => {
    setCaseModes((prev) => ({ ...prev, [caseId]: mode }));
  };

  return (
    <>
      {/* БЛОК 1. ПЕРВЫЙ ЭКРАН (СВЕТЛЫЙ ПРЕМИАЛЬНЫЙ HERO С ФОТО УЛЫБАЮЩЕЙСЯ СЕМЬИ НА ФОНЕ) */}
      <section className="relative overflow-hidden bg-[#F2FAF9] text-[#06242A] pt-14 pb-16 lg:pt-20 lg:pb-24 border-b border-slate-200/80">
        {/* Фоновое фото улыбающейся семьи */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src={CLINIC_IMAGES.heroFamily}
            alt="Улыбающаяся семья со здоровыми зубами и красивой улыбкой в клинике Saphir Dental в Бишкеке"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[70%_20%] lg:object-[78%_18%]"
          />
          {/* Мягкая жемчужно-светлая вуаль: слева плотная для контрастности текста, справа открывает улыбку семьи */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5FBFA] via-[#F5FBFA]/92 to-[#F5FBFA]/50 lg:from-[#F5FBFA] lg:via-[#F5FBFA]/88 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F5FBFA]/80 via-transparent to-[#F5FBFA]/35" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Левый столбец: Оффер за 5 секунд */}
            <RevealMount className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <div className="text-xs font-semibold text-[#0F766E] tracking-wide mb-4">
                  Бишкек · пр. Чынгыза Айтматова, 42 · Лицензия МЗ КР № 04892
                </div>
                <h1 className="font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#06242A] max-w-2xl">
                  Семейная стоматология в Бишкеке с 3D-навигацией и лечением без боли
                </h1>
                <p className="mt-5 text-base sm:text-[17px] text-slate-700 leading-relaxed max-w-xl">
                  От бережной детской адаптации и терапии под микроскопом Zeiss до имплантации за 1 визит и виниров E-max. Фиксированная смета в сомах до начала работы и гарантия до 15 лет.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenBooking('3D-диагностика и консультация')}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-turquoise-gradient hover:brightness-110 text-white font-semibold text-sm transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-teal-900/20"
                  >
                    Записаться на 3D-диагностику
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#quiz"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white/95 border border-slate-300 hover:border-[#0D9488] text-[#06242A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm"
                  >
                    Рассчитать план лечения
                  </a>
                </div>
              </div>

              {/* Триггеры доверия */}
              <div className="mt-10 pt-6 border-t border-slate-300/70 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs max-w-2xl">
                <div>
                  <div className="font-semibold text-[#06242A]">3D-томограф в клинике</div>
                  <div className="text-slate-600 mt-0.5">Точный диагноз за 15 минут</div>
                </div>
                <div>
                  <div className="font-semibold text-[#06242A]">Рассрочка 0% до 12 мес.</div>
                  <div className="text-slate-600 mt-0.5">Поэтапная оплата в сомах</div>
                </div>
                <div>
                  <div className="font-semibold text-[#06242A]">Прием всей семьи</div>
                  <div className="text-slate-600 mt-0.5">Ежедневно 09:00 – 20:00</div>
                </div>
              </div>
            </RevealMount>

            {/* Правый нижний ориентир поверх открытой части фасада */}
            <RevealMount delay={0.14} className="hidden lg:flex lg:col-span-5 justify-end">
              <div className="rounded-xl bg-white/90 border border-slate-200/90 px-5 py-4 shadow-lg max-w-xs">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                  <MapPin className="w-3.5 h-3.5" />
                  г. Бишкек, пр. Ч. Айтматова, 42
                </div>
                <div className="text-xs text-slate-700 mt-1 leading-relaxed">
                  Отдельное здание с собственной парковкой · Пн–Вс 09:00 – 20:00
                </div>
              </div>
            </RevealMount>
          </div>
        </div>
      </section>

      {/* БЛОК 2. ЦИФРЫ ДОВЕРИЯ */}
      <section className="bg-white border-b border-slate-200/80 py-11">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_METRICS.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.06} className="flex flex-col">
                <div className="font-display font-mono-num text-3xl sm:text-4xl font-bold text-[#06242A] tracking-tight">
                  {item.value}
                </div>
                <div className="text-sm font-semibold text-[#0F766E] mt-1.5">{item.label}</div>
                <div className="text-xs text-slate-500 mt-1 leading-relaxed">{item.sublabel}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* БЛОК 3. УСЛУГИ / С ЧЕМ РАБОТАЕМ */}
      <section id="services" className="bg-pearl-silk py-20 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-semibold text-[#0F766E] mb-2">
                01. Направления клиники · Прозрачный прайс в KGS
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06242A] tracking-tight max-w-2xl">
                Полный цикл лечения для взрослых и детей с ценами «под ключ»
              </h2>
            </div>

            {/* Интерактивный фильтр категорий */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              {SERVICE_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#06242A] shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-[#06242A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05} className="flex">
                <article
                  className={`w-full flex flex-col justify-between rounded-xl p-6 sm:p-7 border transition-colors ${
                    service.featured
                      ? 'bg-gradient-to-br from-[#062B31] via-[#0A4248] to-[#04181C] text-white border-[#C8A26A]/40 shadow-xl'
                      : 'bg-white/95 text-[#06242A] border-slate-200/90 hover:border-[#0D9488]/50'
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center gap-2 text-xs mb-3 ${
                        service.featured ? 'text-[#5EEAD4]' : 'text-slate-500'
                      }`}
                    >
                      <span className="font-mono-num font-semibold">{service.index}.</span>
                      <span>{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.duration}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold leading-snug">{service.title}</h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        service.featured ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  <div
                    className={`mt-7 pt-5 border-t flex items-end justify-between gap-4 ${
                      service.featured ? 'border-white/15' : 'border-slate-100'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-[11px] ${
                          service.featured ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {service.warranty}
                      </div>
                      <div className="font-display font-mono-num text-xl font-bold mt-0.5">
                        от {formatKgs(service.priceFrom)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(service.title)}
                      className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        service.featured
                          ? 'bg-gold-gradient hover:brightness-105 text-[#04181C] font-bold'
                          : 'bg-turquoise-gradient hover:brightness-110 text-white'
                      }`}
                    >
                      Записаться
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* БЛОК 4. КЕЙСЫ: СИТУАЦИЯ -> ЧТО СДЕЛАЛИ -> РЕЗУЛЬТАТ В ЦИФРАХ */}
      <section id="cases" className="bg-ivory-porcelain py-20 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <Reveal className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-[#0F766E] mb-2">
              02. Клинические кейсы · Доказанный результат
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06242A] tracking-tight">
              Реальные истории лечения наших пациентов в Бишкеке
            </h2>
          </Reveal>

          <div className="space-y-10">
            {CASE_STUDIES.map((cs, idx) => {
              const mode = caseModes[cs.id] || 'after';
              return (
                <Reveal key={cs.id} delay={idx * 0.08}>
                  <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm">
                    {/* Фото-визуал кейса с fallback */}
                    <div className="lg:col-span-5 relative min-h-[280px] bg-gradient-to-br from-[#062B31] to-[#0F766E]">
                      <img
                        src={cs.imageSrc}
                        alt={cs.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover lg:absolute lg:inset-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04181C]/85 via-[#04181C]/20 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <div className="text-xs text-[#5EEAD4] font-medium">
                          {cs.categoryLabel} · {cs.patientInfo}
                        </div>
                        <div className="mt-2 grid grid-cols-3 gap-3 pt-3 border-t border-white/20 text-xs">
                          <div>
                            <div className="text-slate-300">Срок</div>
                            <div className="font-mono-num font-semibold mt-0.5">
                              {cs.resultMetrics.duration}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-300">Визиты</div>
                            <div className="font-mono-num font-semibold mt-0.5">
                              {cs.resultMetrics.visits}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-300">Итого</div>
                            <div className="font-mono-num font-semibold text-[#C8A26A] mt-0.5">
                              {formatKgs(cs.resultMetrics.totalKgs)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Детализация кейса + переключатель До / После */}
                    <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                          <h3 className="font-display text-2xl font-bold text-[#06242A] max-w-lg">
                            {cs.title}
                          </h3>
                          <div className="inline-flex p-1 rounded-lg bg-slate-100 border border-slate-200">
                            <button
                              type="button"
                              onClick={() => toggleCaseMode(cs.id, 'before')}
                              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                                mode === 'before'
                                  ? 'bg-[#06242A] text-white'
                                  : 'text-slate-600 hover:text-[#06242A]'
                              }`}
                            >
                              До лечения
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleCaseMode(cs.id, 'after')}
                              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                                mode === 'after'
                                  ? 'bg-turquoise-gradient text-white'
                                  : 'text-slate-600 hover:text-[#06242A]'
                              }`}
                            >
                              После лечения
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
                          <div>
                            <div className="text-xs font-semibold text-slate-500 mb-1.5">
                              Исходная ситуация
                            </div>
                            <p className="text-sm text-slate-700 leading-relaxed">{cs.situation}</p>
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[#0F766E] mb-1.5">
                              Что мы сделали
                            </div>
                            <p className="text-sm text-slate-700 leading-relaxed">{cs.solution}</p>
                          </div>
                        </div>

                        <div className="mt-6 rounded-xl bg-[#F5FBFA] border border-slate-200 p-4">
                          <div className="text-xs font-semibold text-[#06242A] mb-2.5">
                            {mode === 'before'
                              ? 'Клиническая картина на первом приеме:'
                              : 'Зафиксированный результат лечения:'}
                          </div>
                          <ul className="space-y-2">
                            {(mode === 'before' ? cs.beforeDetails : cs.afterDetails).map((point) => (
                              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                                <Check
                                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                                    mode === 'before' ? 'text-slate-400' : 'text-[#0D9488]'
                                  }`}
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs text-slate-500">
                          Похожая ситуация? Запишитесь на очный 3D-разбор с врачом.
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenBooking(cs.title)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-turquoise-gradient hover:brightness-110 text-white text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Хочу такой же результат
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* БЛОК 5. ЭКСПЕРТ / КОМАНДА */}
      <section id="doctors" className="bg-pearl-silk py-20 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <Reveal className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-[#0F766E] mb-2">
              03. Врачи клиники · Экспертиза
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06242A] tracking-tight">
              Вашу улыбку ведут профильные специалисты со стажем от 9 лет
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DOCTORS_TEAM.map((doc, idx) => (
              <Reveal key={doc.id} delay={idx * 0.06} className="flex">
                <article className="w-full flex flex-col justify-between rounded-2xl bg-white border border-slate-200 overflow-hidden">
                  <div>
                    <div className="aspect-[3/4] relative bg-gradient-to-b from-slate-100 to-slate-200 overflow-hidden">
                      <img
                        src={doc.imageSrc}
                        alt={`${doc.name} — ${doc.role}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-5">
                      <div className="text-xs text-[#0F766E] font-medium">
                        Стаж <span className="font-mono-num">{doc.experienceYears}</span> лет · {doc.role}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#06242A] mt-1">
                        {doc.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{doc.specialization}</p>
                      <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed">
                        {doc.education} · {doc.credentials}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => onOpenBooking('Консультация врача', doc.name)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-slate-300 hover:border-[#0D9488] hover:bg-turquoise-gradient hover:text-white text-[#06242A] text-xs font-semibold transition-all cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Записаться к врачу
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* БЛОК 6. КАК МЫ РАБОТАЕМ (5 ПРОЗРАЧНЫХ ШАГОВ) */}
      <section className="relative overflow-hidden bg-luxury-obsidian text-white py-20">
        <div className="pointer-events-none absolute inset-0 bg-luxury-grid opacity-45" />
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#DFC08D] mb-2">
                04. Понятный маршрут пациента
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                5 шагов от первого визита до гарантированного результата
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#DFC08D]" />
              <span>Фиксируем стоимость и сроки в договоре до начала лечения</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {WORK_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.06} className="flex">
                <div className="w-full rounded-xl bg-gradient-to-b from-[#0A3E45]/90 to-[#041D22]/90 border border-[#C8A26A]/20 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-4">
                      <span className="font-mono-num text-base font-bold text-[#DFC08D]">
                        {step.number}.
                      </span>
                      <span className="font-mono-num text-[11px] text-[#5EEAD4]">
                        {step.durationLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-white leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
