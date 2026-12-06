// Cụm nút chọn một trong vài giá trị (Windows | Mac, "," | ";")
export default function Segmented({ value, onChange, options, label }) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg border border-slate-300 p-1 dark:border-slate-700">
      {options.map(([key, text]) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          aria-pressed={value === key}
          className={
            'rounded-md px-3 py-1.5 text-sm font-medium ' +
            (value === key
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'hover:bg-slate-100 dark:hover:bg-slate-800')
          }
        >
          {text}
        </button>
      ))}
    </div>
  )
}