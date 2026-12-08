import { redirect } from 'next/navigation';
import WardrobeApp from '@/components/WardrobeApp';
import { sessionUser } from '@/server/auth';

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string }>;
}) {
  const { returnTo } = await searchParams;
  const destination =
    returnTo === '/admin' || returnTo === '/admin/investors' ? returnTo : undefined;
  if (await sessionUser()) redirect(destination ?? '/');
  return <WardrobeApp initialAccountOpen loginReturnPath={destination} />;
}
