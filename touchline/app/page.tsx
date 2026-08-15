import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";
import { ArrowRight, Check, ChevronDown } from "@/components/icons";

const steps = [
  {
    n: "01",
    title: "Send us last season",
    body: "Hand over the match footage you already have, however it was filmed. A phone on a tripod is enough. We cut it into possessions and tag every touch, so your season becomes something you can actually search.",
  },
  {
    n: "02",
    title: "Watch the week in one screen",
    body: "Every clip lands next to the numbers behind it. Filter to the left channel in the last twenty minutes, or to every set piece you conceded, and the video is there rather than somewhere on a hard drive.",
  },
  {
    n: "03",
    title: "Take three clips to training",
    body: "Build a playlist, add a line of text to each clip and send it to the group. Players open it on their phones on the bus. No login for them, no software to install.",
  },
];

const planningPoints = [
  "Every touch tagged within a day of the final whistle",
  "Opposition reports built from their last five matches",
  "Minutes, distance and load tracked per player across the season",
  "Clips sent to a player's phone without a login or an app",
];

const plans = [
  {
    name: "Club",
    price: "180",
    note: "For a single squad playing a regular league season.",
    features: [
      "Match tagging inside 24 hours",
      "Clip playlists and team sharing",
      "Season and player dashboards",
      "Email support inside a day",
    ],
  },
  {
    name: "Academy",
    price: "420",
    note: "For clubs running several age groups together.",
    features: [
      "Everything in Club",
      "Unlimited squads and age groups",
      "Opposition and scouting reports",
      "Player development tracking year on year",
      "A named analyst on your account",
    ],
  },
];

const questions = [
  {
    q: "How long does it take to get running?",
    a: "Most clubs have their first tagged match back within a week of sending us footage. The bulk of that is us agreeing what you want tagged, which is worth doing properly rather than quickly.",
  },
  {
    q: "Do we need a proper camera setup?",
    a: "No. A phone on a tripod behind the halfway line covers most of what we tag. If you already run a fixed camera or a drone we will take that feed instead, but nobody needs to buy hardware to start.",
  },
  {
    q: "Can players see their own clips?",
    a: "Yes. You send a playlist as a link and it opens in any browser. Players do not need an account, and you decide whether they see only their own clips or the full match.",
  },
  {
    q: "What happens to our footage if we leave?",
    a: "You export the lot, video and tags together, and we delete our copy within thirty days. The footage was always yours and nothing about it is locked to us.",
  },
];

