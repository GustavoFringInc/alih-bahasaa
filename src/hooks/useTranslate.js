import { useState, useCallback } from 'react'
import { translateText } from '../lib/api'
import { STYLES, formatUserMessage } from '../lib/prompts'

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
      const style = STYLES[selectedStyle]
      const systemPrompt = style.systemPrompt
      const userMessage = formatUserMessage(text, selectedStyle)

      const result = await translateText(systemPrompt, userMessage)
      // ensure lowercase output as per spec
      setOutputText(result.toLowerCase())
    } catch (err) {
      console.error('translation error:', err)
      setError(
        err.message || 'something went wrong. please check your connection and try again.'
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
