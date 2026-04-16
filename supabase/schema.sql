-- ============================================================
-- PicLog (픽로그) — Supabase 초기 설정 SQL
-- Supabase 대시보드 > SQL Editor > New query 에서 실행하세요.
-- ============================================================


-- ─────────────────────────────────────────
-- 1. posts 테이블
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS posts (
  id         uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  title      text        NOT NULL,
  content    text        NOT NULL,
  image_url  text,
  created_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE  posts             IS '픽로그 게시글';
COMMENT ON COLUMN posts.id          IS '게시글 고유 ID (UUID)';
COMMENT ON COLUMN posts.title       IS '게시글 제목';
COMMENT ON COLUMN posts.content     IS '게시글 본문';
COMMENT ON COLUMN posts.image_url   IS '첨부 이미지 URL (선택)';
COMMENT ON COLUMN posts.created_at  IS '작성일시';


-- ─────────────────────────────────────────
-- 2. 인덱스 (최신순 조회 최적화)
-- ─────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_posts_created_at
  ON posts (created_at DESC);


-- ─────────────────────────────────────────
-- 3. Row Level Security (RLS)
-- ─────────────────────────────────────────
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- 누구나 읽기 허용
CREATE POLICY "read_all"
  ON posts
  FOR SELECT
  USING (true);

-- 누구나 작성 허용 (로그인 불필요)
CREATE POLICY "insert_all"
  ON posts
  FOR INSERT
  WITH CHECK (true);


-- ─────────────────────────────────────────
-- 4. Storage 버킷 — post-images
--    Supabase 대시보드 > Storage > New bucket 에서
--    직접 생성하거나, 아래 함수를 실행하세요.
-- ─────────────────────────────────────────
INSERT INTO storage.buckets (id, name, public)
VALUES ('post-images', 'post-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: 누구나 업로드 허용
CREATE POLICY "storage_insert_all"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'post-images');

-- Storage RLS: 누구나 읽기 허용
CREATE POLICY "storage_select_all"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'post-images');
