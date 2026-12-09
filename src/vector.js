export const magnitude = (x, y) => Math.hypot(x, y)
export const direction = (x, y) => (Math.atan2(y, x) * 180) / Math.PI
export const add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y })
export const dot = (a, b) => a.x * b.x + a.y * b.y
