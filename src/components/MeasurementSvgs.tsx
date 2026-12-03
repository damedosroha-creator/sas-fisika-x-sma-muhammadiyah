import React from 'react';
import type { VisualType } from '../types/quiz';

interface Props {
  type: VisualType;
}

export const MeasurementSvg: React.FC<Props> = ({ type }) => {
  switch (type) {
    case 'tools_comparison':
      return <ToolsComparisonSvg />;
    case 'vernier_cylinder':
      return <VernierCaliperSvg startMm={15} zeroMm={23.6} label="Pengukuran Diameter Luar Silinder Tembaga" mode="outer" />;
    case 'vernier_pipe_inner':
      return <VernierCaliperSvg startMm={20} zeroMm={28.4} label="Pengukuran Diameter Dalam Pipa PVC (Rahang Atas)" mode="inner" />;
    case 'micrometer_wire':
      return <MicrometerSvg />;
    case 'accuracy_precision_targets':
      return <AccuracyPrecisionSvg />;
    case 'digital_scale_zero_error':
      return <DigitalScaleZeroSvg />;
    case 'stopwatch_errors':
      return <StopwatchErrorsSvg />;
    case 'pendulum_stopwatch':
      return <PendulumStopwatchSvg />;
    case 'meniscus_parallax':
      return <MeniscusParallaxSvg />;
    case 'ruler_parallax':
      return <RulerParallaxSvg />;
    case 'density_balance_cylinder':
      return <DensityBalanceCylinderSvg />;
    case 'density_stone_cylinder':
      return <DensityStoneCylinderSvg />;
    case 'circuit_meters':
      return <CircuitMetersSvg />;
    case 'thermometer_usage':
      return <ThermometerUsageSvg />;
    case 'besaran_turbin_diagram':
      return <BesaranTurbinSvg />;
    case 'konversi_balok_usaha':
      return <KonversiBalokUsahaSvg />;
    case 'pendulum_variables':
      return <PendulumVariablesSvg />;
    case 'friction_experiment_flaw':
      return <FrictionExperimentFlawSvg />;
    default:
      return null;
  }
};

const ToolsComparisonSvg: React.FC = () => (
  <svg viewBox="0 0 640 250" className="w-full h-auto" role="img" aria-label="Ilustrasi mistar, jangka sorong, dan mikrometer sekrup">
    <rect x="0" y="0" width="640" height="250" rx="12" fill="#F8FAFA" />
    {/* 1. Mistar */}
    <g transform="translate(20, 22)">
      <rect x="0" y="0" width="185" height="206" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
      <text x="92" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">1. Mistar</text>
      <text x="92" y="42" textAnchor="middle" fontSize="11" fill="#0D9488" fontWeight="600">Ketelitian: 1 mm</text>
      <rect x="20" y="75" width="145" height="44" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
      {Array.from({ length: 25 }).map((_, i) => {
        const x = 28 + i * 5.4;
        const h = i % 10 === 0 ? 18 : i % 5 === 0 ? 13 : 8;
        return <line key={i} x1={x} y1={75} x2={x} y2={75 + h} stroke="#78350F" strokeWidth={i % 5 === 0 ? 1.4 : 0.9} />;
      })}
      <text x="28" y="109" fontSize="9" fill="#78350F" fontFamily="monospace">0</text>
      <text x="80" y="109" fontSize="9" fill="#78350F" fontFamily="monospace">1</text>
      <text x="134" y="109" fontSize="9" fill="#78350F" fontFamily="monospace">2 cm</text>
      <text x="92" y="155" textAnchor="middle" fontSize="11" fill="#475569">Mengukur panjang lurus</text>
      <text x="92" y="172" textAnchor="middle" fontSize="11" fill="#475569">permukaan datar</text>
    </g>

    {/* 2. Jangka Sorong */}
    <g transform="translate(227, 22)">
      <rect x="0" y="0" width="185" height="206" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
      <text x="92" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">2. Jangka Sorong</text>
      <text x="92" y="42" textAnchor="middle" fontSize="11" fill="#0D9488" fontWeight="600">Ketelitian: 0,1 mm</text>
      {/* Rahang atas (dalam) */}
      <path d="M44 74 L44 56 L52 74 Z" fill="#94A3B8" stroke="#334155" strokeWidth="1.2" />
      <path d="M72 74 L72 56 L64 74 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="1.2" />
      {/* Batang utama */}
      <rect x="34" y="74" width="128" height="16" fill="#E2E8F0" stroke="#334155" strokeWidth="1.2" />
      {/* Tangkai kedalaman */}
      <rect x="162" y="80" width="14" height="4" fill="#64748B" />
      {/* Rahang bawah (luar) */}
      <path d="M34 90 L34 128 L46 116 L46 90 Z" fill="#94A3B8" stroke="#334155" strokeWidth="1.2" />
      <path d="M64 90 L64 116 L76 128 L76 90 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="1.2" />
      {/* Slider nonius */}
      <rect x="64" y="85" width="44" height="12" rx="1" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1" />
      <text x="92" y="54" textAnchor="middle" fontSize="9.5" fill="#0F766E" fontWeight="600">Rahang atas</text>
      <text x="92" y="140" textAnchor="middle" fontSize="9.5" fill="#475569">Rahang bawah</text>
      <text x="92" y="164" textAnchor="middle" fontSize="11" fill="#475569">Diameter luar, dalam,</text>
      <text x="92" y="180" textAnchor="middle" fontSize="11" fill="#475569">&amp; kedalaman</text>
    </g>

    {/* 3. Mikrometer Sekrup */}
    <g transform="translate(434, 22)">
      <rect x="0" y="0" width="185" height="206" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
      <text x="92" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">3. Mikrometer Sekrup</text>
      <text x="92" y="42" textAnchor="middle" fontSize="11" fill="#0D9488" fontWeight="600">Ketelitian: 0,01 mm</text>
      {/* U-frame */}
      <path d="M28 84 C20 124, 65 130, 82 95 L74 95 C60 116, 32 114, 36 84 Z" fill="#94A3B8" stroke="#334155" strokeWidth="1.3" />
      <rect x="28" y="76" width="10" height="10" fill="#475569" />
      <rect x="58" y="76" width="22" height="10" fill="#CBD5E1" stroke="#334155" strokeWidth="1" />
      <rect x="80" y="71" width="38" height="20" fill="#E2E8F0" stroke="#334155" strokeWidth="1.2" />
      <rect x="118" y="66" width="30" height="30" rx="2" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.2" />
      <rect x="148" y="73" width="16" height="16" rx="2" fill="#64748B" />
      <text x="92" y="155" textAnchor="middle" fontSize="11" fill="#475569">Ketebalan pelat tipis</text>
      <text x="92" y="172" textAnchor="middle" fontSize="11" fill="#475569">&amp; diameter kawat</text>
    </g>
  </svg>
);

