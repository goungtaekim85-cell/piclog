"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  backHref?: string;
}

export default function Header({
  title = "PicLog",
  showBack = false,
  backHref = "/",
}: HeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      role="banner"
      className="fixed top-0 w-full z-50 glass-header"
    >
      <div className="flex justify-between items-center px-6 py-4 max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          {showBack && (
            <Link
              href={backHref}
              aria-label="이전 페이지로 이동"
              className="text-primary hover:opacity-80 btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg p-1 -ml-1"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
            </Link>
          )}
          {isHome ? (
            <h1 className="text-2xl font-bold text-primary font-headline tracking-tight">
              <span translate="no">PicLog</span>
            </h1>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-2xl font-bold text-primary font-headline tracking-tight hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                aria-label="PicLog 홈으로 이동"
              >
                <span translate="no">PicLog</span>
              </Link>
              {title !== "PicLog" && (
                <>
                  <span className="text-outline-variant" aria-hidden="true">/</span>
                  <span className="text-on-surface-variant font-medium text-lg truncate max-w-[200px]">
                    {title}
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {isHome && (
          <Link
            href="/create"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full font-semibold text-sm shadow-ambient hover:opacity-90 btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              edit
            </span>
            글 작성하기
          </Link>
        )}
      </div>
    </header>
  );
}
