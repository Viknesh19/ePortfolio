// A small path tracer for the project pictures. `SCENE` is defined by render.mjs.
// Everything is a neutral grey, so light needs only two channels: R = studio light, G = accent light.
// The site tints G with the accent colour of the current theme (src/components/ui/Art.tsx).

precision highp float;
precision highp int;
out vec4 result;
uniform vec2 uRes;
uniform int uFrame;
uniform sampler2D uSum;

const float PI = 3.14159265;
const float TAU = 6.2831853;

/* ---------------------------------------------------------------- random */
// The first choices of every path walk evenly through their range from frame to frame (steps are the
// fractions of square roots of primes), which cleans a picture up far sooner than plain noise.
uvec3 seed; // pixel, and how many choices this path has made
const float STEP[12] = float[](.4142136, .7320508, .236068, .6457513, .3166248, .6055513, .1231056, .3588989, .7958315, .3851648, .5677644, .0827625);
uint scramble(uint x) { x ^= x >> 16u; x *= 0x7feb352du; x ^= x >> 15u; x *= 0x846ca68bu; return x ^ (x >> 16u); }
float rnd() {
  uint i = seed.z++;
  bool even = i < 12u;
  uint h = scramble(seed.x + scramble(seed.y + scramble(even ? i : i + uint(uFrame) * 4096u)));
  float r = float(h >> 8u) / 16777216.;
  return even ? fract(r + float(uFrame) * STEP[i]) : r;
}

/* ---------------------------------------------------------------- shapes */
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float box(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - r; }
float rect(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float disc(vec3 p, float R, float h, float r) { vec2 d = vec2(length(p.xz) - R, abs(p.y) - h) + r; return min(max(d.x, d.y), 0.) + length(max(d, 0.)) - r; }
float ring(vec3 p, float R, float r) { return length(vec2(length(p.xz) - R, p.y)) - r; }
float rod(vec3 p, vec3 a, vec3 b, float r) { vec3 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)) - r; }
float seg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
vec2 near(vec2 a, vec2 b) { return a.x < b.x ? a : b; }

/* ---------------------------------------------------------------- materials */
const float FLOOR = 1., PAINT = 2., GLASS = 3., RUBBER = 4., METAL = 5., ACCENT = 6., WHITE = 7., PAPER = 8., GRAPHITE = 9., PRINT = 10., SCREEN = 11.;

struct Mat { float albedo, rough, f0, metal, accent; };

/* ---------------------------------------------------------------- scenes */
vec3 eye, look;
float fov, lens;
// A ball around the accent light, to aim rays at. Only worth it where that light is large: keys, figures.
const vec4 LAMP = SCENE == 6 ? vec4(1.36, .3, .68, .95) : SCENE == 7 ? vec4(0., .82, 1.5, .9) : SCENE == 8 ? vec4(.76, .1, .64, .5)
  : SCENE == 9 ? vec4(0., 1., .1, .62) : SCENE == 10 ? vec4(-.2, .33, .35, .66)
  : SCENE == 11 ? vec4(0., .02, 0., .68) : SCENE == 12 ? vec4(2.76, 1.47, 0., .4) : SCENE == 13 ? vec4(.49, .56, .18, .95) : vec4(0.);

#if SCENE == 0 /* CarTip: the car on a turntable */
void camera() { eye = vec3(5.6, 1.32, 5.); look = vec3(.1, .36, 0.); fov = 31.; lens = .02; }
const float BELT = .84;
// the cabin is one arc from bonnet to tail
float arc(float x) { return .75 + .55 * (1. - pow(abs(x + .32) / (x > -.32 ? 1.42 : 1.85), 2.2)); }
// distances to the cabin's roof (x) and side (y)
vec2 cabin(vec3 p) { return vec2((p.y - arc(p.x)) * .76, (abs(p.z) - mix(.83, .55, clamp((p.y - .76) / .54, 0., 1.))) * .9); }
vec2 map(vec3 p) {
  float z = abs(p.z), ax = abs(p.x - .03) - 1.4; // ax: along the car from the nearer axle
  float wheel = length(vec2(ax, p.y - .35));
  // body: rounded in plan, drawn down at the nose, full over the wheels and hollow between them
  float side = rect(p.xz, vec2(2.24, .95), .56) + max(p.y - .52, 0.) * .14;
  side += .035 * smoothstep(.2, .7, wheel - .4) * exp(-pow((p.y - .4) / .13, 2.)) - .03 * smoothstep(.7, .44, wheel);
  float hood = .83 - .23 * pow(smoothstep(.9, 2.45, p.x), 1.3) - .03 * smoothstep(-1.6, -2.3, p.x);
  hood += .045 * smoothstep(.45, .85, z) * smoothstep(.8, .1, abs(ax));
  float sill = .17 + .1 * smoothstep(1.7, 2.3, abs(p.x));
  float body = smax(side, max(p.y - hood, sill - p.y), .15);
  vec2 c = cabin(p);
  float top = max(smax(c.x, c.y, .16), .66 - p.y);
  float d = smin(body, top, .08);
  d = smax(d, -max(wheel - .4, .5 - z), .025);
  float id = PAINT;
  if (p.y > BELT && top < body && min(c.x, c.y) < -.095) id = GLASS; // what is left in paint is the arc over the doors
  if (p.y < .27) id = RUBBER;
  if (p.x > 1.62 && abs(p.y - .585) < .011) id = ACCENT;
  vec2 r = vec2(d * .72, id);
  vec3 w = vec3(ax, z - .83, p.y - .35);
  r = near(r, vec2(disc(w, .35, .12, .035), RUBBER));
  float a = atan(w.z, w.x), rr = length(w.xz);
  a = mod(a, TAU / 7.) - PI / 7.;
  float hub = disc(w - vec3(0., .03, 0.), .292, .1, .01);
  float gap = smax(max(rr - .264, .07 - rr), abs(rr * sin(a)) * .901 - rr * cos(a) * .434 + .02, .02);
  hub = max(hub, -max(gap, .03 - w.y));
  r = near(r, vec2(hub, METAL));
  r = near(r, vec2(disc(p + vec3(0., .06, 0.), 3.05, .06, .02), GRAPHITE));
  r = near(r, vec2(ring(p + vec3(0., .05, 0.), 3.09, .022), ACCENT));
  return near(r, vec2(p.y + .12, FLOOR));
}

