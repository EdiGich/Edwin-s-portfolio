'use client';

import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { CiMenuFries } from 'react-icons/ci';

const Links = [
  {
    name: 'home',
    path: '/',
  },

  {
    name: 'services',
    path: '/services',
  },
  {
    name: 'resume',
    path: '/resume',
  },
  {
    name: 'work',
    path: '/work',
  },
  {
    name: 'events',
    path: '/#events',
  },
  {
    name: 'contact',
    path: '/contact',
  },
];

const MobileNav = () => {
  const pathname = usePathname();

  const handleClick = (e, link) => {
    if (link.name === 'events' && pathname === '/') {
      e.preventDefault();
      document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', '#events');
    }
  };

  return (
    <Sheet>
      <SheetTrigger
        aria-label="Open navigation menu"
        className="flex justify-center items-center"
      >
        <CiMenuFries aria-hidden="true" className="text-[32px] text-accent" />
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetTitle className="sr-only">Navigation menu</SheetTitle>
        {/* logo */}
        <div className="mt-32 mb-20 text-center text-2xl">
          <Link href="/">
            <h1 className="text-4xl font-semibold">
              Edwin <span className="text-accent">.</span>
            </h1>
          </Link>
        </div>
        {/* nav */}
        <nav className="flex flex-col justify-center items-center gap-8">
          {Links.map((link, index) => {
            return (
              <Link
                href={link.path}
                key={index}
                onClick={(e) => handleClick(e, link)}
                className={` ${
                  link.path === pathname &&
                  'text-accent border-b-2 border-accent'
                } text-xl capitalize hover:text-accent transition-all`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
