import "./index.css";
import { ArrowRight, ArrowUpRight, Circle } from "lucide-react";
import { Link } from "react-scroll";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
function App() {
  const links = [
    "forge",
    "mission",
    "numbers",
    "process",
    "portfolio",
    "apply",
  ];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="bg-[#F1F1F1] pt-3 w-full min-h-screen">
      {!isMenuOpen ? (
        <header className="w-full px-4 md:px-10 py-3 flex items-center justify-between relative z-50">
          <p className="font-semibold mt-1">Mission</p>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-3 shadow-sm rounded-3xl p-1 px-2 bg-white fixed top-3 left-1/2 -translate-x-1/2 z-30">
            {links.map((l) => (
              <Link
                key={l}
                to={l}
                smooth={true}
                duration={500}
                className="cursor-pointer font-semibold text-gray-500 hover:text-black"
              >
                {l}
              </Link>
            ))}

            <p className="bg-black text-white rounded-3xl py-1 px-3 flex gap-1 justify-center items-center cursor-pointer">
              Pitch
              <ArrowUpRight size={13} />
            </p>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </header>
      ) : (
        /* Mobile Navigation */
        <header className="md:hidden w-full p-4 backdrop-blur-lg sticky top-0 z-50 shadow">
          <div className="flex justify-between items-center">
            <p className="font-semibold">Mission</p>

            <button onClick={() => setIsMenuOpen(false)}>
              <X size={28} />
            </button>
          </div>

          <nav className="flex flex-col gap-5 pt-8 pb-4 px-2">
            {links.map((l) => (
              <Link
                key={l}
                to={l}
                smooth={true}
                duration={500}
                onClick={() => setIsMenuOpen(false)}
                className="cursor-pointer font-semibold text-gray-600 hover:text-black"
              >
                {l}
              </Link>
            ))}

            <p className="bg-black text-white rounded-3xl py-2 px-3 flex gap-1 justify-center items-center cursor-pointer w-fit">
              Pitch
              <ArrowUpRight size={13} />
            </p>
          </nav>
        </header>
      )}

      <div
        id="forge"
        className={`flex flex-col-reverse md:flex-row w-full justify-between relative min-h-screen px-10 ${isMenuOpen ? " -mt-90" : ""}`}
      >
        <div className="md:w-50 md:h-100 bg-[#F3FF1B] p-5 flex flex-col gap-4 text-sm md:mb-5 mb-30 md:self-end self-start md:mt-0 mt-10 z-20">
          <h4 className="font-bold text-2xl">forge</h4>
          <p>
            We invest capital, design and engineering muscle into pre-seed teams
            worth backing.
          </p>
          <p className="font-bold">
            From idea to first 1,000 users in under 90 days.
          </p>
          <p className="flex items-center gap-1 mt-auto">
            Details <ArrowRight size={15} />
          </p>
        </div>

        <div className="md:w-1/3 md:text-end flex flex-col md:items-end md:-mt-5 z-20 mt-10">
          <div className="flex flex-col-reverse md:flex-col gap-5 md:items-end">
            <p className="md:w-1/3 w-1/2 md:text-xs">
              We partner with founders from day one - from first sketch to first
              million users.
            </p>
            <h1 className="md:text-8xl text-5xl font-bold md:-mt-7 mt-5">
              Forging bold startups that scale
            </h1>
          </div>

          <button className="text-sm mt-3 flex gap-2 items-center">
            <ArrowRight className="bg-black text-white rounded-full p-3 w-10 h-10" />
            Pitch your idea
          </button>
          <p className="md:w-1/3 md:text-sm md:mt-0 mt-5">
            Startup Studio & Pre-seed Fund
          </p>
        </div>

        <h1 className="text-[275px] font-extrabold absolute -bottom-5 left-40 z-10 text-gray-300/40 md:flex hidden">
          forge
        </h1>
      </div>

      <div
        id="numbers"
        className="min-h-screen w-full flex flex-col gap-5 p-10"
      >
        <div className="flex justify-between text-sm">
          <p>01 - By the Numbers</p>
          <p>Snapshot - May 2026</p>
        </div>
        <h2 className="md:w-1/2 text-6xl font-bold">
          What we built in year one.
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          <div>
            <hr />
            <h1 className="text-7xl font-bold">47</h1>
            <p className="font-semibold text-sm">Companies funded</p>
            <p className="text-xs text-gray-700">since launch in 2024</p>
            <p className="text-sm font-semibold mt-5 uppercase">Capital</p>
            <p className="text-xs text-gray-700">
              Initial checks fron $150k to $750k. <br />
              Follow-on reserved for teams with proof. <br /> We fund product,
              distribution and hiring. <br />
              Terms stay founder-friendly from day one.
            </p>
          </div>
          <div>
            <hr />
            <h1 className="text-7xl font-bold">$14M</h1>
            <p className="font-semibold text-sm">Portfolio ARR</p>
            <p className="text-xs text-gray-700">active across 18 companies</p>
            <p className="text-sm font-semibold mt-5 uppercase">Build Team</p>
            <p className="text-xs text-gray-700">
              Product strategy, brand and UX in one pod.
              <br />
              Full stack engineering ships the first version.
              <br />
              Analytics are wired before launch. <br />
              Every sprint ends with a usable artifact.
            </p>
            <p className="text-sm font-semibold mt-5">01 Validate</p>
            <p className="text-xs text-gray-700">
              Customer calls, ICP map, landing page and first demand signal
              <br />
              Offer wedge, pricing signal and founder narrative
              <br />
              Proof points are captured before building.
            </p>
          </div>
          <div>
            <hr />
            <h1 className="text-7xl font-bold">90</h1>
            <p className="font-semibold text-sm">Days to first users</p>
            <p className="text-xs text-gray-700">median from kickoff</p>
            <p className="text-sm font-semibold mt-5 uppercase">Distribution</p>
            <p className="text-xs text-gray-700">
              Founder-lec sales starts before the MVP. <br />
              Waitlists and partner channels are tested early. <br /> We fund
              product, Paid pilots validate urgency and pricing. <br />
              Launch plans focus on repeatable demand.
            </p>
            <p className="text-sm font-semibold mt-5">02 Build</p>
            <p className="text-xs text-gray-700">
              Prototype, MVP, analytics onboarding and pricing test.
              <br />
              Product, brand and growth ship in one sprint loop.
              <br />
              Usage data shapes the next build cycle.
            </p>
          </div>
          <div>
            <hr />
            <h1 className="text-7xl font-bold">8x</h1>
            <p className="font-semibold text-sm">Valuation lift</p>
            <p className="text-xs text-gray-700">at next round [avg.]</p>
            <p className="text-sm font-semibold mt-5 uppercase">Follow-on</p>
            <p className="text-xs text-gray-700">
              We shape the investor narrative with data. <br />
              Data rooms and metrics models stay current. <br /> We fund
              product, Warm intros begin once retention is visible. <br />
              Seed prep starts before the round opens .
            </p>
            <p className="text-sm font-semibold mt-5">03 Launch</p>
            <p className="text-xs text-gray-700">
              First pilots, owned channels and founder-led sales motion.
              <br />
              Retention, activation and pipeline are reviewed weekly.
              <br />
              Seed materials are built from live evidence.
            </p>
          </div>
        </div>
      </div>

      <div
        id="process"
        className="min-h-screen w-full flex flex-col gap-5 p-10"
      >
        <div className="flex justify-between text-sm">
          <p>02 - Process</p>
          <p className="flex items-center">
            Cycle: 0 <ArrowRight strokeWidth={1} size={15} /> 1 in 90 days
          </p>
        </div>
        <div className="flex flex-col md:flex-row w-full justify-between gap-30">
          <h1 className="md:w-2/5 md:text-8xl text-6xl font-bold">
            How we forge.
          </h1>
          <div className="flex flex-col">
            <div className="border-t grid grid-cols-10 items-center py-3">
              <p className="font-semibold">01</p>
              <p className="font-bold text-xl col-start-2 col-span-2">
                Discover
              </p>
              <p className=" text-sm text-gray-700 col-span-4 col-start-5 md:col-start-4">
                We sit with founders. Define the wedge, find the first 100 users
                worth chasing.
              </p>
              <ArrowUpRight
                size={30}
                className="col-start-10 justify-self-end"
              />
            </div>
            <div className="border-t grid grid-cols-10 items-center py-3">
              <p className="font-semibold">02</p>
              <p className="font-bold text-xl col-start-2 col-span-2">Build</p>
              <p className=" text-sm text-gray-700 col-span-4 col-start-5 md:col-start-4">
                Design + engineering muscle. Prototype to MVP in 4 weeks, not 4
                months.
              </p>
              <ArrowUpRight
                size={30}
                className="col-start-10 justify-self-end"
              />
            </div>
            <div className="border-t grid grid-cols-10 items-center py-3">
              <p className="font-semibold">03</p>
              <p className="font-bold text-xl col-start-2 col-span-2">Launch</p>
              <p className=" text-sm text-gray-700 col-span-4 col-start-5 md:col-start-4">
                Go-to-market scaffolding. First 1,000 users in 6 weeks via owned
                channels.
              </p>
              <ArrowUpRight
                size={30}
                className="col-start-10 justify-self-end"
              />
            </div>
            <div className="border-t grid grid-cols-10 items-center py-3">
              <p className="font-semibold">04</p>
              <p className="font-bold text-xl col-start-2 col-span-2">Scale</p>
              <p className=" text-sm text-gray-700 col-span-4 col-start-5 md:col-start-4">
                Hands-on growth. Open the door to seed once the wedge is proven.
              </p>
              <ArrowUpRight
                size={30}
                className="col-start-10 justify-self-end"
              />
            </div>

            <div className="bg-[#F3FF1B] flex flex-col md:flex-row h-50 md:items-end p-8 justify-between mt-5">
              <p className="md:text-5xl md:mb-0 mb-2 text-2xl font-bold flex items-center">
                0 <ArrowRight strokeWidth={4} /> 1{" "}
                <span className="text-sm self-end">90 days</span>
              </p>

              <div className="flex justify-between md:gap-10">
                <div>
                  <p className="text-xs">01</p>
                  <p className="md:text-xl font-bold">Validate</p>
                </div>
                <div>
                  <p className="text-xs">02</p>
                  <p className="md:text-xl font-bold">Build</p>
                </div>
                <div>
                  <p className="text-xs">03</p>
                  <p className="md:text-xl font-bold">Launch</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        id="portfolio"
        className="min-h-screen w-full flex flex-col gap-5 p-10"
      >
        <div className="flex justify-between text-sm">
          <p>03 - Portfolio</p>
          <p className="flex items-center gap-1">
            View all 18 <ArrowRight size={15} strokeWidth={2} />
          </p>
        </div>
        <h1 className="md:text-7xl text-6xl font-bold">
          Backed <br /> by forge
        </h1>
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <div className="bg-black text-white p-5 relative">
              <div className="flex justify-between">
                <p className="text-[10px]">Seed</p>
                <h1 className="font-extrabold text-[250px] -mt-34 -ml-10">A</h1>

                <p className="text -ml-10">+340% YoY</p>
              </div>
              <div className="-mt-16">
                <p className="font-bold text-2xl">Atlas</p>
                <p className="text-xs">DevTools</p>
              </div>
            </div>
            <p className="uppercase font-semibold mt-10 mb-2">Atlas</p>
            <p className="text-xs">
              Developer observability suite for infra teams. <br />
              Forge rebuilt activation and trial onboarding. <br />
              Team sales motion moved into product. <br />
              Growth now compounds through usage loops.
            </p>
          </div>

          <div>
            <div className="bg-[#F3FF1B] p-5 relative">
              <div className="flex justify-between">
                <p className="text-[10px] bg-[#F3FF1B] rounded-full z-10 h-fit py-1 px-2">
                  Pre-seed
                </p>
                <h1 className="font-extrabold text-[250px] -mt-34 -ml-25">N</h1>

                <p className="text -ml-10">12k devs</p>
              </div>
              <div className="-mt-16">
                <p className="font-bold text-2xl">Nimbus</p>
                <p className="text-xs">All Infra</p>
              </div>
            </div>
            <p className="uppercase font-semibold mt-10 mb-2">Nimbus</p>
            <p className="text-xs">
              AI infrastructure for internal tools. <br />
              Template-led growth brought in 12k developers. <br />
              Forge helped package examples and docs. <br />
              Community usage became the sales engine.
            </p>
          </div>

          <div>
            <div className="bg-black text-white p-5 relative">
              <div className="flex justify-between">
                <p className="text-[10px] bg-black rounded-full z-10 h-fit py-1 px-2">
                  Seed
                </p>
                <h1 className="font-extrabold text-[250px] -mt-34 -ml-25">R</h1>

                <p className="text -ml-10">$2.1M ARR</p>
              </div>
              <div className="-mt-16">
                <p className="font-bold text-2xl">Reach</p>
                <p className="text-xs">Sales Ops</p>
              </div>
            </div>
            <p className="uppercase font-semibold mt-10 mb-2">Reach</p>
            <p className="text-xs">
              Sales operations workspace for revenue teams. <br />
              Moved from pilots to a repeatable contract path. <br />
              Forge tightened onboarding and pricing. <br />
              The business reached $2.1M ARR run rate.
            </p>
          </div>

          <div>
            <div className="bg-black text-white p-5 relative">
              <div className="flex justify-between">
                <p className="text-[10px] bg-black rounded-full z-10 h-fit py-1 px-2">
                  Pre-seed
                </p>
                <h1 className="font-extrabold text-[250px] -mt-34 -ml-25">K</h1>

                <p className="text -ml-10">84 pilots</p>
              </div>
              <div className="-mt-16">
                <p className="font-bold text-2xl">Kite</p>
                <p className="text-xs">Climate</p>
              </div>
            </div>
            <p className="uppercase font-semibold mt-10 mb-2">Kite</p>
            <p className="text-xs">
              Climate procurement workflow for operators. <br />
              Enterprise pilots became a qualification engine. <br />
              Forge shaped the workflow and buyer story. <br />
              Pipeline quality improved before seed.
            </p>
          </div>
        </div>
      </div>

      <div
        id="apply"
        className="bg-[#0F0F0F] text-white min-h-screen flex flex-col gap-5 p-10 relative"
      >
        <div className="flex justify-between text-sm">
          <p>04 - Apply</p>
          <p className="flex items-center gap-1">
            <Circle className="fill-[#F3FF1B] text-[#F3FF1B]" size={8} />
            Open for Pre-seed - Q3 2026
          </p>
        </div>
        <h1 className="md:text-7xl text-6xl font-bold">
          Ready <br /> by forge
        </h1>
        <div className="flex items-center md:w-3/5 md:gap-20 gap-5">
          <p className="flex items-center text-xs">
            If youre 0 -&gt; 1 with conviction, we want to hear from you. We
            answer every pitch within 48 hours.
          </p>
          <button className="flex items-center gap-3 z-20 bg-[#F3FF1B] text-[#0F0F0F] font-semibold px-3 py-2 rounded-full text-sm text-nowrap">
            Send us your pitch <ArrowRight size={15} />
          </button>
        </div>
        <div className="flex md:flex-row items-start flex-col gap-3">
          <p className="flex items-center gap-1 text-xs border py-1 px-2 rounded-full">
            <Circle className="fill-[#F3FF1B] text-[#F3FF1B]" size={8} />
            pitch@forge.studio
          </p>
          <p className="flex items-center gap-1 text-xs border py-1 px-2 rounded-full">
            <Circle className="fill-[#F3FF1B] text-[#F3FF1B]" size={8} />
            Office hours - Tue
          </p>
          <p className="flex items-center gap-1 text-xs border py-1 px-2 rounded-full">
            <Circle className="fill-[#F3FF1B] text-[#F3FF1B]" size={8} />
            Apply form
          </p>
        </div>
        <h1 className="text-[200px] font-extrabold absolute top-16 right-0 z-10 text-gray-300/10">
          forge
        </h1>
        <div className="self-end gap-5 grid grid-cols-2 md:-mt-20">
          <div>
            <p className="text-sm font-semibold mt-5 uppercase">We look for</p>
            <p className="text-xs text-gray-400">
              Technical founders with unusual spped.
              <br />
              Urgent markets and clear buyer pain.
              <br />
              A wedge that can be tested in weeks. <br />
              Evidence beats polished storytelling.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold mt-5 uppercase">Decision path</p>
            <p className="text-xs text-gray-400">
              First response within 48 hours.
              <br />
              Partner call, product review and dilligence.
              <br />
              Founder references when needed. <br />
              Decision target is two weeks.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold mt-5 uppercase">Send with pitch</p>
            <p className="text-xs text-gray-400">
              Deck or memo with the core thesis.
              <br />
              Product demo if anything is live.
              <br />
              Current metrics, gap table and runway. <br />
              Be clear about what you need next.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold mt-5 uppercase">After yes</p>
            <p className="text-xs text-gray-400">
              Capital arrives with embeded builders.
              <br />
              Weekly operating cadence starts immediately.
              <br />
              We help with product, growth and hiring. <br />
              Seed readiness is tracked from day one.
            </p>
          </div>
        </div>
      </div>

      <footer className="bg-[#0F0F0F] border-t md:border-t-0 text-white px-10 py-5 flex flex-col gap-5">
        <hr className="md:flex hidden" />
        <div className="flex flex-col md:flex-row justify-between">
          <div className="flex gap-5 items-center mb-5 md:mb-0">
            <h6 className="text-xl font-bold">forge</h6>
            <span className="text-sm text-gray-400">//</span>
            <p className="text-sm text-gray-400">Est. 2024</p>
            <span className="text-sm text-gray-400">//</span>
            <p className="text-sm text-gray-400">
              Startup Studio & Pre-seed Fund
            </p>
          </div>
          <div className="text-sm md:flex grid grid-cols-2 gap-5 md:items-center">
            <Link
              to="numbers"
              smooth={true}
              duration={500}
              className="font-semibold cursor-pointer hover:underline"
            >
              Numbers
            </Link>
            <Link
              to="process"
              smooth={true}
              duration={500}
              className="font-semibold cursor-pointer hover:underline"
            >
              Process
            </Link>
            <Link
              to="portfolio"
              smooth={true}
              duration={500}
              className="font-semibold cursor-pointer hover:underline"
            >
              Portfolio
            </Link>
            <Link
              to="apply"
              smooth={true}
              duration={500}
              className="font-semibold cursor-pointer hover:underline"
            >
              Apply
            </Link>
            <p className="flex gap-1 items-center font-semibold">
              Twitter
              <ArrowUpRight size={15} />
            </p>
            <p className="flex gap-1 items-center font-semibold">
              LinkedIn
              <ArrowUpRight size={15} />
            </p>
          </div>
        </div>
        <div className="flex justify-between">
          <p className="text-sm text-gray-400">
            2026 forge studio. All rights reserved.{" "}
          </p>
          <p className="text-sm text-gray-400 text-end">
            Berlin. Lisbon. Remote
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
