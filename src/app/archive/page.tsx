import ArchiveContainerPage from "@/components/archive/ArchiveContainer";
import Banner from "@/components/archive/Banner";
import MeetupProjectCarousel from "@/components/main/MeetupProjectCarousel";
import { ARCHIVE_CARDINAL } from "@/constants/archive";
import {
  getIntroductions,
  type IntroductionActivity,
  IntroductionHttpError,
} from "@/service/introductions";
import { getMeetupProjects } from "@/service/projects";
import type { MeetupItem } from "@/service/projects/getMeetupProjects";

// 어드민에서 바꾼 활동 소개가 바로 보이도록 요청마다 새로 그린다(빌드 시 정적 생성 시도 안 함)
export const dynamic = "force-dynamic";

// 메인(src/app/page.tsx)과 같은 오류 처리: 소개 정보가 없거나 실패해도 배너·밋업 캐러셀은 그린다
async function loadActivities(): Promise<{
  activities: readonly IntroductionActivity[] | null;
  message: string;
}> {
  try {
    return { activities: (await getIntroductions()).data.activities, message: "" };
  } catch (error) {
    console.error("Failed to fetch introductions:", error);
    const message =
      error instanceof IntroductionHttpError && error.status === 404
        ? "소개 정보를 준비 중이에요"
        : "정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요";
    return { activities: null, message };
  }
}

async function ArchivePage() {
  const activitiesPromise = loadActivities();
  const response = await getMeetupProjects(String(ARCHIVE_CARDINAL), "");
  const meetupProjects: MeetupItem[] = response.data?.meetup_list || [];
  const { activities, message } = await activitiesPromise;
  return (
    <main className="desktop:pt-[72px] mx-auto bg-gradient-1 overflow-x-hidden">
      <Banner />
      <MeetupProjectCarousel projects={meetupProjects} archiveMode={true} />
      <ArchiveContainerPage activities={activities} message={message} />
    </main>
  );
}
export default ArchivePage;
