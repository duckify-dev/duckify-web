/** Every screenshot comes in these widths, and the browser takes the smallest one that is sharp on its screen. */
export function sizesOf(path: string) {
  return `${path}-1280.webp 1280w, ${path}-2560.webp 2560w, ${path}-4k.webp 3840w, ${path}.webp 1920w`
}
