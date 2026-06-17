"use client";

import React, { useState, useMemo } from "react";
import {
  PawPrint,
  Waves,
  HandHeart,
  Activity,
  ChevronLeft,
  Check,
  Clock,
  CalendarDays,
  LucideIcon,
} from "lucide-react";

const C = {
  paper: "#FCF9F2",
  surface: "#FFFFFF",
  gold: "#F2A900",
  gold2: "#D18E00",
  goldDeep: "#A86E00",
  goldSoft: "#FDEFC9",
  goldLine: "#F2DCA0",
  ink: "#241E16",
  muted: "#7A7065",
  line: "#ECE2D1",
};

type Service = {
  id: string;
  name: string;
  desc: string;
  duration: number;
  price: string;
  Icon: LucideIcon;
};

const SERVICES: Service[] = [
  {
    id: "komplex",
    name: "Komplexní rehabilitace",
    desc: "Vstupní vyšetření, návrh terapie a kombinace metod na míru.",
    duration: 60,
    price: "od 900 Kč",
    Icon: Activity,
  },
  {
    id: "manual",
    name: "Manuální terapie",
    desc: "Mobilizace, masáže a Dornova metoda pro uvolnění bolesti.",
    duration: 45,
    price: "od 650 Kč",
    Icon: HandHeart,
  },
  {
    id: "aqua",
    name: "Aquaterapie",
    desc: "Šetrná rehabilitace ve vodě — odlehčení kloubů a posílení svalů.",
    duration: 45,
    price: "od 700 Kč",
    Icon: Waves,
  },
  {
    id: "kondic",
    name: "Kondiční cvičení",
    desc: "Dog fitness pro zdravé, silné a spokojené psy.",
    duration: 50,
    price: "od 600 Kč",
    Icon: PawPrint,
  },
];

const DAYS = ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"];
const MONTHS = [
  "ledna", "února", "března", "dubna", "května", "června",
  "července", "srpna", "září", "října", "listopadu", "prosince",
];

