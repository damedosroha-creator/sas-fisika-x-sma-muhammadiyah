import React from 'react';
import type { VisualType } from '../types/quiz';

interface Props {
  type: VisualType;
}

export const PhysicsDiagramSvg: React.FC<Props> = ({ type }) => {
  switch (type) {
    case 'plts_block_diagram':
      return <PltsBlockDiagramSvg />;
    case 'pltb_power_curve':
      return <PltbPowerCurveSvg />;
    case 'geo_four_regions':
      return <GeoFourRegionsSvg />;
    case 'pltp_steam_cycle':
      return <PltpSteamCycleSvg />;
    case 'biogas_anaerobic':
      return <BiogasAnaerobicSvg />;
    case 'plta_energy_chain':
      return <PltaEnergyChainSvg />;
    case 'plta_head_debit':
      return <PltaHeadDebitSvg />;
    case 'plta_season_comparison':
      return <PltaSeasonComparisonSvg />;
    case 'plts_factors_comparison':
      return <PltsFactorsComparisonSvg />;
    case 'solar_water_heater_section':
      return <SolarWaterHeaterSectionSvg />;
    case 'renewable_carbon_chart':
      return <RenewableCarbonChartSvg />;
    case 'school_energy_audit':
      return <SchoolEnergyAuditSvg />;
    default:
      return null;
  }
};

const PltsBlockDiagramSvg: React.FC = () => (
  <svg viewBox="0 0 560 110" className="w-full h-auto" role="img" aria-label="Diagram blok alur sistem PLTS atap">
    <rect x="0" y="0" width="560" height="110" rx="12" fill="#F8FAFA" />
    {[
      { x: 16, title: 'Panel Surya', sub: 'Cahaya → DC' },
      { x: 148, title: 'Controller', sub: 'Pengatur Cas' },
      { x: 280, title: 'Baterai', sub: 'Simpan DC' },
      { x: 412, title: 'Inverter → Lab', sub: 'Beban AC 220V' },
    ].map((box, idx) => (
      <g key={box.title}>
        <rect x={box.x} y="24" width="112" height="62" rx="8" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.4" />
        <text x={box.x + 56} y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{box.title}</text>
        <text x={box.x + 56} y="70" textAnchor="middle" fontSize="10" fill="#0F766E">{box.sub}</text>
        {idx < 3 && (
          <g>
            <line x1={box.x + 112} y1="55" x2={box.x + 130} y2="55" stroke="#0D9488" strokeWidth="2" />
            <polygon points={`${box.x + 126},50 ${box.x + 132},55 ${box.x + 126},60`} fill="#0D9488" />
          </g>
        )}
      </g>
    ))}
  </svg>
);

const PltbPowerCurveSvg: React.FC = () => (
  <svg viewBox="0 0 460 190" className="w-full h-auto" role="img" aria-label="Grafik hubungan kecepatan angin terhadap daya turbin PLTB">
    <rect x="0" y="0" width="460" height="190" rx="12" fill="#F8FAFA" />
    <text x="230" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
      Grafik Daya Turbin (kW) vs Kecepatan Angin (m/s)
    </text>
    {/* Axes */}
    <line x1="65" y1="36" x2="65" y2="152" stroke="#334155" strokeWidth="1.8" />
    <line x1="65" y1="152" x2="415" y2="152" stroke="#334155" strokeWidth="1.8" />
    {/* Grid */}
    {[120, 90, 60].map((y) => (
      <line key={y} x1="65" y1={y} x2="415" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
    ))}
    {/* Curve P ~ v^3: (0,0), (2, 7.5), (4, 60), (6, 202.5), (8, 480) */}
    <path
      d="M 65 152 Q 160 150 225 138 T 365 44"
      fill="none"
      stroke="#0D9488"
      strokeWidth="3"
    />
    {/* Key points */}
    <circle cx="205" cy="140" r="5" fill="#0F766E" />
    <text x="205" y="130" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">(4 m/s ; 60 kW)</text>

    <circle cx="365" cy="44" r="5.5" fill="#0F766E" />
    <text x="365" y="64" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">(8 m/s ; 480 kW)</text>

    <text x="240" y="176" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Kecepatan Angin v (m/s)</text>
    <text x="24" y="96" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569" transform="rotate(-90 24 96)">Daya (kW)</text>
  </svg>
);

