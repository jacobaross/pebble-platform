import { useState } from "react";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, ComposedChart
} from "recharts";

const T = {
  bg: "#FAFAF8", surface: "#FFFFFF", surfaceAlt: "#F5F4F0",
  border: "#E8E6E0", borderLight: "#F0EEE8",
  text: "#1A1A18", textSecondary: "#6B6960", textTertiary: "#9B978E",
  accent: "#2D5A3D", accentLight: "#E8F0EB", accentDark: "#1E3D29",
  blue: "#2B5EA7", blueLight: "#EBF1F8",
  orange: "#C4652A",
  positive: "#2D7A4F", negative: "#B83C3C",
  chartGreen: "#2D5A3D", chartBlue: "#2B5EA7",
  chartOrange: "#C4652A", chartGold: "#A08520",
  shadow: "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)",
  radius: "10px", radiusSm: "6px", radiusLg: "14px",
  font: "'DM Sans', sans-serif", mono: "'JetBrains Mono', monospace",
};

// Mock Data
const revenueData = [
  { month: "Jul", revenue: 8.2, incremental: 3.1, spend: 2.8 },
  { month: "Aug", revenue: 9.4, incremental: 3.8, spend: 3.1 },
  { month: "Sep", revenue: 11.2, incremental: 4.5, spend: 3.4 },
  { month: "Oct", revenue: 12.8, incremental: 5.2, spend: 3.6 },
  { month: "Nov", revenue: 16.4, incremental: 7.1, spend: 4.2 },
  { month: "Dec", revenue: 19.2, incremental: 8.8, spend: 4.8 },
  { month: "Jan", revenue: 14.6, incremental: 6.2, spend: 3.9 },
  { month: "Feb", revenue: 15.8, incremental: 6.9, spend: 4.1 },
  { month: "Mar", revenue: 17.2, incremental: 7.6, spend: 4.3 },
];

const channelMix = [
  { name: "PebblePost", value: 62, color: T.chartGreen },
  { name: "PebbleTV", value: 28, color: T.chartBlue },
  { name: "PebbleIntel", value: 10, color: T.chartGold },
];

const campaigns = [
  { id: 1, name: "Spring Retargeting - Lapsed Buyers", channel: "PDM", status: "active", spend: "$142,800", revenue: "$892,400", roas: "6.25x", lift: "+18.2%", households: "2.4M", startDate: "Feb 12" },
  { id: 2, name: "CTV Awareness - New Movers", channel: "CTV", status: "active", spend: "$88,200", revenue: "$412,600", roas: "4.68x", lift: "+12.7%", households: "1.8M", startDate: "Mar 1" },
  { id: 3, name: "Win-Back Q1 - High LTV Churned", channel: "PDM", status: "active", spend: "$67,400", revenue: "$398,200", roas: "5.91x", lift: "+22.4%", households: "890K", startDate: "Jan 15" },
  { id: 4, name: "CTV Prospecting - In-Market Signals", channel: "CTV", status: "paused", spend: "$54,100", revenue: "$198,300", roas: "3.66x", lift: "+8.1%", households: "3.2M", startDate: "Feb 1" },
  { id: 5, name: "Cross-Sell - Category Expanders", channel: "PDM", status: "completed", spend: "$112,600", revenue: "$724,800", roas: "6.44x", lift: "+26.8%", households: "1.1M", startDate: "Dec 1" },
  { id: 6, name: "Holiday Holdout Test", channel: "PDM", status: "completed", spend: "$92,400", revenue: "$612,200", roas: "6.63x", lift: "+31.2%", households: "1.5M", startDate: "Nov 15" },
];

const audienceSegments = [
  { name: "High-Value Active Buyers", households: "4.2M", avgOrderValue: "$187", purchaseFreq: "3.2x/yr", channels: ["PDM", "CTV"], score: 94 },
  { name: "Lapsed Premium (90-180d)", households: "2.8M", avgOrderValue: "$142", purchaseFreq: "1.1x/yr", channels: ["PDM"], score: 78 },
  { name: "In-Market Signals (Category)", households: "6.1M", avgOrderValue: "$93", purchaseFreq: "New", channels: ["CTV"], score: 71 },
  { name: "Cross-Category Potential", households: "3.4M", avgOrderValue: "$118", purchaseFreq: "2.4x/yr", channels: ["PDM", "CTV"], score: 85 },
  { name: "New Movers (High Income)", households: "1.9M", avgOrderValue: "$211", purchaseFreq: "New", channels: ["CTV", "PDM"], score: 67 },
  { name: "Competitive Switchers", households: "2.2M", avgOrderValue: "$156", purchaseFreq: "1.8x/yr", channels: ["PDM"], score: 82 },
];

