import Image from 'next/image';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { founder } from '@/lib/site';

/** "Updated … · By Mayank Kaushik" line for guide pages (hero, dark background). */
export default function GuideByline({ updatedLabel }: { updatedLabel: string }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-300">
      <span className="inline-flex items-center gap-1">
        <Calendar className="h-4 w-4" />
        Updated {updatedLabel}
      </span>
      <Link href="/about#founder" className="inline-flex items-center gap-3 text-gray-200 hover:text-white">
        <Image src={founder.photo} alt={founder.name} width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
        <span>
          By <span className="font-semibold text-white">{founder.name}</span>, {founder.role}
        </span>
      </Link>
    </div>
  );
}
