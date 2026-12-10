"use client";
import Image from "next/image";
import { useBreakpoint } from "@/hooks";

const ARCHIVE_BANNER_SRC = "/projects/archive/KusitmsExhibitionBanner34.webp";

export default function Banner() {
  const { isDesktop } = useBreakpoint();

  if (isDesktop === null)
    return (
      <div className="w-full h-[297px] desktop:h-auto desktop:aspect-[3840/800] desktop:max-h-[400px] bg-gray-100" />
    );

  return (
    <>
      {/* 데스크톱 배너 */}
      {isDesktop && (
        <section className="w-full relative overflow-hidden">
          {/* 34기 배너(3840×800)는 양 끝에 문구가 있어, 높이를 고정하면 1920px보다 좁은 화면에서 좌우가 잘린다.
              이미지 비율대로 높이를 잡고, 1920px 이상에서는 400px로 맞춘다 */}
          <div className="w-full mx-auto relative aspect-[3840/800] max-h-[400px]">
            <div className="relative h-full w-full">
              <Image
                src={ARCHIVE_BANNER_SRC}
                alt={"KUSITMS exhibition banner"}
                priority
                fill
                sizes="(max-width: 1200px) 1200px, 3840px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </section>
      )}
      {/* 모바일 배너 */}
      {!isDesktop && (
        <section className="w-full relative overflow-hidden">
          <div className="w-full mx-auto relative h-[297px]">
            <div className="h-[297px] w-full relative">
              <Image
                src={ARCHIVE_BANNER_SRC}
                alt={"KUSITMS exhibition banner"}
                priority
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