function slotsForDate(date: Date) {
  const base = ["08:00", "09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];
  const seed = date.getDate() + date.getMonth();
  return base.map((t, i) => ({ time: t, free: (seed + i * 3) % 4 !== 0 }));
}

type Form = {
  owner: string;
  phone: string;
  email: string;
  pet: string;
  breed: string;
  note: string;
};

export default function Rezervace() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState<string | null>(null);
  const [monthOffset, setMonthOffset] = useState(0);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState<Form>({
    owner: "", phone: "", email: "", pet: "", breed: "", note: "",
  });

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const viewMonth = useMemo(
    () => new Date(today.getFullYear(), today.getMonth() + monthOffset, 1),
    [today, monthOffset]
  );

  const calendarCells = useMemo(() => {
    const first = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
    const startDay = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), d));
    }
    return cells;
  }, [viewMonth]);

  const slots = date ? slotsForDate(date) : [];
  const selectedService = SERVICES.find((s) => s.id === service);

  const fmtDate = (d: Date) => `${d.getDate()}. ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

  const isDisabled = (d: Date | null) => {
    if (!d) return true;
    if (d < today) return true;
    return d.getDay() === 0;
  };

  const canSubmit = !!(form.owner && form.phone && form.pet);

  return (
    <div className="rez" style={{ maxWidth: 760, margin: "0 auto", padding: "40px 20px 64px", color: C.ink }}>
      <style>{`
        .rez { font-family: 'Inter', system-ui, sans-serif; }
        .rez-display { font-family: 'Fraunces', Georgia, serif; }
        .rez-card { transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease; }
        .rez-card:hover { transform: translateY(-2px); }
        .rez-slot:hover:not(:disabled) { border-color: ${C.gold}; }
        .rez-day:hover:not(:disabled) { background: ${C.goldSoft}; }
        .rez-input:focus { outline: none; border-color: ${C.gold}; box-shadow: 0 0 0 3px ${C.goldSoft}; }
        .rez button:disabled { cursor: not-allowed; }
        @keyframes rezpop { from { transform: scale(.9); opacity: 0 } to { transform: scale(1); opacity: 1 } }
      `}</style>

      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: C.goldDeep, fontWeight: 600, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase" }}>
          <PawPrint size={16} /> Fyzio Animals · Kladno
        </div>
        <h1 className="rez-display" style={{ fontSize: 34, margin: "8px 0 0", fontWeight: 600, lineHeight: 1.1 }}>
          Rezervace termínu
        </h1>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {["Služba", "Termín", "Údaje", "Hotovo"].map((label, i) => {
          const n = i + 1;
          const active = step === n;
          const done = step > n;
          return (
            <div key={label} style={{ flex: 1 }}>
              <div style={{ height: 4, borderRadius: 4, background: done || active ? C.gold : C.line, transition: "background .2s" }} />
              <div style={{ fontSize: 12, marginTop: 6, color: active ? C.ink : C.muted, fontWeight: active ? 600 : 400 }}>
                {label}
              </div>
            </div>
          );
        })}
      </div>

      {step === 1 && (
        <div>
          <h2 className="rez-display" style={{ fontSize: 20, margin: "0 0 14px" }}>Co potřebuje váš mazlíček?</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {SERVICES.map((s) => {
              const sel = service === s.id;
              return (
                <button key={s.id} className="rez-card" onClick={() => setService(s.id)}
                  style={{
                    textAlign: "left", cursor: "pointer", padding: 18, borderRadius: 16,
                    border: `1.5px solid ${sel ? C.gold : C.line}`,
                    background: sel ? C.goldSoft : C.surface,
                    boxShadow: sel ? "none" : "0 1px 2px rgba(0,0,0,.03)",
                  }}>
                  <div style={{ width: 40, height: 40, borderRadius: 11, display: "grid", placeItems: "center", background: sel ? C.gold : C.goldSoft, color: sel ? C.ink : C.goldDeep, marginBottom: 12 }}>
                    <s.Icon size={20} />
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{s.name}</div>
                  <div style={{ fontSize: 13, color: C.muted, margin: "6px 0 12px", lineHeight: 1.45 }}>{s.desc}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: C.ink }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Clock size={13} /> {s.duration} min</span>
                    <span style={{ fontWeight: 600, color: C.goldDeep }}>{s.price}</span>
                  </div>
                </button>
              );
            })}
          </div>
          <FooterNav onNext={() => setStep(2)} nextDisabled={!service} nextLabel="Vybrat termín" />
        </div>
      )}

      {step === 2 && selectedService && (
        <div>
          <h2 className="rez-display" style={{ fontSize: 20, margin: "0 0 4px" }}>Vyberte termín</h2>
          <p style={{ fontSize: 13, color: C.muted, margin: "0 0 16px" }}>
            {selectedService.name} · {selectedService.duration} min
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, alignItems: "start" }}>
            <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 16, padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <button onClick={() => setMonthOffset((m) => Math.max(0, m - 1))} disabled={monthOffset === 0} style={navBtn(monthOffset === 0)}>‹</button>
                <div style={{ fontWeight: 600, fontSize: 14, textTransform: "capitalize" }}>
                  {MONTHS[viewMonth.getMonth()]} {viewMonth.getFullYear()}
                </div>
                <button onClick={() => setMonthOffset((m) => Math.min(3, m + 1))} disabled={monthOffset === 3} style={navBtn(monthOffset === 3)}>›</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}>
                {DAYS.map((d) => (
                  <div key={d} style={{ textAlign: "center", fontSize: 11, color: C.muted, fontWeight: 600, paddingBottom: 4 }}>{d}</div>
                ))}
                {calendarCells.map((d, i) => {
                  if (!d) return <div key={i} />;
                  const dis = isDisabled(d);
                  const sel = !!date && d.getTime() === date.getTime();
                  return (
                    <button key={i} className="rez-day" disabled={dis}
                      onClick={() => { setDate(d); setTime(null); }}
                      style={{
                        aspectRatio: "1", border: "none", borderRadius: 9, cursor: dis ? "default" : "pointer",
                        fontSize: 13, fontWeight: sel ? 700 : 500,
                        background: sel ? C.gold : "transparent",
                        color: sel ? C.ink : dis ? "#CFC7B8" : C.ink,
                      }}>
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              {!date && (
                <div style={{ color: C.muted, fontSize: 13, padding: "12px 4px", display: "flex", alignItems: "center", gap: 8 }}>
                  <CalendarDays size={16} /> Nejdřív vyberte den v kalendáři.
                </div>
              )}
              {date && (
                <>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>{fmtDate(date)}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    {slots.map((s) => {
                      const sel = time === s.time;
                      return (
                        <button key={s.time} className="rez-slot" disabled={!s.free} onClick={() => setTime(s.time)}
                          style={{
                            padding: "10px 0", borderRadius: 10, fontSize: 13.5, fontWeight: 600, cursor: s.free ? "pointer" : "default",
                            border: `1.5px solid ${sel ? C.gold : s.free ? C.line : "transparent"}`,
                            background: sel ? C.gold : s.free ? C.surface : C.goldSoft,
                            color: sel ? C.ink : s.free ? C.ink : "#C2B79E",
                            textDecoration: s.free ? "none" : "line-through",
                          }}>
                          {s.time}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>

          <FooterNav onBack={() => setStep(1)} onNext={() => setStep(3)} nextDisabled={!date || !time} nextLabel="Pokračovat" />
        </div>
      )}

      {step === 3 && (
        <div>
          <h2 className="rez-display" style={{ fontSize: 20, margin: "0 0 16px" }}>Vaše a mazlíčkovy údaje</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Field label="Vaše jméno *" v={form.owner} onChange={(v) => setForm({ ...form, owner: v })} />
            <Field label="Telefon *" v={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
            <Field label="E-mail" v={form.email} onChange={(v) => setForm({ ...form, email: v })} full />
            <Field label="Jméno mazlíčka *" v={form.pet} onChange={(v) => setForm({ ...form, pet: v })} />
            <Field label="Plemeno" v={form.breed} onChange={(v) => setForm({ ...form, breed: v })} />
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={lbl}>Důvod návštěvy / poznámka</label>
              <textarea className="rez-input" value={form.note} rows={3}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                style={{ ...inp, resize: "vertical" }} />
            </div>
          </div>
          <FooterNav onBack={() => setStep(2)} onNext={() => setStep(4)} nextDisabled={!canSubmit} nextLabel="Odeslat rezervaci" />
        </div>
      )}

      {step === 4 && selectedService && date && (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: C.gold, color: C.ink, display: "grid", placeItems: "center", margin: "0 auto 18px", animation: "rezpop .3s ease" }}>
            <Check size={32} />
          </div>
          <h2 className="rez-display" style={{ fontSize: 24, margin: "0 0 8px" }}>Rezervace odeslána</h2>
          <p style={{ color: C.muted, fontSize: 14, maxWidth: 440, margin: "0 auto 22px", lineHeight: 1.5 }}>
            Rezervace čeká na potvrzení fyzioterapeutkou. Jakmile ji schválí, dostanete potvrzení na e-mail — ozveme se i kdyby bylo potřeba něco doladit.
          </p>
          <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 16, padding: 18, textAlign: "left", maxWidth: 440, margin: "0 auto" }}>
            <Row k="Stav" v="Čeká na potvrzení" />
            <Row k="Služba" v={selectedService.name} />
            <Row k="Termín" v={`${fmtDate(date)} · ${time}`} />
            <Row k="Majitel" v={form.owner} />
            <Row k="Mazlíček" v={`${form.pet}${form.breed ? ` (${form.breed})` : ""}`} />
          </div>
          <button onClick={() => { setStep(1); setService(null); setDate(null); setTime(null); setForm({ owner: "", phone: "", email: "", pet: "", breed: "", note: "" }); }}
            style={{ marginTop: 22, background: "none", border: "none", color: C.goldDeep, fontWeight: 600, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>
            Nová rezervace
          </button>
        </div>
      )}
    </div>
  );
}

const lbl: React.CSSProperties = { display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6, color: "#3A332A" };
const inp: React.CSSProperties = {
  width: "100%", padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${C.line}`,
  fontSize: 14, fontFamily: "inherit", background: C.surface, color: C.ink, transition: "border-color .15s, box-shadow .15s",
};

