export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function crosses(a, b, c, d) {
  const turn = (p, q, r) => (q.x-p.x)*(r.y-p.y) - (q.y-p.y)*(r.x-p.x);
  const side = (p, q, r) => Math.abs(turn(p,q,r)) < 1e-8 ? 0 : Math.sign(turn(p,q,r));
  const on = (p, q, r) => r.x >= Math.min(p.x,q.x) && r.x <= Math.max(p.x,q.x) &&
    r.y >= Math.min(p.y,q.y) && r.y <= Math.max(p.y,q.y);
  const u=side(a,b,c), v=side(a,b,d), w=side(c,d,a), z=side(c,d,b);
  return (u*v<0 && w*z<0) || (!u&&on(a,b,c)) || (!v&&on(a,b,d)) ||
    (!w&&on(c,d,a)) || (!z&&on(c,d,b));
}

export function polygonMetrics(points) {
  if (points.length < 3) return null;
  let area = 0, perimeter = 0;
  for (let i=0; i<points.length; i++) {
    const a = points[i], b = points[(i+1)%points.length];
    if (distance(a,b) < 1e-6) return null;
    for (let j=i+2; j<points.length; j++) {
      if (i===0 && j===points.length-1) continue;
      if (crosses(a,b,points[j],points[(j+1)%points.length])) return null;
    }
    perimeter += distance(a,b);
    area += a.x*b.y-b.x*a.y;
  }
  return Math.abs(area)>1e-6 ? {area:Math.abs(area)/2,perimeter} : null;
}

export function calibration(points, meters) {
  const span = points.length===2 ? distance(...points) : 0;
  return span>0 && Number.isFinite(+meters) && +meters>0 ? +meters/span : null;
}
