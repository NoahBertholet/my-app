import { type SelectHTMLAttributes } from 'react'

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  selectClassName?: string
}

export default function Select(props: SelectProps) {
  const { className, label, selectClassName, children, ...selectProps } = props
  return (
    <label className={`flex flex-col gap-1 ${className ?? ''}`}>
      <span className="font-medium">{label}</span>
      <select
        className={`rounded border border-slate-300 bg-transparent px-3 py-2 focus:border-sky-500 focus:outline-none dark:border-slate-600 dark:bg-slate-900 ${selectClassName ?? ''}`}
        {...selectProps}
      >
        {children}
      </select>
    </label>
  )
}
