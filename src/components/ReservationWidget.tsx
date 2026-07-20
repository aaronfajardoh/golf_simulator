"use client";

import { FormEvent, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Lock,
  ShieldCheck,
  Users,
} from "lucide-react";

type FormData = {
  players: number;
  date: string;
  timeSlot: string;
  name: string;
  email: string;
  phone: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
};

const MIN_BOOKING = new Date(2027, 1, 1); // 1 Feb 2027
const MAX_BOOKING = new Date(2027, 11, 31); // 31 Dic 2027

const WEEKDAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MONTHS = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const timeSlots = [
  { id: "afternoon", label: "Tarde", detail: "12:00 PM – 5:00 PM" },
  { id: "evening", label: "Noche", detail: "5:00 PM – 10:00 PM" },
  { id: "late", label: "Madrugada", detail: "10:00 PM – Medianoche" },
];

const steps = ["Preferencias", "Datos", "Depósito"];

const initial: FormData = {
  players: 2,
  date: "",
  timeSlot: "evening",
  name: "",
  email: "",
  phone: "",
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
};

function toISODate(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseISODate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isBookable(date: Date) {
  const d = startOfDay(date);
  return d >= MIN_BOOKING && d <= MAX_BOOKING;
}

function formatDisplayDate(iso: string) {
  if (!iso) return "";
  const d = parseISODate(iso);
  return `${d.getDate()} de ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function BookingCalendar({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (iso: string) => void;
}) {
  const [view, setView] = useState(() => ({
    year: MIN_BOOKING.getFullYear(),
    month: MIN_BOOKING.getMonth(),
  }));

  const canPrev =
    view.year > MIN_BOOKING.getFullYear() ||
    (view.year === MIN_BOOKING.getFullYear() && view.month > MIN_BOOKING.getMonth());
  const canNext =
    view.year < MAX_BOOKING.getFullYear() ||
    (view.year === MAX_BOOKING.getFullYear() && view.month < MAX_BOOKING.getMonth());

  const cells = useMemo(() => {
    const first = new Date(view.year, view.month, 1);
    const startPad = first.getDay();
    const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
    const grid: ({ day: number; iso: string; bookable: boolean } | null)[] = [];

    for (let i = 0; i < startPad; i++) grid.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(view.year, view.month, day);
      grid.push({
        day,
        iso: toISODate(view.year, view.month, day),
        bookable: isBookable(date),
      });
    }
    while (grid.length % 7 !== 0) grid.push(null);
    return grid;
  }, [view.year, view.month]);

  const goMonth = (delta: number) => {
    setView((prev) => {
      const d = new Date(prev.year, prev.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  const selectedDate = selected ? parseISODate(selected) : null;
  const todayHighlight = selectedDate;

  return (
    <div className="overflow-hidden rounded-sm border border-cream/10 bg-matte-elevated/40">
      <div className="flex items-center justify-between border-b border-cream/10 px-3 py-1.5">
        <button
          type="button"
          onClick={() => goMonth(-1)}
          disabled={!canPrev}
          aria-label="Mes anterior"
          className="flex h-7 w-7 items-center justify-center rounded-sm text-cream/70 transition-colors hover:bg-cream/5 hover:text-cream disabled:cursor-not-allowed disabled:opacity-25"
        >
          <ChevronLeft size={14} />
        </button>
        <p className="font-serif text-sm tracking-wide text-cream">
          {MONTHS[view.month]}{" "}
          <span className="text-champagne">{view.year}</span>
        </p>
        <button
          type="button"
          onClick={() => goMonth(1)}
          disabled={!canNext}
          aria-label="Mes siguiente"
          className="flex h-7 w-7 items-center justify-center rounded-sm text-cream/70 transition-colors hover:bg-cream/5 hover:text-cream disabled:cursor-not-allowed disabled:opacity-25"
        >
          <ChevronRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-px bg-cream/5 p-1.5">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="pb-0.5 text-center text-[0.55rem] uppercase tracking-[0.12em] text-cream/40"
          >
            {d}
          </div>
        ))}
        {cells.map((cell, i) => {
          if (!cell) {
            return <div key={`empty-${i}`} className="h-7" />;
          }
          const isSelected =
            todayHighlight && isSameDay(parseISODate(cell.iso), todayHighlight);
          return (
            <button
              key={cell.iso}
              type="button"
              disabled={!cell.bookable}
              onClick={() => onSelect(cell.iso)}
              className={`flex h-7 items-center justify-center rounded-sm text-xs transition-all ${
                isSelected
                  ? "bg-champagne font-semibold text-charcoal shadow-[0_0_0_1px_rgba(212,175,55,0.5)]"
                  : cell.bookable
                    ? "text-cream/85 hover:bg-champagne/15 hover:text-champagne"
                    : "cursor-not-allowed text-cream/20"
              }`}
            >
              {cell.day}
            </button>
          );
        })}
      </div>

      <p className="border-t border-cream/10 px-3 py-1.5 text-center text-[0.6rem] font-light text-cream/40">
        Reservas disponibles desde el 1 de febrero de 2027
      </p>
    </div>
  );
}

export default function ReservationWidget() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initial);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [confirmationId, setConfirmationId] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const lockedScrollY = useRef<number | null>(null);

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const selectedSlot = timeSlots.find((s) => s.id === data.timeSlot);

  const withScrollLock = (action: () => void) => {
    lockedScrollY.current = window.scrollY;
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    action();
  };

  useLayoutEffect(() => {
    const y = lockedScrollY.current;
    if (y === null) return;

    const restore = () => {
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: Math.min(y, maxY), behavior: "auto" });
    };
    restore();
    const raf1 = requestAnimationFrame(() => {
      restore();
      requestAnimationFrame(() => {
        restore();
        lockedScrollY.current = null;
      });
    });
    return () => cancelAnimationFrame(raf1);
  }, [step, success]);

  const validateStep = (current: number) => {
    const next: Partial<Record<keyof FormData, string>> = {};
    if (current === 0) {
      if (!data.date) next.date = "Selecciona una fecha en el calendario";
      if (!data.timeSlot) next.timeSlot = "Selecciona un horario";
    }
    if (current === 1) {
      if (!data.name.trim()) next.name = "Nombre completo requerido";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = "Correo válido requerido";
      if (data.phone.replace(/\D/g, "").length < 8) next.phone = "Número de WhatsApp requerido";
    }
    if (current === 2) {
      if (!data.cardName.trim()) next.cardName = "Nombre en la tarjeta requerido";
      if (data.cardNumber.replace(/\s/g, "").length < 16) next.cardNumber = "Ingresa una tarjeta de 16 dígitos";
      if (!/^\d{2}\/\d{2}$/.test(data.expiry)) next.expiry = "Usa MM/AA";
      if (data.cvc.length < 3) next.cvc = "CVC requerido";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    withScrollLock(() => setStep((s) => Math.min(s + 1, 2)));
  };

  const goBack = () => {
    withScrollLock(() => setStep((s) => Math.max(s - 1, 0)));
  };

  const authorize = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep(2)) return;
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1800));
    setConfirmationId(`VG-${Math.floor(100000 + Math.random() * 900000)}`);
    setProcessing(false);
    withScrollLock(() => setSuccess(true));
  };

  return (
    <section id="reserve" className="relative bg-atmosphere py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-champagne">
            Acceso Fundador
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-cream sm:text-5xl">
            Asegura tu lugar en el tee
          </h2>
          <p className="mt-5 text-sm font-light leading-relaxed text-cream/65 sm:text-base">
            La tarifa estándar es $30 / hora por jugador. Los miembros fundadores
            aseguran reserva prioritaria a partir de febrero 2027, una bebida de
            bienvenida de cortesía y invitación a la fiesta VIP de
            inauguración—con un depósito de $25 hoy.
          </p>
        </motion.div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-5 lg:col-span-4"
          >
            <div className="border border-champagne/20 bg-matte/50 p-7 backdrop-blur-sm">
              <p className="text-[0.65rem] uppercase tracking-[0.28em] text-cream/50">
                Tarifa Estándar
              </p>
              <p className="mt-3 font-serif text-5xl text-cream">
                $30
                <span className="ml-2 text-lg font-sans font-light tracking-normal text-cream/50">
                  / hora / jugador
                </span>
              </p>
            </div>

            <div className="border border-champagne/40 bg-gradient-to-br from-matte-elevated/80 to-matte/80 p-7">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[0.65rem] uppercase tracking-[0.28em] text-champagne">
                  Depósito Fundador
                </p>
                <span className="border border-emerald-bright/40 bg-emerald/40 px-2 py-0.5 text-[0.55rem] uppercase tracking-[0.15em] text-emerald-bright">
                  Limitado
                </span>
              </div>
              <p className="mt-3 font-serif text-5xl text-champagne">$25</p>
              <ul className="mt-5 space-y-3 text-sm font-light text-cream/70">
                {[
                  "Reserva prioritaria desde febrero 2027",
                  "Bebida de bienvenida de cortesía",
                  "Invitación a la fiesta VIP de lanzamiento",
                  "Aplicable a tu primera sesión",
                ].map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <Check size={14} className="mt-1 shrink-0 text-champagne" strokeWidth={2} />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ overflowAnchor: "none" }}
            className="border border-cream/10 bg-matte/70 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8 lg:col-span-8"
          >
            <div className="mb-8 flex items-center justify-between gap-2">
              {steps.map((label, i) => (
                <div key={label} className="flex flex-1 items-center gap-2">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                      i <= step
                        ? "bg-champagne text-charcoal"
                        : "border border-cream/20 text-cream/40"
                    }`}
                  >
                    {success && i === 2 ? <Check size={14} /> : i + 1}
                  </div>
                  <span
                    className={`hidden text-[0.65rem] uppercase tracking-[0.18em] sm:inline ${
                      i <= step ? "text-cream/80" : "text-cream/35"
                    }`}
                  >
                    {label}
                  </span>
                  {i < steps.length - 1 && (
                    <div
                      className={`mx-1 h-px flex-1 ${
                        i < step ? "bg-champagne/60" : "bg-cream/10"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 16 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald text-cream"
                  >
                    <Check size={32} strokeWidth={2} />
                  </motion.div>
                  <h3 className="mt-6 font-serif text-3xl text-cream">Depósito Autorizado</h3>
                  <p className="mt-3 max-w-md text-sm font-light text-cream/60">
                    Bienvenido al círculo fundador, {data.name.split(" ")[0] || "miembro"}.
                    Tu bahía queda reservada para el{" "}
                    <span className="text-cream/90">{formatDisplayDate(data.date)}</span>
                    {selectedSlot ? ` · ${selectedSlot.label}` : ""}. Una confirmación
                    llegará a {data.email || "tu correo"} en breve.
                  </p>
                  <p className="mt-6 text-[0.65rem] uppercase tracking-[0.25em] text-champagne">
                    Confirmación · {confirmationId}
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key={step}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={step === 2 ? authorize : (e) => { e.preventDefault(); goNext(); }}
                >
                  {step === 0 && (
                    <div className="space-y-7">
                      <div>
                        <label className="mb-3 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                          <Users size={14} /> Número de Jugadores
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => update("players", n)}
                              className={`h-11 w-11 rounded-sm text-sm transition-all ${
                                data.players === n
                                  ? "bg-champagne font-semibold text-charcoal"
                                  : "border border-cream/15 text-cream/70 hover:border-champagne/40"
                              }`}
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="mb-3 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                          <CalendarDays size={14} /> Fecha de Reserva
                        </label>
                        <BookingCalendar
                          selected={data.date}
                          onSelect={(iso) => update("date", iso)}
                        />
                        {data.date && (
                          <p className="mt-3 text-sm font-light text-champagne/90">
                            Seleccionada: {formatDisplayDate(data.date)}
                          </p>
                        )}
                        {errors.date && (
                          <p className="mt-2 text-xs text-red-400">{errors.date}</p>
                        )}
                      </div>

                      <div>
                        <label className="mb-3 block text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                          Horario Preferido
                        </label>
                        <div className="grid gap-2 sm:grid-cols-3">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => update("timeSlot", slot.id)}
                              className={`rounded-sm border p-4 text-left transition-all ${
                                data.timeSlot === slot.id
                                  ? "border-champagne/60 bg-champagne/10"
                                  : "border-cream/10 hover:border-cream/25"
                              }`}
                            >
                              <p className="text-sm font-medium text-cream">{slot.label}</p>
                              <p className="mt-1 text-xs font-light text-cream/45">{slot.detail}</p>
                            </button>
                          ))}
                        </div>
                        {errors.timeSlot && (
                          <p className="mt-2 text-xs text-red-400">{errors.timeSlot}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-5">
                      {data.date && (
                        <div className="flex items-center gap-3 rounded-sm border border-champagne/20 bg-champagne/5 px-4 py-3 text-sm text-cream/75">
                          <CalendarDays size={16} className="shrink-0 text-champagne" />
                          <span>
                            {formatDisplayDate(data.date)}
                            {selectedSlot ? ` · ${selectedSlot.label} (${selectedSlot.detail})` : ""}
                            {" · "}
                            {data.players} {data.players === 1 ? "jugador" : "jugadores"}
                          </span>
                        </div>
                      )}
                      <div>
                        <label htmlFor="name" className="mb-2 block text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                          Nombre Completo
                        </label>
                        <input
                          id="name"
                          className="input-luxury"
                          placeholder="Elena Vargas"
                          value={data.name}
                          onChange={(e) => update("name", e.target.value)}
                          autoComplete="name"
                        />
                        {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                          Correo Electrónico
                        </label>
                        <input
                          id="email"
                          type="email"
                          className="input-luxury"
                          placeholder="elena@ejemplo.com"
                          value={data.email}
                          onChange={(e) => update("email", e.target.value)}
                          autoComplete="email"
                        />
                        {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="phone" className="mb-2 block text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                          Teléfono WhatsApp
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          className="input-luxury"
                          placeholder="+505 8888 0000"
                          value={data.phone}
                          onChange={(e) => update("phone", e.target.value)}
                          autoComplete="tel"
                        />
                        {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-5">
                      <div className="relative overflow-hidden rounded-md bg-gradient-to-br from-matte-elevated via-matte to-walnut p-5 sm:p-6">
                        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-champagne/10 blur-2xl" />
                        <div className="flex items-start justify-between">
                          <CreditCard className="text-champagne" size={28} strokeWidth={1.25} />
                          <span className="font-serif text-sm tracking-[0.2em] text-cream/70">
                            VÉRTICE
                          </span>
                        </div>
                        <p className="mt-8 font-mono text-lg tracking-[0.2em] text-cream sm:text-xl">
                          {data.cardNumber || "•••• •••• •••• ••••"}
                        </p>
                        <div className="mt-5 flex justify-between text-[0.65rem] uppercase tracking-[0.15em] text-cream/55">
                          <span>{data.cardName || "Titular"}</span>
                          <span>{data.expiry || "MM/AA"}</span>
                        </div>
                      </div>

                      <div className="rounded-sm border border-champagne/25 bg-champagne/5 px-4 py-3 text-center">
                        <p className="text-[0.65rem] uppercase tracking-[0.22em] text-cream/50">
                          Monto a Pagar Hoy
                        </p>
                        <p className="mt-1 font-serif text-3xl text-champagne">$30.00 USD</p>
                        {data.date && (
                          <p className="mt-2 text-xs font-light text-cream/50">
                            Reserva: {formatDisplayDate(data.date)}
                            {selectedSlot ? ` · ${selectedSlot.label}` : ""}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="cardName" className="mb-2 block text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                          Nombre en la Tarjeta
                        </label>
                        <input
                          id="cardName"
                          className="input-luxury"
                          placeholder="ELENA VARGAS"
                          value={data.cardName}
                          onChange={(e) => update("cardName", e.target.value.toUpperCase())}
                          autoComplete="cc-name"
                        />
                        {errors.cardName && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.cardName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="cardNumber" className="mb-2 block text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                          Número de Tarjeta
                        </label>
                        <input
                          id="cardNumber"
                          className="input-luxury font-mono tracking-wider"
                          placeholder="4242 4242 4242 4242"
                          value={data.cardNumber}
                          onChange={(e) => update("cardNumber", formatCardNumber(e.target.value))}
                          inputMode="numeric"
                          autoComplete="cc-number"
                        />
                        {errors.cardNumber && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.cardNumber}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="expiry" className="mb-2 block text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                            Vencimiento
                          </label>
                          <input
                            id="expiry"
                            className="input-luxury font-mono"
                            placeholder="MM/AA"
                            value={data.expiry}
                            onChange={(e) => update("expiry", formatExpiry(e.target.value))}
                            inputMode="numeric"
                            autoComplete="cc-exp"
                          />
                          {errors.expiry && (
                            <p className="mt-1.5 text-xs text-red-400">{errors.expiry}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="cvc" className="mb-2 block text-[0.65rem] uppercase tracking-[0.22em] text-cream/55">
                            CVC
                          </label>
                          <input
                            id="cvc"
                            className="input-luxury font-mono"
                            placeholder="123"
                            value={data.cvc}
                            onChange={(e) =>
                              update("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))
                            }
                            inputMode="numeric"
                            autoComplete="cc-csc"
                          />
                          {errors.cvc && (
                            <p className="mt-1.5 text-xs text-red-400">{errors.cvc}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-4 border-t border-cream/10 pt-4 text-[0.65rem] uppercase tracking-[0.12em] text-cream/40">
                        <span className="inline-flex items-center gap-1.5">
                          <Lock size={12} /> Cifrado SSL
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck size={12} /> Checkout Listo para Stripe
                        </span>
                        <span>Cumple PCI DSS</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-8 flex items-center justify-between gap-3">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={goBack}
                        className="inline-flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.18em] text-cream/50 transition-colors hover:text-cream"
                      >
                        <ChevronLeft size={16} /> Atrás
                      </button>
                    ) : (
                      <span />
                    )}

                    {step < 2 ? (
                      <button
                        type="submit"
                        className="btn-champagne inline-flex items-center gap-2 rounded-sm px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em]"
                      >
                        Continuar <ChevronRight size={16} />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={processing}
                        className="btn-champagne inline-flex min-w-[220px] items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] disabled:opacity-70"
                      >
                        {processing ? (
                          <span className="flex items-center gap-2">
                            <motion.span
                              className="inline-block h-3.5 w-3.5 rounded-full border-2 border-charcoal/30 border-t-charcoal"
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                            />
                            Autorizando…
                          </span>
                        ) : (
                          <>
                            <Lock size={14} /> Autorizar Depósito Seguro
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
