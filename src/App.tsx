import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import { DocumentItem } from './data/clinicData';
import { BookingModal, DocumentPreviewModal, LegalModal } from './components/Modals';
import { SectionsTop } from './components/SectionsTop';
import { SectionsBottom } from './components/SectionsBottom';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingState, setBookingState] = useState<{
    isOpen: boolean;
    service?: string;
    doctor?: string;
  }>({ isOpen: false });
  const [activeDocument, setActiveDocument] = useState<DocumentItem | null>(null);
  const [legalType, setLegalType] = useState<'privacy' | 'consent' | null>(null);

  const handleOpenBooking = (service?: string, doctor?: string) => {
    setBookingState({ isOpen: true, service, doctor });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5FBFA] text-[#06242A]">
        {/* Строгий трехзонный светлый Top Bar Contract */}
        <header className="sticky top-0 z-40 bg-white/95 border-b border-slate-200/80 text-[#06242A] shadow-[0_1px_12px_rgba(6,36,42,0.04)]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
            {/* Зона 1: Единострочный логотип-слово */}
            <a
              href="#"
              className="font-display text-lg font-bold tracking-tight text-[#06242A] whitespace-nowrap shrink-0"
            >
              Saphir Dental
            </a>

            {/* Зона 2: 5 однострочных навигационных ссылок */}
            <nav
              aria-label="Основная навигация"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
            >
              <a
                href="#services"
                className="hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
              >
                Услуги
              </a>
              <a
                href="#cases"
                className="hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
              >
                Кейсы
              </a>
              <a
                href="#doctors"
                className="hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
              >
                Врачи
              </a>
              <a
                href="#pricing"
                className="hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
              >
                Тарифы
              </a>
              <a
                href="#quiz"
                className="hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0"
              >
                Калькулятор
              </a>
            </nav>

            {/* Зона 3: 1 основное целевое действие */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenBooking('3D-диагностика и консультация')}
                className="px-4 py-2 rounded-lg bg-turquoise-gradient hover:brightness-110 text-white text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                Записаться
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Открыть меню"
                className="md:hidden p-2 rounded-lg text-slate-600 hover:text-[#06242A] hover:bg-slate-100 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Мобильная выпадающая навигация */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
              {[
                { href: '#services', label: 'Услуги' },
                { href: '#cases', label: 'Кейсы' },
                { href: '#doctors', label: 'Врачи' },
                { href: '#pricing', label: 'Тарифы' },
                { href: '#quiz', label: 'Калькулятор' },
                { href: '#contacts', label: 'Контакты' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-sm font-medium text-slate-700 hover:text-[#0F766E]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </header>

        <main className="flex-1">
          <SectionsTop onOpenBooking={handleOpenBooking} />
          <SectionsBottom
            onOpenBooking={handleOpenBooking}
            onPreviewDocument={setActiveDocument}
            onOpenLegal={setLegalType}
          />
        </main>

        <BookingModal
          isOpen={bookingState.isOpen}
          onClose={() => setBookingState({ isOpen: false })}
          preselectedService={bookingState.service}
          preselectedDoctor={bookingState.doctor}
        />

        <DocumentPreviewModal doc={activeDocument} onClose={() => setActiveDocument(null)} />

        <LegalModal type={legalType} onClose={() => setLegalType(null)} />

        {/* Плавающая кнопка консультации в WhatsApp */}
        <a
          href={`https://wa.me/996555123456?text=${encodeURIComponent(
            'Здравствуйте! Хочу получить консультацию стоматолога Saphir Dental в Бишкеке.',
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Консультация в WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-11 px-4 rounded-full bg-turquoise-gradient hover:brightness-110 text-white text-xs font-semibold shadow-[0_10px_30px_rgba(13,148,136,0.38)] border border-white/25 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Консультация в WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </MotionConfig>
  );
}