#elif SCENE == 1 /* invoice OCR: a page under a scanner, its fields lifting off */
const float TURN = -.16;
void camera() { eye = vec3(2.9, 4.6, 5.4); look = vec3(0., .2, .1); fov = 32.; lens = .035; }
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  vec3 q = p; q.xz = rot(TURN) * q.xz;
  for (int i = 0; i < 5; i++) {
    vec3 s = q - vec3(float(i % 2) * .05 - .03, .02 + float(i) * .035, 0.);
    s.xz = rot(float(i - 4) * .05) * s.xz;
    r = near(r, vec2(box(s, vec3(1.25, .012, 1.75), .01), i == 4 ? PRINT : PAPER));
  }
  // scanner
  vec3 g = q - vec3(0., 0., -.15);
  float gantry = box(g - vec3(0., .72, 0.), vec3(1.72, .1, .16), .06);
  gantry = min(gantry, box(vec3(abs(g.x) - 1.62, g.y - .36, g.z), vec3(.1, .36, .16), .05));
  r = near(r, vec2(gantry, GLASS));
  r = near(r, vec2(box(g - vec3(0., .615, .02), vec3(1.45, .012, .03), .01), ACCENT));
  r = near(r, vec2(box(g - vec3(0., .176, .13), vec3(1.2, .004, .012), .004), ACCENT));
  // fields already read, floating over their lines
  r = near(r, vec2(box(q - vec3(-.55, .62, .55), vec3(.5, .035, .13), .035), GLASS));
  r = near(r, vec2(box(q - vec3(.68, .5, .55), vec3(.36, .035, .13), .035), GLASS));
  r = near(r, vec2(box(q - vec3(-.72, .46, 1.02), vec3(.33, .035, .13), .035), GLASS));
  r = near(r, vec2(box(q - vec3(.62, .74, 1.02), vec3(.42, .035, .13), .035), ACCENT));
  return r;
}

#elif SCENE == 2 /* Power Platform: a flow of connected steps */
void camera() { eye = vec3(4.4, 4.6, 6.2); look = vec3(0., .15, 0.); fov = 33.; lens = .03; }
float tile(vec3 p, vec2 at) { return box(p - vec3(at.x, .3, at.y), vec3(.62, .16, .62), .1); }
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  float t = min(tile(p, vec2(-2.3, .9)), min(tile(p, vec2(-.1, .9)), tile(p, vec2(2.2, -.9))));
  t = min(t, tile(p, vec2(2.2, .9)));
  r = near(r, vec2(t, WHITE));
  r = near(r, vec2(tile(p, vec2(-.1, -1.1)), GRAPHITE));
  // pipes
  float w = rod(p, vec3(-1.7, .3, .9), vec3(-.7, .3, .9), .06);
  w = min(w, rod(p, vec3(.5, .3, .9), vec3(1.6, .3, .9), .06));
  w = min(w, rod(p, vec3(-.1, .3, .3), vec3(-.1, .3, -.5), .06));
  w = min(w, rod(p, vec3(.5, .3, -1.1), vec3(1.1, .3, -1.1), .06));
  w = min(w, rod(p, vec3(1.1, .3, -1.1), vec3(1.3, .3, -.9), .06));
  w = min(w, rod(p, vec3(1.3, .3, -.9), vec3(1.6, .3, -.9), .06));
  r = near(r, vec2(w, METAL));
  // work in progress
  float a = min(length(p - vec3(-1.2, .3, .9)), length(p - vec3(1.05, .3, .9))) - .12;
  a = min(a, length(p - vec3(-.1, .3, -.12)) - .12);
  // icons on the tiles
  vec2 q = p.xz;
  float top = abs(p.y - .47) - .03;
  float check = min(seg(q, vec2(1.98, .92), vec2(2.14, 1.08)), seg(q, vec2(2.14, 1.08), vec2(2.44, .72))) - .05;
  a = min(a, max(check, top));
  r = near(r, vec2(a, ACCENT));
  float mark = rect(q - vec2(-2.3, .9), vec2(.27, .2), .04);
  mark = max(mark, -min(seg(q, vec2(-2.54, .74), vec2(-2.3, .94)), seg(q, vec2(-2.3, .94), vec2(-2.06, .74))) + .022);
  for (int i = 0; i < 3; i++) mark = min(mark, seg(q, vec2(-.32, .72 + float(i) * .18), vec2(.12, .72 + float(i) * .18)) - .04);
  mark = min(mark, abs(length(q - vec2(2.2, -.9)) - .22) - .035);
  mark = min(mark, min(seg(q, vec2(2.2, -.9), vec2(2.2, -1.02)), seg(q, vec2(2.2, -.9), vec2(2.3, -.86))) - .03);
  r = near(r, vec2(max(mark, top), GRAPHITE));
  // the decision step: a diamond
  vec2 dq = rot(PI / 4.) * (q - vec2(-.1, -1.1));
  r = near(r, vec2(max(abs(rect(dq, vec2(.2), .03)) - .03, top), WHITE));
  return r;
}

#elif SCENE == 3 /* data analysis: a field of bars */
void camera() { eye = vec3(5.4, 4.4, 6.4); look = vec3(0., .4, -.1); fov = 34.; lens = .045; }
float bar(vec2 c) {
  float h = .25 + 1.5 * exp(-dot(c - vec2(1., -1.), c - vec2(1., -1.)) * .14) + .28 * sin(c.x * 1.7 + 1.) * cos(c.y * 1.3) + .1 * sin(c.x * 4.1 + c.y * 2.7);
  return max(h, .12);
}
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  vec2 c = clamp(floor(p.xz / .52 + .5), vec2(-5., -4.), vec2(5., 4.));
  float d = 1e3, id = WHITE;
  for (int i = 0; i < 9; i++) {
    vec2 k = clamp(c + vec2(float(i % 3) - 1., float(i / 3) - 1.), vec2(-5., -4.), vec2(5., 4.));
    float h = bar(k);
    float e = box(p - vec3(k.x * .52, h * .5, k.y * .52), vec3(.2, h * .5, .2), .035);
    if (e < d) { d = e; id = k == vec2(1., -1.) ? ACCENT : mod(k.y, 2.) == 0. ? WHITE : GRAPHITE; }
  }
  return near(r, vec2(d, id));
}

