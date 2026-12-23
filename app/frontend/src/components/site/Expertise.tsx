import { t } from "@/i18n";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import {
  HexagonIcon, NetworkIcon, UsersIcon, CodeIcon, RobotIcon, FileTextIcon,
  type Icon as PhosphorIcon,
} from "@phosphor-icons/react";
import { expertise, type IconName } from "@/data/expertise";

const icons: Record<IconName, PhosphorIcon> = {
  Hexagon: HexagonIcon,
  Network: NetworkIcon,
  Users: UsersIcon,
  Code2: CodeIcon,
  Bot: RobotIcon,
  FileText: FileTextIcon,
};

export default function Expertise() {
  return (
    <Section id="expertise">
      <SectionHeading
        eyebrow="Capabilities"
        title="Expertise"
        note="Areas I focus on, with different levels of experience and practice."
      />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((e, i) => {
          const Icon = icons[e.icon];
          return (
            <li key={e.name} data-reveal>
              <div data-tilt className="group h-full rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/40">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg text-accent transition-colors group-hover:border-accent/40">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs tabular-nums text-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold tracking-tight text-fg">
                  {t(e.name)}
                </h3>
                <p className="mt-2 text-sm text-muted">{t(e.level)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