const VernierCaliperSvg: React.FC<{
  startMm: number;
  zeroMm: number;
  label: string;
  mode: 'outer' | 'inner';
}> = ({ startMm, zeroMm, label, mode }) => {
  const scale = 12; // 1 mm = 12 SVG units -> 1 cm = 120 units
  const originX = 48;
  const endMm = startMm + 28;
  const mainTicks = Array.from({ length: endMm - startMm + 1 }, (_, idx) => startMm + idx);
  const vernierZeroX = originX + (zeroMm - startMm) * scale;
  const vernierStep = 0.9 * scale; // 10.8 SVG units per vernier division

  return (
    <svg viewBox="0 0 460 225" className="w-full h-auto" role="img" aria-label={label}>
      <rect x="0" y="0" width="460" height="225" rx="12" fill="#F8FAFA" />
      <text x="24" y="26" fontSize="12.5" fontWeight="700" fill="#0F172A">{label}</text>
      <text x="436" y="26" textAnchor="end" fontSize="11" fontWeight="600" fill="#0D9488">NST = 0,1 mm (0,01 cm)</text>

      {/* Main scale bar */}
      <text x="22" y="42" fontSize="9.5" fill="#64748B" fontWeight="700">SKALA UTAMA (cm)</text>
      <rect x="20" y="48" width="420" height="62" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />

      {mainTicks.map((mm) => {
        const x = originX + (mm - startMm) * scale;
        const isCm = mm % 10 === 0;
        const isHalfCm = mm % 5 === 0 && !isCm;
        const tickLen = isCm ? 26 : isHalfCm ? 19 : 13;
        return (
          <g key={mm}>
            <line
              x1={x}
              y1={110}
              x2={x}
              y2={110 - tickLen}
              stroke="#0F172A"
              strokeWidth={isCm ? 1.8 : isHalfCm ? 1.3 : 1}
            />
            {isCm && (
              <text
                x={x}
                y={79}
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#0F172A"
                fontFamily="monospace"
              >
                {mm / 10}
              </text>
            )}
          </g>
        );
      })}

      {/* Sliding Vernier Scale */}
      <rect
        x={vernierZeroX - 18}
        y="112"
        width={10 * vernierStep + 36}
        height="64"
        rx="4"
        fill="#ECFEFF"
        stroke="#0F766E"
        strokeWidth="1.5"
      />

      {Array.from({ length: 11 }, (_, k) => {
        const x = vernierZeroX + k * vernierStep;
        const isMajor = k === 0 || k === 5 || k === 10;
        const tickLen = isMajor ? 22 : 14;
        return (
          <g key={k}>
            <line
              x1={x}
              y1={112}
              x2={x}
              y2={112 + tickLen}
              stroke="#0F172A"
              strokeWidth={isMajor ? 1.7 : 1.1}
            />
            {(k === 0 || k === 5 || k === 10) && (
              <text
                x={x}
                y={152}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#0F766E"
                fontFamily="monospace"
              >
                {k}
              </text>
            )}
          </g>
        );
      })}

      <text x={vernierZeroX + 5 * vernierStep} y="169" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#0F766E">
        SKALA NONIUS (0–10)
      </text>

      {/* Bottom context legend */}
      <text x="24" y="204" fontSize="11" fill="#475569">
        {mode === 'outer'
          ? 'Rahang bawah menjepit silinder tembaga secara rapat.'
          : 'Rahang atas menyentuh dinding bagian dalam pipa PVC.'}
      </text>
    </svg>
  );
};

