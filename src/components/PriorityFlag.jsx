const PRIORITY_STYLES = {
  high: { label: 'High', color: 'bg-rust', text: 'text-rust' },
  medium: { label: 'Medium', color: 'bg-mustard', text: 'text-mustard' },
  low: { label: 'Low', color: 'bg-teal', text: 'text-teal' },
}

export default function PriorityFlag({ priority = 'medium', className = '' }) {
  const style = PRIORITY_STYLES[priority] ?? PRIORITY_STYLES.medium
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide ${style.text} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${style.color}`} />
      {style.label}
    </span>
  )
}

export { PRIORITY_STYLES }
