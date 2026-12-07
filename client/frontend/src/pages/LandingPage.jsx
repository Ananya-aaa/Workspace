import { ArrowRight, Dot } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {

  const navigate = useNavigate();

  return (
      <main className="min-h-screen bg-[#e9e5dc] px-4 py-8 md:px-12">
      <div className="newspaper mx-auto max-w-6xl border  border-[#aaa397] bg-[f5f1e8] p-6 shadow-xl md:p-10">
        <header className="border-b-4 border-double border-[#25231f] pb-5 text-center">
          <p className="text-sm uppercase flex justify-center items-center tracking-[0.3rem]">Established 2026 <Dot/> For the industrious few</p>
          <h1 className="headline my-4 text-5xl font-extrabold tracking-tight md:text-8xl">The WorkSpace Gazette</h1>
          <div className="flex justify-between border-y border-[#252531f] py-2 text-[10px] uppercase tracking-widest md:text-xs">
            <span className="flex justify-center ">Vol. I · No. 001</span>
            <span>Independent Productivity Journal</span>
            <span>Today's Edition</span>
          </div>
        </header>
        <section className="py-12 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em]">A most distinguished announcement</p>
          <h2 className="headline mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-7xl">Order in the office. <br /> Progress in the world.</h2>
          <div className="mx-auto my-6 h-px bg-[#25231f]">
            <p className="mx-auto max-w-xl text-sm leading-8 text-[#625e56] md:text-base">A proper place for projects, people and important matters.
              Keep your affairs in order and your ambitions in motion.
            </p>
          </div>
        </section>
        <footer className="border-t border-[#25231f] pt-4 text-center text-[10px] uppercase tracking-[0.25em]">All affairs conducted with considerable efficiency.</footer>
      </div>
      <div className="flex justify-center">
        <button onClick={() => navigate('/dashboard')} className="mt-9 border border-[#25231f] bg-[#25231f] px-8 py-4 text-xs uppercase tracking-[0.2em] text-[#f5f1e8] transition hover:bg-[#514a40] flex items-center gap-1">
              Enter the Gazette <ArrowRight/>
        </button>
      </div>
    </main>
  )
}

export default LandingPage