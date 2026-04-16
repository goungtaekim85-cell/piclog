import Header from "@/components/Header";
import PostCard, { EmptyPostCard } from "@/components/PostCard";
import { supabase } from "@/lib/supabase";
import type { Post } from "@/lib/supabase";
import Link from "next/link";

async function getPosts(): Promise<Post[]> {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("게시글 불러오기 오류:", error.message);
      return [];
    }

    return data ?? [];
  } catch {
    return [];
  }
}

export const revalidate = 0;

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <>
      <Header />
      <main id="main-content" className="pt-24 pb-24 px-6 max-w-5xl mx-auto">
        {/* 히어로 섹션 */}
        <section className="mb-12 mt-4" aria-label="서비스 소개">
          <p className="text-on-surface-variant font-medium mb-3 opacity-80 font-body">
            글과 이미지를 가볍게 기록하는 공간
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tighter text-on-surface leading-tight text-wrap-balance">
              Your daily<br />
              <span className="text-primary" translate="no">chronicle.</span>
            </h2>
            <Link
              href="/create"
              className="inline-flex items-center gap-2 self-start md:self-auto px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full font-bold text-base shadow-ambient hover:opacity-90 btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                edit
              </span>
              글 작성하기
            </Link>
          </div>
        </section>

        {/* 게시글 목록 */}
        {posts.length === 0 ? (
          <section aria-label="게시글 목록">
            <EmptyPostCard />
          </section>
        ) : (
          <section aria-label="게시글 목록" className="space-y-6">
            <PostGrid posts={posts} />
          </section>
        )}
      </main>

      {/* FAB — 모바일 */}
      <Link
        href="/create"
        aria-label="새 글 작성하기"
        className="fixed bottom-8 right-6 w-16 h-16 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center shadow-ambient-md hover:scale-110 btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary focus-visible:ring-offset-2 z-50 md:hidden"
      >
        <span className="material-symbols-outlined text-2xl" aria-hidden="true">
          edit
        </span>
      </Link>
    </>
  );
}

function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} size="normal" />
      ))}
    </div>
  );
}
