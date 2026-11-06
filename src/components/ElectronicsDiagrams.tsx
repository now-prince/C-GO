import type { ElectronicsDiagramId } from '../types/syllabus';

interface DiagramProps {
  id: ElectronicsDiagramId;
}

function DiagramCard({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="rounded-lg border border-white/10 bg-[#1B2025]/60 p-4">
      <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B5F36A]">
          {title}
        </span>
        {caption && <span className="text-xs text-[#9BA3AB]">{caption}</span>}
      </figcaption>
      <div className="overflow-x-auto">{children}</div>
    </figure>
  );
}

function TruthTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: (string | number)[][];
}) {
  return (
    <table className="w-full min-w-[260px] border-collapse text-center font-mono text-xs">
      <thead>
        <tr className="border-b border-white/15 bg-[#14181C] text-[#B5F36A]">
          {headers.map((h) => (
            <th key={h} className="px-2.5 py-1.5 font-semibold">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-white/10 text-[#F5F6F7]">
        {rows.map((row, idx) => (
          <tr key={idx} className="hover:bg-white/5">
            {row.map((cell, cIdx) => (
              <td key={cIdx} className="px-2.5 py-1.5">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ElectronicsDiagram({ id }: DiagramProps) {
  switch (id) {
    case 'pn-diode-vi':
      return (
        <DiagramCard
          title="PN Junction Diode: Symbol & V–I Characteristics"
          caption="Silicon knee voltage ≈ 0.7 V"
        >
          <svg
            viewBox="0 0 640 220"
            className="mx-auto w-full max-w-[600px]"
            role="img"
            aria-label="PN Junction Diode symbol and V-I characteristic curve"
          >
            {/* Diode Symbol */}
            <text x="95" y="26" fill="#9BA3AB" fontSize="12" textAnchor="middle">
              Diode Symbol
            </text>
            <line x1="35" y1="80" x2="80" y2="80" stroke="#F5F6F7" strokeWidth="2" />
            <polygon points="80,60 80,100 115,80" fill="none" stroke="#B5F36A" strokeWidth="2.5" />
            <line x1="115" y1="58" x2="115" y2="102" stroke="#B5F36A" strokeWidth="2.5" />
            <line x1="115" y1="80" x2="160" y2="80" stroke="#F5F6F7" strokeWidth="2" />
            <text x="55" y="68" fill="#F5F6F7" fontSize="11">A (+)</text>
            <text x="135" y="68" fill="#F5F6F7" fontSize="11">K (-)</text>
            <text x="95" y="135" fill="#9BA3AB" fontSize="11" textAnchor="middle">
              Forward: + on P, - on N
            </text>
            <text x="95" y="152" fill="#9BA3AB" fontSize="11" textAnchor="middle">
              Reverse: - on P, + on N
            </text>

            {/* V-I Curve */}
            <line x1="250" y1="120" x2="590" y2="120" stroke="#9BA3AB" strokeWidth="1.5" />
            <line x1="420" y1="20" x2="420" y2="205" stroke="#9BA3AB" strokeWidth="1.5" />
            <text x="585" y="112" fill="#9BA3AB" fontSize="11" textAnchor="end">+V (Forward)</text>
            <text x="255" y="112" fill="#9BA3AB" fontSize="11">-V (Reverse)</text>
            <text x="428" y="28" fill="#9BA3AB" fontSize="11">+I (mA)</text>
            <text x="428" y="200" fill="#9BA3AB" fontSize="11">-I (μA)</text>

            {/* Forward curve */}
            <path
              d="M 420 120 L 470 118 Q 490 115 505 85 L 525 32"
              fill="none"
              stroke="#B5F36A"
              strokeWidth="2.5"
            />
            <line x1="478" y1="120" x2="478" y2="128" stroke="#B5F36A" strokeWidth="1.5" />
            <text x="478" y="142" fill="#B5F36A" fontSize="11" textAnchor="middle">
              0.7 V (Si)
            </text>

            {/* Reverse curve */}
            <path
              d="M 420 120 L 310 124 Q 295 126 290 165 L 285 195"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.5"
            />
            <text x="315" y="182" fill="#60A5FA" fontSize="11">Breakdown</text>
          </svg>
        </DiagramCard>
      );

    case 'zener-diode':
      return (
        <DiagramCard
          title="Zener Diode: Symbol & Voltage Regulator Circuit"
          caption="Operates in reverse breakdown region"
        >
          <svg
            viewBox="0 0 640 200"
            className="mx-auto w-full max-w-[600px]"
            role="img"
            aria-label="Zener Diode symbol and regulator circuit"
          >
            {/* Zener Symbol */}
            <text x="105" y="24" fill="#9BA3AB" fontSize="12" textAnchor="middle">
              Zener Symbol
            </text>
            <line x1="40" y1="95" x2="85" y2="95" stroke="#F5F6F7" strokeWidth="2" />
            <polygon points="85,75 85,115 120,95" fill="none" stroke="#B5F36A" strokeWidth="2.5" />
            <polyline points="113,70 120,75 120,115 127,120" fill="none" stroke="#B5F36A" strokeWidth="2.5" />
            <line x1="120" y1="95" x2="165" y2="95" stroke="#F5F6F7" strokeWidth="2" />
            <text x="58" y="84" fill="#F5F6F7" fontSize="11">A</text>
            <text x="140" y="84" fill="#F5F6F7" fontSize="11">K</text>

            {/* Regulator Circuit */}
            <text x="430" y="24" fill="#9BA3AB" fontSize="12" textAnchor="middle">
              Zener Shunt Regulator
            </text>
            <line x1="260" y1="60" x2="330" y2="60" stroke="#F5F6F7" strokeWidth="2" />
            {/* Resistor Rs */}
            <rect x="330" y="50" width="55" height="20" fill="#14181C" stroke="#B5F36A" strokeWidth="2" rx="3" />
            <text x="357" y="64" fill="#F5F6F7" fontSize="11" textAnchor="middle">Rs</text>
            <line x1="385" y1="60" x2="540" y2="60" stroke="#F5F6F7" strokeWidth="2" />
            {/* Zener reverse */}
            <line x1="430" y1="60" x2="430" y2="92" stroke="#F5F6F7" strokeWidth="2" />
            <polyline points="415,96 420,92 440,92 445,88" fill="none" stroke="#B5F36A" strokeWidth="2" />
            <polygon points="418,122 442,122 430,92" fill="none" stroke="#B5F36A" strokeWidth="2" />
            <line x1="430" y1="122" x2="430" y2="155" stroke="#F5F6F7" strokeWidth="2" />
            <text x="455" y="112" fill="#B5F36A" fontSize="11">Vz</text>
            {/* Load RL */}
            <line x1="540" y1="60" x2="540" y2="85" stroke="#F5F6F7" strokeWidth="2" />
            <rect x="528" y="85" width="24" height="45" fill="#14181C" stroke="#60A5FA" strokeWidth="2" rx="3" />
            <text x="540" y="112" fill="#F5F6F7" fontSize="11" textAnchor="middle">RL</text>
            <line x1="540" y1="130" x2="540" y2="155" stroke="#F5F6F7" strokeWidth="2" />
            {/* Ground line */}
            <line x1="260" y1="155" x2="540" y2="155" stroke="#F5F6F7" strokeWidth="2" />
            <text x="255" y="64" fill="#F5F6F7" fontSize="11" textAnchor="end">+Vin</text>
            <text x="255" y="159" fill="#9BA3AB" fontSize="11" textAnchor="end">0V</text>
            <text x="565" y="112" fill="#60A5FA" fontSize="11">Vout = Vz</text>
          </svg>
        </DiagramCard>
      );

    case 'led-circuit':
      return (
        <DiagramCard
          title="Light Emitting Diode (LED): Symbol & Bias Circuit"
          caption="Always use a series resistor to limit current"
        >
          <svg
            viewBox="0 0 560 150"
            className="mx-auto w-full max-w-[520px]"
            role="img"
            aria-label="LED symbol and series resistor circuit"
          >
            {/* Symbol */}
            <line x1="40" y1="80" x2="85" y2="80" stroke="#F5F6F7" strokeWidth="2" />
            <polygon points="85,60 85,100 120,80" fill="none" stroke="#B5F36A" strokeWidth="2.5" />
            <line x1="120" y1="58" x2="120" y2="102" stroke="#B5F36A" strokeWidth="2.5" />
            <line x1="120" y1="80" x2="165" y2="80" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="100" y1="54" x2="115" y2="38" stroke="#FACC15" strokeWidth="2" />
            <polygon points="117,36 109,39 114,44" fill="#FACC15" />
            <line x1="115" y1="58" x2="130" y2="42" stroke="#FACC15" strokeWidth="2" />
            <polygon points="132,40 124,43 129,48" fill="#FACC15" />
            <text x="102" y="128" fill="#9BA3AB" fontSize="11" textAnchor="middle">LED Symbol</text>

            {/* Circuit */}
            <line x1="255" y1="50" x2="310" y2="50" stroke="#F5F6F7" strokeWidth="2" />
            <rect x="310" y="40" width="60" height="20" fill="#14181C" stroke="#B5F36A" strokeWidth="2" rx="3" />
            <text x="340" y="54" fill="#F5F6F7" fontSize="11" textAnchor="middle">R (220Ω)</text>
            <line x1="370" y1="50" x2="430" y2="50" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="430" y1="50" x2="430" y2="75" stroke="#F5F6F7" strokeWidth="2" />
            <polygon points="418,75 442,75 430,102" fill="none" stroke="#B5F36A" strokeWidth="2" />
            <line x1="416" y1="102" x2="444" y2="102" stroke="#B5F36A" strokeWidth="2" />
            <line x1="430" y1="102" x2="430" y2="125" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="255" y1="125" x2="430" y2="125" stroke="#F5F6F7" strokeWidth="2" />
            <text x="250" y="54" fill="#F5F6F7" fontSize="11" textAnchor="end">+Vcc (5V)</text>
            <text x="250" y="129" fill="#9BA3AB" fontSize="11" textAnchor="end">GND</text>
            <text x="462" y="92" fill="#FACC15" fontSize="11">Light Out</text>
          </svg>
        </DiagramCard>
      );

    case 'bjt-types':
      return (
        <DiagramCard
          title="Bipolar Junction Transistor (BJT): NPN & PNP"
          caption="Current-controlled device: Ic = β · Ib"
        >
          <svg
            viewBox="0 0 600 185"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="NPN and PNP BJT symbols"
          >
            {/* NPN */}
            <circle cx="150" cy="85" r="42" fill="#14181C" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="80" y1="85" x2="132" y2="85" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="132" y1="60" x2="132" y2="110" stroke="#B5F36A" strokeWidth="3" />
            <line x1="132" y1="72" x2="165" y2="52" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="165" y1="52" x2="165" y2="28" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="132" y1="98" x2="165" y2="118" stroke="#F5F6F7" strokeWidth="2" />
            <polygon points="163,117 153,116 158,108" fill="#B5F36A" />
            <line x1="165" y1="118" x2="165" y2="145" stroke="#F5F6F7" strokeWidth="2" />
            <text x="72" y="89" fill="#F5F6F7" fontSize="11" textAnchor="end">Base (B)</text>
            <text x="174" y="34" fill="#F5F6F7" fontSize="11">Collector (C)</text>
            <text x="174" y="146" fill="#F5F6F7" fontSize="11">Emitter (E)</text>
            <text x="150" y="172" fill="#B5F36A" fontSize="12" fontWeight="bold" textAnchor="middle">
              NPN (Arrow Points Out)
            </text>

            {/* PNP */}
            <circle cx="430" cy="85" r="42" fill="#14181C" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="360" y1="85" x2="412" y2="85" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="412" y1="60" x2="412" y2="110" stroke="#60A5FA" strokeWidth="3" />
            <line x1="412" y1="72" x2="445" y2="52" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="445" y1="52" x2="445" y2="28" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="412" y1="98" x2="445" y2="118" stroke="#F5F6F7" strokeWidth="2" />
            <polygon points="415,99 425,100 420,108" fill="#60A5FA" />
            <line x1="445" y1="118" x2="445" y2="145" stroke="#F5F6F7" strokeWidth="2" />
            <text x="352" y="89" fill="#F5F6F7" fontSize="11" textAnchor="end">Base (B)</text>
            <text x="454" y="34" fill="#F5F6F7" fontSize="11">Collector (C)</text>
            <text x="454" y="146" fill="#F5F6F7" fontSize="11">Emitter (E)</text>
            <text x="430" y="172" fill="#60A5FA" fontSize="12" fontWeight="bold" textAnchor="middle">
              PNP (Arrow Points In)
            </text>
          </svg>
        </DiagramCard>
      );

    case 'fet-mosfet':
      return (
        <DiagramCard
          title="FET & MOSFET Symbols (Voltage-Controlled)"
          caption="Terminals: Gate (G), Drain (D), Source (S)"
        >
          <svg
            viewBox="0 0 600 185"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="N-Channel JFET and Enhancement MOSFET symbols"
          >
            {/* JFET */}
            <circle cx="150" cy="85" r="42" fill="#14181C" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="85" y1="85" x2="132" y2="85" stroke="#F5F6F7" strokeWidth="2" />
            <polygon points="130,85 120,80 120,90" fill="#B5F36A" />
            <line x1="132" y1="58" x2="132" y2="112" stroke="#B5F36A" strokeWidth="3" />
            <line x1="132" y1="66" x2="165" y2="66" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="165" y1="66" x2="165" y2="30" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="132" y1="104" x2="165" y2="104" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="165" y1="104" x2="165" y2="142" stroke="#F5F6F7" strokeWidth="2" />
            <text x="76" y="89" fill="#F5F6F7" fontSize="11" textAnchor="end">Gate (G)</text>
            <text x="174" y="36" fill="#F5F6F7" fontSize="11">Drain (D)</text>
            <text x="174" y="142" fill="#F5F6F7" fontSize="11">Source (S)</text>
            <text x="150" y="172" fill="#B5F36A" fontSize="12" fontWeight="bold" textAnchor="middle">
              N-Channel JFET
            </text>

            {/* E-MOSFET */}
            <circle cx="430" cy="85" r="42" fill="#14181C" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="365" y1="105" x2="404" y2="105" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="404" y1="58" x2="404" y2="112" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="414" y1="58" x2="414" y2="72" stroke="#60A5FA" strokeWidth="2.5" />
            <line x1="414" y1="78" x2="414" y2="92" stroke="#60A5FA" strokeWidth="2.5" />
            <line x1="414" y1="98" x2="414" y2="112" stroke="#60A5FA" strokeWidth="2.5" />
            <line x1="414" y1="65" x2="445" y2="65" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="445" y1="65" x2="445" y2="30" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="414" y1="105" x2="445" y2="105" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="445" y1="105" x2="445" y2="142" stroke="#F5F6F7" strokeWidth="2" />
            <text x="356" y="109" fill="#F5F6F7" fontSize="11" textAnchor="end">Gate (G)</text>
            <text x="454" y="36" fill="#F5F6F7" fontSize="11">Drain (D)</text>
            <text x="454" y="142" fill="#F5F6F7" fontSize="11">Source (S)</text>
            <text x="430" y="172" fill="#60A5FA" fontSize="12" fontWeight="bold" textAnchor="middle">
              N-Channel E-MOSFET
            </text>
          </svg>
        </DiagramCard>
      );

    case 'analog-digital':
      return (
        <DiagramCard
          title="Analog Signal vs Digital Signal"
          caption="Continuous values vs discrete 0/1 voltage levels"
        >
          <svg
            viewBox="0 0 600 160"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="Analog sine wave versus digital square wave"
          >
            {/* Analog */}
            <text x="145" y="22" fill="#60A5FA" fontSize="12" fontWeight="bold" textAnchor="middle">
              Analog Signal (Continuous)
            </text>
            <line x1="30" y1="90" x2="265" y2="90" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="35" y1="38" x2="35" y2="142" stroke="#4B5563" strokeWidth="1.5" />
            <path
              d="M 35 90 Q 65 35 95 90 T 155 90 T 215 90 T 260 90"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.5"
            />

            {/* Digital */}
            <text x="445" y="22" fill="#B5F36A" fontSize="12" fontWeight="bold" textAnchor="middle">
              Digital Signal (Discrete 0 / 1)
            </text>
            <line x1="330" y1="125" x2="565" y2="125" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="335" y1="38" x2="335" y2="142" stroke="#4B5563" strokeWidth="1.5" />
            <polyline
              points="335,125 335,55 385,55 385,125 435,125 435,55 485,55 485,125 535,125 535,55 560,55"
              fill="none"
              stroke="#B5F36A"
              strokeWidth="2.5"
            />
            <text x="360" y="48" fill="#B5F36A" fontSize="11" textAnchor="middle">1</text>
            <text x="410" y="139" fill="#9BA3AB" fontSize="11" textAnchor="middle">0</text>
            <text x="460" y="48" fill="#B5F36A" fontSize="11" textAnchor="middle">1</text>
            <text x="510" y="139" fill="#9BA3AB" fontSize="11" textAnchor="middle">0</text>
          </svg>
        </DiagramCard>
      );

    case 'sampling-theorem':
      return (
        <DiagramCard
          title="Sampling Process & Nyquist Criterion"
          caption="Minimum sampling rate: fs ≥ 2 · fmax"
        >
          <svg
            viewBox="0 0 600 155"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="Sampling an analog wave at regular intervals Ts"
          >
            <line x1="40" y1="95" x2="550" y2="95" stroke="#4B5563" strokeWidth="1.5" />
            <path
              d="M 45 95 Q 115 20 185 95 T 325 95 T 465 95 T 540 95"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            {[
              [70, 68],
              [115, 57],
              [160, 74],
              [205, 114],
              [255, 132],
              [305, 114],
              [350, 72],
              [395, 57],
              [440, 74],
              [490, 118],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1={x} y1="95" x2={x} y2={y} stroke="#B5F36A" strokeWidth="2.5" />
                <circle cx={x} cy={y} r="3.5" fill="#B5F36A" />
              </g>
            ))}
            <text x="300" y="24" fill="#F5F6F7" fontSize="12" textAnchor="middle">
              Samples taken every Ts = 1 / fs seconds (Nyquist: fs ≥ 2·fmax)
            </text>
          </svg>
        </DiagramCard>
      );

    case 'logic-gates-basic':
      return (
        <DiagramCard
          title="Basic Logic Gates (AND, OR, NOT)"
          caption="Symbols, Boolean expressions, and truth tables"
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#B5F36A]">
                AND (Y = A · B)
              </div>
              <svg viewBox="0 0 180 70" className="mx-auto h-14">
                <line x1="20" y1="22" x2="60" y2="22" stroke="#F5F6F7" strokeWidth="2" />
                <line x1="20" y1="48" x2="60" y2="48" stroke="#F5F6F7" strokeWidth="2" />
                <path d="M 60 12 L 95 12 A 23 23 0 0 1 95 58 L 60 58 Z" fill="none" stroke="#B5F36A" strokeWidth="2" />
                <line x1="118" y1="35" x2="155" y2="35" stroke="#F5F6F7" strokeWidth="2" />
              </svg>
              <TruthTable
                headers={['A', 'B', 'Y']}
                rows={[
                  [0, 0, 0],
                  [0, 1, 0],
                  [1, 0, 0],
                  [1, 1, 1],
                ]}
              />
            </div>

            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#B5F36A]">
                OR (Y = A + B)
              </div>
              <svg viewBox="0 0 180 70" className="mx-auto h-14">
                <line x1="20" y1="22" x2="64" y2="22" stroke="#F5F6F7" strokeWidth="2" />
                <line x1="20" y1="48" x2="64" y2="48" stroke="#F5F6F7" strokeWidth="2" />
                <path d="M 55 12 Q 72 35 55 58 Q 100 58 122 35 Q 100 12 55 12 Z" fill="none" stroke="#B5F36A" strokeWidth="2" />
                <line x1="122" y1="35" x2="155" y2="35" stroke="#F5F6F7" strokeWidth="2" />
              </svg>
              <TruthTable
                headers={['A', 'B', 'Y']}
                rows={[
                  [0, 0, 0],
                  [0, 1, 1],
                  [1, 0, 1],
                  [1, 1, 1],
                ]}
              />
            </div>

            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#B5F36A]">
                NOT (Y = A&apos;)
              </div>
              <svg viewBox="0 0 180 70" className="mx-auto h-14">
                <line x1="25" y1="35" x2="65" y2="35" stroke="#F5F6F7" strokeWidth="2" />
                <polygon points="65,15 65,55 105,35" fill="none" stroke="#B5F36A" strokeWidth="2" />
                <circle cx="111" cy="35" r="5" fill="none" stroke="#B5F36A" strokeWidth="2" />
                <line x1="116" y1="35" x2="155" y2="35" stroke="#F5F6F7" strokeWidth="2" />
              </svg>
              <TruthTable
                headers={['A', 'Y']}
                rows={[
                  [0, 1],
                  [1, 0],
                ]}
              />
            </div>
          </div>
        </DiagramCard>
      );

    case 'logic-gates-universal-xor':
      return (
        <DiagramCard
          title="Universal & Derived Gates (NAND, NOR, XOR, XNOR)"
          caption="Truth tables for 2-input gates"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#B5F36A]">
                NAND &amp; NOR
              </div>
              <TruthTable
                headers={['A', 'B', 'NAND (AB)\'', 'NOR (A+B)\'']}
                rows={[
                  [0, 0, 1, 1],
                  [0, 1, 1, 0],
                  [1, 0, 1, 0],
                  [1, 1, 0, 0],
                ]}
              />
            </div>
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#60A5FA]">
                XOR &amp; XNOR
              </div>
              <TruthTable
                headers={['A', 'B', 'XOR (A⊕B)', 'XNOR (A⊙B)']}
                rows={[
                  [0, 0, 0, 1],
                  [0, 1, 1, 0],
                  [1, 0, 1, 0],
                  [1, 1, 0, 1],
                ]}
              />
            </div>
          </div>
        </DiagramCard>
      );

    case 'universal-nand-nor':
      return (
        <DiagramCard
          title="Universal Gate Implementations (NAND-Only & NOR-Only)"
          caption="Any Boolean function can be built from only NAND or only NOR"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded border border-white/10 bg-[#14181C] p-3 text-xs">
              <div className="mb-2 font-semibold text-[#B5F36A]">Using Only NAND Gates</div>
              <ul className="space-y-1.5 font-mono text-[#F5F6F7]">
                <li>NOT(A) = NAND(A, A)</li>
                <li>AND(A, B) = NAND(NAND(A, B), NAND(A, B))</li>
                <li>OR(A, B) = NAND(NAND(A, A), NAND(B, B))</li>
              </ul>
            </div>
            <div className="rounded border border-white/10 bg-[#14181C] p-3 text-xs">
              <div className="mb-2 font-semibold text-[#60A5FA]">Using Only NOR Gates</div>
              <ul className="space-y-1.5 font-mono text-[#F5F6F7]">
                <li>NOT(A) = NOR(A, A)</li>
                <li>OR(A, B) = NOR(NOR(A, B), NOR(A, B))</li>
                <li>AND(A, B) = NOR(NOR(A, A), NOR(B, B))</li>
              </ul>
            </div>
          </div>
        </DiagramCard>
      );

    case 'kmap-2-3-4':
      return (
        <DiagramCard
          title="K-Map Gray Code Cell Layouts (2, 3, and 4 Variables)"
          caption="Adjacent cells differ by only 1 bit (00, 01, 11, 10)"
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded border border-white/10 bg-[#14181C] p-3">
              <div className="mb-2 text-center font-mono text-xs font-semibold text-[#B5F36A]">
                2-Variable (A \ B)
              </div>
              <TruthTable
                headers={['A\\B', '0', '1']}
                rows={[
                  ['0', 'm0', 'm1'],
                  ['1', 'm2', 'm3'],
                ]}
              />
            </div>

            <div className="rounded border border-white/10 bg-[#14181C] p-3">
              <div className="mb-2 text-center font-mono text-xs font-semibold text-[#B5F36A]">
                3-Variable (A \ BC)
              </div>
              <TruthTable
                headers={['A\\BC', '00', '01', '11', '10']}
                rows={[
                  ['0', 'm0', 'm1', 'm3', 'm2'],
                  ['1', 'm4', 'm5', 'm7', 'm6'],
                ]}
              />
            </div>

            <div className="rounded border border-white/10 bg-[#14181C] p-3">
              <div className="mb-2 text-center font-mono text-xs font-semibold text-[#B5F36A]">
                4-Variable (AB \ CD)
              </div>
              <TruthTable
                headers={['AB\\CD', '00', '01', '11', '10']}
                rows={[
                  ['00', 'm0', 'm1', 'm3', 'm2'],
                  ['01', 'm4', 'm5', 'm7', 'm6'],
                  ['11', 'm12', 'm13', 'm15', 'm14'],
                  ['10', 'm8', 'm9', 'm11', 'm10'],
                ]}
              />
            </div>
          </div>
        </DiagramCard>
      );

    case 'flip-flop-sr':
      return (
        <DiagramCard
          title="Clocked SR Flip-Flop (NAND Implementation & Truth Table)"
          caption="S=1, R=1 is Invalid / Forbidden"
        >
          <div className="grid items-center gap-4 md:grid-cols-2">
            <svg viewBox="0 0 320 160" className="mx-auto w-full max-w-[300px]" role="img" aria-label="Clocked SR Flip-Flop block">
              <rect x="85" y="25" width="140" height="110" rx="6" fill="#14181C" stroke="#B5F36A" strokeWidth="2" />
              <line x1="30" y1="50" x2="85" y2="50" stroke="#F5F6F7" strokeWidth="2" />
              <line x1="30" y1="80" x2="85" y2="80" stroke="#60A5FA" strokeWidth="2" />
              <line x1="30" y1="110" x2="85" y2="110" stroke="#F5F6F7" strokeWidth="2" />
              <polygon points="85,73 97,80 85,87" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
              <line x1="225" y1="55" x2="285" y2="55" stroke="#F5F6F7" strokeWidth="2" />
              <line x1="225" y1="105" x2="285" y2="105" stroke="#F5F6F7" strokeWidth="2" />
              <text x="155" y="85" fill="#F5F6F7" fontSize="13" fontWeight="bold" textAnchor="middle">SR FF</text>
              <text x="20" y="54" fill="#F5F6F7" fontSize="11" textAnchor="end">S</text>
              <text x="20" y="84" fill="#60A5FA" fontSize="11" textAnchor="end">CLK</text>
              <text x="20" y="114" fill="#F5F6F7" fontSize="11" textAnchor="end">R</text>
              <text x="292" y="59" fill="#B5F36A" fontSize="11">Q</text>
              <text x="292" y="109" fill="#9BA3AB" fontSize="11">Q&apos;</text>
            </svg>
            <TruthTable
              headers={['S', 'R', 'Q(n+1)', 'State']}
              rows={[
                [0, 0, 'Q(n)', 'Hold (No change)'],
                [0, 1, '0', 'Reset'],
                [1, 0, '1', 'Set'],
                [1, 1, '?', 'Invalid'],
              ]}
            />
          </div>
        </DiagramCard>
      );

    case 'flip-flop-jk-d-t':
      return (
        <DiagramCard
          title="JK, D, and T Flip-Flop Truth Tables"
          caption="Edge-triggered clock avoids Race-Around in JK Flip-Flop"
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#B5F36A]">JK Flip-Flop</div>
              <TruthTable
                headers={['J', 'K', 'Q(n+1)']}
                rows={[
                  [0, 0, 'Q(n) Hold'],
                  [0, 1, '0 Reset'],
                  [1, 0, '1 Set'],
                  [1, 1, 'Q(n)\' Toggle'],
                ]}
              />
            </div>
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#60A5FA]">D Flip-Flop (Data)</div>
              <TruthTable
                headers={['CLK', 'D', 'Q(n+1)']}
                rows={[
                  ['↑', 0, '0'],
                  ['↑', 1, '1'],
                  ['0/1', 'X', 'Q(n)'],
                ]}
              />
            </div>
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#FACC15]">T Flip-Flop (Toggle)</div>
              <TruthTable
                headers={['T', 'Q(n+1)', 'Action']}
                rows={[
                  [0, 'Q(n)', 'Hold'],
                  [1, 'Q(n)\'', 'Toggle'],
                ]}
              />
            </div>
          </div>
        </DiagramCard>
      );

    case 'shift-registers':
      return (
        <DiagramCard
          title="4-Bit Shift Register (SISO / SIPO / PISO / PIPO)"
          caption="Chain of D Flip-Flops sharing a common clock"
        >
          <svg viewBox="0 0 600 130" className="mx-auto w-full max-w-[560px]" role="img" aria-label="4-bit shift register using D flip-flops">
            {[0, 1, 2, 3].map((i) => {
              const x = 90 + i * 120;
              return (
                <g key={i}>
                  <rect x={x} y="25" width="75" height="65" rx="4" fill="#14181C" stroke="#B5F36A" strokeWidth="2" />
                  <text x={x + 37} y="55" fill="#F5F6F7" fontSize="11" fontWeight="bold" textAnchor="middle">
                    FF{i}
                  </text>
                  <text x={x + 12} y="46" fill="#9BA3AB" fontSize="10">D</text>
                  <text x={x + 56} y="46" fill="#B5F36A" fontSize="10">Q</text>
                  <line x1={x - 45} y1="44" x2={x} y2="44" stroke="#F5F6F7" strokeWidth="2" />
                  <line x1={x + 37} y1="90" x2={x + 37} y2="112" stroke="#60A5FA" strokeWidth="1.5" />
                </g>
              );
            })}
            <line x1="525" y1="44" x2="570" y2="44" stroke="#F5F6F7" strokeWidth="2" />
            <line x1="127" y1="112" x2="487" y2="112" stroke="#60A5FA" strokeWidth="1.5" />
            <line x1="50" y1="112" x2="127" y2="112" stroke="#60A5FA" strokeWidth="1.5" />
            <text x="14" y="48" fill="#B5F36A" fontSize="11">Serial In</text>
            <text x="535" y="34" fill="#B5F36A" fontSize="11">Serial Out</text>
            <text x="14" y="116" fill="#60A5FA" fontSize="11">CLK</text>
          </svg>
        </DiagramCard>
      );

    case 'counters-ripple-sync':
      return (
        <DiagramCard
          title="Asynchronous (Ripple) vs Synchronous Counter"
          caption="2-Bit Up Counter counts 00 → 01 → 10 → 11"
        >
          <svg viewBox="0 0 600 135" className="mx-auto w-full max-w-[560px]" role="img" aria-label="2-bit ripple counter diagram">
            <rect x="110" y="25" width="90" height="70" rx="5" fill="#14181C" stroke="#B5F36A" strokeWidth="2" />
            <text x="155" y="64" fill="#F5F6F7" fontSize="12" fontWeight="bold" textAnchor="middle">T-FF 0 (Q0)</text>
            <rect x="310" y="25" width="90" height="70" rx="5" fill="#14181C" stroke="#60A5FA" strokeWidth="2" />
            <text x="355" y="64" fill="#F5F6F7" fontSize="12" fontWeight="bold" textAnchor="middle">T-FF 1 (Q1)</text>
            <line x1="45" y1="75" x2="110" y2="75" stroke="#60A5FA" strokeWidth="2" />
            <text x="18" y="79" fill="#60A5FA" fontSize="11">CLK</text>
            <line x1="200" y1="48" x2="255" y2="48" stroke="#B5F36A" strokeWidth="2" />
            <line x1="255" y1="48" x2="255" y2="75" stroke="#B5F36A" strokeWidth="2" />
            <line x1="255" y1="75" x2="310" y2="75" stroke="#B5F36A" strokeWidth="2" />
            <line x1="400" y1="48" x2="455" y2="48" stroke="#60A5FA" strokeWidth="2" />
            <text x="230" y="40" fill="#B5F36A" fontSize="11">Q0</text>
            <text x="462" y="52" fill="#60A5FA" fontSize="11">Q1</text>
            <text x="300" y="122" fill="#9BA3AB" fontSize="11" textAnchor="middle">
              Ripple: Q0 clocks FF1 | Synchronous: Common CLK drives both FFs together
            </text>
          </svg>
        </DiagramCard>
      );

    case 'half-full-adder':
      return (
        <DiagramCard
          title="Half Adder & Full Adder"
          caption="Half: S = A⊕B, C = AB | Full: S = A⊕B⊕Cin, Cout = AB + BCin + ACin"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#B5F36A]">Half Adder Truth Table</div>
              <TruthTable
                headers={['A', 'B', 'Sum (S)', 'Carry (C)']}
                rows={[
                  [0, 0, 0, 0],
                  [0, 1, 1, 0],
                  [1, 0, 1, 0],
                  [1, 1, 0, 1],
                ]}
              />
            </div>
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#60A5FA]">Full Adder Truth Table</div>
              <TruthTable
                headers={['A', 'B', 'Cin', 'Sum', 'Cout']}
                rows={[
                  [0, 0, 0, 0, 0],
                  [0, 0, 1, 1, 0],
                  [0, 1, 0, 1, 0],
                  [0, 1, 1, 0, 1],
                  [1, 0, 0, 1, 0],
                  [1, 0, 1, 0, 1],
                  [1, 1, 0, 0, 1],
                  [1, 1, 1, 1, 1],
                ]}
              />
            </div>
          </div>
        </DiagramCard>
      );

    case 'half-full-subtractor':
      return (
        <DiagramCard
          title="Half Subtractor & Full Subtractor"
          caption="Half: D = A⊕B, Bout = A'B | Full: D = A⊕B⊕Bin"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#B5F36A]">Half Subtractor</div>
              <TruthTable
                headers={['A', 'B', 'Diff (D)', 'Borrow (B)']}
                rows={[
                  [0, 0, 0, 0],
                  [0, 1, 1, 1],
                  [1, 0, 1, 0],
                  [1, 1, 0, 0],
                ]}
              />
            </div>
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#60A5FA]">Full Subtractor</div>
              <TruthTable
                headers={['A', 'B', 'Bin', 'Diff', 'Bout']}
                rows={[
                  [0, 0, 0, 0, 0],
                  [0, 0, 1, 1, 1],
                  [0, 1, 0, 1, 1],
                  [0, 1, 1, 0, 1],
                  [1, 0, 0, 1, 0],
                  [1, 0, 1, 0, 0],
                  [1, 1, 0, 0, 0],
                  [1, 1, 1, 1, 1],
                ]}
              />
            </div>
          </div>
        </DiagramCard>
      );

    case 'mux-demux':
      return (
        <DiagramCard
          title="4:1 Multiplexer & 1:4 Demultiplexer"
          caption="MUX selects 1 of 2ⁿ inputs | DEMUX routes 1 input to 1 of 2ⁿ outputs"
        >
          <div className="grid items-center gap-4 md:grid-cols-2">
            <svg viewBox="0 0 280 150" className="mx-auto w-full max-w-[260px]" role="img" aria-label="4 to 1 Multiplexer block diagram">
              <polygon points="95,20 185,40 185,110 95,130" fill="#14181C" stroke="#B5F36A" strokeWidth="2" />
              {[38, 62, 88, 112].map((y, idx) => (
                <g key={idx}>
                  <line x1="45" y1={y} x2="95" y2={y} stroke="#F5F6F7" strokeWidth="1.5" />
                  <text x="38" y={y + 4} fill="#F5F6F7" fontSize="10" textAnchor="end">I{idx}</text>
                </g>
              ))}
              <line x1="185" y1="75" x2="235" y2="75" stroke="#B5F36A" strokeWidth="2" />
              <text x="242" y="79" fill="#B5F36A" fontSize="11">Y</text>
              <line x1="125" y1="123" x2="125" y2="144" stroke="#60A5FA" strokeWidth="1.5" />
              <line x1="155" y1="116" x2="155" y2="144" stroke="#60A5FA" strokeWidth="1.5" />
              <text x="140" y="79" fill="#F5F6F7" fontSize="11" fontWeight="bold" textAnchor="middle">4:1 MUX</text>
              <text x="140" y="148" fill="#60A5FA" fontSize="10" textAnchor="middle">S1 S0</text>
            </svg>
            <TruthTable
              headers={['S1', 'S0', 'MUX Output Y', 'DEMUX Active Out']}
              rows={[
                [0, 0, 'I0', 'Y0 = D'],
                [0, 1, 'I1', 'Y1 = D'],
                [1, 0, 'I2', 'Y2 = D'],
                [1, 1, 'I3', 'Y3 = D'],
              ]}
            />
          </div>
        </DiagramCard>
      );

    case 'encoder-decoder':
      return (
        <DiagramCard
          title="4:2 Encoder vs 2:4 Decoder"
          caption="Encoder compresses 2ⁿ lines to n bits | Decoder expands n bits to 2ⁿ lines"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#B5F36A]">4:2 Encoder</div>
              <TruthTable
                headers={['D3', 'D2', 'D1', 'D0', 'Y1', 'Y0']}
                rows={[
                  [0, 0, 0, 1, 0, 0],
                  [0, 0, 1, 0, 0, 1],
                  [0, 1, 0, 0, 1, 0],
                  [1, 0, 0, 0, 1, 1],
                ]}
              />
            </div>
            <div className="space-y-2 rounded border border-white/10 bg-[#14181C] p-3">
              <div className="text-center font-mono text-xs font-bold text-[#60A5FA]">2:4 Decoder</div>
              <TruthTable
                headers={['A1', 'A0', 'Y3', 'Y2', 'Y1', 'Y0']}
                rows={[
                  [0, 0, 0, 0, 0, 1],
                  [0, 1, 0, 0, 1, 0],
                  [1, 0, 0, 1, 0, 0],
                  [1, 1, 1, 0, 0, 0],
                ]}
              />
            </div>
          </div>
        </DiagramCard>
      );

    case 'dac-weighted-r2r':
      return (
        <DiagramCard
          title="DAC Architectures: Binary Weighted Resistor & R–2R Ladder"
          caption="Converts n-bit digital input into proportional analog voltage"
        >
          <svg viewBox="0 0 600 150" className="mx-auto w-full max-w-[560px]" role="img" aria-label="4-bit DAC block diagram comparing weighted resistor and R-2R ladder">
            <rect x="30" y="25" width="240" height="100" rx="6" fill="#14181C" stroke="#B5F36A" strokeWidth="1.8" />
            <text x="150" y="48" fill="#B5F36A" fontSize="12" fontWeight="bold" textAnchor="middle">
              Binary Weighted DAC
            </text>
            <text x="150" y="72" fill="#F5F6F7" fontSize="11" textAnchor="middle">
              Resistors: R, 2R, 4R, 8R
            </text>
            <text x="150" y="94" fill="#9BA3AB" fontSize="10" textAnchor="middle">
              Vout = -(D3 + D2/2 + D1/4 + D0/8)·Vref·(Rf/R)
            </text>

            <rect x="320" y="25" width="250" height="100" rx="6" fill="#14181C" stroke="#60A5FA" strokeWidth="1.8" />
            <text x="445" y="48" fill="#60A5FA" fontSize="12" fontWeight="bold" textAnchor="middle">
              R–2R Ladder DAC
            </text>
            <text x="445" y="72" fill="#F5F6F7" fontSize="11" textAnchor="middle">
              Uses only 2 resistor values: R &amp; 2R
            </text>
            <text x="445" y="94" fill="#9BA3AB" fontSize="10" textAnchor="middle">
              Bit weights: E/2, E/4, E/8, E/16
            </text>
          </svg>
        </DiagramCard>
      );

    case 'adc-flash-sar':
      return (
        <DiagramCard
          title="ADC Architectures: Flash ADC & SAR ADC"
          caption="Flash uses 2ⁿ - 1 comparators (fastest) | SAR uses binary search (n clock cycles)"
        >
          <svg viewBox="0 0 600 140" className="mx-auto w-full max-w-[560px]" role="img" aria-label="SAR ADC feedback block diagram">
            <rect x="30" y="40" width="90" height="45" rx="4" fill="#14181C" stroke="#60A5FA" strokeWidth="1.8" />
            <text x="75" y="67" fill="#F5F6F7" fontSize="11" textAnchor="middle">S/H Circuit</text>
            <line x1="120" y1="62" x2="160" y2="62" stroke="#F5F6F7" strokeWidth="2" />
            <rect x="160" y="40" width="95" height="45" rx="4" fill="#14181C" stroke="#B5F36A" strokeWidth="1.8" />
            <text x="207" y="67" fill="#F5F6F7" fontSize="11" textAnchor="middle">Comparator</text>
            <line x1="255" y1="62" x2="295" y2="62" stroke="#F5F6F7" strokeWidth="2" />
            <rect x="295" y="40" width="120" height="45" rx="4" fill="#14181C" stroke="#B5F36A" strokeWidth="1.8" />
            <text x="355" y="67" fill="#F5F6F7" fontSize="11" textAnchor="middle">SAR Control Logic</text>
            <line x1="415" y1="62" x2="460" y2="62" stroke="#F5F6F7" strokeWidth="2" />
            <rect x="460" y="40" width="105" height="45" rx="4" fill="#14181C" stroke="#60A5FA" strokeWidth="1.8" />
            <text x="512" y="67" fill="#F5F6F7" fontSize="11" textAnchor="middle">Digital Out</text>

            {/* Feedback DAC */}
            <rect x="295" y="102" width="120" height="30" rx="4" fill="#14181C" stroke="#FACC15" strokeWidth="1.8" />
            <text x="355" y="121" fill="#FACC15" fontSize="11" textAnchor="middle">Internal DAC</text>
            <line x1="355" y1="85" x2="355" y2="102" stroke="#FACC15" strokeWidth="1.5" />
            <polyline points="295,117 207,117 207,85" fill="none" stroke="#FACC15" strokeWidth="1.5" />
          </svg>
        </DiagramCard>
      );

    case 'memory-hierarchy':
      return (
        <DiagramCard
          title="Semiconductor Memory Organization & Address Selection"
          caption="Address lines (k) select one of 2ᵏ locations of m-bit words"
        >
          <svg viewBox="0 0 580 140" className="mx-auto w-full max-w-[540px]" role="img" aria-label="Memory block diagram with address decoder and data bus">
            <rect x="170" y="20" width="105" height="95" rx="5" fill="#14181C" stroke="#60A5FA" strokeWidth="2" />
            <text x="222" y="65" fill="#60A5FA" fontSize="11" fontWeight="bold" textAnchor="middle">Address</text>
            <text x="222" y="80" fill="#60A5FA" fontSize="11" fontWeight="bold" textAnchor="middle">Decoder</text>

            <rect x="305" y="20" width="145" height="95" rx="5" fill="#14181C" stroke="#B5F36A" strokeWidth="2" />
            <text x="377" y="62" fill="#F5F6F7" fontSize="12" fontWeight="bold" textAnchor="middle">Memory Matrix</text>
            <text x="377" y="80" fill="#9BA3AB" fontSize="10" textAnchor="middle">(2ᵏ × m bits)</text>

            <line x1="65" y1="68" x2="170" y2="68" stroke="#60A5FA" strokeWidth="2.5" />
            <text x="115" y="58" fill="#60A5FA" fontSize="10" textAnchor="middle">k-bit Address</text>
            <line x1="275" y1="45" x2="305" y2="45" stroke="#9BA3AB" strokeWidth="1.5" />
            <line x1="275" y1="68" x2="305" y2="68" stroke="#9BA3AB" strokeWidth="1.5" />
            <line x1="275" y1="90" x2="305" y2="90" stroke="#9BA3AB" strokeWidth="1.5" />
            <line x1="450" y1="68" x2="535" y2="68" stroke="#B5F36A" strokeWidth="2.5" />
            <text x="495" y="58" fill="#B5F36A" fontSize="10" textAnchor="middle">m-bit Data</text>
          </svg>
        </DiagramCard>
      );

    case '7-segment-mux':
      return (
        <DiagramCard
          title="7-Segment Display & Multiplexed Display Scanning"
          caption="Segments a–g form digits 0–9; multiplexing shares segment lines across digits"
        >
          <svg viewBox="0 0 560 150" className="mx-auto w-full max-w-[520px]" role="img" aria-label="7 segment display layout">
            {/* Segment figure */}
            <rect x="65" y="20" width="36" height="6" rx="2" fill="#B5F36A" />
            <rect x="103" y="28" width="6" height="40" rx="2" fill="#B5F36A" />
            <rect x="103" y="76" width="6" height="40" rx="2" fill="#B5F36A" />
            <rect x="65" y="118" width="36" height="6" rx="2" fill="#B5F36A" />
            <rect x="57" y="76" width="6" height="40" rx="2" fill="#B5F36A" />
            <rect x="57" y="28" width="6" height="40" rx="2" fill="#B5F36A" />
            <rect x="65" y="69" width="36" height="6" rx="2" fill="#B5F36A" />
            <text x="83" y="14" fill="#F5F6F7" fontSize="10" textAnchor="middle">a</text>
            <text x="118" y="52" fill="#F5F6F7" fontSize="10">b</text>
            <text x="118" y="100" fill="#F5F6F7" fontSize="10">c</text>
            <text x="83" y="138" fill="#F5F6F7" fontSize="10" textAnchor="middle">d</text>
            <text x="46" y="100" fill="#F5F6F7" fontSize="10">e</text>
            <text x="46" y="52" fill="#F5F6F7" fontSize="10">f</text>
            <text x="83" y="64" fill="#F5F6F7" fontSize="10" textAnchor="middle">g</text>

            {/* Multiplexing explanation box */}
            <rect x="190" y="25" width="340" height="98" rx="6" fill="#14181C" stroke="#60A5FA" strokeWidth="1.8" />
            <text x="360" y="50" fill="#60A5FA" fontSize="12" fontWeight="bold" textAnchor="middle">
              Multiplexed Multi-Digit Display
            </text>
            <text x="360" y="74" fill="#F5F6F7" fontSize="11" textAnchor="middle">
              • All digits share the same 7 segment lines (a–g)
            </text>
            <text x="360" y="94" fill="#F5F6F7" fontSize="11" textAnchor="middle">
              • Digit enable switches rapidly (&gt;50 Hz) via persistence of vision
            </text>
            <text x="360" y="112" fill="#9BA3AB" fontSize="10" textAnchor="middle">
              Reduces wiring pins and power consumption significantly
            </text>
          </svg>
        </DiagramCard>
      );

    case 'crt-display':
      return (
        <DiagramCard
          title="Cathode Ray Tube (CRT) Internal Structure"
          caption="Electron gun → Deflection plates → Phosphor-coated screen"
        >
          <svg viewBox="0 0 600 140" className="mx-auto w-full max-w-[560px]" role="img" aria-label="CRT internal block diagram">
            <rect x="35" y="45" width="110" height="45" rx="4" fill="#14181C" stroke="#B5F36A" strokeWidth="1.8" />
            <text x="90" y="72" fill="#F5F6F7" fontSize="11" textAnchor="middle">Electron Gun</text>
            <rect x="180" y="40" width="85" height="55" rx="4" fill="#14181C" stroke="#60A5FA" strokeWidth="1.8" />
            <text x="222" y="64" fill="#F5F6F7" fontSize="10" textAnchor="middle">Vertical &amp;</text>
            <text x="222" y="79" fill="#F5F6F7" fontSize="10" textAnchor="middle">Horiz. Plates</text>
            <line x1="145" y1="67" x2="495" y2="67" stroke="#FACC15" strokeWidth="2" strokeDasharray="5 3" />
            <path d="M 495 20 Q 515 67 495 115" fill="none" stroke="#B5F36A" strokeWidth="4" />
            <text x="515" y="72" fill="#B5F36A" fontSize="11">Phosphor Screen</text>
            <text x="365" y="55" fill="#FACC15" fontSize="10" textAnchor="middle">Electron Beam</text>
          </svg>
        </DiagramCard>
      );

    case 'parallel-serial':
      return (
        <DiagramCard
          title="Parallel vs Serial Data Communication"
          caption="Parallel sends n bits simultaneously | Serial sends 1 bit at a time"
        >
          <svg viewBox="0 0 600 145" className="mx-auto w-full max-w-[560px]" role="img" aria-label="Parallel versus serial communication diagram">
            <text x="145" y="22" fill="#B5F36A" fontSize="12" fontWeight="bold" textAnchor="middle">
              Parallel Interface (Multiple Lines)
            </text>
            <rect x="35" y="38" width="55" height="80" rx="4" fill="#14181C" stroke="#4B5563" strokeWidth="1.5" />
            <rect x="200" y="38" width="55" height="80" rx="4" fill="#14181C" stroke="#4B5563" strokeWidth="1.5" />
            {[48, 66, 84, 102].map((y, i) => (
              <line key={i} x1="90" y1={y} x2="200" y2={y} stroke="#B5F36A" strokeWidth="2" />
            ))}
            <text x="62" y="82" fill="#F5F6F7" fontSize="10" textAnchor="middle">TX</text>
            <text x="227" y="82" fill="#F5F6F7" fontSize="10" textAnchor="middle">RX</text>

            <text x="455" y="22" fill="#60A5FA" fontSize="12" fontWeight="bold" textAnchor="middle">
              Serial Interface (Single Data Line)
            </text>
            <rect x="345" y="50" width="55" height="55" rx="4" fill="#14181C" stroke="#4B5563" strokeWidth="1.5" />
            <rect x="510" y="50" width="55" height="55" rx="4" fill="#14181C" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="400" y1="77" x2="510" y2="77" stroke="#60A5FA" strokeWidth="2.5" />
            <text x="455" y="68" fill="#60A5FA" fontSize="10" fontFamily="monospace" textAnchor="middle">
              1 0 1 1 0
            </text>
            <text x="372" y="82" fill="#F5F6F7" fontSize="10" textAnchor="middle">TX</text>
            <text x="537" y="82" fill="#F5F6F7" fontSize="10" textAnchor="middle">RX</text>
          </svg>
        </DiagramCard>
      );
  }
}
