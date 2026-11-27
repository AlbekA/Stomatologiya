import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileCheck2, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { DocumentItem } from '../data/clinicData';

export interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  preselectedDoctor?: string;
}

export function normalizeKgPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  return digits;
}

export function isValidKgPhone(raw: string): boolean {
  const digits = normalizeKgPhone(raw);
  return digits.length >= 9 && digits.length <= 13;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  preselectedDoctor,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+996 ');
  const [topic, setTopic] = useState(preselectedService || '3D-диагностика и консультация');
  const [doctor, setDoctor] = useState(preselectedDoctor || 'Любой свободный специалист');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTopic(preselectedService || '3D-диагностика и консультация');
      setDoctor(preselectedDoctor || 'Любой свободный специалист');
      setError('');
      setSubmittedCode(null);
    }
  }, [isOpen, preselectedService, preselectedDoctor]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Пожалуйста, укажите ваше имя.');
      return;
    }
    if (!isValidKgPhone(phone)) {
      setError('Введите корректный номер телефона в формате +996 XXX XXX XXX.');
      return;
    }
    if (!consent) {
      setError('Необходимо согласие на обработку персональных данных.');
      return;
    }
    const orderNum = `SD-${Math.floor(1000 + Math.random() * 9000)}`;
    setError('');
    setSubmittedCode(orderNum);
  };

  const whatsappUrl = `https://wa.me/996555123456?text=${encodeURIComponent(
    `Здравствуйте! Меня зовут ${name || 'Пациент'}. Хочу записаться в Saphir Dental (${topic}${doctor ? `, врач: ${doctor}` : ''}). Мой телефон: ${phone}`,
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04181C]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl text-[#06242A]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно записи"
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submittedCode ? (
          <>
            <div className="text-xs font-medium text-[#0F766E] mb-1">
              Запись на прием · Бишкек, пр. Ч. Айтматова, 42
            </div>
            <h3 id="booking-modal-title" className="font-display text-2xl font-bold text-[#06242A]">
              Записаться в Saphir Dental
            </h3>
            <p className="text-sm text-slate-600 mt-1.5">
              Администратор перезвонит в течение 10 минут, подберет удобное время и закрепит за вами цену в сомах.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="modal-name">
                  Ваше имя
                </label>
                <input
                  id="modal-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Например, Айбек"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#06242A] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="modal-phone">
                  Телефон или WhatsApp (КР)
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+996 555 000 000"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono-num text-[#06242A] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="modal-topic">
                    Направление
                  </label>
                  <select
                    id="modal-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-[#06242A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                  >
                    <option>3D-диагностика и консультация</option>
                    <option>Навигационная 3D-имплантация под ключ</option>
                    <option>Керамические виниры E-max (Швейцария)</option>
                    <option>Лечение кариеса и каналов под микроскопом Zeiss</option>
                    <option>Бережная детская стоматология без слез</option>
                    <option>Швейцарская профгигиена EMS Airflow Prophylaxis</option>
                    <option>Цифровые элайнеры и самолигирующие брекеты</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5" htmlFor="modal-doctor">
                    Специалист
                  </label>
                  <select
                    id="modal-doctor"
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-[#06242A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                  >
                    <option>Любой свободный специалист</option>
                    <option>Адиль Асанович Хан (Имплантолог)</option>
                    <option>Айгерим Искакова (Ортопед-эстетист)</option>
                    <option>Гульмира Ахметова (Детский врач)</option>
                    <option>Тимур Бектуров (Ортодонт)</option>
                  </select>
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-[#0F766E] focus:ring-[#0D9488]"
                />
                <span>
                  Даю согласие на обработку персональных данных в соответствии с законодательством КР.
                </span>
              </label>

              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-lg bg-turquoise-gradient hover:brightness-110 text-white font-semibold text-sm transition-all cursor-pointer shadow-md"
              >
                Подтвердить запись на прием
              </button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="w-12 h-12 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center mx-auto mb-4 text-[#0F766E]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="font-mono-num text-xs font-semibold text-[#0F766E]">
              Заявка #{submittedCode} принята
            </div>
            <h3 className="font-display text-2xl font-bold text-[#06242A] mt-1">
              Ждем вас в Saphir Dental, {name}
            </h3>
            <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
              Координатор свяжется по номеру <span className="font-mono-num font-semibold">{phone}</span> в ближайшие 10 минут, чтобы подтвердить удобное время.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg bg-turquoise-gradient hover:brightness-110 text-white text-sm font-medium transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Написать в WhatsApp сейчас
              </a>
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors cursor-pointer"
              >
                Вернуться на сайт
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const DocumentPreviewModal: React.FC<{
  doc: DocumentItem | null;
  onClose: () => void;
}> = ({ doc, onClose }) => {
  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04181C]/80 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть документ"
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="rounded-xl border border-slate-200 bg-[#F5FBFA] p-6">
          <div className="flex items-center justify-between text-xs text-slate-500 font-mono-num pb-4 border-b border-slate-200">
            <span>{doc.code}</span>
            <span>{doc.year}</span>
          </div>
          <div className="my-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#08333B] to-[#04181C] text-[#DFC08D] flex items-center justify-center shrink-0">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#06242A]">{doc.title}</h3>
              <p className="text-xs font-medium text-[#0F766E] mt-1">{doc.issuer}</p>
            </div>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{doc.details}</p>
          <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 text-[#0F766E] font-medium">
              <ShieldCheck className="w-4 h-4" />
              Оригинал размещен в зоне ресепшн клиники
            </span>
            <span className="font-mono-num">ОсОО «Сафир Дентал»</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LegalModal: React.FC<{
  type: 'privacy' | 'consent' | null;
  onClose: () => void;
}> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04181C]/80 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl text-[#06242A]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть документ"
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-display text-xl font-bold">
          {type === 'privacy'
            ? 'Политика конфиденциальности ОсОО «Сафир Дентал»'
            : 'Согласие на обработку персональных данных'}
        </h3>
        <div className="mt-4 space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            Настоящий документ разработан в соответствии с Законом Кыргызской Республики «Об информации персонального характера» и регулирует порядок обработки данных пациентов клиники Saphir Dental (г. Бишкек, пр. Чынгыза Айтматова, 42).
          </p>
          <p>
            Персональные данные (ФИО, номер телефона, сведения о желаемой медицинской услуге) используются исключительно для обратной связи, записи к профильному врачу, подготовки предварительного плана лечения и соблюдения врачебной тайны.
          </p>
          <p>
            Клиника не передает контактные данные третьим лицам и рекламным сетям. По любому вопросу удаления или уточнения данных вы можете обратиться по телефону{' '}
            <span className="font-mono-num font-semibold text-[#06242A]">+996 (555) 123-456</span>.
          </p>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-5 rounded-lg bg-turquoise-gradient text-white text-sm font-medium hover:brightness-110 cursor-pointer"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
};
