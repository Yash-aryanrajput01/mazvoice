let activeStop: (() => void) | undefined

export function stopNarration() {
  activeStop?.()
}

export function beginNarration(stop: () => void) {
  stopNarration()
  activeStop = stop
}

export function releaseNarration(stop: () => void) {
  if (activeStop === stop) activeStop = undefined
}

