import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import { supabase } from "@/lib/supabase";
import type { Post } from "@/lib/supabase";

async function getPost(id: string): Promise<Post | null> {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single();

    if (error) return null;
    return data;
  } catch {
    return null;
  }
}

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: "게시글을 찾을 수 없어요 — PicLog" };

  return {
    title: `${post.title} — PicLog`,
    description: post.content.slice(0, 120),
  };
}

export const revalidate = 0;

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Header title={post.title} showBack backHref="/" />
      <main id="main-content" className="pt-24 pb-20 px-6 max-w-2xl mx-auto">
        <article className="mt-6" aria-labelledby="post-title">
          {/* 날짜 */}
          <div className="mb-6">
            <time
              dateTime={post.created_at}
              className="text-on-surface-variant text-sm font-medium"
            >
              {formatDate(post.created_at)}
            </time>
          </div>

          {/* 제목 */}
          <h1
            id="post-title"
            className="text-3xl md:text-4xl font-extrabold font-headline tracking-tight text-on-surface mb-8 leading-tight text-wrap-balance"
          >
            {post.title}
          </h1>

          {/* 이미지 */}
          {post.image_url && (
            <div className="relative w-full mb-10 rounded-3xl overflow-hidden shadow-ambient-md">
              <div className="aspect-video w-full relative">
                <Image
                  src={post.image_url}
                  alt={post.title}
                  fill
                  sizes="(max-width: 672px) 100vw, 672px"
                  className="object-cover"
                  priority
                />
              </div>
              {/* 에디토리얼 데코 */}
              <div
                className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-container rounded-2xl -z-10 opacity-40 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -top-4 -left-4 w-16 h-16 bg-tertiary-container rounded-full -z-10 opacity-30 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          )}

          {/* 본문 */}
          <div className="space-y-5 text-lg leading-relaxed text-on-surface/90 font-body">
            {post.content.split("\n").map((paragraph, i) =>
              paragraph.trim() ? (
                <p key={i} className="break-words min-w-0">
                  {paragraph}
                </p>
              ) : (
                <div key={i} className="h-2" aria-hidden="true" />
              )
            )}
          </div>

          {/* 구분선 대신 여백 */}
          <div className="mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-on-surface-variant text-sm">
              <span translate="no">PicLog</span>에 기록된 순간
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full font-semibold shadow-ambient hover:opacity-90 btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                list
              </span>
              목록으로 돌아가기
            </Link>
          </div>
        </article>
      </main>
    </>
  );
}
