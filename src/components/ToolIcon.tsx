import {
  Activity,
  AlertTriangle,
  Award,
  Banknote,
  BarChart3,
  Briefcase,
  Calculator,
  CalendarClock,
  CalendarDays,
  CalendarOff,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Database,
  DollarSign,
  FileCheck2,
  FileOutput,
  FileSignature,
  Gift,
  GraduationCap,
  IdCard,
  Layers,
  Percent,
  PieChart,
  Repeat,
  Scale,
  ScrollText,
  Shield,
  Target,
  Timer,
  TrendingDown,
  UserCheck,
  Users,
  Wallet,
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
    case 'DollarSign':
      return <DollarSign className={className} aria-hidden="true" />;
    case 'Wallet':
      return <Wallet className={className} aria-hidden="true" />;
    case 'Banknote':
      return <Banknote className={className} aria-hidden="true" />;
    case 'Repeat':
      return <Repeat className={className} aria-hidden="true" />;
    case 'Timer':
      return <Timer className={className} aria-hidden="true" />;
    case 'Briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'Target':
      return <Target className={className} aria-hidden="true" />;
    case 'Users':
      return <Users className={className} aria-hidden="true" />;
    case 'BarChart3':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'GraduationCap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'Gift':
      return <Gift className={className} aria-hidden="true" />;
    case 'Percent':
      return <Percent className={className} aria-hidden="true" />;
    case 'Shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'PieChart':
      return <PieChart className={className} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'Activity':
      return <Activity className={className} aria-hidden="true" />;
  }
}
