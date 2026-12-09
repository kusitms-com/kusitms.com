import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ARCHIVE_CARDINAL } from "@/constants/archive";

export const metadata: Metadata = {
  title: "KUSITMS | ARCHIVE",
  description: "큐시즘에서 진행한 다양한 프로젝트들을 한눈에 확인해보세요.",
  keywords: ["큐시즘", "KUSITMS", "프로젝트", "밋업", `${ARCHIVE_CARDINAL}기`, "대학생 IT 학회"],
  openGraph: {
    title: `KUSITMS ${ARCHIVE_CARDINAL}기 밋업 프로젝트`,
    description: "큐시즘에서 진행한 다양한 프로젝트들을 한눈에 확인해보세요.",
    url: "https://www.kusitms.com/projects/meetup",
    siteName: "KUSITMS",
    images: [
      {
        url: "https://www.kusitms.com/og/kusitms-og-34th.png",
        alt: "KUSITMS 프로젝트 목록",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `KUSITMS ${ARCHIVE_CARDINAL}기 밋업 프로젝트`,
    description: "큐시즘에서 진행한 다양한 프로젝트들을 한눈에 확인해보세요.",
    images: [
      {
        url: "https://www.kusitms.com/og/kusitms-og-34th.png",
        alt: "KUSITMS 프로젝트 목록",
      },
    ],
  },
};

export default async function RecruitLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <>{children}</>;
}
