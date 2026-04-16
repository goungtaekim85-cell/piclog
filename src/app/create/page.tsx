import Header from "@/components/Header";
import CreateForm from "./CreateForm";

export const metadata = {
  title: "새 로그 작성 — PicLog",
};

export default function CreatePage() {
  return (
    <>
      <Header title="새 로그 작성" showBack backHref="/" />
      <main id="main-content" className="pt-24 pb-40 px-6 max-w-2xl mx-auto">
        <div className="mt-4 mb-8">
          <h2 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">
            새 로그 작성
          </h2>
          <p className="text-on-surface-variant mt-2 font-body">
            오늘의 순간을 가볍게 기록해보세요.
          </p>
        </div>
        <CreateForm />
      </main>
    </>
  );
}