function Field({ label, v, onChange, full }: { label: string; v: string; onChange: (v: string) => void; full?: boolean }) {
  return (
    <div style={full ? { gridColumn: "1 / -1" } : undefined}>
      <label style={lbl}>{label}</label>
      <input className="rez-input" value={v} onChange={(e) => onChange(e.target.value)} style={inp} />
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${C.line}`, fontSize: 13.5 }}>
      <span style={{ color: C.muted }}>{k}</span>
      <span style={{ fontWeight: 600, textAlign: "right" }}>{v}</span>
    </div>
  );
}

function navBtn(disabled: boolean): React.CSSProperties {
  return {
    width: 30, height: 30, borderRadius: 8, border: `1px solid ${C.line}`, background: "#fff",
    cursor: disabled ? "default" : "pointer", fontSize: 18, lineHeight: 1, color: disabled ? "#CFC7B8" : C.ink,
  };
}

function FooterNav({ onBack, onNext, nextDisabled, nextLabel }: { onBack?: () => void; onNext: () => void; nextDisabled?: boolean; nextLabel: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24 }}>
      {onBack ? (
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", color: C.muted, cursor: "pointer", fontSize: 14, fontWeight: 500, fontFamily: "inherit" }}>
          <ChevronLeft size={16} /> Zpět
        </button>
      ) : <span />}
      <button onClick={onNext} disabled={nextDisabled}
        style={{
          background: nextDisabled ? "#D9D0C0" : C.gold, color: nextDisabled ? "#fff" : C.ink, border: "none",
          padding: "12px 22px", borderRadius: 12, fontSize: 14.5, fontWeight: 600, cursor: nextDisabled ? "default" : "pointer",
          fontFamily: "inherit", transition: "background .15s",
        }}>
        {nextLabel}
      </button>
    </div>
  );
}
