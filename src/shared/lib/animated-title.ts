const frames = [
  'js-dungeon',
  '> js-dungeon',
  '>> js-dungeon',
  '>>> js-dungeon',
  'js-dungeon _',
]

export function startAnimatedTitle() {
  let frame = 0

  document.title = frames[0]

  window.setInterval(() => {
    frame = (frame + 1) % frames.length
    document.title = frames[frame]
  }, 850)
}
