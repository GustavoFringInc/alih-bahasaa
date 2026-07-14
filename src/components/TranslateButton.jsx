import { ArrowRight } from 'lucide-react'

export default function TranslateButton({ onClick, isTranslating, disabled }) {
  return (
    <div className="relative group">
      {/* Shadow layer for pressed effect */}
      <div
        className={`
          absolute inset-0 bg-black border-4 border-black
          transition-all duration-100
          ${isTranslating || disabled
            ? 'translate-x-0 translate-y-0'
            : 'group-hover:translate-x-1 group-hover:translate-y-1'
          }
        `}
      />

      <button
        onClick={onClick}
        disabled={disabled || isTranslating}
        className={`
          relative w-full border-4 border-black
          font-heading text-lg md:text-xl font-bold uppercase tracking-wider
          px-6 py-4 md:py-5
          flex items-center justify-center gap-3
          transition-all duration-100
          ${
            disabled && !isTranslating
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : isTranslating
                ? 'bg-accent-blue text-white cursor-wait -translate-x-0.5 translate-y-0.5'
                : 'bg-accent-yellow text-black cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5'
          }
        `}
      >
        {isTranslating ? (
          <>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 bg-white border border-black animate-pulse" />
              <span className="w-2.5 h-2.5 bg-white border border-black animate-pulse" style={{ animationDelay: '150ms' }} />
              <span className="w-2.5 h-2.5 bg-white border border-black animate-pulse" style={{ animationDelay: '300ms' }} />
            </span>
            <span>translating...</span>
          </>
        ) : (
          <>
            <span>translate</span>
            <ArrowRight className="w-6 h-6" strokeWidth={3} />
          </>
        )}
      </button>
    </div>
  )
}