export default function Home() {
  return (
    <div id="top">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        {/* Hero */}
        <section className="relative isolate flex min-h-[36rem] items-end overflow-hidden bg-deep lg:min-h-[44rem]">
          {/*
            Art direction. A 1.76 panorama in a tall phone viewport keeps only
            about a third of the frame, so narrow screens get a portrait crop
            of the same photograph instead of a slice of the middle.
          */}
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="/images/stadium.jpg"
            />
            <img
              src="/images/stadium-tall.jpg"
              alt="A floodlit stadium filling up before kick off, seen from the upper tier"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
            />
          </picture>
          {/* Flat tint, not a gradient. Keeps the headline legible on the photo. */}
          <div className="absolute inset-0 -z-10 bg-[rgb(28_25_22/0.62)]" />

          <div className="mx-auto w-full max-w-[1200px] px-6 pt-28 pb-12 md:pt-32 lg:px-10 lg:pt-40 lg:pb-14">
            <p className="text-[0.9375rem] text-[#cfc6b8]">
              Match analysis for clubs outside the top flight
            </p>
            <h1 className="mt-5 max-w-[15ch] font-serif text-[2.5rem] leading-[1.06] tracking-[-0.022em] text-shell sm:text-[3.25rem] md:text-[4rem] lg:text-[4.75rem]">
              Your coaches should not spend Sunday scrubbing footage
            </h1>
            <p className="mt-7 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-[#ddd5c9] lg:text-[1.1875rem]">
              Touchline turns the match you already filmed into clips your squad
              can watch on Monday. Built for semi-pro clubs and academies
              working without an analysis department.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#demo"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[3px] bg-clay px-6 py-[14px] text-[1rem] font-medium text-shell transition-colors duration-150 hover:bg-clay-dark sm:w-auto"
              >
                Send us a match
                <ArrowRight className="h-[18px] w-[18px]" />
              </a>
              <a
                href="#how"
                className="inline-flex cursor-pointer items-center justify-center rounded-[3px] border border-[rgb(251_249_245/0.32)] px-6 py-[14px] text-[1rem] font-medium text-shell transition-colors duration-150 hover:border-shell sm:w-auto"
              >
                See how it works
              </a>
            </div>

            <p className="mt-6 text-[0.9375rem] text-[#cfc6b8]">
              We tag your first match free. No card, no call required.
            </p>
          </div>
        </section>

        {/* Numbers, on the dark, carried straight out of the hero */}
        <section className="border-b border-line bg-deep">
          <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-10">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-9 border-t border-deep-line py-12 md:grid-cols-4 lg:py-14">
              {[
                { label: "Clubs using Touchline", value: "610" },
                { label: "Matches tagged weekly", value: "1,400" },
                { label: "Turnaround after full time", value: "24 hours" },
                { label: "Hours saved each week", value: "7 to 10" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col md:items-center md:text-center">
                  <dd className="tnum font-serif text-[2rem] leading-none text-shell lg:text-[2.5rem]">
                    {stat.value}
                  </dd>
                  <dt className="mt-3 max-w-[18ch] text-[0.9375rem] leading-snug text-[#a49b8e] md:mx-auto">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Problem */}
        <section className="border-b border-line bg-shell">
          <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:py-26 lg:px-10 lg:py-32">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <h2 className="max-w-[20ch] font-serif text-[1.875rem] leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.25rem] lg:text-[2.5rem]">
                  The footage exists. Nobody has time to watch it twice
                </h2>
                <p className="mt-8 max-w-[30ch] border-t border-line pt-6 text-[1rem] leading-[1.65] text-ink-55">
                  Ask ten part-time coaches what beat them last season and nine
                  will say the same thing. Not tactics. Tuesday.
                </p>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-ink-70">
                  <p>
                    Someone films the match. It sits on a laptop until Tuesday.
                    By the time an assistant has dragged through ninety minutes
                    looking for the four moments that mattered, the squad has
                    already trained twice and the lesson has gone cold.
                  </p>
                  <p>
                    The tools built for this either assume you employ a full
                    analysis team, or they are a video player with a drawing pen
                    stuck on top. One costs more than your playing budget. The
                    other still leaves a coach scrubbing a timeline at midnight.
                  </p>
                  <p className="text-ink">
                    Touchline is the middle. Cheap enough for a semi-pro club,
                    thorough enough to build an opposition report from.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-b border-line bg-paper">
          <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:py-26 lg:px-10 lg:py-32">
            <div className="max-w-[46ch] md:mx-auto md:text-center">
              <h2 className="font-serif text-[1.875rem] leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.25rem] lg:text-[2.5rem]">
                Three steps to a squad that watches itself
              </h2>
              <p className="mt-5 text-[1.0625rem] leading-[1.65] text-ink-70">
                We do the first one with you, on a call, using your own footage.
                The other two are yours from the start.
              </p>
            </div>

            <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3 lg:mt-16">
              {steps.map((step) => (
                <li key={step.n} className="border-t border-line pt-5">
                  <div className="tnum font-serif text-[1.25rem] tabular-nums text-clay">
                    {step.n}
                  </div>
                  <h3 className="mt-3 text-[1.25rem] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[1rem] leading-[1.65] text-ink-70">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Analysis detail with image */}
        <section id="analysis" className="border-b border-line bg-shell">
          <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:py-26 lg:px-10 lg:py-32">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <figure className="group">
                  <div className="relative aspect-[4/5] w-full photo overflow-hidden rounded-[4px] bg-stone">
                    <Image
                      src="/images/boot-ball.jpg"
                      alt="A player resting a studded boot on top of a match ball in the grass"
                      fill
                      sizes="(min-width: 1024px) 540px, 100vw"
                      className="object-cover object-center media-zoom"
                    />

                    {/*
                      The tag sits on the photograph the way it sits on the clip
                      inside the product. Flat fill, no scrim, no gradient.
                    */}
                    <div className="absolute right-4 bottom-4 left-4 rounded-[3px] bg-[rgb(28_25_22/0.82)] px-4 py-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[0.9375rem] text-shell">
                          Second phase, left channel
                        </span>
                        <span className="tnum shrink-0 text-[0.9375rem] text-[#cfc6b8]">
                          04:12
                        </span>
                      </div>
                      <div className="mt-2.5 flex gap-1" aria-hidden="true">
                        {[18, 42, 12, 9, 19].map((w, i) => (
                          <span
                            key={w}
                            className={`h-[3px] rounded-[2px] ${i === 1 ? "bg-clay" : "bg-[rgb(251_249_245/0.28)]"}`}
                            style={{ width: `${w}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <figcaption className="mt-4 border-t border-line pt-4 text-[0.9375rem] leading-[1.6] text-ink-55">
                    One possession, tagged and clipped. This is the view a coach
                    opens on Monday morning.
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-6">
                <h2 className="max-w-[22ch] font-serif text-[1.875rem] leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.25rem] lg:text-[2.5rem]">
                  Everything the squad needs, in three clips
                </h2>
                <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-[1.65] text-ink-70">
                  The full match sits in the archive for the staff who want it.
                  What reaches the players is short, specific and on their phone
                  before Monday training.
                </p>

                <ul className="mt-8 space-y-4">
                  {planningPoints.map((point) => (
                    <li key={point} className="flex gap-3.5">
                      <Check className="mt-[5px] h-[17px] w-[17px] shrink-0 text-clay" />
                      <span className="text-[1rem] leading-[1.6] text-ink-70">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#demo"
                  className="mt-9 inline-flex cursor-pointer items-center gap-2 text-[1rem] font-medium text-ink underline decoration-line underline-offset-[6px] transition-colors duration-150 hover:decoration-clay hover:text-clay"
                >
                  Walk through a real match with us
                  <ArrowRight className="h-[17px] w-[17px]" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Quote, split edge to edge against a full height photograph */}
        <section className="bg-deep">
          <div className="grid lg:grid-cols-2">
            {/*
              Below lg this panel is a full width band. A square crop in a wide
              short band loses the ball and the head, so the band keeps the
              image's own 1:1 ratio until the two column split takes over.
            */}
            <div className="relative aspect-square w-full lg:aspect-auto lg:min-h-[38rem]">
              <Image
                src="/images/mural.jpg"
                alt="A street mural of a footballer heading a ball, pasted on a weathered wall"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top lg:object-center"
              />
            </div>

            <div className="flex items-center px-6 py-20 md:py-24 lg:px-16 lg:py-24 xl:px-20">
              <blockquote className="max-w-[34rem]">
                <p className="hang-quote font-serif text-[1.75rem] leading-[1.32] tracking-[-0.015em] text-shell md:text-[2.125rem] lg:text-[2.5rem]">
                  "We used to argue about what happened for the second goal. Now
                  we watch it on Monday and the argument lasts ninety seconds."
                </p>
                <p className="mt-6 max-w-[44ch] text-[1.0625rem] leading-[1.65] text-[#ddd5c9]">
                  The players see it themselves before anyone has to tell them.
                </p>
                <footer className="mt-10 border-t border-deep-line pt-6">
                  <div className="text-[1rem] text-shell">Danny Whelan</div>
                  <div className="mt-1 text-[0.9375rem] text-[#a49b8e]">
                    First team coach, Hartsmoor Athletic
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-b border-line bg-paper">
          <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:py-26 lg:px-10 lg:py-32">
            <div className="max-w-[46ch] md:mx-auto md:text-center">
              <h2 className="font-serif text-[1.875rem] leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.25rem] lg:text-[2.5rem]">
                Priced per club, not per coach
              </h2>
              <p className="mt-5 text-[1.0625rem] leading-[1.65] text-ink-70">
                Every coach on your staff gets a login. Billed monthly, paused
                over summer.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className="flex flex-col rounded-[4px] border border-line bg-shell p-7 lg:p-9"
                >
                  <h3 className="text-[1.25rem] font-medium tracking-[-0.01em] text-ink">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.6] text-ink-55">
                    {plan.note}
                  </p>

                  <div className="mt-7 flex items-baseline gap-2">
                    <span className="tnum font-serif text-[2.5rem] leading-none text-ink">
                      ${plan.price}
                    </span>
                    <span className="text-[0.9375rem] text-ink-55">
                      per month
                    </span>
                  </div>

                  <ul className="mt-8 space-y-3.5 border-t border-line-soft pt-7">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3.5">
                        <Check className="mt-[5px] h-[17px] w-[17px] shrink-0 text-clay" />
                        <span className="text-[1rem] leading-[1.6] text-ink-70">
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-9">
                    <a
                      href="#demo"
                      className="flex w-full cursor-pointer items-center justify-center rounded-[3px] bg-clay px-6 py-[13px] text-[1rem] font-medium text-shell transition-colors duration-150 hover:bg-clay-dark"
                    >
                      Send us a match
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 max-w-[60ch] text-[0.9375rem] leading-[1.6] text-ink-55 md:mx-auto md:text-center">
              Running a league or a county setup? We price five clubs or more
              together.
            </p>
          </div>
        </section>

        {/* Questions */}
        <section id="questions" className="border-b border-line bg-shell">
          <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:py-26 lg:px-10 lg:py-32">
            <div className="max-w-[42ch] md:mx-auto md:text-center">
              <h2 className="font-serif text-[1.875rem] leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.25rem]">
                Questions we get asked
              </h2>
              <p className="mt-5 text-[1rem] leading-[1.65] text-ink-70">
                If yours is not here, write to us and a person will answer.
              </p>
            </div>

            <div className="mt-12 grid lg:mt-14 lg:grid-cols-12">
              <div className="lg:col-span-8 lg:col-start-3">
                <div className="border-t border-line">
                  {questions.map((item) => (
                    <details key={item.q} className="group border-b border-line">
                      <summary className="flex items-start justify-between gap-6 py-5 pr-1 text-[1.0625rem] leading-snug text-ink transition-colors duration-150 hover:text-clay">
                        {item.q}
                        <ChevronDown className="mt-[3px] h-[18px] w-[18px] shrink-0 text-ink-55 transition-transform duration-200 group-open:rotate-180" />
                      </summary>
                      <p className="max-w-[62ch] pb-6 pr-10 text-[1rem] leading-[1.7] text-ink-70">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>

                <p className="mt-8 text-[1rem] text-ink-70 md:text-center">
                  Still stuck?{" "}
                  <a
                    href="mailto:hello@touchline.fc"
                    className="cursor-pointer font-medium text-ink underline decoration-line underline-offset-[6px] transition-colors duration-150 hover:text-clay hover:decoration-clay"
                  >
                    hello@touchline.fc
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing call to action, over a full width band of the ground */}
        <section id="demo" className="bg-paper">
          {/*
            The panorama runs the full width rather than sitting in a card, so
            the page closes on the ground itself. Text sits under it, not on it.
          */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-deep sm:aspect-[21/9] lg:aspect-[2.35/1]">
            <Image
              src="/images/pitch-band.jpg"
              alt="The pitch and the stands under floodlights, seen from behind the goal"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          <div className="mx-auto w-full max-w-[1200px] px-6 py-20 md:py-26 lg:px-10 lg:py-32">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <h2 className="max-w-[20ch] font-serif text-[1.875rem] leading-[1.2] tracking-[-0.015em] text-ink md:text-[2.25rem] lg:text-[2.5rem]">
                  Send us last weekend and see it back tagged
                </h2>
                <p className="mt-5 max-w-[50ch] text-[1.0625rem] leading-[1.65] text-ink-70">
                  One match, tagged properly, at no cost. If it is not worth the
                  money after that we will tell you rather than chase you for a
                  season.
                </p>

                <form className="mt-9 max-w-[420px]">
                  <label
                    htmlFor="email"
                    className="block text-[0.9375rem] text-ink-70"
                  >
                    Club email
                  </label>
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                    <input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@club.com"
                      className="w-full rounded-[3px] border border-line bg-shell px-4 py-[13px] text-[1rem] text-ink placeholder:text-ink-55 focus:border-ink-55 focus:outline-none sm:max-w-[260px]"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[3px] bg-clay px-6 py-[13px] text-[1rem] font-medium text-shell transition-colors duration-150 hover:bg-clay-dark"
                    >
                      Send a match
                    </button>
                  </div>
                  <p className="mt-3 text-[0.875rem] leading-[1.6] text-ink-55">
                    We reply within one working day. No newsletter, no sequence.
                  </p>
                </form>

                <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5 border-t border-line pt-7">
                  <div>
                    <dt className="text-[0.875rem] text-ink-55">
                      First match
                    </dt>
                    <dd className="mt-1 text-[1rem] text-ink">Free to tag</dd>
                  </div>
                  <div>
                    <dt className="text-[0.875rem] text-ink-55">Commitment</dt>
                    <dd className="mt-1 text-[1rem] text-ink">None</dd>
                  </div>
                  <div>
                    <dt className="text-[0.875rem] text-ink-55">You get it back</dt>
                    <dd className="tnum mt-1 text-[1rem] text-ink">In 24 hours</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <h3 className="text-[1rem] font-medium text-ink">
                  What lands in your inbox
                </h3>
                <ol className="mt-5 border-t border-line">
                  {[
                    ["Monday", "Every touch tagged, clips ready to send"],
                    ["Tuesday", "Opposition report for the weekend"],
                    ["Whenever", "The full match, still yours to export"],
                  ].map(([when, what]) => (
                    <li
                      key={when}
                      className="flex gap-5 border-b border-line py-4"
                    >
                      <span className="w-[5.5rem] shrink-0 text-[0.9375rem] text-ink-55">
                        {when}
                      </span>
                      <span className="text-[1rem] leading-[1.55] text-ink-70">
                        {what}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-shell">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-12 lg:px-10 lg:py-14">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <div className="max-w-[34ch]">
              <div className="font-serif text-[1.25rem] text-ink">
                Touchline
              </div>
              <p className="mt-3 text-[0.9375rem] leading-[1.6] text-ink-55">
                Match analysis for clubs that do the work themselves. Built in
                Pune, used across nine leagues.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 sm:gap-x-14">
              <div>
                <h3 className="text-[0.9375rem] font-medium text-ink">
                  Product
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {["How it works", "Analysis", "Pricing"].map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="cursor-pointer text-[0.9375rem] text-ink-55 transition-colors duration-150 hover:text-ink"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[0.9375rem] font-medium text-ink">
                  Company
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {["About", "Clubs", "Careers"].map((l) => (
                    <li key={l}>
                      <a
                        href="#top"
                        className="cursor-pointer text-[0.9375rem] text-ink-55 transition-colors duration-150 hover:text-ink"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[0.9375rem] font-medium text-ink">
                  Contact
                </h3>
                <ul className="mt-3 space-y-2.5">
                  <li className="text-[0.9375rem] text-ink-55">
                    hello@touchline.fc
                  </li>
                  <li className="text-[0.9375rem] text-ink-55">
                    +91 20 4890 1122
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-line-soft pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.875rem] text-ink-55">
              Copyright 2026 Touchline Analysis Private Limited
            </p>
            <div className="flex gap-6">
              <a
                href="#top"
                className="cursor-pointer text-[0.875rem] text-ink-55 transition-colors duration-150 hover:text-ink"
              >
                Privacy
              </a>
              <a
                href="#top"
                className="cursor-pointer text-[0.875rem] text-ink-55 transition-colors duration-150 hover:text-ink"
              >
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
