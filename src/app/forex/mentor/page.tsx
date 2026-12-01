import { Suspense } from "react";
import ForexZavihki from "../components/ForexZavihki";
import MentorKlepet from "./MentorKlepet";

export const metadata = { title: "Forex mentor – DDTips" };

export default function MentorPage() {
  return (
    <div className="min-h-screen bg-[#0E0F11] pt-14 text-[#E8EAEC]">
      <Suspense><ForexZavihki /></Suspense>
      <div className="max-w-[900px] mx-auto px-4 md:px-8 pb-10 pt-6">
        <h1 className="text-[20px] font-bold">Mentor</h1>
        <p className="text-[12px] text-[#6B7380] mt-1 mb-5">Vprašaj karkoli o trgu, novici, ideji ali snovi. Mentor pozna današnji bias, ideje, koledar in pregled trga ekipe ter lekcije tečaja. Ne računa lotov in ne daje ukazov – razlaga.</p>
        <Suspense><MentorKlepet /></Suspense>
      </div>
    </div>
  );
}
