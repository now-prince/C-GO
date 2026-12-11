interface ITDiagramProps {
  id: string;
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
    <figure className="rounded-lg border border-white/10 bg-[#19243A]/60 p-4">
      <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#55D6BE]">
          {title}
        </span>
        {caption && <span className="text-xs text-[#A7B3CC]">{caption}</span>}
      </figcaption>
      <div className="overflow-x-auto">{children}</div>
    </figure>
  );
}

export function ITDiagram({ id }: ITDiagramProps) {
  switch (id) {
    case 'booting-sequence':
      return (
        <DiagramCard
          title="Computer Booting Sequence"
          caption="Power On → Firmware Check → Bootloader → OS Kernel"
        >
          <svg
            viewBox="0 0 640 110"
            className="mx-auto w-full max-w-[620px]"
            role="img"
            aria-label="Computer booting sequence flowchart"
          >
            {[
              ['Power On', 20, '#FACC15'],
              ['BIOS / UEFI', 145, '#8B9CFF'],
              ['POST Check', 270, '#8B9CFF'],
              ['Bootloader', 395, '#55D6BE'],
              ['OS Kernel', 520, '#55D6BE'],
            ].map(([label, x, color], idx, arr) => (
              <g key={String(label)}>
                <rect
                  x={Number(x)}
                  y="32"
                  width="100"
                  height="42"
                  rx="6"
                  fill="#121A2B"
                  stroke={String(color)}
                  strokeWidth="1.8"
                />
                <text
                  x={Number(x) + 50}
                  y="57"
                  fill="#F3F6FF"
                  fontSize="11"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {label}
                </text>
                {idx < arr.length - 1 && (
                  <line
                    x1={Number(x) + 100}
                    y1="53"
                    x2={Number(x) + 125}
                    y2="53"
                    stroke="#A7B3CC"
                    strokeWidth="2"
                  />
                )}
              </g>
            ))}
          </svg>
        </DiagramCard>
      );

    case 'von-neumann-architecture':
      return (
        <DiagramCard
          title="Basic Computer Organization (Von Neumann Architecture)"
          caption="Input → CPU (Control Unit + ALU) ↔ Memory → Output"
        >
          <svg
            viewBox="0 0 620 200"
            className="mx-auto w-full max-w-[580px]"
            role="img"
            aria-label="Von Neumann basic computer organization block diagram"
          >
            {/* Input */}
            <rect x="20" y="70" width="100" height="55" rx="6" fill="#121A2B" stroke="#8B9CFF" strokeWidth="2" />
            <text x="70" y="102" fill="#F3F6FF" fontSize="12" fontWeight="bold" textAnchor="middle">Input Unit</text>

            {/* CPU Box */}
            <rect x="175" y="20" width="265" height="105" rx="8" fill="#121A2B" stroke="#55D6BE" strokeWidth="2" />
            <text x="307" y="40" fill="#55D6BE" fontSize="12" fontWeight="bold" textAnchor="middle">CPU (Central Processing Unit)</text>
            <rect x="195" y="54" width="105" height="52" rx="4" fill="#19243A" stroke="#A7B3CC" strokeWidth="1.2" />
            <text x="247" y="84" fill="#F3F6FF" fontSize="11" textAnchor="middle">Control Unit</text>
            <rect x="320" y="54" width="100" height="52" rx="4" fill="#19243A" stroke="#A7B3CC" strokeWidth="1.2" />
            <text x="370" y="84" fill="#F3F6FF" fontSize="11" textAnchor="middle">ALU + Registers</text>

            {/* Memory */}
            <rect x="225" y="145" width="165" height="42" rx="6" fill="#121A2B" stroke="#FACC15" strokeWidth="2" />
            <text x="307" y="170" fill="#FACC15" fontSize="12" fontWeight="bold" textAnchor="middle">Memory Unit</text>

            {/* Output */}
            <rect x="495" y="70" width="105" height="55" rx="6" fill="#121A2B" stroke="#8B9CFF" strokeWidth="2" />
            <text x="547" y="102" fill="#F3F6FF" fontSize="12" fontWeight="bold" textAnchor="middle">Output Unit</text>

            {/* Arrows */}
            <line x1="120" y1="97" x2="175" y2="97" stroke="#F3F6FF" strokeWidth="2" />
            <line x1="440" y1="97" x2="495" y2="97" stroke="#F3F6FF" strokeWidth="2" />
            <line x1="307" y1="125" x2="307" y2="145" stroke="#FACC15" strokeWidth="2" />
          </svg>
        </DiagramCard>
      );

    case 'cpu-machine-cycle':
      return (
        <DiagramCard
          title="CPU Instruction (Machine) Cycle"
          caption="Fetch → Decode → Execute → Store"
        >
          <svg
            viewBox="0 0 600 110"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="CPU Fetch Decode Execute Store cycle"
          >
            {[
              ['1. Fetch', 30, '#8B9CFF'],
              ['2. Decode', 175, '#55D6BE'],
              ['3. Execute', 320, '#FACC15'],
              ['4. Store', 465, '#55D6BE'],
            ].map(([label, x, color], idx, arr) => (
              <g key={String(label)}>
                <rect
                  x={Number(x)}
                  y="32"
                  width="110"
                  height="44"
                  rx="6"
                  fill="#121A2B"
                  stroke={String(color)}
                  strokeWidth="2"
                />
                <text
                  x={Number(x) + 55}
                  y="58"
                  fill="#F3F6FF"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {label}
                </text>
                {idx < arr.length - 1 && (
                  <line
                    x1={Number(x) + 110}
                    y1="54"
                    x2={Number(x) + 145}
                    y2="54"
                    stroke="#A7B3CC"
                    strokeWidth="2"
                  />
                )}
              </g>
            ))}
          </svg>
        </DiagramCard>
      );

    case 'memory-hierarchy':
      return (
        <DiagramCard
          title="Computer Memory Hierarchy"
          caption="Top = Fastest & Smallest | Bottom = Largest & Most Economical"
        >
          <svg
            viewBox="0 0 560 190"
            className="mx-auto w-full max-w-[520px]"
            role="img"
            aria-label="Memory hierarchy pyramid from Registers to Secondary Storage"
          >
            <polygon points="280,15 470,175 90,175" fill="#121A2B" stroke="#55D6BE" strokeWidth="2" />
            <line x1="232" y1="55" x2="328" y2="55" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="185" y1="95" x2="375" y2="95" stroke="#4B5563" strokeWidth="1.5" />
            <line x1="138" y1="135" x2="422" y2="135" stroke="#4B5563" strokeWidth="1.5" />
            <text x="280" y="42" fill="#FACC15" fontSize="11" fontWeight="bold" textAnchor="middle">Registers</text>
            <text x="280" y="80" fill="#55D6BE" fontSize="11" fontWeight="bold" textAnchor="middle">Cache (L1/L2/L3)</text>
            <text x="280" y="120" fill="#8B9CFF" fontSize="11" fontWeight="bold" textAnchor="middle">Primary Memory (RAM / ROM)</text>
            <text x="280" y="160" fill="#F3F6FF" fontSize="11" fontWeight="bold" textAnchor="middle">Secondary Storage (SSD / HDD / Optical)</text>
          </svg>
        </DiagramCard>
      );

    case 'network-topologies':
      return (
        <DiagramCard
          title="Common Network Topologies"
          caption="Bus, Star, Ring, and Mesh"
        >
          <svg
            viewBox="0 0 600 135"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="Bus, Star, Ring, and Mesh network topologies"
          >
            {/* Bus */}
            <line x1="25" y1="60" x2="130" y2="60" stroke="#55D6BE" strokeWidth="3" />
            {[40, 77, 115].map((x, i) => (
              <g key={i}>
                <line x1={x} y1="60" x2={x} y2={i % 2 === 0 ? 35 : 85} stroke="#A7B3CC" strokeWidth="1.5" />
                <circle cx={x} cy={i % 2 === 0 ? 32 : 88} r="6" fill="#8B9CFF" />
              </g>
            ))}
            <text x="77" y="120" fill="#F3F6FF" fontSize="11" textAnchor="middle">Bus</text>

            {/* Star */}
            <circle cx="225" cy="60" r="9" fill="#55D6BE" />
            {[
              [225, 25],
              [260, 60],
              [225, 95],
              [190, 60],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1="225" y1="60" x2={x} y2={y} stroke="#A7B3CC" strokeWidth="1.5" />
                <circle cx={x} cy={y} r="6" fill="#8B9CFF" />
              </g>
            ))}
            <text x="225" y="120" fill="#F3F6FF" fontSize="11" textAnchor="middle">Star</text>

            {/* Ring */}
            <circle cx="375" cy="60" r="32" fill="none" stroke="#55D6BE" strokeWidth="2" />
            {[
              [375, 28],
              [407, 60],
              [375, 92],
              [343, 60],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="6" fill="#8B9CFF" />
            ))}
            <text x="375" y="120" fill="#F3F6FF" fontSize="11" textAnchor="middle">Ring</text>

            {/* Mesh */}
            {[
              [490, 32],
              [555, 32],
              [490, 88],
              [555, 88],
            ].map(([x1, y1], i, pts) =>
              pts.slice(i + 1).map(([x2, y2], j) => (
                <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#A7B3CC" strokeWidth="1.5" />
              ))
            )}
            {[
              [490, 32],
              [555, 32],
              [490, 88],
              [555, 88],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="6" fill="#55D6BE" />
            ))}
            <text x="522" y="120" fill="#F3F6FF" fontSize="11" textAnchor="middle">Mesh</text>
          </svg>
        </DiagramCard>
      );

    case 'blockchain-structure':
      return (
        <DiagramCard
          title="Blockchain Linked Block Structure"
          caption="Each block stores the cryptographic hash of the previous block"
        >
          <svg
            viewBox="0 0 620 125"
            className="mx-auto w-full max-w-[580px]"
            role="img"
            aria-label="Blockchain linked blocks diagram"
          >
            {[
              ['Block 1 (Genesis)', 'Prev: 0000', 'Hash: 8F2A', 25],
              ['Block 2', 'Prev: 8F2A', 'Hash: 3C91', 230],
              ['Block 3', 'Prev: 3C91', 'Hash: 7D04', 435],
            ].map(([title, prev, hash, x], idx) => (
              <g key={String(title)}>
                <rect x={Number(x)} y="20" width="160" height="84" rx="6" fill="#121A2B" stroke="#55D6BE" strokeWidth="1.8" />
                <text x={Number(x) + 80} y="42" fill="#55D6BE" fontSize="11" fontWeight="bold" textAnchor="middle">{title}</text>
                <text x={Number(x) + 80} y="62" fill="#A7B3CC" fontSize="10" textAnchor="middle">{prev}</text>
                <text x={Number(x) + 80} y="80" fill="#F3F6FF" fontSize="10" textAnchor="middle">Data + Timestamp</text>
                <text x={Number(x) + 80} y="96" fill="#8B9CFF" fontSize="10" textAnchor="middle">{hash}</text>
                {idx < 2 && (
                  <line x1={Number(x) + 160} y1="62" x2={Number(x) + 205} y2="62" stroke="#FACC15" strokeWidth="2" />
                )}
              </g>
            ))}
          </svg>
        </DiagramCard>
      );

    case 'iot-architecture':
      return (
        <DiagramCard
          title="4-Stage IoT Architecture"
          caption="Sensing → Network/Gateway → Cloud Processing → User Application"
        >
          <svg
            viewBox="0 0 620 110"
            className="mx-auto w-full max-w-[580px]"
            role="img"
            aria-label="4 stage IoT architecture diagram"
          >
            {[
              ['1. Sensors & Actuators', 20, '#8B9CFF'],
              ['2. Gateway & Network', 175, '#55D6BE'],
              ['3. Cloud Analytics', 330, '#FACC15'],
              ['4. User App / Control', 485, '#55D6BE'],
            ].map(([label, x, color], idx, arr) => (
              <g key={String(label)}>
                <rect x={Number(x)} y="30" width="125" height="46" rx="6" fill="#121A2B" stroke={String(color)} strokeWidth="1.8" />
                <text x={Number(x) + 62} y="57" fill="#F3F6FF" fontSize="10" fontWeight="bold" textAnchor="middle">{label}</text>
                {idx < arr.length - 1 && (
                  <line x1={Number(x) + 125} y1="53" x2={Number(x) + 155} y2="53" stroke="#A7B3CC" strokeWidth="2" />
                )}
              </g>
            ))}
          </svg>
        </DiagramCard>
      );

    case 'cloud-models':
      return (
        <DiagramCard
          title="Cloud Computing Service Models (IaaS · PaaS · SaaS)"
          caption="Increasing abstraction from infrastructure to ready-to-use software"
        >
          <svg
            viewBox="0 0 600 125"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="IaaS PaaS SaaS cloud service models"
          >
            <rect x="25" y="25" width="165" height="78" rx="6" fill="#121A2B" stroke="#8B9CFF" strokeWidth="2" />
            <text x="107" y="50" fill="#8B9CFF" fontSize="12" fontWeight="bold" textAnchor="middle">IaaS</text>
            <text x="107" y="70" fill="#F3F6FF" fontSize="10" textAnchor="middle">VMs, Storage, Networks</text>
            <text x="107" y="88" fill="#A7B3CC" fontSize="10" textAnchor="middle">(AWS EC2, Azure VM)</text>

            <rect x="215" y="25" width="165" height="78" rx="6" fill="#121A2B" stroke="#55D6BE" strokeWidth="2" />
            <text x="297" y="50" fill="#55D6BE" fontSize="12" fontWeight="bold" textAnchor="middle">PaaS</text>
            <text x="297" y="70" fill="#F3F6FF" fontSize="10" textAnchor="middle">Runtime, DB, Build Tools</text>
            <text x="297" y="88" fill="#A7B3CC" fontSize="10" textAnchor="middle">(App Engine, Heroku)</text>

            <rect x="405" y="25" width="165" height="78" rx="6" fill="#121A2B" stroke="#FACC15" strokeWidth="2" />
            <text x="487" y="50" fill="#FACC15" fontSize="12" fontWeight="bold" textAnchor="middle">SaaS</text>
            <text x="487" y="70" fill="#F3F6FF" fontSize="10" textAnchor="middle">Ready Web Applications</text>
            <text x="487" y="88" fill="#A7B3CC" fontSize="10" textAnchor="middle">(Gmail, Microsoft 365)</text>
          </svg>
        </DiagramCard>
      );

    case 'soa-triangle':
      return (
        <DiagramCard
          title="Service-Oriented Architecture (SOA) Triangle"
          caption="Publish → Find → Bind between Provider, Registry, and Consumer"
        >
          <svg
            viewBox="0 0 540 165"
            className="mx-auto w-full max-w-[500px]"
            role="img"
            aria-label="SOA Provider Registry Consumer triangle"
          >
            <rect x="195" y="15" width="150" height="40" rx="6" fill="#121A2B" stroke="#FACC15" strokeWidth="2" />
            <text x="270" y="39" fill="#FACC15" fontSize="11" fontWeight="bold" textAnchor="middle">Service Registry (UDDI)</text>

            <rect x="35" y="105" width="150" height="42" rx="6" fill="#121A2B" stroke="#55D6BE" strokeWidth="2" />
            <text x="110" y="130" fill="#55D6BE" fontSize="11" fontWeight="bold" textAnchor="middle">Service Provider</text>

            <rect x="355" y="105" width="150" height="42" rx="6" fill="#121A2B" stroke="#8B9CFF" strokeWidth="2" />
            <text x="430" y="130" fill="#8B9CFF" fontSize="11" fontWeight="bold" textAnchor="middle">Service Consumer</text>

            <line x1="125" y1="105" x2="215" y2="55" stroke="#A7B3CC" strokeWidth="1.8" />
            <text x="150" y="74" fill="#A7B3CC" fontSize="10">Publish</text>
            <line x1="415" y1="105" x2="325" y2="55" stroke="#A7B3CC" strokeWidth="1.8" />
            <text x="382" y="74" fill="#A7B3CC" fontSize="10">Find</text>
            <line x1="185" y1="126" x2="355" y2="126" stroke="#55D6BE" strokeWidth="2" />
            <text x="270" y="144" fill="#55D6BE" fontSize="10" textAnchor="middle">Bind / Invoke (SOAP or REST)</text>
          </svg>
        </DiagramCard>
      );

    case 'os-architecture':
      return (
        <DiagramCard
          title="Operating System Layered Structure"
          caption="User & Applications → Shell / UI → OS Kernel → Computer Hardware"
        >
          <svg
            viewBox="0 0 540 175"
            className="mx-auto w-full max-w-[500px]"
            role="img"
            aria-label="Operating System layered architecture diagram"
          >
            {[
              ['User & Application Programs (Browser, Word, IDE)', 15, '#8B9CFF'],
              ['Shell / System Utilities & User Interface (GUI / CLI)', 55, '#55D6BE'],
              ['Operating System Kernel (Process, Memory, File, Device Mgr)', 95, '#FACC15'],
              ['Physical Hardware (CPU, RAM, Disk, I/O Devices)', 135, '#A7B3CC'],
            ].map(([label, y, color]) => (
              <g key={String(label)}>
                <rect x="45" y={Number(y)} width="450" height="32" rx="5" fill="#121A2B" stroke={String(color)} strokeWidth="1.6" />
                <text x="270" y={Number(y) + 20} fill="#F3F6FF" fontSize="11" fontWeight="bold" textAnchor="middle">
                  {label}
                </text>
              </g>
            ))}
          </svg>
        </DiagramCard>
      );

    case 'info-processing-cycle':
      return (
        <DiagramCard
          title="Information Processing Cycle"
          caption="Input → Processing → Output → Storage"
        >
          <svg
            viewBox="0 0 600 120"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="Information processing cycle diagram"
          >
            {[
              ['1. Input (Raw Data)', 20, '#8B9CFF'],
              ['2. Processing (CPU)', 170, '#55D6BE'],
              ['3. Output (Info)', 320, '#FACC15'],
              ['4. Storage (Saved)', 470, '#55D6BE'],
            ].map(([label, x, color], idx, arr) => (
              <g key={String(label)}>
                <rect x={Number(x)} y="30" width="115" height="44" rx="6" fill="#121A2B" stroke={String(color)} strokeWidth="1.8" />
                <text x={Number(x) + 57} y="56" fill="#F3F6FF" fontSize="10.5" fontWeight="bold" textAnchor="middle">
                  {label}
                </text>
                {idx < arr.length - 1 && (
                  <line x1={Number(x) + 115} y1="52" x2={Number(x) + 150} y2="52" stroke="#A7B3CC" strokeWidth="2" />
                )}
              </g>
            ))}
          </svg>
        </DiagramCard>
      );

    case 'transmission-modes':
      return (
        <DiagramCard
          title="Data Transmission Modes"
          caption="Simplex (1-way) · Half-Duplex (alternate 2-way) · Full-Duplex (simultaneous 2-way)"
        >
          <svg
            viewBox="0 0 600 155"
            className="mx-auto w-full max-w-[560px]"
            role="img"
            aria-label="Simplex Half-Duplex Full-Duplex transmission modes"
          >
            {[
              ['Simplex (One Direction Only)', 25, true, false],
              ['Half-Duplex (Both Ways, One at a Time)', 72, true, true],
              ['Full-Duplex (Both Ways Simultaneously)', 119, true, true],
            ].map(([label, y, fwd, rev], idx) => (
              <g key={String(label)}>
                <text x="300" y={Number(y)} fill="#55D6BE" fontSize="10.5" fontWeight="bold" textAnchor="middle">
                  {label}
                </text>
                <rect x="65" y={Number(y) + 8} width="85" height="22" rx="4" fill="#121A2B" stroke="#8B9CFF" strokeWidth="1.5" />
                <text x="107" y={Number(y) + 23} fill="#F3F6FF" fontSize="10" textAnchor="middle">Sender</text>
                <rect x="450" y={Number(y) + 8} width="85" height="22" rx="4" fill="#121A2B" stroke="#8B9CFF" strokeWidth="1.5" />
                <text x="492" y={Number(y) + 23} fill="#F3F6FF" fontSize="10" textAnchor="middle">Receiver</text>
                {fwd && (
                  <line x1="150" y1={Number(y) + 16} x2="450" y2={Number(y) + 16} stroke="#55D6BE" strokeWidth="2" />
                )}
                {rev && (
                  <line
                    x1="150"
                    y1={Number(y) + 23}
                    x2="450"
                    y2={Number(y) + 23}
                    stroke="#FACC15"
                    strokeWidth="2"
                    strokeDasharray={idx === 1 ? '5 4' : undefined}
                  />
                )}
              </g>
            ))}
          </svg>
        </DiagramCard>
      );

    case 'ecommerce-edi':
      return (
        <DiagramCard
          title="Electronic Data Interchange (EDI) Workflow"
          caption="Automated computer-to-computer exchange of standard business documents"
        >
          <svg
            viewBox="0 0 620 110"
            className="mx-auto w-full max-w-[580px]"
            role="img"
            aria-label="EDI automated document workflow"
          >
            {[
              ['Buyer ERP', 20, '#8B9CFF'],
              ['EDI Translator', 175, '#55D6BE'],
              ['Secure Network', 330, '#FACC15'],
              ['Supplier ERP', 485, '#55D6BE'],
            ].map(([label, x, color], idx, arr) => (
              <g key={String(label)}>
                <rect x={Number(x)} y="32" width="115" height="42" rx="6" fill="#121A2B" stroke={String(color)} strokeWidth="1.8" />
                <text x={Number(x) + 57} y="57" fill="#F3F6FF" fontSize="11" fontWeight="bold" textAnchor="middle">
                  {label}
                </text>
                {idx < arr.length - 1 && (
                  <line x1={Number(x) + 115} y1="53" x2={Number(x) + 155} y2="53" stroke="#A7B3CC" strokeWidth="2" />
                )}
              </g>
            ))}
          </svg>
        </DiagramCard>
      );

    case 'linux-architecture':
      return (
        <DiagramCard
          title="Linux System Architecture"
          caption="Hardware → Kernel → Shell → User Applications"
        >
          <svg
            viewBox="0 0 540 175"
            className="mx-auto w-full max-w-[500px]"
            role="img"
            aria-label="Linux architecture diagram"
          >
            {[
              ['User Applications & Utilities (Compilers, Editors, Browsers)', 15, '#8B9CFF'],
              ['Shell (Bash / Zsh — Command Interpreter)', 55, '#55D6BE'],
              ['Linux Kernel (Process, Memory, VFS, Network, Drivers)', 95, '#FACC15'],
              ['Physical Hardware (CPU, RAM, Storage, Peripherals)', 135, '#A7B3CC'],
            ].map(([label, y, color]) => (
              <g key={String(label)}>
                <rect x="45" y={Number(y)} width="450" height="32" rx="5" fill="#121A2B" stroke={String(color)} strokeWidth="1.6" />
                <text x="270" y={Number(y) + 20} fill="#F3F6FF" fontSize="11" fontWeight="bold" textAnchor="middle">
                  {label}
                </text>
              </g>
            ))}
          </svg>
        </DiagramCard>
      );

    default:
      return null;
  }
}
