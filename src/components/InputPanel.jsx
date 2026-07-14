import { useRef } from 'react'
import { FileText } from 'lucide-react'

const MAX_CHARS = 2000

export default function InputPanel({ value, onChange }) {
  const textareaRef = useRef(null)
  const charCount = value.length

  const handleChange = (e) => {
    const text = e.target.value
    if (text.length <= MAX_CHARS) {
      onChange(text)
    }
  }

  return (
    <div className="relative">
      {/* Decorative label slash */}
      <div className="absolute -top-3 -left-3 z-10 bg-accent-yellow border-3 border-black px-3 py-1 -rotate-3">
        <span className="font-heading text-xs font-bold uppercase tracking-wider">
          input
        </span>
      </div>

      <div className="bg-white border-4 border-black p-4 md:p-5">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="w-4 h-4 shrink-0" strokeWidth={2.5} />
          <span className="font-body text-xs font-semibold uppercase tracking-wider text-gray-600">
            bahasa indonesia
          </span>
        </div>

        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          placeholder="tulis teks bahasa indonesia disini..."
          rows={6}
          className="w-full bg-transparent border-3 border-black p-3 md:p-4 font-body text-base md:text-lg resize-y focus:outline-none focus:bg-accent-yellow/10 transition-colors placeholder:text-gray-400"
          spellCheck={false}
        />

        {/* Character counter */}
        <div className="mt-2 flex items-center justify-between">
          <span className="font-body text-xs text-gray-500">
            {charCount > 0
              ? `${charCount} / ${MAX_CHARS} characters`
              : 'type something...'}
          </span>
          <div
            className={`h-3 border-2 border-black transition-all ${
              charCount > MAX_CHARS * 0.9
                ? 'bg-accent-pink w-16'
                : charCount > MAX_CHARS * 0.7
                  ? 'bg-accent-yellow w-10'
                  : 'bg-gray-200 w-6'
            }`}
          />
        </div>
      </div>
    </div>
  )
}