const MicrometerSvg: React.FC = () => {
  // 1 mm = 28 units; sleeve from 0 to 5 mm, visible 4.5 mm before thimble edge at 4.78 mm
  const startX = 48;
  const mmPx = 28;
  const thimbleX = startX + 4.78 * mmPx; // 181.84
  const centerY = 112;

  return (
    <svg viewBox="0 0 460 220" className="w-full h-auto" role="img" aria-label="Ilustrasi skala mikrometer sekrup">
      <rect x="0" y="0" width="460" height="220" rx="12" fill="#F8FAFA" />
      <text x="24" y="26" fontSize="12.5" fontWeight="700" fill="#0F172A">Pembacaan Skala Mikrometer Sekrup</text>
      <text x="436" y="26" textAnchor="end" fontSize="11" fontWeight="600" fill="#0D9488">NST = 0,01 mm</text>

      {/* Sleeve */}
      <rect x="30" y="64" width={thimbleX - 30} height="96" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.6" />
      {/* Center datum line */}
      <line x1="36" y1={centerY} x2={thimbleX} y2={centerY} stroke="#0F172A" strokeWidth="1.6" />

      {/* Main mm ticks (top) 0..4 */}
      {[0, 1, 2, 3, 4].map((mm) => {
        const x = startX + mm * mmPx;
        return (
          <g key={mm}>
            <line x1={x} y1={centerY} x2={x} y2={centerY - 22} stroke="#0F172A" strokeWidth="1.6" />
            <text x={x} y={centerY - 28} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0F172A" fontFamily="monospace">
              {mm}
            </text>
          </g>
        );
      })}

      {/* Half-mm ticks (bottom) 0.5..4.5 */}
      {[0.5, 1.5, 2.5, 3.5, 4.5].map((mm) => {
        const x = startX + mm * mmPx;
        return (
          <line key={mm} x1={x} y1={centerY} x2={x} y2={centerY + 18} stroke="#0F766E" strokeWidth="1.4" />
        );
      })}

      <text x="46" y="148" fontSize="9.5" fontWeight="600" fill="#64748B">Skala Utama (mm)</text>

      {/* Beveled thimble */}
      <polygon
        points={`${thimbleX},56 ${thimbleX + 26},46 ${thimbleX + 26},178 ${thimbleX},168`}
        fill="#ECFEFF"
        stroke="#0F766E"
        strokeWidth="1.6"
      />
      <rect x={thimbleX + 26} y="46" width="120" height="132" rx="3" fill="#F1F5F9" stroke="#334155" strokeWidth="1.6" />

      {/* Thimble ticks: v = 20..36, center line aligns exactly at v = 28 */}
      {Array.from({ length: 17 }, (_, idx) => 20 + idx).map((v) => {
        const y = centerY - (v - 28) * 5.2;
        const isFive = v % 5 === 0;
        return (
          <g key={v}>
            <line
              x1={thimbleX + 1}
              y1={y}
              x2={thimbleX + (isFive ? 22 : 14)}
              y2={y}
              stroke="#0F172A"
              strokeWidth={isFive ? 1.6 : 1.1}
            />
            {isFive && (
              <text
                x={thimbleX + 34}
                y={y + 4}
                fontSize="12"
                fontWeight="700"
                fill="#0F766E"
                fontFamily="monospace"
              >
                {v}
              </text>
            )}
          </g>
        );
      })}

      <text x={thimbleX + 95} y="116" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
        Skala Putar
      </text>
      <text x={thimbleX + 95} y="130" textAnchor="middle" fontSize="10" fill="#64748B">
        (0,01 mm/skala)
      </text>

      <text x="24" y="204" fontSize="11" fill="#475569">
        Tepi skala putar telah melewati garis setengah milimeter setelah angka 4 mm.
      </text>
    </svg>
  );
};

const AccuracyPrecisionSvg: React.FC = () => (
  <svg viewBox="0 0 600 185" className="w-full h-auto" role="img" aria-label="Diagram sebaran akurasi dan presisi tiga kelompok">
    <rect x="0" y="0" width="600" height="185" rx="12" fill="#F8FAFA" />
    {[
      {
        cx: 105,
        title: 'Kelompok A',
        dots: [
          [103, 86],
          [108, 89],
          [104, 92],
          [107, 87],
          [105, 89],
        ],
      },
      {
        cx: 300,
        title: 'Kelompok B',
        dots: [
          [266, 62],
          [269, 64],
          [265, 65],
          [268, 63],
          [267, 63],
        ],
      },
      {
        cx: 495,
        title: 'Kelompok C',
        dots: [
          [462, 74],
          [526, 102],
          [480, 114],
          [512, 65],
          [493, 89],
        ],
      },
    ].map((grp) => (
      <g key={grp.title}>
        <text x={grp.cx} y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0F172A">{grp.title}</text>
        <circle cx={grp.cx} cy="89" r="52" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx={grp.cx} cy="89" r="34" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1.2" />
        <circle cx={grp.cx} cy="89" r="14" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
        <circle cx={grp.cx} cy="89" r="2.5" fill="#0F766E" />
        {grp.dots.map(([dx, dy], i) => (
          <circle key={i} cx={dx} cy={dy} r="4.2" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1" />
        ))}
        <text x={grp.cx} y="164" textAnchor="middle" fontSize="10.5" fill="#64748B">Pusat target = 12,50 cm</text>
      </g>
    ))}
  </svg>
);

