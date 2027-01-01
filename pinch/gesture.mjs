// Lesson 1. The camera is mirrored and cropped to fill the viewport.
// Convert MediaPipe's 0..1 coordinates into the same pixels as the window.
export function measure(points, vw, vh, width, height) {
  const scale = Math.max(width / vw, height / vh);
  function screen(i) {
    return {
      x: width / 2 + (0.5 - points[i].x) * vw * scale,
      y: height / 2 + (points[i].y - 0.5) * vh * scale
    };
  }
  const distance = (a,b) => Math.hypot(a.x-b.x, a.y-b.y);
  const thumb = screen(4), index = screen(8);
  const palm = distance(screen(5),screen(17));
  if (palm < 28) return null; // Too small or edge-on for a stable measurement.
  return {
    x: (thumb.x + index.x) / 2,
    y: (thumb.y + index.y) / 2,
    gap: distance(thumb,index) / palm,
    thumb, index
  };
}

// Lesson 2. Two different thresholds prevent jitter near the pinch boundary.
export const CLOSE = 0.32;
export const OPEN = 0.55;
export function handController() {
  let armed = false, grip = null, cursor = null;
  return function update(hand, box) {
    if (!hand) {
      armed = false;
      grip = cursor = null;
      return {state:'lost'};
    }
    // Smooth the cursor by moving partway to each new sample.
    if (!cursor) cursor = {x:hand.x,y:hand.y};
    cursor.x += (hand.x-cursor.x)*0.55;
    cursor.y += (hand.y-cursor.y)*0.55;
    const {x,y} = cursor;
    const inside = x>=box.x && x<=box.x+box.w && y>=box.y && y<=box.y+box.h;
    if (hand.gap >= OPEN) {
      grip = null;
      armed = true;
    }
    if (armed && hand.gap <= CLOSE) {
      armed = false; // A pinch outside cannot catch the window on the way past.
      if (inside) grip = {dx:x-box.x, dy:y-box.y};
    }
    // Lesson 3. Preserve where you grabbed it so the panel doesn't jump.
    if (grip) return {state:'held', x,y, next:{x:x-grip.dx,y:y-grip.dy}};
    return {state:!armed?'open':inside?'ready':'aim',x,y};
  };
}
