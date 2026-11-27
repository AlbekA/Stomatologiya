import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  CLINIC_IMAGES,
  DOCUMENTS_LIST,
  DocumentItem,
  FAQ_LIST,
  PRICING_TIERS,
  REVIEWS_LIST,
} from '../data/clinicData';
import { isValidKgPhone } from './Modals';
import { QuizCalculator } from './QuizCalculator';
import { Reveal } from './Reveal';

interface SectionsBottomProps {
  onOpenBooking: (service?: string, doctor?: string) => void;
  onPreviewDocument: (doc: DocumentItem) => void;
  onOpenLegal: (type: 'privacy' | 'consent') => void;
}

function formatKgs(amount: number): string {
  return `${amount.toLocaleString('ru-RU')} сом`;
}

export const SectionsBottom: React.FC<SectionsBottomProps> = ({
  onOpenBooking,
  onPreviewDocument,
  onOpenLegal,
}) => {
  // Block 7: Pricing mode
  const [paymentMode, setPaymentMode] = useState<'fixed' | 'installment'>('fixed');

  // Block 8: Review filter
  const [reviewFilter, setReviewFilter] = useState<'all' | 'implant' | 'family' | 'veneers'>('all');

  // Block 10: FAQ open state
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_LIST[0].id);

  // Block 12: Direct Contact Form
  const [contactName, setContactName] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('+996 ');
  const [contactMsg, setContactMsg] = useState<string>('');
  const [contactError, setContactError] = useState<string>('');
  const [contactDone, setContactDone] = useState<boolean>(false);

  const filteredReviews =
    reviewFilter === 'all'
      ? REVIEWS_LIST
      : REVIEWS_LIST.filter((r) => r.category === reviewFilter);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName.trim().length < 2) {
      setContactError('Пожалуйста, введите ваше имя.');
      return;
    }
    if (!isValidKgPhone(contactPhone)) {
      setContactError('Введите номер в формате +996 XXX XXX XXX.');
      return;
    }
    setContactError('');
    setContactDone(true);
  };

  return (
    <>
      {/* БЛОК 7. ТАРИФЫ / СТОИМОСТЬ */}
      <section id="pricing" className="bg-pearl-silk py-20 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-semibold text-[#0F766E] mb-2">
                05. Тарифы и рассрочка · Без скрытых доплат
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06242A] tracking-tight max-w-2xl">
                Понятная стоимость в сомах: оплата сразу или 0% рассрочка
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-lg bg-slate-200/80">
              <button
                type="button"
                onClick={() => setPaymentMode('fixed')}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  paymentMode === 'fixed'
                    ? 'bg-white text-[#06242A] shadow-sm'
                    : 'text-slate-600 hover:text-[#06242A]'
                }`}
              >
                Полный пакет (KGS)
              </button>
              <button
                type="button"
                onClick={() => setPaymentMode('installment')}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  paymentMode === 'installment'
                    ? 'bg-turquoise-gradient text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#06242A]'
                }`}
              >
                Рассрочка 0% (в месяц)
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING_TIERS.map((tier, idx) => {
              const isRec = Boolean(tier.recommended);
              return (
                <Reveal key={tier.id} delay={idx * 0.06} className="flex">
                  <div
                    className={`w-full flex flex-col justify-between rounded-2xl p-6 border ${
                      isRec
                        ? 'bg-gradient-to-br from-[#062B31] via-[#0A4248] to-[#04181C] text-white border-[#C8A26A]/45 shadow-xl'
                        : 'bg-white/95 text-[#06242A] border-slate-200/90'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-xs font-medium mb-2 ${
                          isRec ? 'text-[#DFC08D]' : 'text-[#0F766E]'
                        }`}
                      >
                        {tier.badgeText}
                      </div>
                      <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                      <p
                        className={`text-xs mt-1.5 leading-relaxed ${
                          isRec ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {tier.subtitle}
                      </p>

                      <div
                        className={`my-6 pb-5 border-b ${
                          isRec ? 'border-white/15' : 'border-slate-100'
                        }`}
                      >
                        {paymentMode === 'fixed' ? (
                          <>
                            <div className="font-display font-mono-num text-2xl font-bold">
                              {tier.pricePrefix}
                              {formatKgs(tier.fixedPriceKgs)}
                            </div>
                            <div
                              className={`text-[11px] mt-1 ${
                                isRec ? 'text-slate-400' : 'text-slate-500'
                              }`}
                            >
                              Фиксированная смета по договору
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="font-display font-mono-num text-2xl font-bold">
                              {tier.installmentMonths > 1
                                ? `${formatKgs(tier.installmentMonthlyKgs)} / мес`
                                : formatKgs(tier.fixedPriceKgs)}
                            </div>
                            <div
                              className={`text-[11px] mt-1 ${
                                isRec ? 'text-slate-400' : 'text-slate-500'
                              }`}
                            >
                              {tier.installmentMonths > 1
                                ? `Без переплаты на ${tier.installmentMonths} мес.`
                                : 'Разовый визит без рассрочки'}
                            </div>
                          </>
                        )}
                      </div>

                      <ul className="space-y-2.5 text-xs leading-relaxed">
                        {tier.included.map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <Check
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                isRec ? 'text-[#DFC08D]' : 'text-[#0D9488]'
                              }`}
                            />
                            <span className={isRec ? 'text-slate-200' : 'text-slate-700'}>
                              {line}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenBooking(tier.name)}
                      className={`mt-7 w-full py-2.5 px-4 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        isRec
                          ? 'bg-gold-gradient hover:brightness-105 text-[#04181C] font-bold'
                          : 'bg-turquoise-gradient hover:brightness-110 text-white'
                      }`}
                    >
                      Зафиксировать цену
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* БЛОК 8. ОТЗЫВЫ (2ГИС И GOOGLE КАРТЫ) */}
      <section className="bg-ivory-porcelain py-20 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-semibold text-[#0F766E] mb-2">
                06. Отзывы пациентов · 2ГИС и Google Карты (4,9 / 5)
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06242A] tracking-tight">
                Почему нас рекомендуют семьям и друзьям в Бишкеке
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              {(
                [
                  { id: 'all', label: 'Все отзывы' },
                  { id: 'implant', label: 'Имплантация' },
                  { id: 'family', label: 'Дети и семья' },
                  { id: 'veneers', label: 'Виниры' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setReviewFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    reviewFilter === tab.id
                      ? 'bg-white text-[#06242A] shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-[#06242A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReviews.map((rev, idx) => (
              <Reveal key={rev.id} delay={idx * 0.06} className="flex">
                <article className="w-full rounded-2xl bg-white/90 border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                      <span className="font-semibold text-[#06242A]">{rev.source}</span>
                      <span className="font-mono-num font-semibold text-[#0F766E]">
                        Оценка {rev.rating} / 5,0
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                      «{rev.quote}»
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-semibold text-[#06242A]">{rev.author}</div>
                      <div className="text-slate-500">{rev.meta}</div>
                    </div>
                    <div className="text-[#0F766E] font-medium">{rev.outcome}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* БЛОК 9. ДОКУМЕНТЫ И РЕГАЛИИ */}
      <section className="bg-pearl-silk py-20 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <Reveal className="max-w-2xl mb-10">
            <div className="text-xs font-semibold text-[#0F766E] mb-2">
              07. Лицензии и стандарты · Юридическая чистота
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06242A] tracking-tight">
              Подлинность оборудования и государственная лицензия КР
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DOCUMENTS_LIST.map((doc, idx) => (
              <Reveal key={doc.id} delay={idx * 0.06} className="flex">
                <button
                  type="button"
                  onClick={() => onPreviewDocument(doc)}
                  className="w-full text-left rounded-xl bg-white/95 border border-slate-200 hover:border-[#0D9488] p-5 transition-colors flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono-num text-slate-500 mb-3">
                      <span>{doc.code}</span>
                      <FileText className="w-4 h-4 text-[#0D9488]" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#06242A] leading-snug">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2">{doc.issuer}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0F766E]">
                    <span>Открыть скан и детали</span>
                    <span>{doc.year}</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* БЛОК 10. FAQ (ВОПРОСЫ И ОТВЕТЫ) */}
      <section className="bg-ivory-porcelain py-20 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Reveal className="lg:col-span-4">
              <div className="text-xs font-semibold text-[#0F766E] mb-2">
                08. Частые вопросы пациентов
              </div>
              <h2 className="font-display text-3xl font-bold text-[#06242A] tracking-tight">
                Честные ответы перед записью
              </h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                Собрали вопросы, которые чаще всего задают перед первым визитом в клинику в Бишкеке.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8 divide-y divide-slate-200 border-y border-slate-200">
              {FAQ_LIST.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#06242A]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0D9488]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm text-slate-600 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </Reveal>
          </div>
        </div>
      </section>

      {/* БЛОК 11. КВИЗ-КАЛЬКУЛЯТОР */}
      <QuizCalculator />

      {/* БЛОК 12. КОНТАКТЫ (БИШКЕК: КАБИНЕТЫ, ОРИЕНТИРЫ, МЕССЕНДЖЕРЫ, ФОРМА) */}
      <section id="contacts" className="bg-pearl-silk py-20 border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <Reveal className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-[#0F766E] mb-2">
              10. Контакты и запись · Центр Бишкека
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#06242A] tracking-tight">
              Удобный подъезд с пр. Чынгыза Айтматова и собственная парковка
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Фото лечебного кабинета + адресные реквизиты */}
            <Reveal className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 overflow-hidden bg-white">
              <div className="aspect-[16/9] relative bg-gradient-to-br from-[#062B31] to-[#0F766E]">
                <img
                  src={CLINIC_IMAGES.microscopeSuite}
                  alt="Кабинет клиники Saphir Dental с микроскопом Zeiss в Бишкеке"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-slate-500">Адрес клиники</div>
                      <div className="text-sm font-semibold text-[#06242A]">
                        г. Бишкек, пр. Чынгыза Айтматова, 42
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Ориентир: пересечение с ул. Токтогула, парковка для пациентов у входа
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs text-slate-500">График работы</div>
                      <div className="text-sm font-semibold text-[#06242A]">
                        Пн–Вс: 09:00 – 20:00 без выходных
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <a
                    href="tel:+996555123456"
                    className="flex items-center gap-2.5 text-sm font-mono-num font-bold text-[#06242A] hover:text-[#0F766E]"
                  >
                    <Phone className="w-4 h-4 text-[#0D9488]" />
                    +996 (555) 123-456
                  </a>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <a
                      href="https://wa.me/996555123456"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-turquoise-gradient hover:brightness-110 text-white text-xs font-semibold transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href="https://instagram.com/saphirdental.kg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#0F766E] to-[#14B8A6] hover:brightness-110 text-white text-xs font-semibold transition-all"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      Инстаграм
                    </a>
                    <a
                      href="https://t.me/saphirdental_kg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 hover:border-[#0D9488] text-[#06242A] text-xs font-semibold transition-colors"
                    >
                      Telegram
                    </a>
                    <a
                      href="https://2gis.kg/bishkek"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 hover:border-[#0D9488] text-[#06242A] text-xs font-semibold transition-colors"
                    >
                      Маршрут в 2ГИС
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Быстрая форма обратной связи */}
            <Reveal delay={0.08} className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
              {!contactDone ? (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#06242A]">
                      Перезвонить за 10 минут
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Оставьте номер — администратор подберет удобное окно к нужному врачу.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Ваше имя
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Например, Асель"
                      className="w-full rounded-lg bg-[#F5FBFA] border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Телефон (КР)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+996 555 000 000"
                      className="w-full rounded-lg bg-[#F5FBFA] border border-slate-300 px-3.5 py-2.5 text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Комментарий (необязательно)
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Какая услуга интересует или удобное время"
                      className="w-full rounded-lg bg-[#F5FBFA] border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                    />
                  </div>

                  {contactError && (
                    <div className="text-xs font-medium text-red-600">{contactError}</div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 px-5 rounded-lg bg-turquoise-gradient hover:brightness-110 text-white font-semibold text-sm transition-all cursor-pointer shadow-md"
                  >
                    Отправить заявку
                  </button>

                  <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                    <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <span>Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.</span>
                  </div>
                </form>
              ) : (
                <div className="my-auto text-center py-8">
                  <CheckCircle2 className="w-11 h-11 text-[#0D9488] mx-auto mb-3" />
                  <h3 className="font-display text-xl font-bold text-[#06242A]">
                    Заявка отправлена, {contactName}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2">
                    Координатор клиники перезвонит на <span className="font-mono-num font-semibold">{contactPhone}</span> в течение 10 минут.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactDone(false);
                      setContactMsg('');
                    }}
                    className="mt-5 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                  >
                    Отправить еще одно обращение
                  </button>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* БЛОК 13. ФУТЕР */}
      <footer className="bg-luxury-obsidian text-slate-300 py-12 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="font-display text-lg font-bold text-white">Saphir Dental</div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-sm">
                Семейная премиум-стоматология полного цикла в Бишкеке. Лечение под микроскопом Zeiss, 3D-имплантация и эстетика улыбки с гарантией по договору.
              </p>
            </div>

            <div className="md:col-span-4 text-xs space-y-1.5 text-slate-400">
              <div className="font-semibold text-white mb-2">Реквизиты клиники</div>
              <div>ОсОО «Сафир Дентал Клиник»</div>
              <div className="font-mono-num">ИНН 01908201210452 · ОКПО 28491032</div>
              <div>Лицензия МЗ КР № 04892 (бессрочная)</div>
              <div>г. Бишкек, пр. Чынгыза Айтматова, 42</div>
            </div>

            <div className="md:col-span-3 text-xs space-y-2">
              <div className="font-semibold text-white mb-2">Правовая информация</div>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="block text-left text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Политика конфиденциальности
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('consent')}
                className="block text-left text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Согласие на обработку персональных данных
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>© {new Date().getFullYear()} Saphir Dental Bishkek. Все права защищены.</div>
            <div>Имеются противопоказания. Необходима консультация специалиста.</div>
          </div>
        </div>
      </footer>
    </>
  );
};
