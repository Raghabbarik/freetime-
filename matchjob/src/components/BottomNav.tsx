'use client';

import Link from 'next/link';

interface Props {
  active: string;
  isVendor?: boolean;
}

const USER_NAV = [
  { id: 'swipe', href: '/swipe', icon: '⚡', label: 'Discover' },
  { id: 'matches', href: '/matches', icon: '💬', label: 'Matches' },
  { id: 'profile', href: '/profile', icon: '👤', label: 'Profile' },
];

const VENDOR_NAV = [
  { id: 'swipe', href: '/swipe/vendor', icon: '⚡', label: 'Candidates' },
  { id: 'matches', href: '/matches', icon: '💬', label: 'Matches' },
  { id: 'jobs', href: '/jobs/post', icon: '💼', label: 'Post Job' },
  { id: 'profile', href: '/profile', icon: '🏢', label: 'Profile' },
];

export default function BottomNav({ active, isVendor }: Props) {
  const navItems = isVendor ? VENDOR_NAV : USER_NAV;

  return (
    <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
      {navItems.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={`nav-item ${active === item.id ? 'active' : ''}`}
          id={`nav-${item.id}`}
        >
          <span style={{ fontSize: '22px', lineHeight: 1 }}>{item.icon}</span>
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
