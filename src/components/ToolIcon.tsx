import {
  AlertTriangle,
  Award,
  Calculator,
  CalendarClock,
  CalendarDays,
  CalendarOff,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Database,
  FileCheck2,
  FileOutput,
  FileSignature,
  IdCard,
  Scale,
  ScrollText,
  TrendingDown,
  UserCheck,
} from 'lucide-react';
import type { ToolIconName } from '../data/tools';

interface ToolIconProps {
  name: ToolIconName;
  className?: string;
}

export function ToolIcon({ name, className = 'w-5 h-5' }: ToolIconProps) {
  switch (name) {
    case 'IdCard':
      return <IdCard className={className} aria-hidden="true" />;
    case 'Database':
      return <Database className={className} aria-hidden="true" />;
    case 'UserCheck':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'CalendarOff':
      return <CalendarOff className={className} aria-hidden="true" />;
    case 'FileCheck2':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'FileSignature':
      return <FileSignature className={className} aria-hidden="true" />;
    case 'FileOutput':
      return <FileOutput className={className} aria-hidden="true" />;
    case 'Award':
      return <Award className={className} aria-hidden="true" />;
    case 'ClipboardCheck':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'AlertTriangle':
      return <AlertTriangle className={className} aria-hidden="true" />;
    case 'ScrollText':
      return <ScrollText className={className} aria-hidden="true" />;
    case 'CalendarDays':
      return <CalendarDays className={className} aria-hidden="true" />;
    case 'Scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'Clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'CalendarClock':
      return <CalendarClock className={className} aria-hidden="true" />;
    case 'TrendingDown':
      return <TrendingDown className={className} aria-hidden="true" />;
    case 'Calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'ClipboardList':
      return <ClipboardList className={className} aria-hidden="true" />;
  }
}
