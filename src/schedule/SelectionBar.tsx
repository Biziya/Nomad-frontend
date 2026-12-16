import type { ReactNode } from 'react'
import { Eraser, Tags, Users, X } from 'lucide-react'

export function SelectionBar({
  guest,
  controls,
  employees,
  count,
  selecting,
  edit,
  clear,
  deselect,
}: {
  guest: boolean
  controls: ReactNode
  employees: number
  count: number
  selecting: boolean
  edit: () => void
  clear: () => void
  deselect: () => void
}) {
  return (
    <div className="line mb-2 min-h-9 flex-wrap text-[13px]">
      <div className="actions">
        {!guest && controls}
        <span className="flex items-center gap-2 px-2 font-medium text-muted">
          <Users className="size-4" />
          {employees} {employees === 1 ? 'employee' : 'employees'}
        </span>
      </div>
      {guest ? (
        <span className="text-muted">Guest · View only</span>
      ) : (
        selecting && (
          <div className="actions">
            <span className="mr-1 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-primary">
              {count} selected
            </span>
            <button className="primary h-8" onClick={edit}>
              <Tags className="size-4" /> Assign code
            </button>
            <button
              className="control h-8 font-semibold text-error hover:border-red-300 hover:bg-red-50"
              onClick={clear}
            >
              <Eraser className="text-inherit" /> Clear
            </button>
            <button
              className="size-8 rounded-lg text-muted hover:bg-slate-100"
              aria-label="Deselect"
              title="Deselect"
              onClick={deselect}
            >
              <X />
            </button>
          </div>
        )
      )}
    </div>
  )
}