#elif SCENE == 4 /* auto label: a parcel on the scale, its label printed */
void camera() { eye = vec3(4.6, 3., 5.6); look = vec3(.25, .62, .1); fov = 33.; lens = .03; }
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  r = near(r, vec2(box(p - vec3(-.35, .16, 0.), vec3(1.6, .16, 1.25), .06), GRAPHITE));
  r = near(r, vec2(box(p - vec3(-.35, .36, 0.), vec3(1.5, .025, 1.15), .02), METAL));
  // parcel
  vec3 b = p - vec3(-.45, 1.04, -.05); b.xz = rot(-.22) * b.xz;
  r = near(r, vec2(box(b, vec3(.92, .65, .72), .03), PAPER));
  r = near(r, vec2(box(b - vec3(0., .652, 0.), vec3(.93, .004, .1), .003), WHITE));
  r = near(r, vec2(box(b - vec3(.12, .02, .722), vec3(.46, .36, .006), .005), PRINT));
  // readout
  vec3 s = p - vec3(1.95, .62, .55); s.xz = rot(-.5) * s.xz; s.yz = rot(-.32) * s.yz;
  r = near(r, vec2(box(s, vec3(.62, .36, .05), .04), GLASS));
  r = near(r, vec2(rod(p, vec3(1.95, 0., .5), vec3(1.95, .5, .5), .06), METAL));
  r = near(r, vec2(disc(p - vec3(1.95, .03, .5), .36, .03, .02), GRAPHITE));
  return r;
}

#elif SCENE == 5 /* internal web systems: three windows */
void camera() { eye = vec3(2.6, 2.1, 7.4); look = vec3(.1, 1.12, 0.); fov = 34.; lens = .05; }
vec3 pane(vec3 p, int i) {
  vec3 q = p - (i == 0 ? vec3(-.55, 1., 1.) : i == 1 ? vec3(.25, 1.3, 0.) : vec3(1.05, 1.6, -1.));
  q.xz = rot(-.16) * q.xz;
  return q;
}
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  for (int i = 0; i < 3; i++) {
    vec3 q = pane(p, i);
    r = near(r, vec2(box(q, vec3(1.55, .98, .05), .05), GLASS));
    r = near(r, vec2(box(q - vec3(0., .84, .052), vec3(1.5, .1, .008), .008), GRAPHITE));
    float z = abs(q.z - .062) - .012;
    // a sidebar and rows; the front window has the button
    float ui = rect(q.xy - vec2(-1.22, -.14), vec2(.24, .72), .04);
    for (int k = 0; k < 4; k++) ui = min(ui, rect(q.xy - vec2(.12 - float(k % 2) * .12, .48 - float(k) * .26), vec2(.86 - float(k % 2) * .12, .07), .04));
    r = near(r, vec2(max(ui, z), SCREEN));
    float b = max(rect(q.xy - vec2(.98, -.68), vec2(.34, .12), .06), z - .01);
    if (i == 0) r = near(r, vec2(b, ACCENT));
  }
  return r;
}

#elif SCENE == 6 /* Lily's Adventure: played from the arrow keys */
void camera() { eye = vec3(3.4, 4.3, 5.4); look = vec3(.05, .2, .1); fov = 32.; lens = .04; }
float key(vec3 p, float down) {
  p.y += down;
  float k = 1. - clamp(p.y, 0., .9) * .2;
  vec3 q = vec3(p.x / k, p.y, p.z / k);
  float d = box(q - vec3(0., .42, 0.), vec3(.62, .42, .62), .13) * .85;
  return smax(d, -(length(p - vec3(0., 4.1, 0.)) - 3.32), .05);
}
vec2 map(vec3 p) {
  vec2 r = vec2(p.y + .05, FLOOR);
  r = near(r, vec2(box(p - vec3(0., .0, 0.), vec3(2.25, .1, 1.6), .09), GRAPHITE));
  for (int i = 0; i < 4; i++) {
    vec2 at = i == 0 ? vec2(0., -.68) : vec2(float(i - 2) * 1.36, .68);
    vec3 q = p - vec3(at.x, .12, at.y);
    float down = i == 3 ? .13 : 0.;
    r = near(r, vec2(key(q, down), i == 3 ? GRAPHITE : WHITE));
    // the arrow on the cap
    vec2 g = q.xz;
    g = rot(i == 0 ? 0. : i == 1 ? -PI / 2. : i == 2 ? PI : PI / 2.) * g;
    float arrow = min(seg(g, vec2(0., -.2), vec2(0., .2)), seg(vec2(abs(g.x), g.y), vec2(0., -.2), vec2(.17, -.03))) - .038;
    r = near(r, vec2(max(arrow, abs(q.y - .8 + down) - .05), i == 3 ? ACCENT : GRAPHITE));
  }
  // light under the pressed key
  r = near(r, vec2(max(abs(rect(p.xz - vec2(1.36, .68), vec2(.66), .13)) - .014, abs(p.y - .11) - .012), ACCENT));
  return r;
}