const DigitalScaleZeroSvg: React.FC = () => (
  <svg viewBox="0 0 440 175" className="w-full h-auto" role="img" aria-label="Neraca digital menampilkan -3.8 g saat kosong">
    <rect x="0" y="0" width="440" height="175" rx="12" fill="#F8FAFA" />
    {/* Platform */}
    <rect x="115" y="34" width="210" height="12" rx="4" fill="#CBD5E1" stroke="#475569" strokeWidth="1.5" />
    <rect x="195" y="46" width="50" height="14" fill="#94A3B8" />
    {/* Body */}
    <rect x="90" y="60" width="260" height="92" rx="12" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
    {/* LCD Screen */}
    <rect x="135" y="78" width="170" height="44" rx="6" fill="#0F172A" />
    <text x="288" y="108" textAnchor="end" fontSize="24" fontWeight="700" fill="#5EEAD4" fontFamily="monospace">
      -3.8 g
    </text>
    {/* Tare button */}
    <rect x="175" y="130" width="90" height="16" rx="4" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1" />
    <text x="220" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F766E">ZERO / TARE</text>
    <text x="220" y="22" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">
      Kondisi Piringan Neraca P Kosong (Tanpa Beban)
    </text>
  </svg>
);

const StopwatchErrorsSvg: React.FC = () => (
  <svg viewBox="0 0 540 140" className="w-full h-auto" role="img" aria-label="Ilustrasi tiga jenis kesalahan pengukuran waktu">
    <rect x="0" y="0" width="540" height="140" rx="12" fill="#F8FAFA" />
    {[
      { x: 16, title: 'Kejadian (1)', line1: 'Waktu reaksi jari', line2: 'bervariasi (±0,2 s)' },
      { x: 192, title: 'Kejadian (2)', line1: 'Stopwatch selalu', line2: '5% lebih cepat' },
      { x: 368, title: 'Kejadian (3)', line1: 'Salah salin angka', line2: '1,45 s -> 4,15 s' },
    ].map((c) => (
      <g key={c.title} transform={`translate(${c.x}, 20)`}>
        <rect x="0" y="0" width="156" height="100" rx="10" fill="#FFFFFF" stroke="#DCE7E7" strokeWidth="1.4" />
        <text x="78" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0D9488">{c.title}</text>
        <line x1="20" y1="40" x2="136" y2="40" stroke="#E2E8F0" />
        <text x="78" y="62" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A">{c.line1}</text>
        <text x="78" y="80" textAnchor="middle" fontSize="11.5" fill="#475569">{c.line2}</text>
      </g>
    ))}
  </svg>
);

const PendulumStopwatchSvg: React.FC = () => (
  <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Skema ayunan bandul dan stopwatch">
    <rect x="0" y="0" width="460" height="175" rx="12" fill="#F8FAFA" />
    {/* Statif & Bandul */}
    <rect x="52" y="22" width="120" height="8" rx="2" fill="#334155" />
    <line x1="112" y1="30" x2="112" y2="128" stroke="#CBD5E1" strokeDasharray="4 4" strokeWidth="1.5" />
    <line x1="112" y1="30" x2="158" y2="122" stroke="#0F172A" strokeWidth="2" />
    <circle cx="158" cy="122" r="14" fill="#0D9488" stroke="#0F766E" strokeWidth="1.5" />
    <path d="M84 122 Q112 136 140 122" fill="none" stroke="#64748B" strokeWidth="1.4" strokeDasharray="3 3" />
    <text x="112" y="156" textAnchor="middle" fontSize="11" fill="#475569">10 Ayunan Penuh (Bolak-balik)</text>

    {/* Stopwatch */}
    <g transform="translate(260, 26)">
      <rect x="44" y="0" width="32" height="12" rx="3" fill="#64748B" />
      <circle cx="60" cy="68" r="54" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
      <rect x="22" y="52" width="76" height="32" rx="5" fill="#0F172A" />
      <text x="60" y="73" textAnchor="middle" fontSize="14" fontWeight="700" fill="#5EEAD4" fontFamily="monospace">
        14.5 s
      </text>
      <text x="60" y="138" textAnchor="middle" fontSize="10.5" fill="#475569">Rata-rata 4 kali uji</text>
    </g>
  </svg>
);

