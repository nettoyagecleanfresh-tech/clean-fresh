export function AutoPowerConfirmation({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4 text-sm">
      <input
        type="checkbox"
        name="auto-electricity"
        required
        checked={checked}
        onChange={event => onChange(event.target.checked)}
        className="mt-0.5 size-5 shrink-0 accent-primary"
      />
      <span>Je confirme qu’une <strong>prise électrique à moins de 60 m du véhicule</strong> sera accessible.</span>
    </label>
  );
}
