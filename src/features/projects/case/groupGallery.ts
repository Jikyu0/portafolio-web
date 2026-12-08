import type { GallerySection, ProjectImage } from '../projects'

export type GalleryBlock =
  | { type: 'single'; image: ProjectImage }
  | { type: 'tiles'; images: ProjectImage[] }

export interface GalleryChapter {
  section: GallerySection
  blocks: GalleryBlock[]
}

/**
 * Splits a gallery into chapters (consecutive images sharing a section) and,
 * inside each chapter, merges consecutive tiles into one grid block.
 */
export function groupGallery(gallery: ProjectImage[]): GalleryChapter[] {
  const chapters: GalleryChapter[] = []

  for (const image of gallery) {
    let chapter = chapters.at(-1)
    if (chapter?.section !== image.section) {
      chapter = { section: image.section, blocks: [] }
      chapters.push(chapter)
    }

    const lastBlock = chapter.blocks.at(-1)
    if (image.kind === 'tile' && lastBlock?.type === 'tiles') {
      lastBlock.images.push(image)
    } else if (image.kind === 'tile') {
      chapter.blocks.push({ type: 'tiles', images: [image] })
    } else {
      chapter.blocks.push({ type: 'single', image })
    }
  }

  return chapters
}
