// 아카이브·메인에 보여 줄 직전 기수. 기수 막바지(밋업데이 이후)에 다음 기수로 올리고
// 아카이브 상단 배너(public/projects/archive/KusitmsExhibitionBanner34.webp)도 함께 교체한다
export const ARCHIVE_CARDINAL = 34;

// 영어 서수 접미사: 1st, 2nd, 3rd, 4th … 11th, 12th, 13th … 21st
export function ordinal(n: number) {
  const lastTwo = n % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
}