const incrementalityTests = [
  { id: 1, name: "PDM vs Holdout - Spring", status: "complete", testGroup: "1.2M HH", controlGroup: "300K HH", liftRevenue: "+18.2%", liftConversion: "+14.8%", confidence: "97.2%", pValue: "0.003", channel: "PebblePost" },
  { id: 2, name: "CTV Frequency Cap Test", status: "running", testGroup: "900K HH", controlGroup: "225K HH", liftRevenue: "+12.7%", liftConversion: "+9.3%", confidence: "91.4%", pValue: "0.041", channel: "PebbleTV" },
  { id: 3, name: "Multi-Touch: PDM+CTV vs PDM", status: "complete", testGroup: "800K HH", controlGroup: "200K HH", liftRevenue: "+31.2%", liftConversion: "+24.6%", confidence: "99.1%", pValue: "<0.001", channel: "Both" },
  { id: 4, name: "Creative A/B - Win-Back", status: "running", testGroup: "445K HH", controlGroup: "445K HH", liftRevenue: "+6.4%", liftConversion: "+5.1%", confidence: "84.2%", pValue: "0.092", channel: "PebblePost" },
  { id: 5, name: "Geo Holdout - Northeast", status: "complete", testGroup: "2.1M HH", controlGroup: "1.4M HH", liftRevenue: "+22.4%", liftConversion: "+17.9%", confidence: "98.8%", pValue: "<0.001", channel: "PebblePost" },
];

const liftOverTime = [
  { week: "W1", test: 2.1, control: 1.8 },
  { week: "W2", test: 4.8, control: 3.2 },
  { week: "W3", test: 8.2, control: 5.1 },
  { week: "W4", test: 12.4, control: 7.8 },
  { week: "W5", test: 16.1, control: 9.2 },
  { week: "W6", test: 19.8, control: 10.8 },
  { week: "W7", test: 22.6, control: 12.1 },
  { week: "W8", test: 24.9, control: 13.4 },
];

const graphStats = [
  { label: "US Households", value: "151.5M", sub: "99% coverage" },
  { label: "Transaction Volume", value: "$120B+", sub: "trailing 12 months" },
  { label: "Data Signals", value: "2.4B", sub: "monthly events" },
  { label: "Opt-In Rate", value: "100%", sub: "fully permissioned" },
];

const categories = [
  { name: "Apparel & Fashion", pct: 28 },
  { name: "Home & Garden", pct: 22 },
  { name: "Health & Wellness", pct: 18 },
  { name: "Electronics", pct: 15 },
  { name: "Food & Beverage", pct: 12 },
];

// Components
function MetricCard({ label, value, change, changeLabel }) {
  const pos = change > 0;
  return (
    <div style={{ background: T.surface, borderRadius: T.radius, padding: "18px 20px", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
      <div style={{ fontSize: 12, color: T.textSecondary, fontWeight: 500, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 700, color: T.text, letterSpacing: "-0.02em", lineHeight: 1.1 }}>{value}</div>
      {change !== undefined && (
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: pos ? T.positive : T.negative }}>{pos ? "+" : ""}{change}%</span>
          <span style={{ fontSize: 11, color: T.textTertiary }}>{changeLabel || "vs prior"}</span>
        </div>
      )}
    </div>
  );
}

function Pill({ children, green }) {
  return (
    <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 99, background: green ? T.accentLight : T.blueLight, color: green ? T.accent : T.blue, letterSpacing: "0.04em", textTransform: "uppercase" }}>
      {children}
    </span>
  );
}

function StatusDot({ status }) {
  const c = { active: T.positive, paused: T.orange, completed: T.textTertiary, running: T.blue, complete: T.positive };
  return <span style={{ width: 6, height: 6, borderRadius: "50%", background: c[status] || T.textTertiary, display: "inline-block", marginRight: 5 }} />;
}

function Btn({ children, primary, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 5, padding: "6px 14px",
      fontSize: 12, fontWeight: 500, borderRadius: T.radiusSm, cursor: "pointer",
      background: primary ? T.accent : T.surface, color: primary ? "#fff" : T.textSecondary,
      border: primary ? "none" : `1px solid ${T.border}`,
    }}>{children}</button>
  );
}

