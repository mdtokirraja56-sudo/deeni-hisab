"use client";

import { useState } from "react";
import type { CopyMore } from "../lib/copyMore";
import { copyMahr } from "../lib/copyMahr";
import { copyMahr2 } from "../lib/copyMahr2";
import { MAHR_MIN_GRAMS as minG, MAHR_FATIMI_GRAMS as fatG, calculateMahrDue } from "../lib/mahrRules";
import { EXTRA_RULES } from "../lib/extras";
import { parseAmount, sanitizeDecimal } from "../lib/numbers";
import { Field, Choice, Tile, Note, Actions, ResultBox, langOf } from "./calcUi";

const num = (n: number, d = 4) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: d }).format(n);
const r4 = (n: number) => Math.round(n * 10000) / 10000;

export function MahrCalc({ t, money }: { t: CopyMore; x?: unknown; money: (n: number) => string }) {
  const lang = langOf(t);
  const m = copyMahr[lang];
  const n = copyMahr2[lang];
  const [price, setPrice] = useState("");
  const [fixedQ, setFixedQ] = useState<"yes" | "no">("yes");
  const [mode, setMode] = useState<"rs" | "g">("rs");
  const [agreed, setAgreed] = useState("");
  const [sit, setSit] = useState<"full" | "talaq">("full");
  const [inc, setInc] = useState("");
  const [misl, setMisl] = useState("");
  const [paid, setPaid] = useState("");
  const [forg, setForg] = useState("");
  const [go, setGo] = useState(false);
  const up = (set: (v: string) => void) => (v: string) => { set(sanitizeDecimal(v)); setGo(false); };

  const p = parseAmount(price);
  const a = parseAmount(agreed);
  const yes = fixedQ === "yes";
  const fixed = yes ? (mode === "rs" ? a : a * p) : 0;
  const buys = mode === "rs" ? (p > 0 ? a / p : 0) : a;
  const r = calculateMahrDue({ price: p, fixed, situation: sit, increase: yes ? parseAmount(inc) : 0, misl: yes ? 0 : parseAmount(misl), paid: parseAmount(paid), forgiven: parseAmount(forg) });
  const verdict = yes && a > 0 && p > 0 ? (r4(buys) >= minG ? "reach" : "not") : "none";

  const how = [
    { label: m.min, formula: `${EXTRA_RULES.minMahrDirham} × ${EXTRA_RULES.dirhamSilverGrams} g = ${num(minG)} g → × ${money(p)} = ${money(r.minValue)}` },
    ...(verdict !== "none" ? [{ label: mode === "rs" ? m.buys : m.value, formula: mode === "rs" ? `${money(a)} ÷ ${money(p)} = ${num(buys)} g` : `${num(a)} g × ${money(p)} = ${money(a * p)}` }] : []),
    ...(r.due > 0 ? [{ label: n.due, formula: sit === "full" ? `${money(r.base || r.due)}${r.base && parseAmount(inc) > 0 ? ` + ${money(parseAmount(inc))}` : ""} = ${money(r.due)}` : `${money(r.base)} ÷ 2 = ${money(r.due)}` }] : []),
    { label: m.fatimi, formula: `${EXTRA_RULES.fatimiMithqal} × ${EXTRA_RULES.mithqalGrams} g = ${num(fatG)} g → × ${money(p)} = ${money(fatG * p)}` }
  ];

  return (
    <div className="space-y-5">
      <Field label={m.price} value={price} setValue={up(setPrice)} prefix="₹" hint={m.priceHint} error={go && !(p > 0) ? m.errPrice : undefined} />
      <Choice value={fixedQ} onChange={(v) => { setFixedQ(v); setGo(false); }} label={n.fixedQ} options={[{ id: "yes", text: n.yes }, { id: "no", text: n.no }]} />
      {yes ? (<>
        <Choice value={mode} onChange={(v) => { setMode(v); setAgreed(""); setGo(false); }} label={m.mode} options={[{ id: "rs", text: m.rs }, { id: "g", text: m.g }]} />
        <Field label={mode === "rs" ? m.agreedRs : m.agreedG} value={agreed} setValue={up(setAgreed)} prefix={mode === "rs" ? "₹" : undefined} suffix={mode === "g" ? "g" : undefined} />
      </>) : null}
      <Choice value={sit} onChange={(v) => { setSit(v); setGo(false); }} label={n.sit} options={[{ id: "full", text: n.sitFull }, { id: "talaq", text: n.sitTalaq }]} />
      {yes && sit === "full" && <Field label={n.inc} value={inc} setValue={up(setInc)} prefix="₹" />}
      {!yes && sit === "full" && <Field label={n.misl} value={misl} setValue={up(setMisl)} prefix="₹" />}
      <Field label={n.paid} value={paid} setValue={up(setPaid)} prefix="₹" />
      <Field label={n.forgiven} value={forg} setValue={up(setForg)} prefix="₹" />
      <Actions t={t} onCalc={() => setGo(true)} onReset={() => { setPrice(""); setAgreed(""); setInc(""); setMisl(""); setPaid(""); setForg(""); setGo(false); }} />
      {go && p > 0 && (
        <ResultBox t={t} title={m.title}
          lines={[`${m.min}: ${money(r.minValue)} (${num(minG)} g)`, ...(r.joda ? [`${n.due}: ${n.joda}`] : r.needsMisl ? [] : [`${n.due}: ${money(r.due)}`]), ...(r.due > 0 ? [`${n.balance}: ${money(r.balance)}`] : []), ...(r.refund > 0 ? [`${n.refund}: ${money(r.refund)}`] : []), `${m.fatimi}: ${money(fatG * p)} (${num(fatG)} g)`]}
          how={how}>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Tile label={`${m.min} · ${num(minG)} g ${m.silver}`} value={money(r.minValue)} />
            <Tile label={`${m.fatimi} · ${num(fatG)} g ${m.silver}`} value={money(fatG * p)} />
            {r.joda ? <div className="col-span-2"><Tile strong label={n.due} value={<span className="text-base">{n.joda}</span>} /></div>
              : !r.needsMisl && <div className="col-span-2"><Tile strong label={n.due} value={money(r.due)} /></div>}
            {r.due > 0 && <div className="col-span-2"><Tile strong label={n.balance} value={money(r.balance)} /></div>}
            {r.refund > 0 && <div className="col-span-2"><Tile label={n.refund} value={money(r.refund)} /></div>}
          </div>
          <div className="mt-3 space-y-2">
            {verdict === "reach" && <Note>{m.reach}</Note>}
            {verdict === "not" && <Note tone="warn">{m.notReach}</Note>}
            {yes && sit === "full" && <Note>{n.nFull}</Note>}
            {yes && sit === "talaq" && <Note>{n.nHalf}</Note>}
            {r.belowMin && <Note tone="warn">{n.nMin}</Note>}
            {yes && parseAmount(inc) > 0 && sit === "full" && <Note>{n.nInc}</Note>}
            {!yes && sit === "full" && <Note tone={r.needsMisl ? "warn" : "info"}>{n.nMisl}</Note>}
            {r.joda && <Note tone="warn">{n.nJoda}</Note>}
            {r.refund > 0 && <Note>{n.nRefund}</Note>}
            {parseAmount(forg) > 0 && <Note>{n.nForgive}</Note>}
            <Note>{m.ashrafi}</Note>
            <Note>{n.nDiff}</Note>
            <Note>{m.src}</Note>
            <Note>{n.src2}</Note>
          </div>
        </ResultBox>
      )}
    </div>
  );
      }
