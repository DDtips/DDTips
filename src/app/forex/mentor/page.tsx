import { Suspense } from "react";
import ForexZavihki from "../components/ForexZavihki";
import MentorKlepet from "./MentorKlepet";

export const metadata = { title: "Forex mentor – DDTips" };

export default function MentorPage() {
  return (
    <div className="min-h-screen fx-bg pt-14 text-[#E8EAEC]">
      <Suspense><ForexZavihki /></Suspense>
      <div className="max-w-[900px] mx-auto px-4 md:px-8 pb-10 pt-8 fx-fade-up">
        <h1 className="text-[26px] md:text-[30px] font-semibold tracking-tight bg-gradient-to-r from-white via-[#F2F3F5] to-[#F5D29B] bg-clip-text text-transparent">Mentor</h1>
        <p className="text-[12.5px] text-[#7A828E] mt-2 mb-6 leading-relaxed">Vprašaj karkoli o trgu, novici, ideji ali snovi. Mentor pozna današnji bias, ideje, koledar in pregled trga ekipe ter lekcije tečaja. Ne računa lotov in ne daje ukazov – razlaga.</p>
        <Suspense><MentorKlepet /></Suspense>
      </div>
    </div>
  );
}
