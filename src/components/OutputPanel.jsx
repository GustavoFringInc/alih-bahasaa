import { useState, useEffect } from 'react'
import { Clipboard, ClipboardCheck, MessageSquareOff } from 'lucide-react'

export default function OutputPanel({ outputText, isTranslating, error }) {
  const [copied, setCopied] = useState(false)

  // Reset copied state after 2 seconds
  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [copied])

  const handleCopy = async () => {
    if (!outputText) return
    try {
      await navigator.clipboard.writeText(outputText)
      setCopied(true)
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea')
      textarea.value = outputText
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
    }
  }

  // Loading skeleton
  if (isTranslating) {
    return (
      <div className="relative">
        <div className="absolute -top-3 -left-3 z-10 bg-accent-blue border-3 border-black px-3 py-1 -rotate-3">
          <span className="font-heading text-xs font-bold uppercase tracking-wider text-white">
            output
          </span>
        </div>
        <div className="bg-white border-4 border-black p-4 md:p-5">
          <div className="space-y-3">
            <div className="skeleton-box h-5 w-full" />
            <div className="skeleton-box h-5 w-5/6" />
            <div className="skeleton-box h-5 w-4/6" />
            <div className="skeleton-box h-5 w-full" />
            <div className="skeleton-box h-5 w-3/6" />
          </div>
          <div className="mt-4 flex justify-end">
            <div className="skeleton-box h-10 w-10" />
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="relative">
        <div className="absolute -top-3 -left-3 z-10 bg-accent-pink border-3 border-black px-3 py-1 rotate-2">
          <span className="font-heading text-xs font-bold uppercase tracking-wider text-white">
            error
          </span>
        </div>
        <div className="bg-accent-pink/10 border-4 border-accent-pink p-4 md:p-5">
          <div className="flex items-start gap-3">
            <div className="bg-accent-pink border-2 border-black p-1.5 shrink-0 mt-0.5">
              <MessageSquareOff className="w-4 h-4 text-white" strokeWidth={3} />
            </div>
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-accent-pink mb-1">
                translation failed
              </p>
              <p className="font-body text-sm md:text-base text-black">
                {error}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Empty state
  if (!outputText) {
    return (
      <div className="relative">
        <div className="absolute -top-3 -left-3 z-10 bg-accent-blue border-3 border-black px-3 py-1 -rotate-3">
          <span className="font-heading text-xs font-bold uppercase tracking-wider text-white">
            output
          </span>
        </div>
        <div className="bg-white border-4 border-black p-6 md:p-8">
          <div className="flex flex-col items-center justify-center py-8 md:py-12 text-center">
            <div className="bg-gray-100 border-3 border-black p-4 mb-4 rotate-3">
              <MessageSquareOff className="w-8 h-8 text-gray-400" strokeWidth={2} />
            </div>
            <p className="font-heading text-sm md:text-base font-bold uppercase tracking-wider text-gray-500 mb-1">
              waiting for translation
            </p>
            <p className="font-body text-xs md:text-sm text-gray-400">
              enter text and hit translate to see results here
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Success state
  return (
    <div className="relative">
      <div className="absolute -top-3 -left-3 z-10 bg-accent-yellow border-3 border-black px-3 py-1 -rotate-3">
        <span className="font-heading text-xs font-bold uppercase tracking-wider">
          output
        </span>
      </div>

      <div className="bg-white border-4 border-black p-4 md:p-5">
        <div className="min-h-[120px]">
          <p className="font-body text-base md:text-lg leading-relaxed whitespace-pre-wrap break-words">
            {outputText}
          </p>
        </div>

        {/* Copy button */}
        <div className="mt-4 flex justify-end border-t-3 border-black pt-3">
          <div className="relative group">
            <div
              className={`
                absolute inset-0 bg-black border-2 border-black
                transition-all duration-100
                ${copied ? 'translate-x-0 translate-y-0' : 'group-hover:translate-x-0.5 group-hover:translate-y-0.5'}
              `}
            />
            <button
              onClick={handleCopy}
              className={`
                relative flex items-center gap-2 border-2 border-black
                font-body text-xs font-bold uppercase tracking-wider
                px-4 py-2.5
                transition-all duration-150
                ${
                  copied
                    ? 'bg-accent-yellow text-black translate-x-0 translate-y-0'
                    : 'bg-white text-black cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5'
                }
              `}
            >
              {copied ? (
                <>
                  <ClipboardCheck className="w-4 h-4" strokeWidth={3} />
                  <span>copied!</span>
                </>
              ) : (
                <>
                  <Clipboard className="w-4 h-4" strokeWidth={2.5} />
                  <span>copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
