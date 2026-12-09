import { AdsterraBanner } from './AdsterraBanner';

interface Adsterra300x250Props {
  /** Unique placement ID for this 300x250 slot */
  slotId: string;
  className?: string;
}

export function Adsterra300x250({ slotId, className = '' }: Adsterra300x250Props) {
  return <AdsterraBanner unitId="300x250_1" slotId={slotId} className={className} />;
}
