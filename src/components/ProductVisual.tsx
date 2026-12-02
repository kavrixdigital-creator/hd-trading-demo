import {useState} from 'react';
import {STUDIO_IMAGES} from '../data/assets';
import {BlueprintKind, FinishSwatch, StudioImageKey} from '../types/catalogue';

interface ProductVisualProps {
  imageKey: StudioImageKey;
  blueprintKind: BlueprintKind;
  sampleCode: string;
  productName: string;
  mode: 'photo' | 'blueprint' | 'finish';
  finishSwatches?: FinishSwatch[];
  enableZoom?: boolean;
  className?: string;
}

function BlueprintSvg({
  kind,
  sampleCode,
}: {
  kind: BlueprintKind;
  sampleCode: string;
}) {
  return (
    <div className="w-full h-full bg-[#092D26] text-[#F7F4ED] relative flex flex-col justify-between p-5 select-none overflow-hidden">
      {/* Subtle architectural drafting grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, #C9A96E 1px, transparent 1px), linear-gradient(to bottom, #C9A96E 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#C9A96E]/90">
        <span>{sampleCode}</span>
        <span>Technical Elevation</span>
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center py-2">
        <svg
          viewBox="0 0 240 160"
          className="w-full max-w-[220px] h-auto"
          fill="none"
          aria-hidden="true"
        >
          {/* Baseline */}
          <line
            x1="28"
            y1="142"
            x2="212"
            y2="142"
            stroke="#C9A96E"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {kind === 'apothecary-oil' && (
            <g stroke="#C9A96E" strokeWidth="1.4">
              <rect x="92" y="20" width="56" height="16" rx="2" fill="#061E19" />
              <path d="M100 36 V48 L80 62 V136 C80 139.5 83 142 86.5 142 H153.5 C157 142 160 139.5 160 136 V62 L140 48 V36" />
              <rect
                x="88"
                y="76"
                width="64"
                height="44"
                strokeOpacity="0.6"
                strokeDasharray="2 2"
              />
              <line x1="120" y1="36" x2="120" y2="128" strokeOpacity="0.35" />
              <circle cx="120" cy="98" r="9" strokeOpacity="0.7" />
            </g>
          )}

          {(kind === 'flacon-emerald' || kind === 'flacon-cylinder') && (
            <g stroke="#C9A96E" strokeWidth="1.4">
              {kind === 'flacon-emerald' ? (
                <>
                  <rect x="90" y="18" width="60" height="24" rx="2" fill="#061E19" />
                  <rect x="106" y="42" width="28" height="12" />
                  <path d="M74 58 L84 54 H156 L166 58 V138 L160 142 H80 L74 138 Z" />
                  <rect x="82" y="64" width="76" height="62" strokeOpacity="0.45" />
                  <path d="M84 128 H156" strokeOpacity="0.75" />
                </>
              ) : (
                <>
                  <rect x="96" y="20" width="48" height="28" rx="1" fill="#061E19" />
                  <rect x="108" y="48" width="24" height="10" />
                  <rect x="78" y="58" width="84" height="84" rx="10" />
                  <line x1="78" y1="126" x2="162" y2="126" strokeOpacity="0.55" />
                  <line x1="120" y1="58" x2="120" y2="142" strokeOpacity="0.25" strokeDasharray="3 3" />
                </>
              )}
            </g>
          )}

          {kind === 'cap-milled' && (
            <g stroke="#C9A96E" strokeWidth="1.4">
              <rect x="74" y="34" width="92" height="92" rx="4" fill="#061E19" />
              <line x1="74" y1="48" x2="166" y2="48" strokeOpacity="0.7" />
              <line x1="74" y1="112" x2="166" y2="112" strokeOpacity="0.7" />
              {/* Knurling lines */}
              {[84, 92, 100, 108, 116, 124, 132, 140, 148, 156].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="48"
                  x2={x}
                  y2="112"
                  strokeOpacity="0.35"
                />
              ))}
              <rect
                x="90"
                y="62"
                width="60"
                height="50"
                strokeDasharray="2 2"
                strokeOpacity="0.7"
              />
            </g>
          )}

          {kind === 'atomizer-travel' && (
            <g stroke="#C9A96E" strokeWidth="1.4">
              <rect x="98" y="22" width="44" height="118" rx="6" fill="#061E19" />
              <rect x="106" y="14" width="28" height="12" rx="2" />
              <circle cx="120" cy="20" r="2.5" fill="#C9A96E" />
              <line x1="98" y1="46" x2="142" y2="46" strokeOpacity="0.7" />
              <rect
                x="105"
                y="56"
                width="30"
                height="72"
                rx="3"
                strokeDasharray="2 2"
                strokeOpacity="0.6"
              />
            </g>
          )}

          {kind === 'pump-crimp' && (
            <g stroke="#C9A96E" strokeWidth="1.4">
              <rect x="104" y="22" width="32" height="22" rx="2" fill="#061E19" />
              <circle cx="128" cy="31" r="3" fill="#C9A96E" />
              <rect x="92" y="44" width="56" height="20" rx="2" />
              <path d="M98 64 H142 L136 78 H104 Z" strokeOpacity="0.75" />
              <path d="M120 78 V138" strokeWidth="1.8" strokeOpacity="0.8" />
              <path d="M142 31 L176 20 M142 31 L178 31 M142 31 L176 42" strokeOpacity="0.45" strokeDasharray="2 2" />
            </g>
          )}

          {kind === 'coffret-rigid' && (
            <g stroke="#C9A96E" strokeWidth="1.4">
              <rect x="54" y="34" width="132" height="96" rx="2" fill="#061E19" />
              <rect x="64" y="44" width="112" height="76" strokeOpacity="0.55" />
              <rect
                x="96"
                y="58"
                width="48"
                height="50"
                rx="4"
                strokeDasharray="3 2"
              />
              <line x1="54" y1="34" x2="186" y2="34" strokeWidth="2" />
            </g>
          )}
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#F7F4ED]/70 border-t border-[#C9A96E]/25 pt-2.5">
        <span>Illustrative Spec Diagram</span>
        <span className="font-mono">Concept Scale</span>
      </div>
    </div>
  );
}

