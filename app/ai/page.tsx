import { AIAssistant } from '@/components/ai/AIAssistant';
import type { Role } from '@/lib/types';

export default function AIPage({
  searchParams,
}: {
  searchParams?: { role?: string };
}) {
  const raw = searchParams?.role;
  const role: Role =
    raw === 'admin' || raw === 'super' ? raw : 'user';
  return <AIAssistant role={role} />;
}
