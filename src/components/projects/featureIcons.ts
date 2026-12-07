import {
  ArrowLeftRight, Blocks, Building2, CalendarDays, ClipboardCheck, Compass, FileScan, FolderOpen,
  FolderSync, Gauge, GitCompareArrows, Grid3x3, KeyRound, Languages, LayoutGrid, Link2, type LucideIcon,
  Mail, Network, Plug, Route, ScanSearch, ScrollText, Search, ShieldCheck, Sparkles, TicketCheck,
  UserCheck, Users,
} from "lucide-react";
import type { FeatureIcon } from "@/data/projects";

export const featureIcons: Record<FeatureIcon, LucideIcon> = {
  compass: Compass, route: Route, sparkles: Sparkles, ticket: TicketCheck, mail: Mail, key: KeyRound,
  calendar: CalendarDays, swap: ArrowLeftRight, approve: ClipboardCheck, attendance: UserCheck,
  shield: ShieldCheck, languages: Languages, grid: LayoutGrid, search: Search, link: Link2,
  policy: ScrollText, people: Users, building: Building2, folder: FolderOpen, network: Network,
  plug: Plug, builder: Blocks, gauge: Gauge, compare: GitCompareArrows, matrix: Grid3x3,
  extract: FileScan, gap: ScanSearch, evidence: FolderSync,
};