const GeoFourRegionsSvg: React.FC = () => (
  <svg viewBox="0 0 560 115" className="w-full h-auto" role="img" aria-label="Ilustrasi empat profil wilayah geografis P, Q, R, dan S">
    <rect x="0" y="0" width="560" height="115" rx="12" fill="#F8FAFA" />
    {[
      { x: 16, title: 'Wilayah P', sub: 'Pesisir berangin', detail: '8,5 m/s' },
      { x: 150, title: 'Wilayah Q', sub: 'Gunung berapi', detail: 'Uap panas bumi' },
      { x: 284, title: 'Wilayah R', sub: 'Sungai deras', detail: 'Tinggi jatuh 45 m' },
      { x: 418, title: 'Wilayah S', sub: 'Sentra ternak', detail: 'Limbah organik' },
    ].map((w) => (
      <g key={w.title} transform={`translate(${w.x}, 16)`}>
        <rect x="0" y="0" width="124" height="82" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
        <text x="62" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0D9488">{w.title}</text>
        <text x="62" y="46" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">{w.sub}</text>
        <text x="62" y="65" textAnchor="middle" fontSize="10" fill="#64748B">{w.detail}</text>
      </g>
    ))}
  </svg>
);

const PltpSteamCycleSvg: React.FC = () => (
  <svg viewBox="0 0 540 120" className="w-full h-auto" role="img" aria-label="Diagram alur siklus tertutup PLTP">
    <rect x="0" y="0" width="540" height="120" rx="12" fill="#F8FAFA" />
    {[
      { x: 16, title: 'Sumur Produksi', sub: 'Uap bertekanan' },
      { x: 148, title: 'Turbin & Gen.', sub: 'Gerak → Listrik' },
      { x: 280, title: 'Kondensor', sub: 'Uap → Air' },
      { x: 412, title: 'Sumur Injeksi', sub: 'Kembali ke bumi' },
    ].map((s, idx) => (
      <g key={s.title}>
        <rect x={s.x} y="26" width="112" height="64" rx="8" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.4" />
        <text x={s.x + 56} y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">{s.title}</text>
        <text x={s.x + 56} y="72" textAnchor="middle" fontSize="10" fill="#475569">{s.sub}</text>
        {idx < 3 && (
          <path d={`M${s.x + 112} 58 L${s.x + 132} 58`} stroke="#0D9488" strokeWidth="2" />
        )}
      </g>
    ))}
  </svg>
);

const BiogasAnaerobicSvg: React.FC = () => (
  <svg viewBox="0 0 540 115" className="w-full h-auto" role="img" aria-label="Alur proses biodigester anaerob menjadi metana dan pupuk">
    <rect x="0" y="0" width="540" height="115" rx="12" fill="#F8FAFA" />
    <rect x="20" y="24" width="130" height="66" rx="8" fill="#FFFFFF" stroke="#DCE7E7" />
    <text x="85" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Limbah Organik</text>
    <text x="85" y="69" textAnchor="middle" fontSize="10" fill="#475569">Kotoran ternak + air</text>

    <path d="M152 57 L186 57" stroke="#0D9488" strokeWidth="2.2" />
    <polygon points="184,52 192,57 184,62" fill="#0D9488" />

    <rect x="194" y="20" width="152" height="74" rx="10" fill="#F0FDFA" stroke="#0D9488" strokeWidth="1.8" />
    <text x="270" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F766E">Biodigester Tertutup</text>
    <text x="270" y="68" textAnchor="middle" fontSize="10" fill="#0F172A">Fermentasi bakteri (kedap O₂)</text>

    <path d="M348 42 L386 36" stroke="#0D9488" strokeWidth="2" />
    <path d="M348 72 L386 78" stroke="#0D9488" strokeWidth="2" />

    <rect x="388" y="16" width="134" height="36" rx="6" fill="#FFFFFF" stroke="#DCE7E7" />
    <text x="455" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">Gas Metana (CH₄)</text>

    <rect x="388" y="62" width="134" height="36" rx="6" fill="#FFFFFF" stroke="#DCE7E7" />
    <text x="455" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">Pupuk Organik</text>
  </svg>
);

const PltaEnergyChainSvg: React.FC = () => (
  <svg viewBox="0 0 560 110" className="w-full h-auto" role="img" aria-label="Aliran air PLTA dari waduk atas melewati pipa pesat menuju turbin dan generator">
    <rect x="0" y="0" width="560" height="110" rx="12" fill="#F8FAFA" />
    {[
      { x: 16, title: '1. Waduk Atas', sub: 'Ketinggian h' },
      { x: 152, title: '2. Pipa Pesat', sub: 'Aliran deras' },
      { x: 288, title: '3. Turbin Air', sub: 'Putaran poros' },
      { x: 424, title: '4. Generator', sub: 'Arus listrik' },
    ].map((step, i) => (
      <g key={step.title}>
        <rect x={step.x} y="24" width="118" height="60" rx="8" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.4" />
        <text x={step.x + 59} y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{step.title}</text>
        <text x={step.x + 59} y="68" textAnchor="middle" fontSize="10" fill="#475569">{step.sub}</text>
        {i < 3 && (
          <line x1={step.x + 118} y1="54" x2={step.x + 136} y2="54" stroke="#0D9488" strokeWidth="2.2" />
        )}
      </g>
    ))}
  </svg>
);

