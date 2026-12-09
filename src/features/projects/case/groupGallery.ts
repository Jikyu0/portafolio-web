import type { GallerySection, GridKind, ProjectImage } from '../projects'

export type GalleryBlock =
  | { type: 'single'; image: ProjectImage }
  | { type: 'tiles'; kind: GridKind; images: ProjectImage[] }

export interface GalleryChapter {
  section: GallerySection
  blocks: GalleryBlock[]
}

/**
 * Splits a gallery into chapters (consecutive images sharing a section) and,
 * inside each chapter, merges consecutive images of the same grid kind into one grid block.
 */
export function groupGallery(gallery: ProjectImage[]): GalleryChapter[] {
  const chapters: GalleryChapter[] = []

  for (const image of gallery) {
    let chapter = chapters.at(-1)
    if (chapter?.section !== image.section) {
      chapter = { section: image.section, blocks: [] }
      chapters.push(chapter)
    }

    const gridKind = toGridKind(image.kind)
    const lastBlock = chapter.blocks.at(-1)
    if (gridKind && lastBlock?.type === 'tiles' && lastBlock.kind === gridKind) {
      lastBlock.images.push(image)
    } else if (gridKind) {
      chapter.blocks.push({ type: 'tiles', kind: gridKind, images: [image] })
    } else {
      chapter.blocks.push({ type: 'single', image })
    }
  }

  return chapters
}

function toGridKind(kind: ProjectImage['kind']): GridKind | undefined {
  return kind === 'tile' || kind === 'screen' || kind === 'thumb' ? kind : undefined
}
