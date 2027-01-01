import type { Language, Text } from '../config/site.config'

/** Reads a value that is either the same in every language or written in both. */
export const text = (value: string | Text, language: Language) => (typeof value === 'string' ? value : value[language])
