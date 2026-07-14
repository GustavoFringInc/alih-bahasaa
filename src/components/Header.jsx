import { Languages } from 'lucide-react'

export default function Header() {
  return (
    <header className="relative mb-8 md:mb-12">
      {/* Decorative brutalist block behind title */}
      <div className="absolute -top-2 -left-2 w-full h-full bg-accent-yellow border-4 border-black -z-10" />

      <div className="relative bg-white border-4 border-black p-5 md:p-7 -rotate-[1.5deg] hover:rotate-0 transition-transform duration-300">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="bg-accent-pink border-3 border-black p-2 md:p-3 -rotate-6 shrink-0">
            <Languages className="w-6 h-6 md:w-8 md:h-8 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="font-heading text-3xl md:text-5xl font-black uppercase leading-tight tracking-tight">
              alih
              <span className="text-accent-pink ml-2">bahasa</span>
            </h1>
            <p className="font-body text-sm md:text-base font-medium mt-1 text-gray-700 lowercase">
              indonesian → english · contextual translation with vibe
            </p>
          </div>
        </div>
      </div>

      {/* Small decorative rotated block */}
      <div className="hidden md:block absolute -top-3 -right-3 w-12 h-12 bg-accent-blue border-4 border-black rotate-12 z-10" />
    </header>
  )
}