function FinishSwatchesPlate({
  swatches,
  sampleCode,
}: {
  swatches: FinishSwatch[];
  sampleCode: string;
}) {
  return (
    <div className="w-full h-full bg-[#EFE9DC] p-6 flex flex-col justify-between select-none">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#092D26]/75">
        <span>{sampleCode}</span>
        <span>Material &amp; Finish Reference</span>
      </div>

      <div className="grid grid-cols-3 gap-4 my-auto py-4">
        {swatches.map((swatch) => (
          <div
            key={swatch.finishCode}
            className="bg-[#F7F4ED] border border-[#092D26]/12 p-3 flex flex-col gap-3"
          >
            <div
              className="w-full aspect-square border border-black/10"
              style={{backgroundColor: swatch.hex}}
            />
            <div>
              <p className="text-xs font-semibold text-[#111312] leading-snug">
                {swatch.name}
              </p>
              <p className="text-[11px] font-mono text-[#092D26]/70 mt-0.5">
                {swatch.finishCode}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-[#111312]/65 border-t border-[#092D26]/12 pt-2.5">
        Demonstrative finish tones for briefing purposes only.
      </p>
    </div>
  );
}

export function ProductVisual({
  imageKey,
  blueprintKind,
  sampleCode,
  productName,
  mode,
  finishSwatches = [],
  enableZoom = false,
  className = '',
}: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [origin, setOrigin] = useState({x: 50, y: 50});

  const studioImage = STUDIO_IMAGES[imageKey];

  if (mode === 'blueprint') {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <BlueprintSvg kind={blueprintKind} sampleCode={sampleCode} />
      </div>
    );
  }

  if (mode === 'finish') {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <FinishSwatchesPlate swatches={finishSwatches} sampleCode={sampleCode} />
      </div>
    );
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableZoom) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#EFE9DC] ${
        enableZoom ? 'cursor-zoom-in' : ''
      } ${className}`}
      onMouseEnter={() => enableZoom && setIsZoomed(true)}
      onMouseLeave={() => enableZoom && setIsZoomed(false)}
      onMouseMove={handleMouseMove}
      onClick={() => enableZoom && setIsZoomed((prev) => !prev)}
    >
      {!imgError ? (
        <img
          src={studioImage.src}
          alt={`${productName} — ${studioImage.alt}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          style={
            enableZoom
              ? {
                  transformOrigin: `${origin.x}% ${origin.y}%`,
                  transform: isZoomed ? 'scale(1.85)' : 'scale(1)',
                }
              : undefined
          }
          className="w-full h-full object-cover transition-transform duration-300 ease-out"
        />
      ) : (
        <div className="w-full h-full bg-[#092D26] text-[#F7F4ED] flex flex-col items-center justify-center p-6 text-center">
          <span className="font-mono text-xs text-[#C9A96E] mb-2">
            {sampleCode}
          </span>
          <span className="font-serif text-lg font-medium">{productName}</span>
          <span className="text-xs text-[#F7F4ED]/65 mt-1">
            {studioImage.label}
          </span>
        </div>
      )}
    </div>
  );
}
