import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const C = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("a circle from its general equation", () => {
  const c = C.fromGeneral(-4, -6, 9);
  close(c.centre.x, 2);
  close(c.centre.y, 3);
  close(c.radius, 2);
  close(c.radiusSquared, 4);
  assert.equal(c.general.D, -4);
});

test("a circle from its centre and radius, back to the general form", () => {
  const c = C.fromStandard(2, 3, 2);
  assert.equal(c.general.D, -4);
  assert.equal(c.general.E, -6);
  assert.equal(c.general.F, 9);
  close(c.radius, 2);
});

test("the origin as a centre", () => {
  const c = C.fromGeneral(0, 0, -9);
  close(c.centre.x, 0);
  close(c.centre.y, 0);
  close(c.radius, 3);
});

test("a point inside, on or outside", () => {
  const c = C.fromStandard(0, 0, 5);
  close(C.distanceToCentre(c, 3, 4), 5);
  assert.equal(C.pointPosition(c, 3, 4).where, "على الدايرة");
  assert.equal(C.pointPosition(c, 0, 0).where, "داخل الدايرة");
  assert.equal(C.pointPosition(c, 6, 0).where, "خارج الدايرة");
});

test("a line that cuts in two, touches, or misses", () => {
  const c = C.fromStandard(0, 0, 5);
  const cut = C.lineMeets(c, 0, 0);
  assert.equal(cut.kind, "قاطع في نقطتين");
  close(cut.points.length, 2);
  const touch = C.lineMeets(c, 0, 5);
  assert.equal(touch.kind, "مماس للدايرة");
  close(touch.points[0].x, 0);
  close(touch.points[0].y, 5);
  const miss = C.lineMeets(c, 0, 6);
  assert.equal(miss.kind, "لا يقطع الدايرة");
  assert.equal(miss.points.length, 0);
});

test("the two points where a line cuts", () => {
  const c = C.fromStandard(0, 0, 5);
  const r = C.lineMeets(c, 0, 3);
  assert.equal(r.points.length, 2);
  close(Math.abs(r.points[0].x), 4);
  close(r.points[0].y, 3);
  close(r.points[1].y, 3);
});

test("the tangent at a point on the circle", () => {
  const c = C.fromStandard(0, 0, 5);
  const t = C.tangentAt(c, 3, 4);
  close(t.slope, -0.75);
  close(t.intercept, 6.25);
  const top = C.tangentAt(c, 0, 5);
  assert.equal(top.vertical, false);
  close(top.slope, 0);
  const side = C.tangentAt(c, 5, 0);
  assert.equal(side.vertical, true);
  close(side.x, 5);
});

test("what it refuses, and the global for a bare page", () => {
  assert.throws(() => C.fromGeneral(0, 0, 5), /نصف القطر مربع سالب/);
  assert.throws(() => C.fromGeneral(0, 0, 0), /نصف القطر صفر/);
  assert.throws(() => C.fromStandard(0, 0, 0), /أكبر من صفر/);
  assert.throws(() => C.fromStandard(0, 0, "abc"), /لازم يكون رقم/);
  assert.throws(() => C.tangentAt(C.fromStandard(0, 0, 5), 0, 0), /مش على الدايرة/);
  assert.throws(() => C.pointPosition(C.fromStandard(0, 0, 5), "abc", 0), /لازم يكون رقم/);

  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.CircleEquation.fromGeneral, "function");
  const c = box.CircleEquation.fromGeneral(-4, -6, 9);
  close(c.centre.x, 2);
  close(c.radius, 2);
});