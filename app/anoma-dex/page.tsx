'use client';

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select as _S, SelectContent as _SC, SelectItem as _SI, SelectTrigger as _ST, SelectValue as _SV } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Sparkles, ArrowLeftRight, Cable, LineChart as ChartIcon } from "lucide-react";

/**
 * ANOMA DEX – All‑in‑One (Swap + Bridge + Trade) – Simulated
 * Single self‑contained page. Ready to preview.
 */

// ===== Theme (logo colors) =====
const THEME = {
  primary: "#E21717",
  primaryDark: "#B31212",
  accent: "#8D0F0F",
  gray: "#9CA3AF",
  dark: "#111",
};

// ===== Inline Anoma Logo (no external file needed) =====
function AnomaLogo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="ANOMA" role="img">
      <defs>
        <clipPath id="c">
          <circle cx="50" cy="50" r="48"/>
        </clipPath>
      </defs>
      <g clipPath="url(#c)">
        <path d="M50,10 A40,40 0 0 1 90,50 L74,50 A24,24 0 0 0 50,26 Z" fill={THEME.primary}/>
        <path d="M90,50 A40,40 0 0 1 58,88 L50,74 A24,24 0 0 0 74,50 Z" fill={THEME.primaryDark}/>
        <path d="M50,10 A40,40 0 0 0 10,50 L26,50 A24,24 0 0 1 50,26 Z" fill={THEME.primary}/>
        <path d="M58,12 L76,12 L76,30 Z" fill="#9DA0A6"/>
        <circle cx="50" cy="50" r="12" fill="#222"/>
      </g>
    </svg>
  );
}

// ===== Data & helpers =====
const TOKEN_LIST: readonly string[] = ["USDC", "WETH", "WBTC", "XAN"];
const CHAIN_LIST: readonly string[] = ["Ethereum", "Base", "Arbitrum"];

// Simple v2 x*y=k quote (mock reserves)
const RES: Record<string, { r0: number; r1: number; fee: number }> = {
  "USDC-WETH": { r0: 1_500_000, r1: 900, fee: 5 },
  "USDC-WBTC": { r0: 2_000_000, r1: 100, fee: 15 },
  "WETH-WBTC": { r0: 800, r1: 50, fee: 30 },
  "USDC-XAN": { r0: 3_000_000, r1: 2_000_000, fee: 10 },
};
function getOut(amtIn: number, rIn: number, rOut: number, feeBps: number) {
  const a = (amtIn * (10_000 - feeBps)) / 10_000;
  return (a * rOut) / (rIn + a);
}
function quote(from: string, to: string, amt: number) {
  const key = [from, to].sort().join("-");
  const p = RES[key];
  if (!p || amt <= 0) return 0;
  const [rIn, rOut] = from < to ? [p.r0, p.r1] : [p.r1, p.r0];
  return getOut(amt, rIn, rOut, p.fee);
}

function useBTCData() {
  const [data, setData] = useState<Array<{ t: string; p: number }>>([]);
  useEffect(() => {
    const base = 65000; const d: Array<{ t: string; p: number }> = []; let x = base;
    for (let i = 0; i < 90; i++) { x += (Math.random() - 0.5) * 450; d.push({ t: `${i}m`, p: Math.round(x) }); }
    setData(d);
  }, []);
  return data;
}

