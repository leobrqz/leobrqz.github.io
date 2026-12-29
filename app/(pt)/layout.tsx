import { SiteShell } from '@/components/SiteShell';

export default function PtLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="pt">{children}</SiteShell>;
}
