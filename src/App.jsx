import Header from './components/Header'
import InputPanel from './components/InputPanel'
import StyleSelector from './components/StyleSelector'
import TranslateButton from './components/TranslateButton'
import OutputPanel from './components/OutputPanel'
import { useTranslate } from './hooks/useTranslate'

export default function App() {
  const {
    inputText,
    setInputText,
    outputText,
    selectedStyle,
    setSelectedStyle,
    isTranslating,
    error,
    translate,
  } = useTranslate()

  const canTranslate = inputText.trim().length > 0 && !isTranslating

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-4xl mx-auto px-4 py-6 md:py-10">
        <Header />

        <main className="space-y-6 md:space-y-8">
          {/* Input + Style + Translate row on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8">
            {/* Input panel — takes more space */}
            <div className="md:col-span-3">
              <InputPanel value={inputText} onChange={setInputText} />
            </div>

            {/* Side area: style picker + button */}
            <div className="md:col-span-2 space-y-4 md:space-y-5">
              <StyleSelector selected={selectedStyle} onChange={setSelectedStyle} />

              <TranslateButton
                onClick={translate}
                isTranslating={isTranslating}
                disabled={!canTranslate}
              />
            </div>
          </div>

          {/* Output panel */}
          <OutputPanel
            outputText={outputText}
            isTranslating={isTranslating}
            error={error}
          />
        </main>

        {/* Footer */}
        <footer className="mt-10 md:mt-14 text-center">
          <div className="inline-block bg-white border-3 border-black px-4 py-2 rotate-1 hover:rotate-0 transition-transform">
            <p className="font-body text-xs font-medium text-gray-500 lowercase">
              by growthdz · all outputs are lowercase · designed with
              love & brutality
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
