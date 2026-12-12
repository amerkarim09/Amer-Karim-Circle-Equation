// Amer Karim Circle Equation - a circle read from its equation, the centre and radius even when the
// equation is not in the standard form, whether a point or a line cuts it, and the tangent at a point (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // x^2 + y^2 + Dx + Ey + F = 0 read into a centre and a radius by completing the square
  function fromGeneral(D, E, F) {
    var d = num(D, 'معامل x');
    var e = num(E, 'معامل y');
    var f = num(F, 'الحد الثابت');
    var centreX = -d / 2;
    var centreY = -e / 2;
    var radiusSquared = centreX * centreX + centreY * centreY - f;
    if (radiusSquared < 0) throw new Error('نصف القطر مربع سالب، فالمعادلة دي مش دايرة');
    var r = Math.sqrt(radiusSquared);
    if (r === 0) throw new Error('نصف القطر صفر، فالمعادلة دي نقطة مش دايرة');
    return { centre: { x: centreX, y: centreY }, radius: r, radiusSquared: radiusSquared, general: { D: d, E: e, F: f } };
  }

  function fromStandard(centreX, centreY, radius) {
    var cx = num(centreX, 'إحداثي x للمركز');
    var cy = num(centreY, 'إحداثي y للمركز');
    var r = positive(radius, 'نصف القطر');
    return {
      centre: { x: cx, y: cy },
      radius: r,
      radiusSquared: r * r,
      general: { D: -2 * cx, E: -2 * cy, F: cx * cx + cy * cy - r * r }
    };
  }

  function distanceToCentre(circle, x, y) {
    var px = num(x, 'إحداثي x للنقطة');
    var py = num(y, 'إحداثي y للنقطة');
    var dx = px - circle.centre.x;
    var dy = py - circle.centre.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function pointPosition(circle, x, y) {
    var d = distanceToCentre(circle, x, y);
    var where = d < circle.radius - 1e-12 ? 'داخل الدايرة' : (d > circle.radius + 1e-12 ? 'خارج الدايرة' : 'على الدايرة');
    return { distance: d, radius: circle.radius, where: where };
  }

  // a line y = m x + c against the circle: the discriminant decides the number of meetings
  function lineMeets(circle, m, c) {
    var slope = num(m, 'ميل الخط');
    var intercept = num(c, 'الجزء المقطوع');
    var cx = circle.centre.x, cy = circle.centre.y, r = circle.radius;
    // substitute and collect: (1+m^2) x^2 + 2(m(c-cy)-cx) x + (cx^2 + (c-cy)^2 - r^2) = 0
    var a = 1 + slope * slope;
    var b = 2 * (slope * (intercept - cy) - cx);
    var cc = cx * cx + (intercept - cy) * (intercept - cy) - r * r;
    var disc = b * b - 4 * a * cc;
    var kind = disc > 1e-12 ? 'قاطع في نقطتين' : (disc < -1e-12 ? 'لا يقطع الدايرة' : 'مماس للدايرة');
    var points = [];
    if (Math.abs(disc) <= 1e-12) {
      var x0 = -b / (2 * a);
      points.push({ x: x0, y: slope * x0 + intercept });
    } else if (disc > 0) {
      var sq = Math.sqrt(disc);
      var x1 = (-b + sq) / (2 * a), x2 = (-b - sq) / (2 * a);
      points.push({ x: x1, y: slope * x1 + intercept });
      points.push({ x: x2, y: slope * x2 + intercept });
    }
    return { kind: kind, discriminant: disc, points: points };
  }

  function tangentAt(circle, x, y) {
    var pos = pointPosition(circle, x, y);
    if (pos.where !== 'على الدايرة') throw new Error('النقطة مش على الدايرة، فمفيش مماس عندها');
    var dx = Number(x) - circle.centre.x;
    var dy = Number(y) - circle.centre.y;
    if (Math.abs(dy) < 1e-12) {
      // the radius is horizontal, so the tangent is vertical
      return { vertical: true, x: Number(x), slope: null };
    }
    var slope = -dx / dy;
    var intercept = Number(y) - slope * Number(x);
    return { vertical: false, slope: slope, intercept: intercept, line: 'y = ' + slope + 'x + ' + intercept };
  }

  var api = {
    fromGeneral: fromGeneral,
    fromStandard: fromStandard,
    distanceToCentre: distanceToCentre,
    pointPosition: pointPosition,
    lineMeets: lineMeets,
    tangentAt: tangentAt
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CircleEquation = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);