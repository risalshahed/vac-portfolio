import {
  BookOpen,
  Building2,
  CalendarSync,
  Car,
  ChartColumn,
  CircleCheck,
  ClipboardCheck,
  ClipboardList,
  Clock,
  CornerUpRight,
  CreditCard,
  Database,
  FileCheck,
  Inbox,
  Info,
  Lock,
  Mail,
  MessagesSquare,
  PackageCheck,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Star,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Workflow,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

// Content files name icons as strings; only icons listed here are bundled.
const icons: Record<string, LucideIcon> = {
  BookOpen,
  Building2,
  CalendarSync,
  Car,
  ChartColumn,
  CircleCheck,
  ClipboardCheck,
  ClipboardList,
  Clock,
  CornerUpRight,
  CreditCard,
  Database,
  FileCheck,
  Inbox,
  Info,
  Lock,
  Mail,
  MessagesSquare,
  PackageCheck,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  Star,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Workflow,
};

type IconProps = Omit<LucideProps, "ref"> & {
  name?: string;
};

/** Decorative icon looked up by name; renders nothing for unknown names. */
const Icon = ({ name, ...props }: IconProps) => {
  const LucideComponent = name ? icons[name] : undefined;
  if (!LucideComponent) return null;
  return <LucideComponent aria-hidden="true" {...props} />;
};

export default Icon;
