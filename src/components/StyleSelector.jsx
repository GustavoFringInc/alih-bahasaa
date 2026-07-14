import { STYLES } from '../lib/prompts'

const styleKeys = ['formal', 'casual', 'slang', 'genz']

const styleColors = {
  formal: 'bg-accent-blue',
  casual: 'bg-accent-yellow',
  slang: 'bg-accent-pink',
  genz: 'bg-accent-pink',
}

const styleBorder = {
  formal: 'border-accent-blue',
  casual: 'border-accent-yellow',
  slang: 'border-accent-pink',
  genz: 'border-accent-pink',
}

export default function StyleSelector({ selected, onChange }) {
  return (
    <div className="relative">
      <div className="absolute -top-3 -left-3 z-10 bg-accent-pink border-3 border-black px-3 py-1 rotate-2">
        <span className="font-heading text-xs font-bold uppercase tracking-wider text-white">
          vibe
        </span>
      </div>

      <div className="bg-white border-4 border-black p-3 md:p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {styleKeys.map((key) => {
            const style = STYLES[key]
            const isActive = selected === key

            return (
              <button
                key={key}
                onClick={() => onChange(key)}
                className={`
                  relative font-body text-sm md:text-base font-bold uppercase tracking-wide
                  border-3 px-3 py-3 md:py-4
                  transition-all duration-150 ease-in-out
                  ${
                    isActive
                      ? `${styleColors[key]} text-black border-black shadow-brutal-sm`
                      : 'bg-white text-black border-black hover:bg-gray-100 hover:shadow-brutal-sm hover:-translate-y-0.5'
                  }
                  active:translate-x-0.5 active:translate-y-0.5 active:shadow-brutal-pressed
                `}
              >
                <span className="mr-1.5">{style.emoji}</span>
                {style.label}
                {isActive && (
                  <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-accent-yellow border-2 border-black" />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
