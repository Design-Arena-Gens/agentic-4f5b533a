import { ReactNode } from "react";

type CodeBlockProps = {
  title?: string;
  children: ReactNode;
};

export function CodeBlock({ title, children }: CodeBlockProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-900/95 text-slate-100 shadow-lg">
      {title ? (
        <div className="border-b border-slate-800 px-4 py-2 text-xs uppercase tracking-wide text-slate-400">
          {title}
        </div>
      ) : null}
      <pre className="overflow-x-auto p-4 text-xs leading-6">
        <code>{children}</code>
      </pre>
    </div>
  );
}
