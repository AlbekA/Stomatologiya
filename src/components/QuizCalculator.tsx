import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { isValidKgPhone } from './Modals';
import { Reveal } from './Reveal';

interface GoalOption {
  id: string;
  title: string;
  subtitle: string;
  doctor: string;
  visits: string;
  baseMin: number;
  baseMax: number;
}

const QUIZ_GOALS: GoalOption[] = [
  {
    id: 'implant',
    title: 'Восстановить утраченный зуб (3D-имплантация)',
    subtitle: 'Титановые импланты Straumann / Osstem с циркониевой коронкой под ключ',
    doctor: 'Адиль Асанович Хан · Главный имплантолог',
    visits: '2–3 визита',
    baseMin: 34500,
    baseMax: 62000,
  },
  {
    id: 'veneers',
    title: 'Создать эстетичную улыбку (виниры E-max)',
    subtitle: 'Ультратонкая швейцарская керамика с цифровым тест-драйвом формы',
    doctor: 'Айгерим Искакова · Ортопед-эстетист',
    visits: '3 визита за 9 дней',
    baseMin: 26000,
    baseMax: 156000,
  },
  {
    id: 'therapy',
    title: 'Вылечить кариес, каналы или пройти чистку',
    subtitle: 'Сохранение живых тканей под микроскопом Zeiss + гигиена EMS Airflow',
    doctor: 'Гульмира Ахметова · Терапевт-микроскопист',
    visits: '1–2 визита',
    baseMin: 3900,
    baseMax: 16500,
  },
  {
    id: 'child',
    title: 'Записать ребенка на бережный прием',
    subtitle: 'Мягкая игровая адаптация, лечение без слез или во сне',
    doctor: 'Гульмира Ахметова · Детский стоматолог',
    visits: '1 визит',
    baseMin: 3200,
    baseMax: 9500,
  },
  {
    id: 'ortho',
    title: 'Исправить прикус (элайнеры / брекеты)',
    subtitle: 'Цифровое 3D-сканирование 3Shape с прогнозом улыбки на экране',
    doctor: 'Тимур Бектуров · Ведущий ортодонт',
    visits: 'Осмотр раз в 6 недель',
    baseMin: 58000,
    baseMax: 148000,
  },
];

const QUIZ_ZONES = [
  { id: '1', label: '1 зуб или профилактика', hint: 'Точечное решение задачи', mult: 1 },
  { id: '2-3', label: '2–3 зуба', hint: 'Комплексное восстановление сектора', mult: 1.85 },
  { id: 'smile', label: 'Зона улыбки (4–8 зубов)', hint: 'Гармония цвета и пропорций', mult: 2.65 },
  { id: 'checkup', label: 'Полная 3D-диагностика и план', hint: 'КЛКТ + консультация консилиума', mult: 1 },
];

const QUIZ_COMFORT = [
  {
    id: 'local',
    label: 'Компьютерная анестезия STA',
    hint: 'Входит в стоимость — безболезненная микроподача без распирания тканей',
  },
  {
    id: 'sedation',
    label: 'Мягкая седация (лечение во сне)',
    hint: 'Полное снятие тревожности под контролем штатного анестезиолога',
  },
  {
    id: 'child-adapt',
    label: 'Игровая адаптация для ребенка',
    hint: 'Знакомство с врачом, мультфильмы и отсутствие страха перед кабинетом',
  },
];

const QUIZ_PAYMENT = [
  {
    id: 'full',
    label: 'Единовременная оплата (выгода 5%)',
    hint: 'Дополнительная привилегия при полном расчете в день старта',
    discount: 0.95,
    months: 1,
  },
  {
    id: 'stages',
    label: 'Поэтапная оплата (50% / 50%)',
    hint: 'Первая часть на хирургическом этапе, вторая — при фиксации коронки',
    discount: 1,
    months: 2,
  },
  {
    id: 'installment',
    label: 'Внутренняя рассрочка 0% до 12 мес.',
    hint: 'Без банков и переплат по паспорту КР',
    discount: 1,
    months: 12,
  },
];

