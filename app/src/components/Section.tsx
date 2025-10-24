import { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function Section({ id, title, description, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <header className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
        {description ? (
          <p className="mt-2 text-base text-slate-600">{description}</p>
        ) : null}
      </header>
      <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
        {children}
      </div>
    </section>
  );
}
