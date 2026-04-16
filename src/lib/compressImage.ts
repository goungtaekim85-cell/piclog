/**
 * 브라우저 Canvas API를 이용한 이미지 자동 압축
 * - 최대 해상도: 1920px (장축 기준)
 * - 출력 포맷: image/jpeg, quality 0.85
 * - 목표 용량: 1MB 이하 (초과 시 quality를 단계적으로 낮춤)
 */
export async function compressImage(file: File): Promise<File> {
  const MAX_DIMENSION = 1920;
  const TARGET_SIZE = 1 * 1024 * 1024; // 1MB

  return new Promise((resolve, reject) => {
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      const { naturalWidth: w, naturalHeight: h } = img;

      // 최대 해상도 계산
      let targetW = w;
      let targetH = h;
      if (w > MAX_DIMENSION || h > MAX_DIMENSION) {
        const ratio = Math.min(MAX_DIMENSION / w, MAX_DIMENSION / h);
        targetW = Math.round(w * ratio);
        targetH = Math.round(h * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas를 사용할 수 없는 환경이에요."));
        return;
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);

      // quality를 단계적으로 낮춰서 목표 용량 이하로 만들기
      const tryCompress = (quality: number) => {
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("이미지 변환에 실패했어요."));
              return;
            }

            if (blob.size <= TARGET_SIZE || quality <= 0.4) {
              const compressed = new File([blob], `compressed-${Date.now()}.jpg`, {
                type: "image/jpeg",
              });
              resolve(compressed);
            } else {
              tryCompress(quality - 0.1);
            }
          },
          "image/jpeg",
          quality
        );
      };

      tryCompress(0.85);
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("이미지를 불러올 수 없어요."));
    };

    img.src = objectUrl;
  });
}