const MeniscusParallaxSvg: React.FC = () => {
  // Graduated cylinder 30..42 mL, bottom of concave meniscus at 36 mL (y=130)
  // Scale at front glass wall: 1 mL = 12 px; 36 mL = y 130, 38 mL = y 106, 40 mL = y 82, 34 mL = y 154, 32 mL = y 178
  return (
    <svg viewBox="0 0 480 245" className="w-full h-auto" role="img" aria-label="Pembacaan meniskus cekung pada gelas ukur dari tiga posisi mata">
      <rect x="0" y="0" width="480" height="245" rx="12" fill="#F8FAFA" />
      {/* Cylinder */}
      <rect x="115" y="42" width="90" height="172" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
      <rect x="98" y="214" width="124" height="10" rx="3" fill="#94A3B8" />

      {/* Water body with concave meniscus: edges at y=106 (38 mL), center bottom at y=130 (36 mL) */}
      <path
        d="M117 106 Q160 154 203 106 L203 212 L117 212 Z"
        fill="#BAE6FD"
        opacity="0.78"
      />
      <path d="M117 106 Q160 154 203 106" fill="none" stroke="#0284C7" strokeWidth="2.5" />

      {/* Graduations on cylinder */}
      {[42, 40, 38, 36, 34, 32].map((ml) => {
        const y = 130 - (ml - 36) * 12;
        return (
          <g key={ml}>
            <line x1="115" y1={y} x2="142" y2={y} stroke="#0F172A" strokeWidth="1.5" />
            <text x="108" y={y + 4} textAnchor="end" fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="monospace">
              {ml}
            </text>
          </g>
        );
      })}
      <text x="95" y="42" textAnchor="end" fontSize="10" fontWeight="700" fill="#0D9488">mL</text>

      {/* Eye Sightlines */}
      {/* Position A (High) */}
      <line x1="350" y1="62" x2="160" y2="130" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.4" />
      <circle cx="368" cy="62" r="14" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <circle cx="364" cy="62" r="4.5" fill="#0F172A" />
      <text x="392" y="66" fontSize="12" fontWeight="700" fill="#0F172A">Posisi A</text>

      {/* Position B (Level with bottom of meniscus at y=130) */}
      <line x1="350" y1="130" x2="160" y2="130" stroke="#0D9488" strokeDasharray="5 3" strokeWidth="1.8" />
      <circle cx="368" cy="130" r="14" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
      <circle cx="364" cy="130" r="4.5" fill="#0D9488" />
      <text x="392" y="134" fontSize="12" fontWeight="700" fill="#0F172A">Posisi B</text>

      {/* Position C (Low) */}
      <line x1="350" y1="196" x2="160" y2="130" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.4" />
      <circle cx="368" cy="196" r="14" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <circle cx="364" cy="196" r="4.5" fill="#0F172A" />
      <text x="392" y="200" fontSize="12" fontWeight="700" fill="#0F172A">Posisi C</text>
    </svg>
  );
};

const RulerParallaxSvg: React.FC = () => (
  <svg viewBox="0 0 500 185" className="w-full h-auto" role="img" aria-label="Pengukuran panjang pensil dengan mistar dan garis pandang">
    <rect x="0" y="0" width="500" height="185" rx="12" fill="#F8FAFA" />
    {/* Eyes */}
    <g transform="translate(345, 28)">
      <circle cx="0" cy="0" r="11" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.8" />
      <circle cx="0" cy="3" r="4" fill="#0D9488" />
      <text x="16" y="4" fontSize="10.5" fontWeight="700" fill="#0F172A">Tegak lurus</text>
      <line x1="0" y1="11" x2="0" y2="94" stroke="#0D9488" strokeDasharray="4 3" strokeWidth="1.6" />
    </g>
    <g transform="translate(425, 34)">
      <circle cx="0" cy="0" r="11" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
      <circle cx="-3" cy="3" r="4" fill="#475569" />
      <text x="15" y="4" fontSize="10.5" fontWeight="600" fill="#475569">Miring</text>
      <line x1="-6" y1="9" x2="-80" y2="88" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.4" />
    </g>

    {/* Ruler */}
    <rect x="30" y="102" width="440" height="34" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
    {/* Worn zero edge */}
    <path d="M30 102 L40 109 L33 122 L38 136 L30 136 Z" fill="#F8FAFA" />
    {[2, 4, 6, 8, 10, 12, 14, 16].map((cm) => {
      const x = 60 + (cm - 1) * 24;
      return (
        <g key={cm}>
          <line x1={x} y1={102} x2={x} y2={118} stroke="#78350F" strokeWidth="1.5" />
          <text x={x} y={130} textAnchor="middle" fontSize="10" fontWeight="700" fill="#78350F" fontFamily="monospace">
            {cm}
          </text>
        </g>
      );
    })}

    {/* Pencil from 2.0 cm (x=84) to 14.7 cm (x=388.8? wait: cm=2 -> 60+24=84; cm=14 -> 60+13*24=372; 14.7 -> 372 + 0.7*24 = 388.8) */}
    <rect x="84" y="146" width="286" height="14" rx="2" fill="#0D9488" stroke="#0F766E" strokeWidth="1.2" />
    <polygon points="370,146 389,153 370,160" fill="#FDE68A" stroke="#92400E" strokeWidth="1" />
    <polygon points="384,151 389,153 384,155" fill="#0F172A" />

    <line x1="84" y1="102" x2="84" y2="164" stroke="#0F172A" strokeDasharray="3 3" strokeWidth="1.2" />
    <text x="84" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">2,0 cm</text>
    <text x="345" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F766E">14,7 cm (tegak lurus)</text>
  </svg>
);

