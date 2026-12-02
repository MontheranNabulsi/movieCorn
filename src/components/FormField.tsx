import { ReactNode } from "react";
import { Label } from "@/components/ui/label";

export const inputClass =
  "bg-white/10 border-white/20 text-white placeholder:text-gray-500 focus-visible:ring-purple-500";

const FormField = ({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) => (
  <div className="space-y-2">
    <Label htmlFor={id} className="text-sm text-gray-200">{label}</Label>
    {children}
    {hint && <p className="text-xs text-gray-500">{hint}</p>}
  </div>
);

export default FormField;
