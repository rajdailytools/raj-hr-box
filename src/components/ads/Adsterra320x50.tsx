import { AdsterraBanner } from './AdsterraBanner';

interface Adsterra320x50Props {
  /** Unique placement ID for this 320x50 slot */
  slotId: string;
  className?: string;
}

/**
 * Prepared 320x50 Adsterra mobile/compact banner component (`320x50_1`).
 * Currently inactive (renders null with zero network requests) because its
 * official external script URL has not yet been provided in `adsterraConfig.ts`.
 */
export function Adsterra320x50({ slotId, className = '' }: Adsterra320x50Props) {
  return <AdsterraBanner unitId="320x50_1" slotId={slotId} className={className} />;
}
