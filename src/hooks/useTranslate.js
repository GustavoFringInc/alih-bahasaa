import { useState, useCallback } from 'react'
import { translateText } from '../lib/api'

/**
 * Custom hook to manage translation state.
 *
 * @returns {{
 *   inputText: string,
 *   setInputText: (val: string) => void,
 *   outputText: string,
 *   selectedStyle: string,
 *   setSelectedStyle: (val: string) => void,
 *   isTranslating: boolean,
 *   error: string | null,
 *   translate: () => Promise<void>,
 * }}
 */
export function useTranslate() {
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('casual')
  const [isTranslating, setIsTranslating] = useState(false)
  const [error, setError] = useState(null)

  const translate = useCallback(async () => {
    const text = inputText.trim()
    if (!text) return

    setIsTranslating(true)
    setError(null)
    setOutputText('')

    try {
      // Server now owns prompt construction + lowercase enforcement + error framing.
      const translatedText = await translateText(text, selectedStyle)
      setOutputText(translatedText)
    } catch (err) {
      console.error('translation error:', err)
      setError(
        err.message ||
          'something went wrong. please check your connection and try again.'
      )
    } finally {
      setIsTranslating(false)
    }
  }, [inputText, selectedStyle])

  return {
    inputText,
    setInputText,
    outputText,
    selectedStyle,
    setSelectedStyle,
    isTranslating,
    error,
    translate,
    clearError: () => setError(null),
  }
}