const PltaHeadDebitSvg: React.FC = () => (
  <svg viewBox="0 0 480 180" className="w-full h-auto" role="img" aria-label="Diagram parameter tinggi jatuh air 20 meter dan debit 0,5 meter kubik per detik">
    <rect x="0" y="0" width="480" height="180" rx="12" fill="#F8FAFA" />
    {/* Upper reservoir */}
    <rect x="30" y="34" width="130" height="44" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.6" />
    <text x="95" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Waduk Atas</text>
    {/* Dam wall */}
    <polygon points="160,28 190,28 220,148 160,148" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
    {/* Penstock */}
    <line x1="160" y1="68" x2="290" y2="132" stroke="#0D9488" strokeWidth="12" strokeLinecap="round" />
    {/* Height h indicator */}
    <line x1="250" y1="36" x2="250" y2="132" stroke="#0F172A" strokeDasharray="4 3" strokeWidth="1.5" />
    <text x="260" y="84" fontSize="12" fontWeight="700" fill="#0F172A">h = 20 m</text>
    {/* Turbine */}
    <circle cx="310" cy="134" r="20" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
    <text x="310" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F766E">Turbin</text>
    <text x="355" y="128" fontSize="11" fontWeight="700" fill="#0F172A">Q = 0,5 m³/s</text>
    <text x="355" y="146" fontSize="11" fontWeight="600" fill="#0D9488">Efisiensi η = 80%</text>
  </svg>
);

const PltaSeasonComparisonSvg: React.FC = () => (
  <svg viewBox="0 0 460 160" className="w-full h-auto" role="img" aria-label="Perbandingan tinggi muka air dan debit musim hujan versus musim kemarau">
    <rect x="0" y="0" width="460" height="160" rx="12" fill="#F8FAFA" />
    <g transform="translate(24, 18)">
      <rect x="0" y="0" width="192" height="124" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
      <text x="96" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0D9488">Musim Hujan</text>
      <rect x="30" y="42" width="132" height="44" fill="#BAE6FD" stroke="#0284C7" />
      <text x="96" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">h₁ · Q₁</text>
      <text x="96" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Daya P₁ = 120 MW</text>
    </g>
    <g transform="translate(244, 18)">
      <rect x="0" y="0" width="192" height="124" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
      <text x="96" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#D97706">Musim Kemarau</text>
      <rect x="30" y="54" width="132" height="32" fill="#E0F2FE" stroke="#0284C7" />
      <text x="96" y="74" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">h₂ = 0,8 h₁ · Q₂ = 0,5 Q₁</text>
      <text x="96" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Daya P₂ = ?</text>
    </g>
  </svg>
);

