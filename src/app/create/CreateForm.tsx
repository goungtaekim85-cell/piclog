"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { compressImage } from "@/lib/compressImage";
import Toast from "@/components/Toast";

export default function CreateForm() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (title || content || imageFile) setIsDirty(true);
  }, [title, content, imageFile]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty && !isSubmitting) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty, isSubmitting]);

  const handleImageChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setToast({ message: "이미지 파일만 첨부할 수 있어요.", type: "error" });
      return;
    }

    if (file.size > 30 * 1024 * 1024) {
      setToast({ message: "30MB 이하의 이미지만 첨부할 수 있어요.", type: "error" });
      return;
    }

    setIsCompressing(true);
    setOriginalSize(file.size);

    try {
      const compressed = await compressImage(file);
      setCompressedSize(compressed.size);
      setImageFile(compressed);

      // 미리보기는 압축된 파일로 표시
      const url = URL.createObjectURL(compressed);
      setImagePreview(url);
    } catch {
      setToast({ message: "이미지 처리 중 오류가 발생했어요.", type: "error" });
    } finally {
      setIsCompressing(false);
    }
  }, []);

  const removeImage = useCallback(() => {
    setImageFile(null);
    setOriginalSize(0);
    setCompressedSize(0);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [imagePreview]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      setToast({ message: "제목을 입력해주세요.", type: "error" });
      titleRef.current?.focus();
      return;
    }
    if (!trimmedContent) {
      setToast({ message: "본문을 입력해주세요.", type: "error" });
      return;
    }

    setIsSubmitting(true);

    try {
      let imageUrl: string | null = null;

      if (imageFile) {
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`;

        const { error: uploadError } = await supabase.storage
          .from("post-images")
          .upload(fileName, imageFile, { cacheControl: "3600", upsert: false });

        if (uploadError) throw new Error("이미지 업로드에 실패했어요: " + uploadError.message);

        const { data: { publicUrl } } = supabase.storage
          .from("post-images")
          .getPublicUrl(fileName);

        imageUrl = publicUrl;
      }

      const { error: insertError } = await supabase.from("posts").insert({
        title: trimmedTitle,
        content: trimmedContent,
        image_url: imageUrl,
      });

      if (insertError) throw new Error("게시글 등록에 실패했어요: " + insertError.message);

      setIsDirty(false);
      setToast({ message: "게시글이 등록되었어요!", type: "success" });
      setTimeout(() => { router.push("/"); router.refresh(); }, 1000);
    } catch (err) {
      const message = err instanceof Error ? err.message : "오류가 발생했어요. 다시 시도해주세요.";
      setToast({ message, type: "error" });
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      const confirmed = window.confirm("작성 중인 내용이 있어요. 정말 나가시겠어요?");
      if (!confirmed) return;
    }
    router.push("/");
  };

  const formatSize = (bytes: number) => {
    if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
    return `${Math.round(bytes / 1024)}KB`;
  };

  const savedPercent =
    originalSize > 0 && compressedSize > 0
      ? Math.round((1 - compressedSize / originalSize) * 100)
      : 0;

  return (
    <>
      <form onSubmit={handleSubmit} noValidate aria-label="새 로그 작성 폼" className="space-y-8">
        {/* 제목 */}
        <div className="space-y-2">
          <label htmlFor="title" className="text-sm font-semibold text-primary ml-1 block">
            제목 <span aria-label="필수 입력">*</span>
          </label>
          <input
            ref={titleRef}
            id="title"
            type="text"
            name="title"
            required
            autoComplete="off"
            spellCheck={false}
            maxLength={100}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="무엇을 기록할까요?…"
            className="w-full bg-surface-container-high rounded-xl px-5 py-4 text-on-surface placeholder:text-on-surface-variant/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors text-lg font-headline font-semibold border-0"
            aria-required="true"
          />
        </div>

        {/* 본문 */}
        <div className="space-y-2">
          <label htmlFor="content" className="text-sm font-semibold text-primary ml-1 block">
            본문 <span aria-label="필수 입력">*</span>
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={10}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="오늘의 순간을 문장으로 남겨보세요…"
            className="w-full bg-surface-container-high rounded-xl px-5 py-4 text-on-surface placeholder:text-on-surface-variant/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors leading-relaxed resize-none border-0 font-body"
            aria-required="true"
          />
        </div>

        {/* 이미지 첨부 */}
        <div className="space-y-4">
          <div className="px-1">
            <p className="text-sm font-semibold text-primary" id="image-section-label">
              이미지 첨부
            </p>
            <p className="text-xs text-on-surface-variant mt-0.5">
              선택 사항 · 자동으로 최적화됩니다 (최대 30MB)
            </p>
          </div>

          {/* 압축 중 */}
          {isCompressing && (
            <div className="w-full aspect-video rounded-3xl bg-surface-container-high flex flex-col items-center justify-center gap-3">
              <span
                className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin"
                aria-label="이미지 최적화 중…"
              />
              <p className="text-sm text-on-surface-variant font-medium">이미지 최적화 중…</p>
            </div>
          )}

          {/* 미리보기 */}
          {!isCompressing && imagePreview && (
            <div className="relative rounded-3xl overflow-hidden bg-surface-container-lowest shadow-ambient">
              <div className="aspect-video w-full relative">
                <Image
                  src={imagePreview}
                  alt="첨부 이미지 미리보기"
                  fill
                  className="object-contain"
                  sizes="(max-width: 672px) 100vw, 672px"
                />
              </div>
              {/* 압축 정보 배지 */}
              {savedPercent > 0 && (
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-on-surface/60 backdrop-blur-sm rounded-full px-3 py-1.5">
                  <span className="material-symbols-outlined text-sm text-surface" aria-hidden="true">
                    compress
                  </span>
                  <span className="text-xs text-surface font-medium">
                    {formatSize(originalSize)} → {formatSize(compressedSize)} ({savedPercent}% 절약)
                  </span>
                </div>
              )}
              <button
                type="button"
                onClick={removeImage}
                aria-label="첨부 이미지 제거"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-on-surface/70 text-surface flex items-center justify-center hover:bg-on-surface btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">close</span>
              </button>
            </div>
          )}

          {/* 업로드 버튼 */}
          {!isCompressing && !imagePreview && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-labelledby="image-section-label"
              aria-describedby="image-hint"
              className="w-full aspect-video rounded-3xl border-2 border-dashed border-outline-variant/40 hover:border-primary/50 bg-surface-container-lowest flex flex-col items-center justify-center gap-3 text-on-surface-variant hover:text-primary transition-colors btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-5xl" aria-hidden="true">
                add_a_photo
              </span>
              <span className="text-sm font-medium">사진 추가하기</span>
              <span id="image-hint" className="text-xs opacity-60">JPG, PNG, WEBP 등 지원 · 자동 압축됨</span>
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            aria-hidden="true"
            tabIndex={-1}
            onChange={handleImageChange}
          />
        </div>

        {/* 하단 고정 버튼 */}
        <div className="fixed bottom-0 left-0 w-full glass-header px-6 pb-8 pt-4 z-50">
          <div className="max-w-2xl mx-auto flex gap-4">
            <button
              type="button"
              onClick={handleCancel}
              disabled={isSubmitting}
              className="flex-1 py-4 text-on-tertiary-container bg-tertiary-container rounded-full font-bold text-sm hover:opacity-80 btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary disabled:opacity-50 transition-opacity"
            >
              취소하기
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isCompressing}
              className="flex-[2] py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold text-sm shadow-ambient hover:opacity-90 btn-scale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60 transition-opacity flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" aria-hidden="true" />
                  등록 중…
                </>
              ) : isCompressing ? (
                "이미지 최적화 중…"
              ) : (
                "등록하기"
              )}
            </button>
          </div>
        </div>
      </form>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </>
  );
}
