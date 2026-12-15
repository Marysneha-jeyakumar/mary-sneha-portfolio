import { IconBox } from "@/components/ui";
import { buildGroups, buildRoot } from "@/data/buildAreas";
import type { FocusArea } from "@/types/portfolio";

/* ------------------------------------------------------------------ */
/* "What I Build" branching diagram                                    */
/* Desktop: root card → group pills → area cards, joined by curves.    */
/* Mobile/tablet: the same tree stacked vertically with a rail line.   */
/* ------------------------------------------------------------------ */

const ROW = 100; // SVG units per grid row

/** Curved connectors from one point on the left to several on the right. */
function Connector({ rows, from, to }: { rows: number; from: number; to: number[] }) {
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full overflow-visible text-burgundy/55"
      viewBox={`0 0 100 ${rows * ROW}`}
      preserveAspectRatio="none"
      fill="none"
    >
      {to.map((y) => (
        <path
          key={y}
          d={`M0 ${from} C 55 ${from}, 45 ${y}, 100 ${y}`}
          stroke="currentColor"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

function Dot({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-burgundy ${className}`}
    />
  );
}

function RootCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative rounded-[1.5rem] border border-burgundy-soft bg-burgundy-soft/55 px-6 py-8 text-center shadow-[0_18px_40px_-28px_rgba(20,42,67,0.35)] ${className}`}
    >
      <IconBox
        icon={buildRoot.icon}
        className="mx-auto h-14 w-14 bg-paper/80"
        iconClassName="text-[1.7rem]"
      />
      <p className="mt-5 font-serif text-[1.65rem] font-semibold leading-tight text-navy">
        {buildRoot.title}
      </p>
      <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-12 rounded-full bg-burgundy" />
      <p className="mt-4 text-sm leading-6 text-ink">{buildRoot.description}</p>
    </div>
  );
}

function GroupPill({ label, className = "" }: { label: string; className?: string }) {
  return (
    <p
      className={`relative rounded-2xl border border-burgundy-soft bg-burgundy-soft/70 px-4 py-3 text-center font-serif text-base font-semibold leading-snug text-navy ${className}`}
    >
      {label}
    </p>
  );
}

function AreaCard({ area }: { area: FocusArea }) {
  return (
    <div className="flex h-full items-center gap-3 rounded-2xl border border-burgundy-soft bg-burgundy-soft/40 px-3.5 py-4 transition-colors duration-300 hover:border-burgundy/30 hover:bg-burgundy-soft/60 sm:gap-4 sm:px-4">
      <IconBox
        icon={area.icon}
        className="h-10 w-10 bg-paper/80 sm:h-12 sm:w-12"
        iconClassName="text-[1.2rem] sm:text-[1.4rem]"
      />
      <span aria-hidden="true" className="hidden w-px self-stretch bg-burgundy/20 sm:block" />
      <div className="min-w-0">
        <h3 className="font-serif text-lg font-semibold leading-snug text-navy">{area.title}</h3>
        <p className="mt-1 text-sm leading-6 text-ink">{area.description}</p>
      </div>
    </div>
  );
}

/** Row layout for the desktop grid, computed once from the data. */
const totalRows = buildGroups.reduce((sum, g) => sum + g.areas.length, 0);
const groupLayout = buildGroups.map((group, index) => {
  const start = buildGroups.slice(0, index).reduce((sum, g) => sum + g.areas.length, 0) + 1;
  const span = group.areas.length;
  return { group, start, span, centre: (start - 1 + span / 2) * ROW };
});

export default function BuildMap() {
  return (
    <>
      {/* ===== Desktop: horizontal tree ===== */}
      <div
        className="hidden lg:grid lg:grid-cols-[minmax(0,16.5rem)_3rem_10.5rem_3rem_minmax(0,1fr)] lg:auto-rows-fr xl:grid-cols-[minmax(0,18rem)_4rem_11rem_4rem_minmax(0,1fr)]"
        style={{ gridTemplateRows: `repeat(${totalRows}, minmax(0, 1fr))` }}
      >
        <div className="relative col-start-1 self-center" style={{ gridRow: `1 / ${totalRows + 1}` }}>
          <RootCard />
          <Dot className="-right-1" />
        </div>

        <div className="col-start-2" style={{ gridRow: `1 / ${totalRows + 1}` }}>
          <Connector rows={totalRows} from={(totalRows / 2) * ROW} to={groupLayout.map((g) => g.centre)} />
        </div>

        {groupLayout.map(({ group, start, span }) => {
          const gridRow = `${start} / ${start + span}`;

          return (
            <div key={group.label} className="contents">
              <div className="relative col-start-3 self-center" style={{ gridRow }}>
                <Dot className="-left-1" />
                <GroupPill label={group.label} />
                <Dot className="-right-1" />
              </div>

              <div className="col-start-4" style={{ gridRow }}>
                <Connector
                  rows={span}
                  from={(span / 2) * ROW}
                  to={group.areas.map((_, i) => (i + 0.5) * ROW)}
                />
              </div>

              <ul aria-label={group.label} className="contents">
                {group.areas.map((area, i) => (
                  <li
                    key={area.title}
                    className="relative col-start-5 py-2"
                    style={{ gridRow: `${start + i}` }}
                  >
                    <Dot className="-left-1" />
                    <AreaCard area={area} />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* ===== Mobile & tablet: vertical tree ===== */}
      <div className="lg:hidden">
        <RootCard className="mx-auto max-w-md" />

        <div className="ml-3 sm:ml-8">
          {buildGroups.map((group, gi) => {
            const lastGroup = gi === buildGroups.length - 1;
            return (
              <div key={group.label} className="relative pl-5 pt-8 sm:pl-8">
                {/* Main rail: stops at the last group's label */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 w-[1.5px] bg-burgundy/45 ${
                    lastGroup ? "h-[calc(2rem+1.45rem)]" : "bottom-0"
                  }`}
                />
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-5 top-1/2 h-[1.5px] w-5 bg-burgundy/45 sm:-left-8 sm:w-8"
                  />
                  <GroupPill label={group.label} className="inline-block" />
                </div>

                <ul aria-label={group.label} className="ml-3 space-y-4 pl-4 pt-4 sm:ml-6 sm:pl-6">
                  {group.areas.map((area, ai) => {
                    const lastArea = ai === group.areas.length - 1;
                    return (
                      <li key={area.title} className="relative">
                        {/* Branch rail: stops at the last card */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-4 -top-4 w-[1.5px] bg-burgundy/30 sm:-left-6 ${
                            lastArea ? "h-[calc(50%+1rem)]" : "bottom-0"
                          }`}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -left-4 top-1/2 h-[1.5px] w-4 bg-burgundy/30 sm:-left-6 sm:w-6"
                        />
                        <AreaCard area={area} />
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
