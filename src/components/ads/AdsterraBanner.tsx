import { useMemo } from 'react';
import { ADSTERRA_UNITS, type AdsterraUnitId } from './adsterraConfig';

interface AdsterraBannerProps {
  unitId: AdsterraUnitId;
  /** Unique identifier per ad placement to guarantee zero duplicate DOM IDs */
  slotId: string;
  className?: string;
}

function buildAdSrcDoc(unitId: AdsterraUnitId): string | null {
  const unit = ADSTERRA_UNITS[unitId];
  if (!unit.enabled || !unit.scriptUrl) return null;

  // Render the exact Adsterra IFRAME SYNC initialization and external script inside an
  // isolated iframe document so `atOptions` never collides globally across placements or routes.
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: ${unit.width}px;
    height: ${unit.height}px;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${unit.key}',
    'format' : '${unit.format}',
    'height' : ${unit.height},
    'width' : ${unit.width},
    'params' : ${JSON.stringify(unit.params)}
  };
</script>
<script data-cfasync="false" src="${unit.scriptUrl}"></script>
</body>
</html>`;
}

export function AdsterraBanner({ unitId, slotId, className = '' }: AdsterraBannerProps) {
  const unit = ADSTERRA_UNITS[unitId];
  const srcDoc = useMemo(() => buildAdSrcDoc(unitId), [unitId]);

  // Do not render empty slots or fire requests for pending/unconfigured units (e.g., 320x50_1)
  if (!unit.enabled || !unit.scriptUrl || !srcDoc) {
    return null;
  }

  return (
    <aside
      id={`ad-slot-${slotId}`}
      data-ad-unit={unit.id}
      aria-label="Advertisement"
      className={`no-print flex flex-col items-center justify-center max-w-full ${className}`}
    >
      <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-3 sm:p-4 max-w-full overflow-hidden">
        <p className="text-[11px] font-medium text-[#68738A] dark:text-slate-400 text-center mb-2 select-none">
          Advertisement
        </p>
        <div
          className="mx-auto max-w-full overflow-hidden flex items-center justify-center bg-[#F7F8FC] dark:bg-[#0C1224] rounded-lg"
          style={{
            width: `min(${unit.width}px, 100%)`,
            minHeight: `${unit.height}px`,
          }}
        >
          <iframe
            title={`Advertisement (${unit.width}x${unit.height})`}
            srcDoc={srcDoc}
            width={unit.width}
            height={unit.height}
            loading="lazy"
            scrolling="no"
            frameBorder={0}
            referrerPolicy="no-referrer-when-downgrade"
            className="block border-0 max-w-full"
            style={{ width: `${unit.width}px`, height: `${unit.height}px` }}
          />
        </div>
      </div>
    </aside>
  );
}