const DensityBalanceCylinderSvg: React.FC = () => (
  <svg viewBox="0 0 540 215" className="w-full h-auto" role="img" aria-label="Neraca menunjukkan 270 gram dan gelas ukur naik dari 40 mL ke 140 mL">
    <rect x="0" y="0" width="540" height="215" rx="12" fill="#F8FAFA" />
    {/* Balance */}
    <g transform="translate(20, 22)">
      <rect x="0" y="0" width="205" height="170" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
      <text x="102" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">1. Pengukuran Massa</text>
      {/* irregular nugget */}
      <path d="M84 62 Q98 42 118 52 Q132 62 122 76 Q96 82 84 62 Z" fill="#94A3B8" stroke="#334155" strokeWidth="1.5" />
      <rect x="46" y="78" width="112" height="8" rx="2" fill="#CBD5E1" stroke="#475569" />
      <rect x="34" y="94" width="136" height="58" rx="8" fill="#F1F5F9" stroke="#334155" strokeWidth="1.4" />
      <rect x="52" y="106" width="100" height="32" rx="4" fill="#0F172A" />
      <text x="102" y="128" textAnchor="middle" fontSize="17" fontWeight="700" fill="#5EEAD4" fontFamily="monospace">
        270 g
      </text>
    </g>

    {/* Graduated cylinders */}
    <g transform="translate(242, 22)">
      <rect x="0" y="0" width="278" height="170" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
      <text x="139" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">2. Pengukuran Volume (Gelas Ukur)</text>
      {/* Initial 40 mL */}
      <rect x="42" y="46" width="50" height="102" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <rect x="44" y="120" width="46" height="26" fill="#BAE6FD" />
      <line x1="42" y1="120" x2="62" y2="120" stroke="#0F172A" strokeWidth="1.4" />
      <text x="36" y="124" textAnchor="end" fontSize="10" fontWeight="700" fill="#0F172A" fontFamily="monospace">40</text>
      <text x="67" y="162" textAnchor="middle" fontSize="10.5" fill="#475569">Awal: 40 mL</text>

      {/* Arrow */}
      <path d="M116 98 L142 98" stroke="#0D9488" strokeWidth="2.5" />
      <polygon points="142,93 152,98 142,103" fill="#0D9488" />

      {/* Final 140 mL */}
      <rect x="176" y="46" width="50" height="102" rx="3" fill="#FFFFFF" stroke="#334155" strokeWidth="1.5" />
      <rect x="178" y="70" width="46" height="76" fill="#BAE6FD" />
      <path d="M188 128 Q198 114 212 122 Q220 132 212 140 Q192 144 188 128 Z" fill="#64748B" stroke="#1E293B" />
      <line x1="176" y1="70" x2="196" y2="70" stroke="#0F172A" strokeWidth="1.4" />
      <text x="170" y="74" textAnchor="end" fontSize="10" fontWeight="700" fill="#0F172A" fontFamily="monospace">140</text>
      <text x="201" y="162" textAnchor="middle" fontSize="10.5" fill="#475569">Akhir: 140 mL</text>
    </g>
  </svg>
);

const DensityStoneCylinderSvg: React.FC = () => (
  <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Skema pengukuran volume batu 450 gram dari 60 mL ke 210 mL">
    <rect x="0" y="0" width="460" height="175" rx="12" fill="#F8FAFA" />
    <g transform="translate(38, 22)">
      <rect x="26" y="12" width="58" height="114" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
      <rect x="28" y="92" width="54" height="32" fill="#BAE6FD" />
      <line x1="26" y1="92" x2="50" y2="92" stroke="#0F172A" strokeWidth="1.5" />
      <text x="20" y="96" textAnchor="end" fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="monospace">60 mL</text>
      <text x="55" y="142" textAnchor="middle" fontSize="11" fill="#475569">Sebelum dicelupkan</text>
    </g>

    <path d="M180 86 L236 86" stroke="#0D9488" strokeWidth="2.8" />
    <polygon points="236,80 248,86 236,92" fill="#0D9488" />
    <text x="212" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F766E">Batu 450 g</text>

    <g transform="translate(280, 22)">
      <rect x="34" y="12" width="58" height="114" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="1.8" />
      <rect x="36" y="42" width="54" height="82" fill="#BAE6FD" />
      <path d="M46 104 Q60 88 76 98 Q84 112 72 120 Q50 122 46 104 Z" fill="#475569" stroke="#0F172A" />
      <line x1="34" y1="42" x2="58" y2="42" stroke="#0F172A" strokeWidth="1.5" />
      <text x="28" y="46" textAnchor="end" fontSize="11" fontWeight="700" fill="#0F172A" fontFamily="monospace">210 mL</text>
      <text x="63" y="142" textAnchor="middle" fontSize="11" fill="#475569">Setelah batu tenggelam</text>
    </g>
  </svg>
);

