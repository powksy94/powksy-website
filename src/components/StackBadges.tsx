export interface StackItem {
  label: string
  // Tailwind classes for background, text and border colours
  color: string
}

interface Props {
  items: StackItem[]
}

export default function StackBadges({ items }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {items.map(s => (
        <span key={s.label} className={`text-xs border px-3 py-1 rounded-full font-medium ${s.color}`}>
          {s.label}
        </span>
      ))}
    </div>
  )
}
