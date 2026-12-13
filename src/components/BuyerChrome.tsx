'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import NotificationBell from '@/components/NotificationBell';
import { useActiveView } from '@/components/ActiveViewContext';
import { BuyerIcons, BuyerSidebar } from '@/components/Sidebar';

export { BuyerIcons, BuyerSidebar };


/* ==============================
     TOPBAR
============================== */
type SearchConfig = {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onClick?: () => void;
};

export function BuyerTopbar({ search }: { search?: SearchConfig }) {
  const router = useRouter();
  const { setActiveView } = useActiveView();

  const isControlled =
    search !== undefined && search.value !== undefined && search.onChange !== undefined;

  return (
    <header className="topbar">

      <Link className="logo" href="/" onClick={() => setActiveView('beranda')}>
        pre<span>migo</span>.id
      </Link>

      {search && (
        <div className="search">
          <span className="search-icon">
            {BuyerIcons.search}
          </span>

          {isControlled ? (
            <input
              placeholder={search.placeholder}
              value={search.value}
              onChange={(e) => search.onChange!(e.target.value)}
            />
          ) : (
            <input
              placeholder={search.placeholder}
              onClick={search.onClick}
            />
          )}
        </div>
      )}

      <div className="top-actions">

        <NotificationBell />

        <button
          className="icon-btn"
          aria-label="Keranjang"
          onClick={() => router.push('/checkout')}
        >
          {BuyerIcons.cart}
        </button>

        <button
          className="icon-btn"
          aria-label="Akun"
          onClick={() => router.push('/account')}
        >
          {BuyerIcons.user}
        </button>

      </div>

    </header>
  );
}