const CircuitMetersSvg: React.FC = () => (
  <svg viewBox="0 0 460 225" className="w-full h-auto" role="img" aria-label="Rangkaian listrik DC dengan alat ukur X paralel terhadap lampu dan Y seri pada rangkaian">
    <rect x="0" y="0" width="460" height="225" rx="12" fill="#F8FAFA" />
    {/* Main Loop */}
    <polyline points="90,175 90,65 370,65 370,175 245,175" fill="none" stroke="#0F172A" strokeWidth="2.4" />
    <line x1="90" y1="175" x2="215" y2="175" stroke="#0F172A" strokeWidth="2.4" />

    {/* Battery at bottom */}
    <line x1="215" y1="160" x2="215" y2="190" stroke="#0F172A" strokeWidth="3.5" />
    <line x1="227" y1="167" x2="227" y2="183" stroke="#0F172A" strokeWidth="2" />
    <line x1="235" y1="160" x2="235" y2="190" stroke="#0F172A" strokeWidth="3.5" />
    <line x1="245" y1="167" x2="245" y2="183" stroke="#0F172A" strokeWidth="2" />
    <text x="230" y="208" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Sumber DC</text>

    {/* Closed switch on left */}
    <circle cx="90" cy="120" r="4" fill="#0F172A" />
    <circle cx="90" cy="148" r="4" fill="#0F172A" />
    <line x1="90" y1="120" x2="90" y2="148" stroke="#0D9488" strokeWidth="3" />
    <text x="72" y="138" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#475569">Sakelar</text>

    {/* Meter Y (Series on top wire) */}
    <circle cx="165" cy="65" r="22" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.5" />
    <text x="165" y="70" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">Y</text>
    <text x="165" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F766E" fontFamily="monospace">Y = 0,5</text>

    {/* Lamp L */}
    <circle cx="290" cy="65" r="20" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2.2" />
    <line x1="276" y1="51" x2="304" y2="79" stroke="#854D0E" strokeWidth="2" />
    <line x1="304" y1="51" x2="276" y2="79" stroke="#854D0E" strokeWidth="2" />
    <text x="290" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Lampu L</text>

    {/* Parallel branch for Meter X */}
    <polyline points="242,65 242,126 338,126 338,65" fill="none" stroke="#0F172A" strokeWidth="2" />
    <circle cx="242" cy="65" r="3.5" fill="#0F172A" />
    <circle cx="338" cy="65" r="3.5" fill="#0F172A" />
    <circle cx="290" cy="126" r="22" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
    <text x="290" y="131" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">X</text>
    <text x="290" y="162" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284C7" fontFamily="monospace">X = 6,0</text>
  </svg>
);

const ThermometerUsageSvg: React.FC = () => (
  <svg viewBox="0 0 600 175" className="w-full h-auto" role="img" aria-label="Empat prosedur penggunaan termometer pada air yang dipanaskan">
    <rect x="0" y="0" width="600" height="175" rx="12" fill="#F8FAFA" />
    {[
      { x: 16, title: 'Prosedur I', desc: 'Tandon menyentuh dasar', bulbY: 118, lifted: false, hand: false },
      { x: 162, title: 'Prosedur II', desc: 'Tangan pegang tandon', bulbY: 94, lifted: false, hand: true },
      { x: 308, title: 'Prosedur III', desc: 'Diangkat keluar saat baca', bulbY: 56, lifted: true, hand: false },
      { x: 454, title: 'Prosedur IV', desc: 'Di tengah air, masih celup', bulbY: 94, lifted: false, hand: false },
    ].map((p) => (
      <g key={p.title} transform={`translate(${p.x}, 14)`}>
        <rect x="0" y="0" width="130" height="148" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
        <text x="65" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{p.title}</text>
        {/* Beaker */}
        <rect x="35" y="64" width="60" height="62" fill="none" stroke="#475569" strokeWidth="1.6" />
        <rect x="37" y="78" width="56" height="46" fill="#BAE6FD" opacity="0.6" />
        {/* Thermometer */}
        <rect x="62" y={p.lifted ? 26 : 38} width="6" height={p.bulbY - (p.lifted ? 26 : 38)} rx="3" fill="#E2E8F0" stroke="#334155" />
        <circle cx="65" cy={p.bulbY} r="6" fill="#EF4444" stroke="#991B1B" />
        {p.hand && <ellipse cx="75" cy={p.bulbY} rx="12" ry="6" fill="#FDBA74" stroke="#C2410C" />}
        <text x="65" y="140" textAnchor="middle" fontSize="9.5" fill="#475569">{p.desc}</text>
      </g>
    ))}
  </svg>
);

