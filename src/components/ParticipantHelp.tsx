import { useId, useRef, type ReactNode } from 'react'
import { Info, X } from '@phosphor-icons/react'
import { useTranslation } from 'react-i18next'

interface ParticipantHelpProps {
  label: string
  title: string
  children: ReactNode
}

export function ParticipantHelp({ label, title, children }: ParticipantHelpProps) {
  const { t } = useTranslation()
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const close = () => dialog.current?.close()

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="flex items-center gap-1.5 text-left text-xs text-blue-600 hover:text-blue-800 hover:underline"
      >
        <Info size={14} weight="bold" className="shrink-0" />
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-lg bg-white p-4 text-gray-900 backdrop:bg-black/50 sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 id={titleId} className="text-lg font-bold">{title}</h2>
          <button
            type="button"
            onClick={close}
            className="shrink-0 p-1 text-gray-500 hover:text-gray-700"
            aria-label={t('links.close')}
          >
            <X size={20} weight="bold" />
          </button>
        </div>
        {children}
        <button
          type="button"
          onClick={close}
          className="mt-6 w-full rounded bg-green-700 px-4 py-2 text-white hover:bg-green-800"
        >
          {t('links.close')}
        </button>
      </dialog>
    </>
  )
}