function ScoreBar({ score }) {
  const color = score >= 80 ? T.positive : score >= 60 ? T.chartGold : T.orange;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: 64, height: 5, background: T.surfaceAlt, borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${score}%`, height: "100%", background: color, borderRadius: 3 }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, fontFamily: T.mono }}>{score}</span>
    </div>
  );
}

function Card({ title, subtitle, children, action, style: s }) {
  return (
    <div style={{ background: T.surface, borderRadius: T.radius, padding: 24, border: `1px solid ${T.border}`, boxShadow: T.shadow, ...s }}>
      {(title || action) && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 }}>
          <div>
            {title && <h2 style={{ fontSize: 16, fontWeight: 700, color: T.text, margin: 0 }}>{title}</h2>}
            {subtitle && <p style={{ fontSize: 12, color: T.textSecondary, margin: "2px 0 0" }}>{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

function TabBar({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${T.border}`, marginBottom: 20 }}>
      {tabs.map(t => (
        <button key={t} onClick={() => onChange(t)} style={{
          padding: "8px 18px", fontSize: 13, fontWeight: active === t ? 600 : 400,
          color: active === t ? T.accent : T.textSecondary, border: "none", background: "none",
          borderBottom: active === t ? `2px solid ${T.accent}` : "2px solid transparent",
          cursor: "pointer", marginBottom: -1,
        }}>{t}</button>
      ))}
    </div>
  );
}

