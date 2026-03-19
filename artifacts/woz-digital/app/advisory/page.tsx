import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Executive Advisory',
  description:
    'Woz Digital\'s executive advisory services — strategic AI orientation, conviction frameworks, and retained advisory partnerships for senior leaders.',
};

const services = [
  {
    title: 'Strategic Orientation',
    duration: '2-week engagement',
    description:
      'A structured, evidence-based deep-dive into your organization\'s AI readiness. We assess your competitive landscape, internal decision-making architecture, and the highest-leverage AI opportunities hiding in plain sight.',
    deliverables: [
      'AI Readiness Assessment',
      'Competitive Landscape Map',
      'Top-5 Priority Action Agenda',
      'Executive Decision Brief',
    ],
  },
  {
    title: 'Conviction Framework',
    duration: '4-week engagement',
    description:
      'We transform the overwhelming noise of the AI vendor market into a clear, defensible strategic direction. The output is a narrative you can bring to your board with confidence — not a technology assessment, a business argument.',
    deliverables: [
      'Vendor Signal vs. Noise Analysis',
      'Investment Prioritization Model',
      'Board-Ready Narrative Deck',
      'Risk & Mitigation Briefing',
    ],
  },
  {
    title: 'Retained Advisory',
    duration: 'Ongoing partnership',
    description:
      'For executives navigating sustained AI transformation, a retained partnership gives you a trusted sounding board for quarterly strategy reviews, real-time decision-point coaching, and ongoing competitive monitoring.',
    deliverables: [
      'Quarterly Strategy Reviews',
      'On-call Decision Coaching',
      'Competitive Intelligence Briefings',
      'Board Presentation Support',
    ],
  },
  {
    title: 'Team Alignment Workshops',
    duration: '1-day intensive',
    description:
      'Bring your senior leadership team to a shared AI vocabulary and strategic framework. The workshop eliminates the dangerous misalignments that sabotage even well-funded AI initiatives.',
    deliverables: [
      'Alignment Workshop Facilitation',
      'Shared Strategic Framework',
      'Role-specific AI Roadmaps',
      'Post-Workshop Action Protocol',
    ],
  },
];

export default function AdvisoryPage() {
  return (
    <>
      <section className="bg-[#001A57] pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.18em] uppercase text-[#4A6FA5] mb-5">
            Executive Advisory
          </p>
          <h1 className="font-[family-name:var(--font-raleway)] font-bold text-4xl lg:text-5xl text-white mb-6 max-w-2xl leading-tight">
            Advisory built for decisions, not deliverables.
          </h1>
          <p className="font-[family-name:var(--font-montserrat)] text-white/65 text-base max-w-xl leading-relaxed">
            We work exclusively with senior executives. No junior analysts. No slide
            factories. Every engagement is designed to produce one thing: the clarity
            you need to act.
          </p>
        </div>
      </section>

      <div
        className="h-40"
        style={{ background: 'linear-gradient(to bottom, rgb(0,26,87) 0%, rgb(11,36,94) 12.5%, rgb(39,61,111) 25%, rgb(79,97,136) 37.5%, rgb(125,138,165) 50%, rgb(171,180,194) 62.5%, rgb(211,216,219) 75%, rgb(239,241,236) 87.5%, rgb(250,251,243) 100%)' }}
      />

      <section className="bg-[#FAFBF3] py-16 lg:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white border border-[#001A57]/8 rounded-lg p-8 lg:p-10 hover-lift reveal-on-scroll"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <h2 className="font-[family-name:var(--font-raleway)] font-bold text-2xl text-[#001A57] leading-tight">
                    {service.title}
                  </h2>
                  <span className="shrink-0 inline-block px-3 py-1 bg-[#566B68]/12 text-[#566B68] font-[family-name:var(--font-montserrat)] text-xs font-medium rounded-full tracking-wide mt-1">
                    {service.duration}
                  </span>
                </div>
                <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#333333] leading-relaxed mb-7">
                  {service.description}
                </p>
                <div>
                  <p className="font-[family-name:var(--font-montserrat)] text-xs font-semibold uppercase tracking-widest text-[#595959] mb-3">
                    Deliverables
                  </p>
                  <ul className="flex flex-col gap-2">
                    {service.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-3 font-[family-name:var(--font-montserrat)] text-sm text-[#333333]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4A6FA5] shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="font-[family-name:var(--font-montserrat)] text-sm text-[#595959] mb-6">
              Every engagement begins with a no-obligation strategy call.
            </p>
            <Link href="/lets-talk" className="btn-primary px-8 py-4 text-base">
              Request a Strategy Call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