export default function AnomaDEX() {
  const [tab, setTab] = useState<string>("home");

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(180deg,#ffffff,#fafafa)" }}>
      {/* Topbar */}
      <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl flex items-center gap-3 p-3">
          <AnomaLogo />
          <span className="font-semibold" style={{ color: THEME.primary }}>ANOMA DEX</span>
          <nav className="ml-auto hidden md:flex gap-2">
            {[
              { key: "home", label: "Home" },
              { key: "swap", label: "Swap" },
              { key: "bridge", label: "Bridge" },
              { key: "trade", label: "Trade" },
            ].map((n) => (
              <Button key={n.key} variant={tab === n.key ? "default" : "secondary"} onClick={() => setTab(n.key)}>
                {n.label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-4 md:p-6">
        <AnimatePresence mode="wait">
          {tab === "home" && <Home key="home" />}
          {tab === "swap" && <Swap key="swap" />}
          {tab === "bridge" && <Bridge key="bridge" />}
          {tab === "trade" && <Trade key="trade" />}
        </AnimatePresence>
      </main>
    </div>
  );
}

// ===== Pages =====
function Home() {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-2"><Sparkles className="h-5 w-5" />
        <h1 className="text-2xl font-semibold">Welcome to ANOMA DEX</h1>
        <Badge variant="secondary" className="ml-2">XAN Info</Badge>
      </div>

      <Card className="rounded-2xl shadow">
        <CardHeader>
          <CardTitle>ANOMA Token — XAN</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
          <p><b>Ticker:</b> XAN</p>
          <p><b>Utility:</b> Intent settlement fees, governance, priority routing.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
            <FeeBox title="Swap Fee" value="0.30%" note="Standard, may vary with routing" />
            <FeeBox title="Bridge Fee" value="0.10% + latency" note="Depends on chain" />
            <FeeBox title="Trade Fee" value="$0.02 per order" note="Maker/Taker tiers" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function FeeBox({ title, value, note }: { title: string; value: string; note?: string }) {
  return (
    <div className="rounded-xl border p-3" style={{ borderColor: THEME.primary }}>
      <div className="text-sm font-medium">{title}</div>
      <div className="text-lg" style={{ color: THEME.primaryDark }}>{value}</div>
      {note && <div className="text-xs text-slate-500">{note}</div>}
    </div>
  );
}

function Swap() {
  const [from, setFrom] = useState<string>("USDC");
  const [to, setTo] = useState<string>("WETH");
  const [amount, setAmount] = useState<number>(250);
  const [confirm, setConfirm] = useState(false);

  const estOut = useMemo(() => quote(from, to, amount), [from, to, amount]);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Card className="rounded-2xl shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ArrowLeftRight className="h-5 w-5"/>Swap</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>From</Label>
                <Select value={from} onValueChange={setFrom}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TOKEN_LIST.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
                <div className="mt-2">
                  <Input type="number" value={amount} onChange={e=> setAmount(Number(e.target.value))} />
                </div>
              </div>
              <div>
                <Label>To</Label>
                <Select value={to} onValueChange={setTo}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TOKEN_LIST.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
                <div className="mt-2">
                  <Input disabled value={estOut ? estOut.toFixed(6) : "0"} />
                </div>
              </div>
            </div>

            <Button onClick={() => { setConfirm(true); setTimeout(()=> setConfirm(false), 1400); }}>
              Swap
            </Button>

            <AnimatePresence>
              {confirm && (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="text-center">
                  <div className="text-3xl">✅</div>
                  <div className="text-sm">Swap Confirmed (simulated)</div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>

      <aside className="md:col-span-1 flex justify-end">
        <div className="rounded-2xl p-3 border h-min" style={{ borderColor: THEME.gray }}>
          <AnomaLogo size={128} />
        </div>
      </aside>
    </motion.div>
  );
}

function Bridge() {
  const [fromChain, setFromChain] = useState<string>("Base");
  const [toChain, setToChain] = useState<string>("Ethereum");
  const [token, setToken] = useState<string>("USDC");
  const [amount, setAmount] = useState<number>(100);
  const [confirm, setConfirm] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Card className="rounded-2xl shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Cable className="h-5 w-5"/>Bridge</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label>From Chain</Label>
                <Select value={fromChain} onValueChange={setFromChain}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CHAIN_LIST.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>To Chain</Label>
                <Select value={toChain} onValueChange={setToChain}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CHAIN_LIST.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Token</Label>
                <Select value={token} onValueChange={setToken}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TOKEN_LIST.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Amount</Label>
              <Input type="number" value={amount} onChange={e=> setAmount(Number(e.target.value))} />
            </div>

            <Button onClick={() => { setConfirm(true); setTimeout(()=> setConfirm(false), 1400); }}>
              Bridge
            </Button>

            <AnimatePresence>
              {confirm && (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="text-center">
                  <div className="text-3xl">✅</div>
                  <div className="text-sm">Bridge Submitted (simulated)</div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>

      <aside className="md:col-span-1 flex justify-end">
        <div className="rounded-2xl p-3 border h-min" style={{ borderColor: THEME.gray }}>
          <AnomaLogo size={128} />
        </div>
      </aside>
    </motion.div>
  );
}

function Trade() {
  const data = useBTCData();
  const [side, setSide] = useState<'buy'|'sell'>("buy");
  const [price, setPrice] = useState<number>(65000);
  const [qty, setQty] = useState<number>(0.01);
  const [done, setDone] = useState(false);

  useEffect(() => { if (data.length) setPrice(data[data.length-1].p); }, [data.length]);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Card className="rounded-2xl shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ChartIcon className="h-5 w-5"/>BTC/USDC Chart</CardTitle>
          </CardHeader>
          <CardContent style={{ height: 360 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="t" hide />
                <YAxis domain={["auto", "auto"]} />
                <Tooltip />
                <Line type="monotone" dataKey="p" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card className="rounded-2xl shadow">
          <CardHeader>
            <CardTitle>Trade</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Button variant={side==='buy'? 'default':'secondary'} onClick={()=> setSide('buy')}>Buy</Button>
              <Button variant={side==='sell'? 'default':'secondary'} onClick={()=> setSide('sell')}>Sell</Button>
            </div>
            <div>
              <Label>Price (USDC)</Label>
              <Input type="number" value={price} onChange={e=> setPrice(Number(e.target.value))} />
            </div>
            <div>
              <Label>Quantity (BTC)</Label>
              <Input type="number" value={qty} onChange={e=> setQty(Number(e.target.value))} />
            </div>
            <div className="text-sm text-slate-600">Notional: {(price*qty).toFixed(2)} USDC</div>
            <Button onClick={()=> { setDone(true); setTimeout(()=> setDone(false), 1400); }}>{side==='buy' ? 'Buy' : 'Sell'} BTC</Button>
            <AnimatePresence>
              {done && (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }} className="text-center">
                  <div className="text-3xl">✅</div>
                  <div className="text-sm">Order Placed (simulated)</div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
