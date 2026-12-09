import Image from "next/image";
import IntroductionMessage from "@/components/main/IntroductionMessage";
import type { IntroductionActivity } from "@/service/introductions";
import TimelineContainer from "./interaction/TimelineContainer";
import TimelineHeader from "./interaction/TimelineHeader";
import TimelineItem from "./interaction/TimelineItem";

// 활동 타임라인은 어드민 "큐시즘 활동 소개"(activities)를 저장된 순서 그대로 그린다.
// activities가 null이면 API 오류이므로 message를 대신 보여 준다
export default function ArchiveContainerPage({
  activities,
  message,
}: {
  activities: readonly IntroductionActivity[] | null;
  message: string;
}) {
  return (
    <main className="mx-auto desktop:max-w-[1024px] desktop:pb-0 pb-40 max-w-[320px]">
      <TimelineHeader />
      {activities && activities.length > 0 ? (
        <TimelineContainer>
          {activities.map((item, index) => (
            <TimelineItem key={item.id ?? index} isLeft={index % 2 === 0}>
              <p className="desktop:text-body-1 text-body-5 font-bold mb-[10px] text-gray-700">
                {item.name}
              </p>
              <p className="text-gray-500 text-body-8 desktop:mb-9 mb-8">{item.description}</p>
              {/* 어드민에서 사진을 넣지 않은 활동은 글만 보여 준다 */}
              {item.image_url1 && (
                <Image
                  src={item.image_url1}
                  alt={item.name}
                  priority={index < 2}
                  width={368}
                  height={245}
                  sizes="(min-width: 1024px) 368px, 288px"
                  className={
                    "desktop:rounded-[16px] rounded-[12px] w-[288px] h-[192px] desktop:min-w-[368px] desktop:min-h-[245px] object-cover object-center"
                  }
                />
              )}
            </TimelineItem>
          ))}
        </TimelineContainer>
      ) : (
        <IntroductionMessage message={activities ? "소개 정보를 준비 중이에요" : message} />
      )}
    </main>
  );
}
