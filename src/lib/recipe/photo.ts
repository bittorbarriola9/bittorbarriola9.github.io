import { join } from 'node:path'
import sharp from 'sharp'

export type PdfPhoto = { data: Buffer; width: number; height: number }

const cache = new Map<string, Promise<PdfPhoto | undefined>>()

/**
 * A photo from public/ shrunk for the PDF (EXIF rotation applied), so a
 * recipe stays a few hundred KB. Cached: both languages reuse the same file.
 */
export function loadRecipePhoto(
  src: string,
  maxWidth = 900,
): Promise<PdfPhoto | undefined> {
  if (!src.startsWith('/')) return Promise.resolve(undefined)
  const key = `${src}@${maxWidth}`
  let photo = cache.get(key)
  if (!photo) {
    photo = sharp(join(process.cwd(), 'public', src.replace(/^\/+/, '')))
      .rotate()
      .resize({ width: maxWidth, withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true })
      .toBuffer({ resolveWithObject: true })
      .then(({ data, info }) => ({
        data,
        width: info.width,
        height: info.height,
      }))
      .catch(() => undefined)
    cache.set(key, photo)
  }
  return photo
}

let chef: Promise<PdfPhoto | undefined> | undefined

/** The chef memoji as a small PNG (keeps its transparency). */
export function loadChefMemoji(height = 520): Promise<PdfPhoto | undefined> {
  chef ??= sharp(join(process.cwd(), 'public/images/profile/memoji_chef.png'))
    .resize({ height })
    .png({ compressionLevel: 9 })
    .toBuffer({ resolveWithObject: true })
    .then(({ data, info }) => ({
      data,
      width: info.width,
      height: info.height,
    }))
    .catch(() => undefined)
  return chef
}