#elif SCENE == 8 /* quotation system: a price being approved */
const float TURN = -.2;
const vec2 MARK = vec2(.62, .78); // where the stamp falls, on the paper
void camera() { eye = vec3(3.1, 3.3, 5.4); look = vec3(.1, .5, .1); fov = 31.; lens = .035; }
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  vec3 q = p; q.xz = rot(TURN) * q.xz;
  for (int i = 0; i < 3; i++) {
    vec3 s = q - vec3(float(i % 2) * .08 - .03, .02 + float(i) * .032, 0.);
    s.xz = rot(float(i - 2) * .07) * s.xz;
    r = near(r, vec2(box(s, vec3(1.32, .011, 1.72), .01), i == 2 ? PRINT : PAPER));
  }
  // the approval, still glowing
  vec2 m = q.xz - MARK;
  float ink = abs(length(m) - .4) - .026;
  ink = min(ink, min(seg(m, vec2(-.17, .0), vec2(-.04, .13)), seg(m, vec2(-.04, .13), vec2(.19, -.15))) - .036);
  r = near(r, vec2(max(ink, abs(q.y - .1) - .006), ACCENT));
  // the stamp, just lifted
  vec3 s = q - vec3(MARK.x + .1, .86, MARK.y - .06);
  s.xy = rot(-.2) * s.xy; s.yz = rot(-.14) * s.yz;
  r = near(r, vec2(disc(s, .5, .07, .03), GRAPHITE));
  r = near(r, vec2(disc(s + vec3(0., .1, 0.), .46, .035, .01), RUBBER));
  r = near(r, vec2(disc(s - vec3(0., .11, 0.), .2, .05, .03), METAL));
  float neck = max(length(s.xz) - .1 - .06 * smoothstep(.45, .15, s.y), max(s.y - .7, .12 - s.y)) * .9;
  vec3 k = s - vec3(0., .86, 0.);
  return near(r, vec2(smin(neck, length(k * vec3(1., 1.12, 1.)) * .9 - .25, .14), PAINT));
}

#elif SCENE == 9 /* YumeArc: an arc of volumes around a moon */
void camera() { eye = vec3(1., 2.45, 6.3); look = vec3(0., .86, -.35); fov = 34.; lens = .045; }
const float ARC = .265; // the angle between two volumes
vec2 volume(vec3 p, float k) {
  float n = fract(sin(k * 12.9898 + 4.1) * 43758.5453), m = fract(n * 7.31);
  vec3 b = vec3(.13 + .05 * n, .72 + .3 * m, .42);
  vec3 q = p; q.xz = rot(k * ARC) * q.xz;
  q -= vec3(0., b.y, -2.15); // the spines face the moon
  float cover = max(box(q, b, .025), -box(q - vec3(0., .1, -.05), vec3(b.x - .03, b.y + .06, b.z), .01));
  vec2 r = vec2(cover, n > .55 ? WHITE : GRAPHITE);
  r = near(r, vec2(box(q - vec3(0., -.015, -.02), vec3(b.x - .028, b.y - .03, b.z - .04), .01), PAPER));
  float foil = min(abs(q.y - b.y * .62), abs(q.y + b.y * .7)) - .014;
  return near(r, vec2(max(box(q, b + .004, .025), foil), METAL));
}
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  float k = clamp(floor(atan(p.x, -p.z) / ARC + .5), -5., 5.);
  for (int i = -1; i < 2; i++) r = near(r, volume(p, clamp(k + float(i), -6., 6.)));
  vec3 m = p - vec3(0., 1., .1);
  r = near(r, vec2(length(m) - .6, ACCENT));
  m.xy = rot(.32) * m.xy; m.yz = rot(.24) * m.yz;
  r = near(r, vec2(ring(m, 1.04, .012), METAL));
  return near(r, vec2(length(m - vec3(.83, 0., .627)) - .1, WHITE));
}

#elif SCENE == 10 /* Otoko Tracker: a row of covers, one of them part watched */
void camera() { eye = vec3(-.9, 1.7, 6.6); look = vec3(0., 1.06, 0.); fov = 31.; lens = .05; }
vec3 size(float k) { return k == 0. ? vec3(.84, 1.16, .03) : vec3(.74, 1.02, .03); }
vec3 card(vec3 p, float k) { // the middle one faces us, the others turn in towards it
  float s = sign(k);
  vec3 q = p - vec3(k * .66 + s * .72, size(k).y + .02, -abs(s) * .35 - abs(k) * .2);
  q.xz = rot(s * .82) * q.xz;
  return q;
}
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  for (int i = -2; i < 3; i++) {
    vec3 q = card(p, float(i)), b = size(float(i));
    r = near(r, vec2(box(q, b, .03), GRAPHITE));
    r = near(r, vec2(max(rect(q.xy, b.xy - .035, .03), abs(q.z - b.z) - .003), PRINT));
  }
  vec3 q = card(p, 0.) - vec3(0., -.85, .32); // how far along it is
  r = near(r, vec2(box(q, vec3(.96, .095, .035), .035), GLASS));
  r = near(r, vec2(box(q - vec3(-.2, 0., .04), vec3(.64, .034, .012), .012), ACCENT));
  return near(r, vec2(length(q - vec3(.44, 0., .045)) - .07, ACCENT));
}

