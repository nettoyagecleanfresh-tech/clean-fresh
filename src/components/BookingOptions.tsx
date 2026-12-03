import { ChevronDown } from "lucide-react";
import type { Option } from "@/data/bookingCatalogue";
import { optionDescription } from "@/data/optionDescriptions";

export function OptionDetails({ name, description }: { name: string; description: string }) {
  return (
    <details className="group">
      <summary className="inline-flex min-h-6 cursor-pointer list-none items-center gap-1 rounded text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">En savoir plus</span>
        <span className="hidden group-open:inline">Voir moins</span>
        <span className="sr-only"> sur l’option {name}</span>
        <ChevronDown aria-hidden="true" className="size-3.5 group-open:rotate-180" />
      </summary>
      <p className="mt-1 max-w-prose pb-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </details>
  );
}

type BookingOptionsProps = {
  options: Option[];
  selected: string[];
  auto: boolean;
  onToggle: (id: string) => void;
};

export function BookingOptions({ options, selected, auto, onToggle }: BookingOptionsProps) {
  return (
    <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
      {options.map(option => {
        const checked = selected.includes(option.id);
        return (
          <div key={option.id} className={checked ? "bg-primary/5" : undefined}>
            <label className="flex cursor-pointer items-center gap-2 px-4 pt-2 pb-0.5">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(option.id)}
                className="size-5 shrink-0 cursor-pointer accent-primary"
              />
              {option.icon && (
                <span aria-hidden="true" className={`flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors sm:size-10 ${checked ? "bg-primary text-white" : "bg-primary/10 text-primary"}`}>
                  {option.icon}
                </span>
              )}
              <span className="min-w-0 flex-1 text-sm font-semibold leading-snug">{option.name}</span>
              <span className="shrink-0 whitespace-nowrap text-sm font-bold text-primary">+{option.price} €</span>
            </label>
            <div className={`pr-4 pb-2 ${option.icon ? "pl-21 sm:pl-23" : "pl-11"}`}>
              <OptionDetails name={option.name} description={optionDescription(option.name, option.desc, auto)} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
