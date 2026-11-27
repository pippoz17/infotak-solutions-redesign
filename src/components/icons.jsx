import { PanelsTopLeft, UsersRound, PhoneCall, Cpu, Smartphone, Building2, HeartPulse, Layers3 } from 'lucide-react'

const iconMap = { PanelsTopLeft, UsersRound, PhoneCall, Cpu, Smartphone, Building2, HeartPulse, Layers3 }
export function iconFor(name) { return iconMap[name] || Layers3 }