#elif SCENE == 11 /* Battle Chess: the knight has just taken the king */
void camera() { eye = vec3(3.1, 2.2, 5.3); look = vec3(.42, .5, .15); fov = 31.; lens = .06; }
// the turned foot and waist that every piece stands on
float stem(vec3 p, float h, float w) {
  float r = length(p.xz), t = clamp((p.y - .16) / (h - .16), 0., 1.);
  float d = smin(disc(p - vec3(0., .07, 0.), .36, .07, .05), disc(p - vec3(0., .17, 0.), .28, .045, .035), .04);
  return smin(d, max((r - mix(.24, w, pow(t, .55))) * .82, max(p.y - h, .12 - p.y)), .06);
}
float king(vec3 p) {
  float r = length(p.xz), d = stem(p, 1.04, .12);
  d = smin(d, disc(p - vec3(0., 1.05, 0.), .2, .03, .025), .03);
  d = smin(d, max((r - mix(.12, .215, clamp((p.y - 1.05) / .32, 0., 1.))) * .9, max(p.y - 1.37, 1.03 - p.y)), .03);
  d = smin(d, length((p - vec3(0., 1.36, 0.)) * vec3(1., 1.9, 1.)) * .6 - .115, .03);
  return min(d, min(box(p - vec3(0., 1.6, 0.), vec3(.036, .13, .036), .012), box(p - vec3(0., 1.61, 0.), vec3(.1, .036, .036), .012)));
}
float queen(vec3 p) {
  float r = length(p.xz), d = stem(p, .98, .11);
  d = smin(d, disc(p - vec3(0., .99, 0.), .19, .03, .025), .03);
  d = smin(d, max((r - mix(.11, .25, pow(clamp((p.y - 1.) / .32, 0., 1.), 1.4))) * .85, max(p.y - 1.32, .97 - p.y)), .03);
  float a = mod(atan(p.z, p.x), PI / 4.) - PI / 8.;
  d = max(d, -(length(vec2(r * sin(a), p.y - 1.36)) - .066));
  return min(d, length(p - vec3(0., 1.4, 0.)) - .1);
}
float rook(vec3 p) {
  float r = length(p.xz), d = stem(p, .72, .19);
  float top = max(disc(p - vec3(0., .84, 0.), .28, .15, .025), -max(r - .18, .86 - p.y));
  float a = mod(atan(p.z, p.x), PI / 3.) - PI / 6.;
  return smin(d, max(top, -max(abs(r * sin(a)) - .045, .88 - p.y)), .03);
}
float bishop(vec3 p) {
  float d = stem(p, .86, .1);
  d = smin(d, disc(p - vec3(0., .87, 0.), .18, .03, .025), .03);
  float head = length((p - vec3(0., 1.09, 0.)) * vec3(1., .72, 1.)) - .165;
  vec3 q = p - vec3(.1, 1.2, 0.); q.xy = rot(.6) * q.xy;
  d = smin(d, max(head, -max(abs(q.x) - .016, -q.y - .1)), .02);
  return min(d, length(p - vec3(0., 1.35, 0.)) - .05);
}
float knight(vec3 p) {
  float d = smin(disc(p - vec3(0., .07, 0.), .38, .07, .05), disc(p - vec3(0., .18, 0.), .29, .05, .04), .04);
  vec2 q = p.xy; // seen from the side, nose along +x
  float neck = smin(seg(q, vec2(-.05, .3), vec2(-.1, .7)) - .225, seg(q, vec2(-.1, .72), vec2(.0, 1.06)) - .185, .05);
  neck = smin(neck, seg(q, vec2(.02, .26), vec2(.1, .5)) - .17, .12);
  float head = smin(seg(q, vec2(.02, 1.06), vec2(.2, .98)) - .17, seg(q, vec2(.2, .95), vec2(.4, .84)) - .118, .1);
  float side = smin(neck, head, .06);
  side = smax(side, -(length(q - vec2(.27, .66)) - .13), .05); // under the jaw
  side = max(side, -(seg(q, vec2(.35, .79), vec2(.6, .73)) - .011)); // mouth
  float wide = mix(.17, .1, smoothstep(.5, 1.05, p.y)) - .03 * smoothstep(.15, .45, p.x);
  float horse = smax(side, abs(p.z) - wide, .1);
  float mane = max(seg(q, vec2(-.24, .5), vec2(-.12, 1.18)) - .1 - .014 * sin(p.y * 46.), abs(p.z) - .045);
  horse = smin(horse, mane, .03);
  vec3 e = vec3(p.xy, abs(p.z)); // ears, eyes
  horse = smin(horse, rod(e, vec3(-.03, 1.17, .06), vec3(-.075, 1.29, .075), .036), .03);
  horse = max(horse, -(length(e - vec3(.13, 1.05, .115)) - .03));
  return min(d, horse * .85);
}
vec2 map(vec3 p) {
  vec2 r = vec2(p.y + .34, FLOOR);
  vec2 c = floor(p.xz + .5);
  r = near(r, vec2(box(p - vec3(-.5, -.16, -.5), vec3(4.16, .155, 4.16), .03), GRAPHITE));
  r = near(r, vec2(box(p - vec3(-.5, -.1, -.5), vec3(4., .1, 4.), .002), mod(c.x + c.y, 2.) == 0. ? GRAPHITE : WHITE));
  vec3 q = p; q.xz = rot(-.28) * q.xz;
  r = near(r, vec2(knight(q / 1.12) * 1.12, WHITE));
  r = near(r, vec2(max(abs(rect(p.xz, vec2(.465), .05)) - .015, abs(p.y - .008) - .008), ACCENT));
  // the king, on its side
  q = p - vec3(.72, .355, .74); q.xz = rot(-.3) * q.xz; q.xy = rot(-.1) * q.xy;
  r = near(r, vec2(king(vec3(q.y, q.x, q.z)), GRAPHITE));
  // the rest of the board
  float dark = min(queen(p - vec3(-1., 0., -2.)), min(rook(p - vec3(1., 0., -3.)), bishop(p - vec3(-3., 0., -3.))));
  r = near(r, vec2(min(dark, rook(p - vec3(-4., 0., -1.))), GRAPHITE));
  return near(r, vec2(min(bishop(p - vec3(-2., 0., 0.)), rook(p - vec3(-3., 0., 2.))), WHITE));
}

#elif SCENE == 12 /* trading bot: daily candles and their moving average */
void camera() { eye = vec3(3.8, 1.9, 6.1); look = vec3(.16, .98, 0.); fov = 30.5; lens = .045; }
float mid(float i) { return 1.02 + .062 * i + .25 * sin(i * .95 + .5) + .1 * sin(i * 2.3); }
float average(float i) { return .98 + .062 * i + .13 * sin(i * .95 - .55); }
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  float c = clamp(floor(p.x / .46 + .5), -6., 6.);
  for (int j = -1; j < 2; j++) {
    float i = clamp(c + float(j), -6., 6.), h = fract(sin(i * 91.7 + 3.) * 437.5);
    vec3 q = p - vec3(i * .46, mid(i), 0.);
    float body = i == 6. ? .3 : .09 + .15 * h, id = i == 6. ? ACCENT : mid(i) > mid(i - 1.) ? WHITE : GRAPHITE;
    r = near(r, vec2(box(q, vec3(.145, body, .145), .03), id));
    r = near(r, vec2(rod(q, vec3(0., -body - .1 - .12 * fract(h * 9.), 0.), vec3(0., body + .08 + .14 * fract(h * 5.), 0.), .014), METAL));
    float traded = .04 + .13 * fract(h * 13.) + (i == 6. ? .12 : 0.);
    r = near(r, vec2(box(q - vec3(0., traded - mid(i), 0.), vec3(.145, traded, .145), .02), GRAPHITE));
    // the average runs just in front
    vec3 a = vec3((i - .5) * .46, average(i - .5), .3), b = vec3((i + .5) * .46, average(i + .5), .3);
    r = near(r, vec2(rod(p, a, b, .022), ACCENT));
  }
  return r;
}

