import { TimelineMilestone } from '../types';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface TimelineSectionProps {
  milestones: TimelineMilestone[];
}

export function TimelineSection({ milestones }: TimelineSectionProps) {
  const { ref, isVisible } = useRevealOnScroll(0.08);

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="py-16 sm:py-24 px-5 sm:px-8 bg-[#F4EEE5]/60 border-y border-[#EAE0D5]"
    >
      <div
        ref={ref}
        className={`max-w-4xl mx-auto reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="text-center max-w-xl mx-auto mb-14 sm:mb-16">
          <p className="text-xs tracking-wide text-[#4D6048] mb-2">
            University · Internship · October 19 – December 19, 2026
          </p>
          <h2
            id="timeline-heading"
            className="text-3xl sm:text-[2.5rem] text-[#2D2420] leading-[1.15]"
          >
            Our first sixty days
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#675850]">
            From university friends to late-night games, to choosing each other on Ashtami.
          </p>
        </div>

        <div className="relative">
          {/* Vertical hairline stem */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-px w-px bg-[#D9CEC2]"
          />

          <ol className="space-y-9 sm:space-y-11">
            {milestones.map((milestone, index) => {
              const isLeftDesktop = index % 2 === 0;
              const markerColor =
                milestone.accent === 'sage'
                  ? 'bg-[#6E8B70] ring-[#EDF1EA]'
                  : 'bg-[#C97C84] ring-[#F6E6E5]';

              return (
                <li
                  key={milestone.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12 items-start"
                >
                  {/* Milestone dot on the rail */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-5 w-2.5 h-2.5 rounded-full ring-4 ${markerColor}`}
                  />

                  <div
                    className={`pl-11 md:pl-0 ${
                      isLeftDesktop
                        ? 'md:col-start-1 md:text-right md:pr-2'
                        : 'md:col-start-2 md:text-left md:pl-2'
                    }`}
                  >
                    <article className="bg-[#FFFDF9] border border-[#E5DBD0] rounded-2xl p-6 shadow-[0_10px_28px_-20px_rgba(45,36,32,0.16)] transition-transform duration-200 hover:-translate-y-0.5">
                      <p className="text-xs text-[#675850] font-medium mb-1.5">
                        {milestone.label}
                      </p>

                      <h3 className="font-serif text-[1.25rem] sm:text-[1.35rem] text-[#2D2420] leading-snug mb-2">
                        {milestone.title}
                      </h3>

                      <p className="text-[14px] sm:text-[15px] leading-[1.68] text-[#5C4E47]">
                        {milestone.description}
                      </p>
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