const PltsFactorsComparisonSvg: React.FC = () => {
  const bars = [
    { label: 'Panel 1 (Bersih)', val: 92, color: '#0D9488' },
    { label: 'Panel 2 (Berdebu)', val: 61, color: '#64748B' },
    { label: 'Panel 3 (Bayangan 25%)', val: 38, color: '#DC2626' },
    { label: 'Panel 4 (Sudut 0°/Datar)', val: 65, color: '#0284C7' },
  ];
  return (
    <svg viewBox="0 0 480 170" className="w-full h-auto" role="img" aria-label="Grafik batang daya keluaran empat kondisi panel surya">
      <rect x="0" y="0" width="480" height="170" rx="12" fill="#F8FAFA" />
      <text x="24" y="24" fontSize="12" fontWeight="700" fill="#0F172A">Perbandingan Daya Keluaran Panel Surya (Watt)</text>
      {bars.map((b, i) => {
        const y = 44 + i * 30;
        const w = (b.val / 100) * 230;
        return (
          <g key={b.label}>
            <text x="24" y={y + 14} fontSize="11" fontWeight="600" fill="#334155">{b.label}</text>
            <rect x="180" y={y} width={w} height="18" rx="4" fill={b.color} />
            <text x={188 + w} y={y + 13} fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="monospace">
              {b.val} W
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const SolarWaterHeaterSectionSvg: React.FC = () => (
  <svg viewBox="0 0 480 165" className="w-full h-auto" role="img" aria-label="Penampang kolektor datar pemanas air tenaga surya">
    <rect x="0" y="0" width="480" height="165" rx="12" fill="#F8FAFA" />
    {/* Sun rays */}
    {[130, 190, 250].map((x) => (
      <g key={x}>
        <line x1={x} y1="14" x2={x + 18} y2="48" stroke="#F59E0B" strokeWidth="2.2" />
        <polygon points={`${x + 12},45 ${x + 21},52 ${x + 22},41`} fill="#F59E0B" />
      </g>
    ))}
    <text x="310" y="34" fontSize="11" fontWeight="700" fill="#B45309">Radiasi Matahari</text>

    {/* Glass cover */}
    <rect x="80" y="56" width="260" height="8" rx="2" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.2" />
    <text x="352" y="64" fontSize="11" fontWeight="700" fill="#0284C7">Kaca Penutup Bening</text>

    {/* Air gap */}
    <rect x="80" y="64" width="260" height="24" fill="#FFFFFF" opacity="0.6" />

    {/* Black absorber plate + pipes */}
    <rect x="80" y="88" width="260" height="14" fill="#0F172A" />
    {[120, 180, 240, 300].map((cx) => (
      <circle key={cx} cx={cx} cy="95" r="7" fill="#38BDF8" stroke="#B45309" strokeWidth="2.2" />
    ))}
    <text x="352" y="99" fontSize="11" fontWeight="700" fill="#0F172A">Pelat Hitam + Pipa Air</text>

    {/* Thermal insulation */}
    <rect x="80" y="102" width="260" height="22" fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />
    <text x="210" y="117" textAnchor="middle" fontSize="10" fontWeight="600" fill="#78350F">Lapisan Isolator Termal</text>
    <text x="352" y="117" fontSize="10.5" fill="#64748B">Mencegah panas ke bawah</text>

    <text x="24" y="150" fontSize="10.5" fill="#475569">
      Skema penampang kolektor pemanas air tenaga surya tipe pelat datar.
    </text>
  </svg>
);

const RenewableCarbonChartSvg: React.FC = () => {
  const items = [
    { label: 'PLTU Batu Bara', val: 820, w: 230, color: '#475569' },
    { label: 'PLTS (Surya)', val: 48, w: 18, color: '#0D9488' },
    { label: 'PLTA (Air)', val: 24, w: 10, color: '#0284C7' },
    { label: 'PLTB (Angin)', val: 11, w: 6, color: '#059669' },
  ];
  return (
    <svg viewBox="0 0 480 165" className="w-full h-auto" role="img" aria-label="Grafik emisi siklus hidup berbagai pembangkit listrik">
      <rect x="0" y="0" width="480" height="165" rx="12" fill="#F8FAFA" />
      <text x="24" y="24" fontSize="12" fontWeight="700" fill="#0F172A">Emisi Siklus Hidup (g CO₂eq / kWh)</text>
      {items.map((item, idx) => {
        const y = 44 + idx * 28;
        return (
          <g key={item.label}>
            <text x="24" y={y + 13} fontSize="11" fontWeight="600" fill="#334155">{item.label}</text>
            <rect x="155" y={y} width={item.w} height="16" rx="3" fill={item.color} />
            <text x={163 + item.w} y={y + 12} fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="monospace">
              {item.val} g CO₂eq/kWh
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const SchoolEnergyAuditSvg: React.FC = () => {
  const sectors = [
    { label: 'AC Ruangan (18°C)', pct: 55, color: '#0D9488' },
    { label: 'Pencahayaan Siang', pct: 20, color: '#0284C7' },
    { label: 'Komputer & Lab', pct: 15, color: '#0F766E' },
    { label: 'Pompa & Lainnya', pct: 10, color: '#94A3B8' },
  ];
  return (
    <svg viewBox="0 0 480 160" className="w-full h-auto" role="img" aria-label="Grafik proporsi konsumsi listrik harian sekolah 100 kWh">
      <rect x="0" y="0" width="480" height="160" rx="12" fill="#F8FAFA" />
      <text x="24" y="24" fontSize="12" fontWeight="700" fill="#0F172A">Distribusi Pemakaian Listrik Sekolah (Total 100 kWh/hari)</text>
      {sectors.map((s, idx) => {
        const y = 42 + idx * 28;
        const w = (s.pct / 100) * 260;
        return (
          <g key={s.label}>
            <text x="24" y={y + 13} fontSize="11" fontWeight="600" fill="#334155">{s.label}</text>
            <rect x="170" y={y} width={w} height="16" rx="3" fill={s.color} />
            <text x={178 + w} y={y + 12} fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="monospace">
              {s.pct}% ({s.pct} kWh)
            </text>
          </g>
        );
      })}
    </svg>
  );
};