#elif SCENE == 13 /* UsTime: two rings, linked */
void camera() { eye = vec3(1.7, 1.75, 5.2); look = vec3(.06, .92, .05); fov = 32.; lens = .035; }
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  p.xz = rot(-.35) * p.xz;
  vec3 q = p - vec3(-.52, 1.02, 0.);
  vec2 band = abs(vec2(length(q.xy) - .88, q.z)) - vec2(.045, .17) + .04;
  r = near(r, vec2(length(max(band, 0.)) + min(max(band.x, band.y), 0.) - .04, METAL));
  q = p - vec3(.52, .56, 0.); q.yz = rot(1.02) * q.yz; // leans through the first one
  return near(r, vec2(length(vec2(length(q.xy) - .88, q.z)) - .07, ACCENT));
}

#else /* leadership: one figure out in front of the group */
void camera() { eye = vec3(2.7, 2.5, 6.9); look = vec3(-.15, .6, .3); fov = 31.; lens = .075; }
float figure(vec3 p) {
  float t = clamp(p.y / 1.05, 0., 1.);
  float body = (length(p.xz) - mix(.33, .11, pow(t, .62))) * .8;
  body = max(body, p.y - 1.05);
  body = smin(body, disc(p - vec3(0., .06, 0.), .36, .06, .04), .06);
  body = smin(body, disc(p - vec3(0., .98, 0.), .19, .025, .02), .03);
  return smin(body, length(p - vec3(0., 1.24, 0.)) - .235, .03);
}
vec2 map(vec3 p) {
  vec2 r = vec2(p.y, FLOOR);
  vec2 c = floor(p.xz / 1.05 + .5);
  float d = figure((p - vec3(0., 0., 1.5)) / 1.12) * 1.12, id = ACCENT;
  for (int i = 0; i < 9; i++) {
    vec2 k = clamp(c + vec2(float(i % 3) - 1., float(i / 3) - 1.), vec2(-4., -6.), vec2(4., 0.));
    vec2 j = .13 * vec2(sin(k.x * 12.9 + k.y * 4.1), cos(k.x * 3.3 + k.y * 9.7));
    float e = figure(p - vec3(k.x * 1.05 + j.x, 0., k.y * 1.05 + j.y));
    if (e < d) { d = e; id = mod(k.x + k.y, 3.) == 0. ? WHITE : GRAPHITE; }
  }
  return near(r, vec2(d, id));
}
#endif

/* ---------------------------------------------------------------- printed surfaces */
#if SCENE == 4
float digit(vec2 p, int n) { // seven segments
  int m = n == 5 ? 109 : n == 7 ? 7 : n == 8 ? 127 : n == 2 ? 91 : 63;
  float d = 9.;
  if ((m & 1) > 0) d = min(d, seg(p, vec2(-.05, .11), vec2(.05, .11)));
  if ((m & 2) > 0) d = min(d, seg(p, vec2(.065, .095), vec2(.065, .015)));
  if ((m & 4) > 0) d = min(d, seg(p, vec2(.065, -.015), vec2(.065, -.095)));
  if ((m & 8) > 0) d = min(d, seg(p, vec2(-.05, -.11), vec2(.05, -.11)));
  if ((m & 16) > 0) d = min(d, seg(p, vec2(-.065, -.015), vec2(-.065, -.095)));
  if ((m & 32) > 0) d = min(d, seg(p, vec2(-.065, .095), vec2(-.065, .015)));
  if ((m & 64) > 0) d = min(d, seg(p, vec2(-.05, 0.), vec2(.05, 0.)));
  return d - .013;
}
#endif