function formatKgs(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} сом`;
}

export const QuizCalculator: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [goalId, setGoalId] = useState<string>('implant');
  const [zoneId, setZoneId] = useState<string>('1');
  const [comfortId, setComfortId] = useState<string>('local');
  const [paymentId, setPaymentId] = useState<string>('installment');

  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('+996 ');
  const [channel, setChannel] = useState<'whatsapp' | 'phone' | 'telegram'>('whatsapp');
  const [error, setError] = useState<string>('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const totalSteps = 5;
  const progressPct = Math.round((step / totalSteps) * 100);

  const goal = QUIZ_GOALS.find((g) => g.id === goalId) || QUIZ_GOALS[0];
  const zone = QUIZ_ZONES.find((z) => z.id === zoneId) || QUIZ_ZONES[0];
  const comfort = QUIZ_COMFORT.find((c) => c.id === comfortId) || QUIZ_COMFORT[0];
  const payment = QUIZ_PAYMENT.find((p) => p.id === paymentId) || QUIZ_PAYMENT[2];

  const estMin = Math.round((goal.baseMin * zone.mult * payment.discount) / 500) * 500;
  const estMax = Math.round((goal.baseMax * zone.mult * payment.discount) / 500) * 500;
  const monthlyMin = Math.round(estMin / payment.months / 100) * 100;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Пожалуйста, укажите ваше имя для персонального плана.');
      return;
    }
    if (!isValidKgPhone(phone)) {
      setError('Введите корректный номер телефона в формате +996 XXX XXX XXX.');
      return;
    }
    setError('');
    setSubmittedCode(`PLAN-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const whatsappText = encodeURIComponent(
    `Здравствуйте! Прошел(а) квиз-калькулятор в Saphir Dental.\nЗадача: ${goal.title}\nОбъем: ${zone.label}\nКомфорт: ${comfort.label}\nОплата: ${payment.label}\nОриентир по смете: ${formatKgs(estMin)} – ${formatKgs(estMax)}.\nМеня зовут ${name}, тел: ${phone}.`,
  );

  return (
    <section
      id="quiz"
      className="relative overflow-hidden bg-luxury-obsidian text-white py-20 lg:py-24 border-y border-white/10"
    >
      {/* Subtle architectural grid overlay */}
      <div className="pointer-events-none absolute inset-0 bg-luxury-grid opacity-55" />

      <div className="relative max-w-[1040px] mx-auto px-4 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-semibold text-[#DFC08D] tracking-wide mb-2.5">
            09. Квиз-калькулятор плана лечения · 45 секунд
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Подберите персональный план лечения и узнайте ориентир стоимости в сомах
          </h2>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed">
            Ответьте на 4 вопроса — мы подготовим предварительную смету, подберем профильного врача и закрепим скидку 50% на 3D-снимок КЛКТ.
          </p>
        </Reveal>

        {/* Premium Quiz Card */}
        <Reveal delay={0.08} className="rounded-2xl bg-gradient-to-br from-[#073036]/95 via-[#052328]/95 to-[#04181C]/95 border border-[#C8A26A]/25 p-6 sm:p-9 shadow-[0_25px_70px_rgba(2,16,20,0.65)]">
          {!submittedCode ? (
            <>
              {/* Top Step & Progress Bar */}
              <div className="mb-8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-num font-semibold text-[#DFC08D]">
                      Шаг 0{step} / 0{totalSteps}
                    </span>
                    <span className="text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-300">
                      {step < 5 ? 'Подбор клинических параметров' : 'Персональный план готов'}
                    </span>
                  </div>
                  <div className="font-mono-num text-xs text-[#5EEAD4]">
                    Готовность: {progressPct}%
                  </div>
                </div>

                {/* Segmented Gold-to-Turquoise Progress Bar */}
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#C8A26A] via-[#DFC08D] to-[#2DD4BF] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="mt-3 grid grid-cols-5 gap-2 text-[11px] font-mono-num">
                  {[
                    { n: 1, label: 'Задача' },
                    { n: 2, label: 'Объем' },
                    { n: 3, label: 'Комфорт' },
                    { n: 4, label: 'Оплата' },
                    { n: 5, label: 'План' },
                  ].map((item) => (
                    <button
                      key={item.n}
                      type="button"
                      disabled={item.n > step}
                      onClick={() => item.n <= step && setStep(item.n)}
                      className={`text-left truncate transition-colors ${
                        item.n === step
                          ? 'text-[#DFC08D] font-semibold'
                          : item.n < step
                            ? 'text-slate-300 hover:text-white cursor-pointer'
                            : 'text-slate-500 cursor-default'
                      }`}
                    >
                      0{item.n}. {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
              {/* STEP 1 */}
              {step === 1 && (
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
                    Какую задачу вы хотите решить в первую очередь?
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {QUIZ_GOALS.map((item) => {
                      const active = goalId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setGoalId(item.id)}
                          className={`text-left px-5 py-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer ${
                            active
                              ? 'bg-gradient-to-r from-[#0D9488]/40 to-[#08333B] border-[#C8A26A]/70 text-white'
                              : 'bg-[#04181C]/75 border-white/10 text-slate-200 hover:border-white/30'
                          }`}
                        >
                          <div>
                            <div className="font-display text-sm sm:text-base font-semibold">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-400 mt-0.5">{item.subtitle}</div>
                          </div>
                          <div className="font-mono-num text-xs font-semibold text-[#DFC08D] whitespace-nowrap shrink-0">
                            от {formatKgs(item.baseMin)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
                    Какой примерный объем работы требуется?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {QUIZ_ZONES.map((item) => {
                      const active = zoneId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setZoneId(item.id)}
                          className={`text-left px-5 py-4 rounded-xl border transition-all cursor-pointer ${
                            active
                              ? 'bg-gradient-to-br from-[#0D9488]/40 to-[#08333B] border-[#C8A26A]/70 text-white'
                              : 'bg-[#04181C]/75 border-white/10 text-slate-200 hover:border-white/30'
                          }`}
                        >
                          <div className="font-display text-base font-semibold">{item.label}</div>
                          <div className="text-xs text-slate-400 mt-1">{item.hint}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
                    Выберите комфортный уровень обезболивания
                  </h3>
                  <div className="grid grid-cols-1 gap-3.5">
                    {QUIZ_COMFORT.map((item) => {
                      const active = comfortId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setComfortId(item.id)}
                          className={`text-left px-5 py-4 rounded-xl border transition-all cursor-pointer ${
                            active
                              ? 'bg-gradient-to-r from-[#0D9488]/40 to-[#08333B] border-[#C8A26A]/70 text-white'
                              : 'bg-[#04181C]/75 border-white/10 text-slate-200 hover:border-white/30'
                          }`}
                        >
                          <div className="font-display text-base font-semibold">{item.label}</div>
                          <div className="text-xs text-slate-400 mt-1">{item.hint}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
                    Какой формат оплаты вам удобнее?
                  </h3>
                  <div className="grid grid-cols-1 gap-3.5">
                    {QUIZ_PAYMENT.map((item) => {
                      const active = paymentId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPaymentId(item.id)}
                          className={`text-left px-5 py-4 rounded-xl border transition-all cursor-pointer ${
                            active
                              ? 'bg-gradient-to-r from-[#0D9488]/40 to-[#08333B] border-[#C8A26A]/70 text-white'
                              : 'bg-[#04181C]/75 border-white/10 text-slate-200 hover:border-white/30'
                          }`}
                        >
                          <div className="font-display text-base font-semibold">{item.label}</div>
                          <div className="text-xs text-slate-400 mt-1">{item.hint}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5: PERSONALIZED PLAN SUMMARY + CONTACT FORM */}
              {step === 5 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
                  {/* Подобранный план лечения */}
                  <div className="lg:col-span-6 rounded-xl bg-[#04181C] border border-[#C8A26A]/40 p-6 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-semibold text-[#DFC08D] mb-2">
                        Ваш предварительный клинический план
                      </div>
                      <h3 className="font-display text-xl font-bold text-white leading-snug">
                        {goal.title}
                      </h3>

                      <div className="mt-5 pb-5 border-b border-white/10">
                        <div className="text-xs text-slate-400">Ориентир бюджета в KGS</div>
                        <div className="font-display font-mono-num text-2xl sm:text-3xl font-bold text-white mt-1">
                          {formatKgs(estMin)} — {formatKgs(estMax)}
                        </div>
                        {payment.months > 1 && (
                          <div className="text-xs text-[#5EEAD4] font-mono-num mt-1">
                            Или от {formatKgs(monthlyMin)} / мес при рассрочке на {payment.months} мес.
                          </div>
                        )}
                      </div>

                      <dl className="mt-5 space-y-3 text-xs">
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-400">Профильный врач</dt>
                          <dd className="text-right font-medium text-white">{goal.doctor}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-400">Объем</dt>
                          <dd className="text-right font-medium text-white">{zone.label}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-400">Ориентир по сроку</dt>
                          <dd className="text-right font-mono-num font-medium text-white">
                            {goal.visits}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-400">Обезболивание</dt>
                          <dd className="text-right font-medium text-white">{comfort.label}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 text-xs text-[#DFC08D] flex items-center gap-2">
                      <CalendarCheck2 className="w-4 h-4 shrink-0" />
                      <span>К плану прилагается скидка 50% на 3D-снимок КЛКТ</span>
                    </div>
                  </div>

                  {/* Форма сбора контактов */}
                  <form
                    onSubmit={handleSubmit}
                    className="lg:col-span-6 rounded-xl bg-white text-[#06242A] p-6 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-display text-xl font-bold text-[#06242A]">
                          Получите персональную консультацию и смету
                        </h4>
                        <p className="text-xs text-slate-600 mt-1">
                          Координатор клиники свяжется выбранным способом, ответит на вопросы и закрепит бонус за вашим номером.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="quiz-name-input"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Ваше имя
                        </label>
                        <input
                          id="quiz-name-input"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Например, Айсулуу"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="quiz-phone-input"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Телефон (КР)
                        </label>
                        <input
                          id="quiz-phone-input"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+996 555 000 000"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                        />
                      </div>

                      <div>
                        <div className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Куда отправить план лечения?
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {(
                            [
                              { id: 'whatsapp', label: 'WhatsApp' },
                              { id: 'phone', label: 'Звонок' },
                              { id: 'telegram', label: 'Telegram' },
                            ] as const
                          ).map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setChannel(opt.id)}
                              className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                                channel === opt.id
                                  ? 'bg-[#06242A] border-[#06242A] text-white'
                                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {error && (
                        <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">
                          {error}
                        </div>
                      )}
                    </div>

                    <div className="mt-5">
                      <button
                        type="submit"
                        className="w-full py-3.5 px-5 rounded-lg bg-gold-gradient hover:brightness-105 text-[#04181C] font-bold text-sm transition-all cursor-pointer shadow-md"
                      >
                        Получить план лечения и консультацию
                      </button>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-2.5">
                        <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                        <span>Конфиденциальность данных защищена врачебной тайной.</span>
                      </div>
                    </div>
                  </form>
                </div>
              )}
              </motion.div>

              {/* Bottom Step Navigation */}
              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Предыдущий шаг
                </button>

                {step < totalSteps && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-turquoise-gradient hover:brightness-110 text-white text-xs font-semibold transition-all cursor-pointer shadow-lg"
                  >
                    {step === 4 ? 'Показать мой план лечения' : 'Следующий шаг'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="py-6">
              <div className="flex flex-wrap items-center gap-3 text-[#5EEAD4] mb-3">
                <CheckCircle2 className="w-6 h-6" />
                <span className="font-mono-num text-xs font-semibold">
                  Заявка #{submittedCode} · Скидка 50% на 3D КЛКТ закреплена
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Персональный план сформирован для вас, {name}
              </h3>
              <p className="text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
                Врач-куратор <span className="text-white font-semibold">{goal.doctor}</span> изучит ваши параметры ({zone.label.toLowerCase()}, ориентир {formatKgs(estMin)} – {formatKgs(estMax)}). Администратор свяжется с вами через{' '}
                <span className="text-[#DFC08D] font-semibold">
                  {channel === 'whatsapp' ? 'WhatsApp' : channel === 'telegram' ? 'Telegram' : 'телефон'}
                </span>{' '}
                по номеру <span className="font-mono-num">{phone}</span> в течение 10 минут.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-[#04181C] border border-white/10 p-4 flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#DFC08D] mt-0.5 shrink-0" />
                  <span className="text-slate-200">
                    Подготовка: возьмите прошлые снимки, если они сохранились.
                  </span>
                </div>
                <div className="rounded-xl bg-[#04181C] border border-white/10 p-4 flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#DFC08D] mt-0.5 shrink-0" />
                  <span className="text-slate-200">
                    Перед визитом желательно легко перекусить за 1 час до приема.
                  </span>
                </div>
                <div className="rounded-xl bg-[#04181C] border border-white/10 p-4 flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#DFC08D] mt-0.5 shrink-0" />
                  <span className="text-slate-200">
                    На месте сделаем 3D-снимок и зафиксируем финальную смету в договоре.
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={`https://wa.me/996555123456?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold-gradient text-[#04181C] font-bold text-xs transition-all hover:brightness-105"
                >
                  <MessageCircle className="w-4 h-4" />
                  Отправить расчет в WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedCode(null);
                    setStep(1);
                  }}
                  className="text-xs text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Пройти квиз заново
                </button>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
};
