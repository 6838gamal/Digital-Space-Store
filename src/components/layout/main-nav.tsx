'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';
import { Store, BookText } from 'lucide-react';
import { useUser } from '@/firebase/auth/use-user';

const MainNav = () => {
  const pathname = usePathname();
  const { t, language } = useTranslation();
  const { user } = useUser();
  
  const routes = [
    { href: '/shop', label: t('nav.shop'), icon: Store },
    { href: '/blog', label: t('nav.blog'), icon: BookText },
  ];

  return (
    <>
      {routes.map((route) => (
        <Link
          key={route.href}
          href={route.href}
          className={cn(
            'flex items-center gap-2 font-headline transition-colors hover:text-foreground',
            pathname?.startsWith(route.href)
              ? 'text-foreground font-semibold'
              : 'text-muted-foreground',
             language === 'ar' ? 'font-arabic' : 'font-body'
          )}
        >
          <route.icon className="h-4 w-4" />
          {route.label}
        </Link>
      ))}
    </>
  );
};

export default MainNav;
