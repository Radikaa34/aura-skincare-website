import { SampleTag } from "@/components/ui/Marks";
import { sampleNotice } from "@/lib/pages-content";

/** Quiet strip at the end of pages whose copy is dummy text. */
export function SampleNotice({ children = sampleNotice }: { children?: string }) {
  return (
    <div className="shell">
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-line py-6 type-body text-muted">
        <SampleTag className="text-ember">Sample</SampleTag>
        {children}
      </p>
    </div>
  );
}
