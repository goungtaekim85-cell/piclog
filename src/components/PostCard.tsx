import Link from "next/link";
import Image from "next/image";
import type { Post } from "@/lib/supabase";

interface PostCardProps {
  post: Post;
  size?: "large" | "side" | "full" | "normal";
}

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

const CARD_HEIGHT = "h-[320px]";

export default function PostCard({ post }: PostCardProps) {
  const hasImage = Boolean(post.image_url);

  // ── 이미지 카드: 이미지가 카드 전체를 꽉 채우고 텍스트는 하단 오버레이 ──
  if (hasImage) {
    return (
      <article className={`relative rounded-3xl overflow-hidden group card-hover shadow-ambient cursor-pointer ${CARD_HEIGHT}`}>
        <Link
          href={`/post/${post.id}`}
          className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset rounded-3xl"
          aria-label={`게시글 읽기: ${post.title}`}
        >
          {/* 이미지 — 카드 전체 꽉 채움 */}
          <Image
            src={post.image_url!}
            alt={post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />

          {/* 하단 그라디언트 오버레이 */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
            aria-hidden="true"
          />

          {/* 텍스트 — 하단 고정 */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <time dateTime={post.created_at} className="text-white/70 text-xs block mb-1.5">
              {formatDate(post.created_at)}
            </time>
            <h2 className="font-bold font-headline tracking-tight text-white text-wrap-balance line-clamp-2 leading-snug">
              {post.title}
            </h2>
            {post.content && (
              <p className="text-white/70 text-xs mt-1 line-clamp-1 break-words">
                {post.content}
              </p>
            )}
          </div>
        </Link>
      </article>
    );
  }

  // ── 텍스트 전용 카드 ──────────────────────────────────────
  return (
    <article className={`bg-surface-container-lowest rounded-3xl overflow-hidden group card-hover shadow-ambient flex flex-col ${CARD_HEIGHT}`}>
      <Link
        href={`/post/${post.id}`}
        className="flex flex-col h-full p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset rounded-3xl"
        aria-label={`게시글 읽기: ${post.title}`}
      >
        <div className="flex-1 min-h-0">
          <time dateTime={post.created_at} className="text-on-surface-variant text-xs block mb-3">
            {formatDate(post.created_at)}
          </time>
          <h2 className="font-bold font-headline tracking-tight text-on-surface mb-2 line-clamp-2 text-wrap-balance text-lg">
            {post.title}
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-4 break-words">
            {post.content}
          </p>
        </div>
        <div className="mt-auto pt-4 flex justify-end">
          <span
            className="material-symbols-outlined text-2xl text-primary-fixed-dim"
            aria-hidden="true"
            style={{ fontVariationSettings: "'FILL' 0.3" }}
          >
            article
          </span>
        </div>
      </Link>
    </article>
  );
}

export function EmptyPostCard() {
  return (
    <article className="bg-surface-container-low rounded-3xl p-16 flex flex-col items-center justify-center text-center min-h-[300px]">
      <span className="material-symbols-outlined text-6xl text-outline-variant mb-4" aria-hidden="true">
        edit_note
      </span>
      <h2 className="text-xl font-bold font-headline text-on-surface-variant mb-2">
        아직 기록이 없어요
      </h2>
      <p className="text-on-surface-variant text-sm">첫 번째 픽로그를 작성해보세요!</p>
    </article>
  );
}
