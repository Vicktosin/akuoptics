import { Screen } from './ui';

/** The diary in week view (portrait crop on phones), used at the top of several pages. */
export function DiaryHeroShot() {
  return (
    <Screen
      priority
      className="mx-auto mt-14 max-w-[1180px] md:mt-20"
      src="/aku/diary-2400.jpg"
      width={2400}
      height={1500}
      mobileSrc={{ src: '/aku/diary-mobile.jpg', width: 820, height: 1170 }}
      alt="The Aku Optics diary in week view, with appointments colour-coded by status"
    />
  );
}

/** Smaller diary screenshot with the prototype's caption. */
export function DiaryShot() {
  return <Screen src="/aku/diary-1200.jpg" width={1200} height={750} alt="The Aku Optics diary in week view" caption="The diary in the Aku demo practice." />;
}

/** Clinical records list; the prototype shows it on wider screens only. */
export function ClinicalShot() {
  return (
    <Screen
      className="hidden md:block"
      src="/aku/clinical.jpg"
      width={1280}
      height={860}
      alt="The clinical records list in Aku Optics, showing eye test records with their status and date"
      caption="The clinical records list in the Aku demo practice."
    />
  );
}
