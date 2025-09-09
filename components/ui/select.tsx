import * as React from 'react';
type Props = { value: string; onValueChange: (v:string)=>void; children?: React.ReactNode };
export function Select({ value, onValueChange, children }: Props) {
  return <select className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm bg-white"
    value={value} onChange={e=> onValueChange(e.target.value)}>{children}</select>;
}
export function SelectTrigger({ children }: any) { return children; }
export function SelectValue() { return null as any; }
export function SelectContent({ children }: any) { return children; }
export function SelectItem({ value, children }: any) { return <option value={value}>{children}</option>; }
