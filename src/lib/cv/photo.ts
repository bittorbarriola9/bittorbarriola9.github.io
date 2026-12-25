import { resolve } from 'node:path'
import sharp from 'sharp'

const SOURCE = 'src/assets/cv-photo.jpg'

/**
 * Square crop of the profile photo around the face, small enough to keep the
 * PDF light. The crop box is in source pixels (the photo is 3990x2660).
 */
const CROP = { left: 990, top: 100, width: 2100, height: 2100 }

export async function loadCvPhoto(size = 360): Promise<Buffer> {
  return sharp(resolve(process.cwd(), SOURCE))
    .rotate()
    .extract(CROP)
    .resize(size, size)
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer()
}