Mat material(float id, vec3 p, vec3 n) {
  Mat m = Mat(.022, .24, .022, 0., 0.); // floor: black, polished
  if (id == PAINT) m = Mat(.2, .11, .055, 0., 0.);
  if (id == GLASS) m = Mat(.008, .05, .05, 0., 0.);
  if (id == RUBBER) m = Mat(.018, .5, .03, 0., 0.);
  if (id == METAL) m = Mat(.5, .26, .62, 1., 0.);
  if (id == ACCENT) m = Mat(0., .4, .03, 0., 3.2);
  if (id == WHITE) m = Mat(.6, .28, .045, 0., 0.);
  if (id == SCREEN) m = Mat(.3, .4, .04, 0., 0.);
  if (id == PAPER) m = Mat(.42, .7, .03, 0., 0.);
  if (id == GRAPHITE) m = Mat(.065, .3, .05, 0., 0.);
#if SCENE == 0
  if (id == PAINT && abs(p.z) > .74) {
    float seam = max(min(min(abs(p.x - .78 + (p.y - .5) * .12), abs(p.x + .36)), abs(p.x + 1.18 + (p.y - .5) * .3)) - .005, p.y - BELT);
    float handle = min(rect(p.xy - vec2(-.2, .73), vec2(.1, .011), .01), rect(p.xy - vec2(-1.02, .73), vec2(.1, .011), .01));
    if (min(seam, handle) < 0.) m.albedo = .015;
  }
#endif
#if SCENE == 1
  if (id == PRINT) {
    vec3 q = p; q.xz = rot(TURN) * q.xz; q.x += .03;
    m = Mat(.6, .6, .03, 0., 0.);
    float ink = rect(q.xz - vec2(-.75, -1.4), vec2(.3, .09), .02);
    ink = min(ink, rect(q.xz - vec2(.75, -1.42), vec2(.26, .03), .01));
    ink = min(ink, rect(q.xz - vec2(.82, -1.32), vec2(.19, .03), .01));
    for (int i = 0; i < 9; i++) {
      float y = -1. + float(i) * .235;
      float w = .3 + .22 * fract(sin(float(i) * 7.3) * 43.7);
      ink = min(ink, rect(q.xz - vec2(-1.02 + w, y), vec2(w, .028), .01));
      ink = min(ink, rect(q.xz - vec2(.84, y), vec2(.19, .028), .01));
    }
    if (ink < 0. && n.y > .5) m.albedo = .05;
  }
#endif
#if SCENE == 4
  if (id == PRINT) {
    vec3 q = p - vec3(-.45, 1.04, -.05); q.xz = rot(-.22) * q.xz; q -= vec3(.12, .02, .722);
    m = Mat(.75, .5, .03, 0., 0.);
    float bars = step(.5, fract(sin(floor((q.x + .4) * 52.) * 12.9898) * 43758.5));
    float ink = min(rect(q.xy - vec2(-.16, .25), vec2(.24, .035), .005), rect(q.xy - vec2(-.24, .15), vec2(.16, .025), .005));
    if (ink < 0. || (abs(q.x) < .38 && q.y < .06 && q.y > -.24 && bars > .5)) m.albedo = .03;
  }
  if (id == GLASS) {
    vec3 s = p - vec3(1.95, .62, .55); s.xz = rot(-.5) * s.xz; s.yz = rot(-.32) * s.yz;
    if (s.z > .04) {
      vec2 g = vec2(s.x + .05 - s.y * .12, s.y) / 1.45;
      float d = digit(g - vec2(-.28, .02), 5);
      d = min(d, length(g - vec2(-.165, -.09)) - .017);
      d = min(d, digit(g - vec2(-.05, .02), 7));
      d = min(d, digit(g - vec2(.14, .02), 8));
      d = min(d, digit(g - vec2(.33, .02), 2));
      if (d < 0.) m.accent = 3.2;
    }
  }
#endif
#if SCENE == 8
  if (id == PRINT) {
    vec3 q = p; q.xz = rot(TURN) * q.xz; q.x += .03;
    m = Mat(.6, .6, .03, 0., 0.);
    float ink = min(rect(q.xz - vec2(-.72, -1.4), vec2(.38, .085), .02), rect(q.xz - vec2(-.86, -1.2), vec2(.24, .028), .01));
    ink = min(ink, min(rect(q.xz - vec2(.86, -1.42), vec2(.24, .028), .01), rect(q.xz - vec2(.93, -1.32), vec2(.17, .028), .01)));
    ink = min(ink, min(abs(q.z + .98), abs(q.z - .2)) - .006 + step(1.1, abs(q.x)));
    for (int i = 0; i < 5; i++) {
      float y = -.82 + float(i) * .22, w = .26 + .24 * fract(sin(float(i) * 5.1 + 1.) * 43.7);
      ink = min(ink, min(rect(q.xz - vec2(-1.1 + w, y), vec2(w, .028), .01), rect(q.xz - vec2(.93, y), vec2(.17, .028), .01)));
    }
    ink = min(ink, min(rect(q.xz - vec2(-.94, .36), vec2(.16, .04), .01), rect(q.xz - vec2(-.98, 1.4), vec2(.12, .02), .01)));
    ink = min(ink, abs(q.z - 1.3) - .004 + step(.34, abs(q.x + .76)));
    if (ink < 0. && n.y > .5) m.albedo = .05;
  }
#endif
#if SCENE == 10
  if (id == PRINT) { // each cover: a sky, a moon and three ridges, lit from behind
    float k = 0., best = 9.;
    for (int i = -2; i < 3; i++) { vec3 b = size(float(i)); float d = box(card(p, float(i)), b, .03); if (d < best) { best = d; k = float(i); } }
    vec2 u = card(p, k).xy / size(k).xy;
    float h = fract(sin(k * 7.7 + 2.) * 91.3);
    m = Mat(mix(.06, .5, pow(.5 - .5 * u.y, 1.5)), .3, .04, 0., 0.);
    vec2 at = u - vec2(.5 * h - .2, .3 + .2 * fract(h * 7.));
    at.x *= size(k).x / size(k).y;
    if (length(at) < .24 + .1 * h) m.albedo = .9;
    for (int i = 0; i < 3; i++) {
      float f = float(i), y = -.12 - .27 * f + .13 * sin(u.x * (2.3 + f) + h * 20. + f * 2.) + .05 * sin(u.x * 7.1 + f * 4. + h * 9.);
      if (u.y < y) m.albedo = .22 - .085 * f;
    }
  }
#endif
#if SCENE == 11
  if (p.y < .002 && p.y > -.01) { m.albedo = id == WHITE ? .2 : .025; m.rough = .16; }
#endif
  return m;
}

/* ---------------------------------------------------------------- light */
// Three soft boxes at infinity, each a rectangle on a plane one unit away: overhead, left and behind.
const int BOXES = 3;
void softbox(int i, vec2 u, out vec3 d, out float weight) {
  vec2 c, h; float power;
  if (i == 0) { c = vec2(-.15, -.35); h = vec2(1.15, .42); power = 1.5; }
  else if (i == 1) { c = vec2(.7, .6); h = vec2(.45, .8); power = 1.8; }
  else { c = vec2(.1, .42); h = vec2(1.5, .11); power = 3.4; }
  vec2 q = c + (u * 2. - 1.) * h;
  d = i == 0 ? vec3(q.x, 1., q.y) : i == 1 ? vec3(-1., q.x, q.y) : vec3(q.x, q.y, -1.);
  float r = length(d);
  d /= r;
  weight = power * 4. * h.x * h.y / (r * r * r);
}
float studio(vec3 d) {
  float L = .012;
  vec2 q;
  if (d.y > 0.) { q = abs(d.xz / d.y - vec2(-.15, -.35)) - vec2(1.15, .42); L += 1.5 * smoothstep(.06, -.06, max(q.x, q.y)); }
  if (d.x < 0.) { q = abs(d.yz / -d.x - vec2(.7, .6)) - vec2(.45, .8); L += 1.8 * smoothstep(.06, -.06, max(q.x, q.y)); }
  if (d.z < 0.) { q = abs(d.xy / -d.z - vec2(.1, .42)) - vec2(1.5, .11); L += 3.4 * smoothstep(.03, -.03, max(q.x, q.y)); }
  return L;
}

