import { getHead } from './seo'

/** Keeps the title and metadata right while moving between pages in the browser. */
export function applyHead(pathname: string) {
  const { language, title, tags } = getHead(pathname, __ORIGIN__)
  document.documentElement.lang = language
  document.title = title
  document.head.querySelectorAll('[data-head]').forEach((element) => element.remove())
  for (const { tag, attributes, content } of tags) {
    const element = document.createElement(tag)
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
    if (content) element.textContent = content
    element.dataset.head = ''
    document.head.append(element)
  }
}
