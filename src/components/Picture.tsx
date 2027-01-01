import images from '../config/images.generated.json'

const sizesByName: Record<string, { width: number; height: number; widths: number[] }> = images

interface PictureProps {
  /** File name in assets/originals, without the extension. */
  name: string
  alt: string
  /** How wide the image is shown, for the browser to pick the right file. */
  sizes: string
  /** Load at once. Use for the first image on a page. */
  eager?: boolean
  className?: string
}

export function Picture({ name, alt, sizes, eager = false, className }: PictureProps) {
  const image = sizesByName[name]
  if (!image) throw new Error(`No image called "${name}". Add it to assets/originals and run "npm run images".`)

  const srcSet = (format: string) => image.widths.map((w) => `/images/${name}-${w}.${format} ${w}w`).join(', ')
  const fallback = image.widths.find((w) => w >= 1200) ?? image.widths.at(-1)

  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={`/images/${name}-${fallback}.webp`}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
