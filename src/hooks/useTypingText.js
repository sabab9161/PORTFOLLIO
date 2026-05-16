import { useEffect, useState } from 'react'

export function useTypingText(words, typingSpeed = 80, deletingSpeed = 42, pause = 1100) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex % words.length]
    const isWordComplete = !isDeleting && text === currentWord
    const isWordDeleted = isDeleting && text === ''

    const timeout = setTimeout(
      () => {
        if (isWordComplete) {
          setIsDeleting(true)
          return
        }

        if (isWordDeleted) {
          setIsDeleting(false)
          setWordIndex((index) => (index + 1) % words.length)
          return
        }

        setText((value) =>
          isDeleting ? currentWord.slice(0, value.length - 1) : currentWord.slice(0, value.length + 1),
        )
      },
      isWordComplete ? pause : isDeleting ? deletingSpeed : typingSpeed,
    )

    return () => clearTimeout(timeout)
  }, [deletingSpeed, isDeleting, pause, text, typingSpeed, wordIndex, words])

  return text
}