/* ---------------------------------------------------------------- tracing */
float march(vec3 o, vec3 d, float far, out float id) {
  float t = .002;
  for (int i = 0; i < 150; i++) {
    vec2 h = map(o + d * t);
    id = h.y;
    if (h.x < .0006 * (1. + t * .15)) return t;
    t += h.x * .92;
    if (t > far) break;
  }
  return -1.;
}
vec3 normal(vec3 p) {
  vec3 n = vec3(0.);
  for (int i = 0; i < 4; i++) {
    vec3 e = .5773 * (2. * vec3((i + 3) >> 1 & 1, i >> 1 & 1, i & 1) - 1.);
    n += e * map(p + e * .0008).x;
  }
  return normalize(n);
}
void basis(vec3 n, out vec3 a, out vec3 b) {
  float s = n.z >= 0. ? 1. : -1., k = -1. / (s + n.z), j = n.x * n.y * k;
  a = vec3(1. + s * n.x * n.x * k, s * j, -s * n.x);
  b = vec3(j, s + n.y * n.y * k, -n.y);
}

vec2 trace(vec3 o, vec3 d) {
  vec2 L = vec2(0.);
  float T = 1.;
  bool mirror = true;
  float fog = 0.;
  for (int bounce = 0; bounce < 5; bounce++) {
    float id;
    float t = march(o, d, 40., id);
    if (t < 0.) {
      // the camera sees a dark room with light low on the horizon; reflections see the studio
      if (bounce == 0) L.x += .010 + .05 * exp(-abs(d.y + .02) * 14.);
      else L.x += T * (mirror ? studio(d) : .012);
      break;
    }
    vec3 p = o + d * t;
    vec3 n = normal(p);
    if (dot(n, d) > 0.) n = -n;
    Mat m = material(id, p, n);
    if (bounce == 0) fog = id == FLOOR ? 1. - exp(-max(length(p.xz) - 4., 0.) * .16) : 0.;
    if (m.accent > 0.) {
      float shade = bounce == 0 ? .4 * mix(.22, 1., pow(.5 + .5 * dot(n, vec3(-.3, .81, .5)), 1.6)) : 1.;
      L += T * m.accent * shade * vec2(.1, 1.);
      break;
    }

    if (id == SCREEN) L.x += T * .3;
    if (SCENE == 10 && id == PRINT) L.x += T * m.albedo * .75;

    // a clear coat over a diffuse base, or bare metal
    float f = m.f0 + (1. - m.f0) * pow(1. - max(dot(n, -d), 0.), 5.) * (id == FLOOR ? .35 : 1. - m.rough * .7);
    vec3 a, b;
    basis(n, a, b);
    o = p + n * .002;
    // reflections are rare but bright, so look at them more often than chance and weigh them down
    float pick = m.metal > .5 ? 1. : clamp(f, .3, .8);
    if (rnd() < pick) {
      float r2 = m.rough * m.rough, u = rnd(), v = rnd() * TAU;
      float c = sqrt((1. - u) / (1. + (r2 * r2 - 1.) * u)), s = sqrt(1. - c * c);
      vec3 h = a * cos(v) * s + b * sin(v) * s + n * c;
      d = reflect(d, h);
      if (dot(d, n) <= 0.) break;
      T *= m.metal > .5 ? mix(m.albedo, 1., f) : f / pick;
      mirror = true;
    } else {
      T *= m.albedo * (1. - f) / (1. - pick);
      // direct light from one of the soft boxes
      vec3 l; float w, skip;
      softbox(int(rnd() * 3.) % BOXES, vec2(rnd(), rnd()), l, w);
      float c = dot(n, l);
      if (c > 0. && march(o, l, 14., skip) < 0.) L.x += T * c * w * float(BOXES) / PI;
      // go on in a random direction, half of the time straight at the lamp, weighed by how likely
      // that direction was either way
      vec3 to = LAMP.xyz - p;
      float edge = 1. - LAMP.w * LAMP.w / dot(to, to);
      bool aim = LAMP.w > 0. && edge > 0.;
      edge = sqrt(max(edge, 0.));
      to = normalize(to);
      bool lampward = aim && rnd() < .5;
      if (lampward) basis(to, a, b);
      float u = rnd(), v = rnd() * TAU;
      float up = lampward ? mix(1., edge, u) : sqrt(1. - u), s = sqrt(1. - up * up);
      d = normalize(a * cos(v) * s + b * sin(v) * s + (lampward ? to : n) * up);
      float lean = dot(n, d);
      if (lean <= 0.) break;
      if (aim) T *= lean / (.5 * lean + (dot(d, to) > edge ? .25 / (1. - edge) : 0.));
      mirror = false;
    }
    if (bounce > 1) {
      float keep = clamp(T * 1.6, .06, 1.);
      if (rnd() > keep) break;
      T /= keep;
    }
  }
  return mix(min(L, vec2(6.)), vec2(.012, 0.), fog);
}

void main() {
  seed = uvec3(gl_FragCoord.xy, 0u);
  camera();
  vec2 q = (gl_FragCoord.xy + vec2(rnd(), rnd()) - .5 - uRes * .5) / uRes.y * 2.;
  vec3 f = normalize(look - eye), r = normalize(cross(f, vec3(0., 1., 0.))), u = cross(r, f);
  float k = tan(fov * PI / 360.);
  vec3 d = normalize(f + (r * q.x + u * q.y) * k);
  // thin lens
  float dist = length(look - eye), a = rnd() * TAU, s = sqrt(rnd()) * lens;
  vec3 focus = eye + d * dist / dot(d, f);
  vec3 o = eye + (r * cos(a) + u * sin(a)) * s;
  result = vec4(trace(o, normalize(focus - o)), 0., 1.) + texelFetch(uSum, ivec2(gl_FragCoord.xy), 0);
}