// Views
function OverviewView() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        <MetricCard label="Incremental Revenue" value="$17.2M" change={14.2} changeLabel="vs Feb" />
        <MetricCard label="Active Campaigns" value="4" change={33} changeLabel="vs last month" />
        <MetricCard label="Blended ROAS" value="5.42x" change={8.7} changeLabel="vs Feb" />
        <MetricCard label="Households Reached" value="8.3M" change={22.1} changeLabel="vs Feb" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
        <Card title="Revenue & Spend" subtitle="Trailing 9 months">
          <ResponsiveContainer width="100%" height={240}>
            <ComposedChart data={revenueData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.borderLight} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: T.textTertiary }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: T.textTertiary }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
              <Tooltip contentStyle={{ borderRadius: 8, border: `1px solid ${T.border}`, fontSize: 12 }} formatter={(v, n) => [`$${v}M`, n === "incremental" ? "Incremental" : n === "revenue" ? "Total" : "Spend"]} />
              <Area type="monotone" dataKey="revenue" fill={T.accentLight} stroke="none" fillOpacity={0.5} />
              <Line type="monotone" dataKey="incremental" stroke={T.chartGreen} strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="spend" stroke={T.chartOrange} strokeWidth={2} strokeDasharray="6 3" dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: 18, marginTop: 10 }}>
            {[["Total Revenue", T.accentLight], ["Incremental", T.chartGreen], ["Spend", T.chartOrange]].map(([l, c]) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 14, height: 3, background: c, borderRadius: 2 }} />
                <span style={{ fontSize: 11, color: T.textTertiary }}>{l}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Channel Mix" subtitle="Revenue by product">
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={channelMix} cx="50%" cy="50%" innerRadius={44} outerRadius={68} paddingAngle={3} dataKey="value" startAngle={90} endAngle={-270}>
                {channelMix.map((e, i) => <Cell key={i} fill={e.color} stroke="none" />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} formatter={v => [`${v}%`]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
            {channelMix.map(c => (
              <div key={c.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ width: 9, height: 9, borderRadius: 2, background: c.color }} />
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{c.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Active Campaigns" subtitle="Campaigns with live or recent activity">
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                {["Campaign", "Channel", "Status", "Spend", "Revenue", "ROAS", "Lift", "HH"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: T.textTertiary, fontSize: 11 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {campaigns.slice(0, 4).map(c => (
                <tr key={c.id} style={{ borderBottom: `1px solid ${T.borderLight}` }}>
                  <td style={{ padding: "12px 10px", fontWeight: 600, maxWidth: 220 }}>{c.name}</td>
                  <td style={{ padding: "12px 10px" }}><Pill green={c.channel === "PDM"}>{c.channel}</Pill></td>
                  <td style={{ padding: "12px 10px" }}><StatusDot status={c.status} /><span style={{ textTransform: "capitalize" }}>{c.status}</span></td>
                  <td style={{ padding: "12px 10px", fontFamily: T.mono, color: T.textSecondary, fontSize: 12 }}>{c.spend}</td>
                  <td style={{ padding: "12px 10px", fontFamily: T.mono, fontWeight: 600, fontSize: 12 }}>{c.revenue}</td>
                  <td style={{ padding: "12px 10px", fontWeight: 700, color: T.accent }}>{c.roas}</td>
                  <td style={{ padding: "12px 10px", color: T.positive, fontWeight: 600 }}>{c.lift}</td>
                  <td style={{ padding: "12px 10px", color: T.textSecondary }}>{c.households}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div style={{ background: `linear-gradient(135deg, ${T.accentDark} 0%, ${T.accent} 100%)`, borderRadius: T.radiusLg, padding: "24px 28px", color: "#fff" }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 4px" }}>Commerce Graph</h3>
        <p style={{ fontSize: 12, opacity: 0.6, margin: "0 0 16px" }}>Real transactions. Real households. Real signal.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {graphStats.map(s => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.08)", borderRadius: T.radiusSm, padding: "14px 16px" }}>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: 11, fontWeight: 500, marginTop: 2 }}>{s.label}</div>
              <div style={{ fontSize: 10, opacity: 0.5 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CampaignsView() {
  const [tab, setTab] = useState("All");
  const filtered = tab === "All" ? campaigns : campaigns.filter(c =>
    tab === "Active" ? c.status === "active" : tab === "Paused" ? c.status === "paused" : c.status === "completed"
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        <MetricCard label="Total Spend (YTD)" value="$465K" change={18.4} />
        <MetricCard label="Total Incremental Revenue" value="$2.63M" change={24.1} />
        <MetricCard label="Avg ROAS" value="5.65x" change={11.2} />
        <MetricCard label="Avg Incremental Lift" value="19.9%" change={6.8} />
      </div>

      <Card title="All Campaigns" subtitle={filtered.length + " campaigns"} action={<div style={{ display: "flex", gap: 6 }}><Btn>Filter</Btn><Btn>Export</Btn><Btn primary>+ New Campaign</Btn></div>}>
        <TabBar tabs={["All", "Active", "Paused", "Completed"]} active={tab} onChange={setTab} />
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${T.border}` }}>
              {["Campaign", "Channel", "Status", "Started", "Spend", "Revenue", "ROAS", "Lift", "HH"].map(h => (
                <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: T.textTertiary, fontSize: 11 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} style={{ borderBottom: `1px solid ${T.borderLight}` }}>
                <td style={{ padding: "12px 10px", fontWeight: 600 }}>{c.name}</td>
                <td style={{ padding: "12px 10px" }}><Pill green={c.channel === "PDM"}>{c.channel}</Pill></td>
                <td style={{ padding: "12px 10px" }}><StatusDot status={c.status} /><span style={{ textTransform: "capitalize" }}>{c.status}</span></td>
                <td style={{ padding: "12px 10px", color: T.textSecondary }}>{c.startDate}</td>
                <td style={{ padding: "12px 10px", fontFamily: T.mono, color: T.textSecondary, fontSize: 12 }}>{c.spend}</td>
                <td style={{ padding: "12px 10px", fontFamily: T.mono, fontWeight: 600, fontSize: 12 }}>{c.revenue}</td>
                <td style={{ padding: "12px 10px", fontWeight: 700, color: T.accent }}>{c.roas}</td>
                <td style={{ padding: "12px 10px", color: T.positive, fontWeight: 600 }}>{c.lift}</td>
                <td style={{ padding: "12px 10px", color: T.textSecondary }}>{c.households}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Card title="Revenue by Channel" subtitle="Monthly incremental">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.borderLight} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: T.textTertiary }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: T.textTertiary }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="incremental" name="Incremental" fill={T.chartGreen} radius={[4, 4, 0, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card title="ROAS Trend" subtitle="Blended return on ad spend">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={[
              { m: "Jul", r: 4.8 }, { m: "Aug", r: 5.1 }, { m: "Sep", r: 5.3 },
              { m: "Oct", r: 5.4 }, { m: "Nov", r: 5.9 }, { m: "Dec", r: 6.2 },
              { m: "Jan", r: 5.5 }, { m: "Feb", r: 5.6 }, { m: "Mar", r: 5.4 },
            ]} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.borderLight} vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 11, fill: T.textTertiary }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: T.textTertiary }} axisLine={false} tickLine={false} tickFormatter={v => `${v}x`} domain={[4, 7]} />
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} formatter={v => [`${v}x`, "ROAS"]} />
              <Line type="monotone" dataKey="r" stroke={T.chartBlue} strokeWidth={2.5} dot={{ r: 3, fill: T.chartBlue }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

function AudienceView() {
  const [sel, setSel] = useState(0);
  const seg = audienceSegments[sel];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ background: `linear-gradient(135deg, ${T.accentDark} 0%, ${T.accent} 100%)`, borderRadius: T.radiusLg, padding: "20px 24px", color: "#fff" }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: "0 0 4px" }}>Commerce Graph Explorer</h3>
        <p style={{ fontSize: 12, opacity: 0.6, margin: 0 }}>Browse audience segments built from real transaction data across 151.5M US households</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {graphStats.map(s => (
          <div key={s.label} style={{ background: T.surface, borderRadius: T.radius, padding: "16px 18px", border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
            <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.value}</div>
            <div style={{ fontSize: 12, color: T.textSecondary, marginTop: 2 }}>{s.label}</div>
            <div style={{ fontSize: 11, color: T.textTertiary }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 14 }}>
        <Card title="Audience Segments" subtitle={audienceSegments.length + " segments"}>
          {audienceSegments.map((s, i) => (
            <div key={i} onClick={() => setSel(i)} style={{
              padding: "12px 14px", borderRadius: T.radiusSm, cursor: "pointer",
              background: sel === i ? T.accentLight : "transparent",
              border: sel === i ? `1px solid ${T.accent}33` : "1px solid transparent",
              marginBottom: 2,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: T.textTertiary, marginTop: 2 }}>{s.households} HH · Avg {s.avgOrderValue}</div>
                </div>
                <ScoreBar score={s.score} />
              </div>
            </div>
          ))}
        </Card>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Card title="Segment Detail" subtitle={seg.name}>
            {[
              ["Households", seg.households],
              ["Avg Order Value", seg.avgOrderValue],
              ["Purchase Frequency", seg.purchaseFreq],
              ["Propensity Score", seg.score + "/100"],
              ["Channels", seg.channels.join(", ")],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: `1px solid ${T.borderLight}` }}>
                <span style={{ fontSize: 12, color: T.textSecondary }}>{k}</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
              <Btn primary>Activate Segment</Btn>
              <Btn>Export</Btn>
            </div>
          </Card>

          <Card title="Category Affinity" subtitle="Transaction distribution">
            {categories.map(cat => (
              <div key={cat.name} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontSize: 11, color: T.textSecondary }}>{cat.name}</span>
                  <span style={{ fontSize: 11, fontWeight: 600 }}>{cat.pct}%</span>
                </div>
                <div style={{ width: "100%", height: 4, background: T.surfaceAlt, borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ width: cat.pct + "%", height: "100%", background: T.accent, borderRadius: 2, opacity: 0.5 + (cat.pct / 100) * 0.5 }} />
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

function IncrementalityView() {
  const [sel, setSel] = useState(0);
  const test = incrementalityTests[sel];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Card style={{ paddingBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Incrementality Measurement</h3>
            <p style={{ fontSize: 12, color: T.textSecondary, margin: "2px 0 0" }}>Prove real impact with transaction-level holdout tests</p>
          </div>
          <Btn primary>+ New Test</Btn>
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        <MetricCard label="Avg Revenue Lift" value="18.2%" change={4.1} />
        <MetricCard label="Avg Conversion Lift" value="14.3%" change={2.8} />
        <MetricCard label="Tests Running" value="2" />
        <MetricCard label="Avg Confidence" value="94.1%" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 14 }}>
        <Card title="Tests" subtitle={incrementalityTests.length + " experiments"}>
          {incrementalityTests.map((t, i) => (
            <div key={t.id} onClick={() => setSel(i)} style={{
              padding: "12px 14px", borderRadius: T.radiusSm, cursor: "pointer",
              background: sel === i ? T.accentLight : "transparent",
              border: sel === i ? `1px solid ${T.accent}33` : "1px solid transparent",
              marginBottom: 2,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: T.textTertiary, marginTop: 2 }}>
                    <StatusDot status={t.status} />{t.status === "running" ? "Running" : "Complete"} · {t.testGroup} / {t.controlGroup}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: T.positive }}>{t.liftRevenue}</div>
                  <div style={{ fontSize: 10, color: T.textTertiary }}>{t.confidence} conf.</div>
                </div>
              </div>
            </div>
          ))}
        </Card>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Card title="Test Results" subtitle={test.name}>
            {[
              ["Revenue Lift", test.liftRevenue, true],
              ["Conversion Lift", test.liftConversion, false],
              ["Confidence", test.confidence, false],
              ["p-Value", test.pValue, false],
              ["Channel", test.channel, false],
              ["Test Group", test.testGroup, false],
              ["Control Group", test.controlGroup, false],
            ].map(([k, v, hl]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${T.borderLight}` }}>
                <span style={{ fontSize: 12, color: T.textSecondary }}>{k}</span>
                <span style={{ fontSize: 13, fontWeight: hl ? 700 : 600, color: hl ? T.positive : T.text, fontFamily: T.mono }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
              <Btn>Export Report</Btn>
              <Btn>Share with Finance</Btn>
            </div>
          </Card>

          <Card title="Cumulative Lift" subtitle="Test vs control ($M)">
            <ResponsiveContainer width="100%" height={170}>
              <AreaChart data={liftOverTime} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.borderLight} vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: T.textTertiary }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: T.textTertiary }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}M`} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} formatter={(v, n) => [`$${v}M`, n === "test" ? "Test" : "Control"]} />
                <Area type="monotone" dataKey="test" stroke={T.chartGreen} fill={T.accentLight} strokeWidth={2.5} fillOpacity={0.4} />
                <Area type="monotone" dataKey="control" stroke={T.textTertiary} fill={T.surfaceAlt} strokeWidth={1.5} strokeDasharray="4 3" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
            <div style={{ display: "flex", gap: 14, marginTop: 8 }}>
              {[["Test Group", T.chartGreen], ["Control", T.textTertiary]].map(([l, c]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 12, height: 3, background: c, borderRadius: 2 }} />
                  <span style={{ fontSize: 11, color: T.textTertiary }}>{l}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Main App
const NAV = [
  { id: "overview", label: "Overview" },
  { id: "campaigns", label: "Campaigns" },
  { id: "audiences", label: "Audiences" },
  { id: "incrementality", label: "Incrementality" },
];

export default function App() {
  const [view, setView] = useState("overview");

  return (
    <div style={{ fontFamily: T.font, background: T.bg, minHeight: "100vh", color: T.text }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />

      <header style={{
        background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "0 28px",
        height: 52, display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ background: T.accent, color: "#fff", fontSize: 11, fontWeight: 800, padding: "4px 7px", borderRadius: 5, letterSpacing: "0.08em", lineHeight: 1 }}>PBL</div>
            <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.02em" }}>Pebble</span>
          </div>
          <nav style={{ display: "flex", gap: 2 }}>
            {NAV.map(n => (
              <button key={n.id} onClick={() => setView(n.id)} style={{
                padding: "6px 14px", fontSize: 13, fontWeight: view === n.id ? 600 : 400,
                color: view === n.id ? T.accent : T.textSecondary,
                background: view === n.id ? T.accentLight : "transparent",
                border: "none", borderRadius: T.radiusSm, cursor: "pointer",
              }}>{n.label}</button>
            ))}
          </nav>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ padding: "5px 12px", background: T.surfaceAlt, borderRadius: T.radiusSm, border: `1px solid ${T.border}`, fontSize: 12, color: T.textTertiary, minWidth: 180 }}>
            Search...
          </div>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: T.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>JR</div>
        </div>
      </header>

      <div style={{ padding: "20px 28px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: "-0.02em" }}>
              {NAV.find(n => n.id === view).label}
            </h1>
            <p style={{ fontSize: 12, color: T.textSecondary, margin: "3px 0 0" }}>
              {view === "overview" ? "Commerce marketing performance at a glance" :
               view === "campaigns" ? "Manage and measure campaigns across PDM and CTV" :
               view === "audiences" ? "Explore and activate audiences from the Commerce Graph" :
               "Prove marketing impact with holdout testing"}
            </p>
          </div>
          <div style={{ padding: "5px 12px", background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.radiusSm, fontSize: 12, color: T.textSecondary, cursor: "pointer" }}>
            Last 30 days ▾
          </div>
        </div>
      </div>

      <main style={{ padding: "0 28px 40px" }}>
        {view === "overview" && <OverviewView />}
        {view === "campaigns" && <CampaignsView />}
        {view === "audiences" && <AudienceView />}
        {view === "incrementality" && <IncrementalityView />}
      </main>

      <footer style={{ padding: "14px 28px", borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, color: T.textTertiary }}>Pebble Commerce Marketing Platform</span>
        <span style={{ fontSize: 11, color: T.textTertiary }}>Results marketers love, and CFOs trust.</span>
      </footer>
    </div>
  );
}
