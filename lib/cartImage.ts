// Picks the photo for the colour the customer selected.
// Same logic as the product page: colour's own image → its position in the
// colour list → first product image.
type ColourLike = { name?: string; image?: string }
type ProductLike = { images?: { url: string }[] | string[]; colours?: ColourLike[] }

export function getCartItemImage(product: ProductLike | undefined, colour?: string): string {
  if (!product) return ''
  const imgs = (product.images || []).map((i: any) => (typeof i === 'string' ? i : i?.url)).filter(Boolean) as string[]
  if (colour && product.colours?.length) {
    const list = product.colours
    const pos = list.findIndex(c => c.name?.toLowerCase() === colour.toLowerCase())
    if (pos >= 0) {
      const own = list[pos].image
      if (own && imgs.includes(own)) return own
      if (pos < imgs.length) return imgs[pos]
    }
  }
  return imgs[0] || ''
}
