# Amer Karim — Circle Equation

The circle in coordinate geometry as a working page: the centre and radius from the general equation, where a
point sits relative to the circle, whether a line cuts it in two points, touches it or misses it, and the tangent
at a point on the circle.

Live page: <https://amerkarim09.github.io/Amer-Karim-Circle-Equation/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **Completing the square** on x² + y² + Dx + Ey + F = 0 to get the centre (−D/2, −E/2) and the radius from
  centre² − F, refusing an equation whose radius squared comes out negative (not a circle) or zero (a single
  point).
- **The reverse**: centre and radius back to D, E and F, which is the check that the two forms agree.
- **Where a point sits**: its distance from the centre against the radius, named as inside, on, or outside.
- **A line against the circle**: substitute y = mx + c, collect the quadratic and read the discriminant, which
  gives two points, a tangency or no meeting, with the coordinates of the points when there are any.
- **The tangent at a point on the circle**: slope −(x − a)/(y − b) from the radius, with the vertical case handled
  properly instead of dividing by zero.
- Refusals: an equation that is not a circle, a zero radius, a point that is not on the circle when a tangent is
  asked for, and text where a number belongs.

## Worked cases

- x² + y² − 4x − 6y + 9 = 0 has centre (2, 3) and radius 2, and the point (3, 4) sits on it.
- x² + y² = 25 with the line y = 3 cuts at (±4, 3); with y = 5 it is a tangent at (0, 5); with y = 6 it misses.
- The tangent to x² + y² = 25 at (3, 4) is y = −0.75x + 6.25, and at (5, 0) it is the vertical line x = 5.

## What it does not do

No ellipse, parabola or hyperbola, no circle through three given points, and no arcs or sectors (that is a
separate tool). The line is given as y = mx + c, so a vertical line is not an input.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks a general equation and
its reverse, a circle at the origin, the three positions of a point, the three cases of a line with the
discriminant and the coordinates where it cuts, the tangent at a sloping point and at the two axis points
including the vertical one, every refusal, and that the file defines its global in a bare context with no module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, two sections, Arabic labels, numbers isolated left to right.
- `test/circle.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.