const BesaranTurbinSvg: React.FC = () => (
  <svg viewBox="0 0 460 120" className="w-full h-auto" role="img" aria-label="Skema prototipe turbin air mini">
    <rect x="0" y="0" width="460" height="120" rx="12" fill="#F8FAFA" />
    <circle cx="110" cy="60" r="36" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
    <line x1="110" y1="24" x2="110" y2="96" stroke="#0F766E" strokeWidth="2" />
    <line x1="74" y1="60" x2="146" y2="60" stroke="#0F766E" strokeWidth="2" />
    <circle cx="110" cy="60" r="7" fill="#0F172A" />
    <path d="M24 46 L68 46" stroke="#0284C7" strokeWidth="3" />
    <polygon points="68,41 78,46 68,51" fill="#0284C7" />
    <text x="200" y="42" fontSize="11.5" fontWeight="700" fill="#0F172A">Parameter Pengamatan Turbin:</text>
    <text x="200" y="64" fontSize="11" fill="#475569">• Besaran Pokok vs Besaran Turunan</text>
    <text x="200" y="84" fontSize="11" fill="#475569">• Konversi Nilai ke Satuan Standar SI</text>
  </svg>
);

const KonversiBalokUsahaSvg: React.FC = () => (
  <svg viewBox="0 0 440 160" className="w-full h-auto" role="img" aria-label="Skema pengangkatan balok 1.200 gram setinggi 200 cm dalam 4 detik">
    <rect x="0" y="0" width="440" height="160" rx="12" fill="#F8FAFA" />
    <line x1="40" y1="138" x2="400" y2="138" stroke="#64748B" strokeWidth="2" />
    {/* Pulley */}
    <circle cx="140" cy="30" r="14" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
    <line x1="140" y1="44" x2="140" y2="96" stroke="#0F172A" strokeWidth="1.8" />
    <rect x="115" y="96" width="50" height="36" rx="4" fill="#0D9488" stroke="#0F766E" strokeWidth="1.5" />
    <text x="140" y="118" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">1.200 g</text>
    {/* Height arrow */}
    <line x1="196" y1="56" x2="196" y2="136" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 3" />
    <polygon points="191,62 196,52 201,62" fill="#0284C7" />
    <text x="210" y="98" fontSize="11.5" fontWeight="700" fill="#0F172A">h = 200 cm</text>
    <text x="210" y="118" fontSize="11" fill="#475569">Waktu t = 4 s · g = 10 m/s²</text>
  </svg>
);

const PendulumVariablesSvg: React.FC = () => (
  <svg viewBox="0 0 460 140" className="w-full h-auto" role="img" aria-label="Skema percobaan variasi panjang tali bandul">
    <rect x="0" y="0" width="460" height="140" rx="12" fill="#F8FAFA" />
    <line x1="40" y1="20" x2="420" y2="20" stroke="#334155" strokeWidth="4" />
    {[
      { x: 95, len: 45, label: '20 cm' },
      { x: 185, len: 64, label: '40 cm' },
      { x: 275, len: 82, label: '60 cm' },
      { x: 365, len: 98, label: '80 cm' },
    ].map((p) => (
      <g key={p.label}>
        <line x1={p.x} y1="20" x2={p.x + 14} y2={20 + p.len} stroke="#0F172A" strokeWidth="1.6" />
        <circle cx={p.x + 14} cy={20 + p.len} r="9" fill="#0D9488" />
        <text x={p.x} y="132" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">L = {p.label}</text>
      </g>
    ))}
  </svg>
);

const FrictionExperimentFlawSvg: React.FC = () => (
  <svg viewBox="0 0 480 145" className="w-full h-auto" role="img" aria-label="Perbandingan rancangan percobaan gaya gesek 1 dan 2">
    <rect x="0" y="0" width="480" height="145" rx="12" fill="#F8FAFA" />
    {/* Uji 1 */}
    <rect x="24" y="20" width="200" height="104" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
    <text x="124" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Percobaan 1 (0,3 N)</text>
    <rect x="74" y="64" width="60" height="26" rx="3" fill="#FDE68A" stroke="#B45309" />
    <text x="104" y="81" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#78350F">Kayu 200 g</text>
    <line x1="42" y1="92" x2="206" y2="92" stroke="#38BDF8" strokeWidth="4" />
    <text x="124" y="112" textAnchor="middle" fontSize="10" fill="#475569">Kaca licin · Alas 20 cm²</text>

    {/* Uji 2 */}
    <rect x="256" y="20" width="200" height="104" rx="10" fill="#FFFFFF" stroke="#DCE7E7" />
    <text x="356" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">Percobaan 2 (5,6 N)</text>
    <rect x="294" y="60" width="90" height="30" rx="3" fill="#94A3B8" stroke="#334155" />
    <text x="339" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">Besi 800 g</text>
    <line x1="274" y1="92" x2="438" y2="92" stroke="#D97706" strokeWidth="5" strokeDasharray="3 2" />
    <text x="356" y="112" textAnchor="middle" fontSize="10" fill="#475569">Karpet kasar · Alas 40 cm²</text>
  </svg>
);
