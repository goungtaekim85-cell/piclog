import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        className="pt-24 pb-20 px-6 max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[60dvh] text-center"
      >
        <div
          className="text-8xl font-extrabold font-headline text-primary-container mb-4"
          aria-hidden="true"
        >
          404
        </div>
        <h1 className="text-2xl font-bold font-headline text-on-surface mb-3">
          페이지를 찾을 수 없어요
        </h1>
        <p className="text-on-surface-variant mb-10 font-body">
          삭제되었거나 잘못된 주소일 수 있어요.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full font-semibold shadow-ambient hover:opacity-90 btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            home
          </span>
          홈으로 돌아가기
        </Link>
      </main>
    </>
  );
}
