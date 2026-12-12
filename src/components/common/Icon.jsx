import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  Cloud,
  Globe,
  Mail,
  MapPin,
  Menu,
  PencilRuler,
  Phone,
  ShoppingCart,
  Smartphone,
  TrendingUp,
  X,
} from "lucide-react";

const ICONS = {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  Cloud,
  Globe,
  Mail,
  MapPin,
  Menu,
  PencilRuler,
  Phone,
  ShoppingCart,
  Smartphone,
  TrendingUp,
  X,
};

export default function Icon({ name, size = 20, strokeWidth = 1.75, ...rest }) {
  const Cmp = ICONS[name];
  if (!Cmp) return null;
  return <Cmp size={size} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" {...rest} />;
}
