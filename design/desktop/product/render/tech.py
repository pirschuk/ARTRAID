"""Заготовки композиции блока «Как работает» (технология, для всех товаров): step-1…4.png. Blender 5.1 (bpy 5.1.2, Python 3.13).
   Запуск: python tech.py <полный путь к папке> <ширина, px> <сэмплы> [номера сцен]. Помощники те же, что в how.py."""
import bpy, sys, math, random
from mathutils import Vector
out, size, samples = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
todo = [int(x) for x in sys.argv[4:]] or [1, 2, 3, 4] #[int(x) for x in sys.argv[4:]] or [1, 2, 3, 4]
lin = lambda c: ((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4)
rgb = lambda h: tuple(lin(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)) + (1,)
YAW, PITCH = .16, .3
BG, BLUE, DEEP, ORANGE, CORAL = '#E4E9F7', '#486CF0', '#1F4FD8', '#FF8A3D', '#ED5454'

def mat(color, rough=.35, trans=0, sss=0, emit=0, alpha=1, coat=0, ior=1.45):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    s = lambda k, v: b.inputs[k].__setattr__('default_value', v)
    s('Base Color', rgb(color)); s('Roughness', rough); s('Transmission Weight', trans); s('Subsurface Weight', sss); s('IOR', ior)
    s('Subsurface Radius', (.3, .12, .08)); s('Coat Weight', coat); s('Alpha', alpha)
    if emit: s('Emission Color', rgb(color)); s('Emission Strength', emit)
    return m
def done(o, m, smooth=True):
    o.data.materials.append(m)
    if smooth and o.type == 'MESH':
        for p in o.data.polygons: p.use_smooth = True
    return o
def ball(p, r, m, scale=(1, 1, 1), seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=p, segments=seg, ring_count=seg // 2); o = bpy.context.object; o.scale = scale; return done(o, m)
def box(p, dim, m, bevel=.12):
    bpy.ops.mesh.primitive_cube_add(size=1, location=p); o = bpy.context.object; o.scale = dim; bpy.ops.object.transform_apply(location=False, rotation=False)
    b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 12; return done(o, m)
def surf(f, n, m, wrap=False):
    """сетка по функции f(u, v), u и v от 0 до 1"""
    vs = [f(i / n, j / n) for i in range(n + 1) for j in range(n + 1)]
    fs = [(i * (n + 1) + j, (i + 1) * (n + 1) + j, (i + 1) * (n + 1) + j + 1, i * (n + 1) + j + 1) for i in range(n) for j in range(n)]
    me = bpy.data.meshes.new('s'); me.from_pydata(vs, [], fs); me.update(); o = bpy.data.objects.new('s', me); bpy.context.collection.objects.link(o); return done(o, m)
def pillow(c, w, d, h, m):
    def side(sg):
        def f(u, v):
            a, b = u * 2 - 1, v * 2 - 1
            k = max(0, (1 - abs(a) ** 3.2) * (1 - abs(b) ** 3.2)) ** .5
            return (c[0] + a * w / 2 * (1 - .09 * (1 - b * b)), c[1] + b * d / 2 * (1 - .09 * (1 - a * a)), c[2] + sg * h / 2 * k)
        return f
    surf(side(1), 90, m); surf(side(-1), 90, m)
def tube(pts, r, m, closed=False):
    cu = bpy.data.curves.new('c', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 12; cu.use_fill_caps = True
    s = cu.splines.new('POLY'); s.points.add(len(pts) - 1); s.use_cyclic_u = closed; s.use_smooth = True
    for q, p in zip(s.points, pts): q.co = (*p, 1)
    o = bpy.data.objects.new('t', cu); bpy.context.collection.objects.link(o); cu.materials.append(m); return o
def head(p, direction, r, h, m):
    bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=0, depth=h, location=p, vertices=64); o = bpy.context.object
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector(direction).to_track_quat('Z', 'Y')
    b = o.modifiers.new('b', 'BEVEL'); b.width = .05; b.segments = 8; b.limit_method = 'ANGLE'; return done(o, m)
def area(loc, energy, sz, color='#FFFFFF', target=(0, 0, .4)):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = energy; l.size = sz; l.color = rgb(color)[:3]; o = bpy.data.objects.new('a', l); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)

def stage(dist=8.8, target=(0, 0, .75)):
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = samples; s.cycles.use_denoising = True; s.cycles.max_bounces = 10; s.cycles.transparent_max_bounces = 12
    s.render.resolution_x = size; s.render.resolution_y = size * 9 // 16; s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = rgb('#EEF2FF'); w.node_tree.nodes['Background'].inputs[1].default_value = .74
    # пол плавно уходит в стену, чтобы не было линии горизонта
    fm = mat('#DCE3F8', .9)
    surf(lambda u, v: ((v - .5) * 60, -14 + 26 * min(u / .6, 1) + (5 * math.sin(max(0, u - .6) / .4 * math.pi / 2)), 14 * (1 - math.cos(max(0, u - .6) / .4 * math.pi / 2))), 60, fm)
    area((-4, -5, 8), 520, 5); area((6, -2, 5), 180, 4, '#CFDBFF'); area((1, 6, 6), 260, 4, '#FFE4D2')
    c = bpy.data.cameras.new('c'); c.lens = 70; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; o = bpy.data.objects.new('c', c); d = Vector((YAW, -1, PITCH)).normalized() * dist; o.location = Vector(target) + d
    o.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); s.camera = o
    random.seed(7); return s


RED = '#E5484D'
def grad(axis, a, b, stops):
    """цвет по координате: от a до b"""
    m = mat('#FFFFFF', .5, coat=.15); nt = m.node_tree; N = nt.nodes; L = nt.links
    g = N.new('ShaderNodeNewGeometry'); sp = N.new('ShaderNodeSeparateXYZ'); mr = N.new('ShaderNodeMapRange'); cr = N.new('ShaderNodeValToRGB')
    mr.inputs[1].default_value = a; mr.inputs[2].default_value = b
    L.new(g.outputs['Position'], sp.inputs[0]); L.new(sp.outputs[axis], mr.inputs[0]); L.new(mr.outputs[0], cr.inputs[0]); L.new(cr.outputs[0], N['Principled BSDF'].inputs['Base Color'])
    e = cr.color_ramp.elements
    while len(e) < len(stops): e.new(.5)
    for k, (p, c) in zip(e, stops): k.position = p; k.color = rgb(c)
    return m
def figure(limbs, m, off=(0, 0, 0), vox=.035):
    """человечек: цепочки шаров (точка, точка, радиус, радиус) сливаются в одно гладкое тело"""
    vs, fs = [], []
    for p, q, r1, r2 in limbs:
        p, q = Vector(p), Vector(q); n = max(2, int((q - p).length / .05))
        for i in range(n + 1):
            t = i / n; c = p.lerp(q, t) + Vector(off); r = r1 + (r2 - r1) * t; b = len(vs)
            for a in range(9):
                for o in range(16):
                    th = math.pi * a / 8; ph = 2 * math.pi * o / 16; vs.append((c.x + r * math.sin(th) * math.cos(ph), c.y + r * math.sin(th) * math.sin(ph), c.z + r * math.cos(th)))
            fs += [(b + a * 16 + o, b + a * 16 + (o + 1) % 16, b + (a + 1) * 16 + (o + 1) % 16, b + (a + 1) * 16 + o) for a in range(8) for o in range(16)]
    me = bpy.data.meshes.new('f'); me.from_pydata(vs, [], fs); me.update(); o = bpy.data.objects.new('f', me); bpy.context.collection.objects.link(o); o.data.materials.append(m)
    k = o.modifiers.new('r', 'REMESH'); k.mode = 'VOXEL'; k.voxel_size = vox; k.use_smooth_shade = True
    k = o.modifiers.new('s', 'SMOOTH'); k.factor = .5; k.iterations = 14
    return o
def arrow(p, q, r, m, hr=2.3, hl=3.4):
    p, q = Vector(p), Vector(q); d = (q - p).normalized(); e = q - d * r * hl
    tube([p, p.lerp(e, .5), e + d * r * .3], r, m); ball(p, r, m, seg=32); head(e + d * r * hl / 2, d, r * hr, r * hl, m)
def uturn(x, y, top, low, w, r):
    a, b = mat(RED, .4, coat=.3), mat(ORANGE, .4, coat=.3); z = low + w
    tube([(x - w, y, top), (x - w, y, (top + z) / 2), (x - w, y, z)] + [(x - w * math.cos(t), y, z - w * math.sin(t)) for t in [math.pi / 2 * i / 16 for i in range(1, 17)]], r, a); ball((x - w, y, top), r, a, seg=32)
    tube([(x + w * math.sin(t), y, z - w * math.cos(t)) for t in [math.pi / 2 * i / 16 for i in range(17)]] + [(x + w, y, (top + z) / 2), (x + w, y, top - .1)], r, b); head((x + w, y, top + .12), (0, 0, 1), r * 2.3, r * 3.4, b)
cloth = lambda: mat(BLUE, .6, coat=.1)

def slab(W=7.2, D=2.6, seed=3):
    """материал Артрейд в разрезе: синяя ткань, внутри микросферы. Верх на z = 1.3"""
    c = cloth(); box((0, D / 2 - .1, .09), (W, D, .18), c, .08); box((0, D / 2 - .1, 1.21), (W, D, .18), c, .08)
    box((0, D - .2, .65), (W, .2, 1.1), c, .05)
    for sg in (1, -1): box((sg * (W / 2 - .09), D / 2 - .1, .65), (.18, D, 1.3), c, .08)
    w = mat('#FFFFFF', .2, coat=.7); g = mat('#CBD8FF', .18, coat=.7); r = .172; n = int((W - .4) / (2 * r)); x0 = -(n - 1) * r
    for y in (.1, .45):
        for j in range(3):
            for i in range(n - (j % 2)): ball((x0 + i * 2 * r + (r if j % 2 else 0), y, .18 + r + j * r * 1.72), r, g if (i * 3 + j) % 4 == 0 else w, seg=32)
def cells(x, z, r, a, b, sq=1): ball((x, .5, z), r, a, (1, 1, sq), 64); ball((x + .03, .5 - r * .86, z), r * .42, b, (1, .5, sq), 48)
TOP = 1.3
def one():
    s = stage(10.4, (0, 0, 1.45)); slab()
    sk = mat('#F3C3A5', .5, sss=.15, coat=.1); t = TOP; y = .95
    F = [((7.5, y, t + 1.0), (3.9, y, t + .64), .74, .62), ((3.9, y, t + .64), (1.5, y, t + .5), .62, .46), ((1.5, y, t + .5), (.9, y, t + .42), .46, .42), ((.9, y - .3, t + .34), (-.5, y - .42, t + .3), .34, .29), ((.9, y + .1, t + .36), (-.5, y + .1, t + .32), .36, .31), ((.9, y + .4, t + .34), (-.4, y + .55, t + .28), .33, .27)]
    for dy, L, r in ((-.62, 1.45, .2), (-.2, 1.85, .215), (.24, 1.95, .215), (.66, 1.6, .2)): F += [((-.45, y + dy * .8, t + .3), (-.5 - L * .5, y + dy, t + .36), r + .02, r), ((-.5 - L * .5, y + dy, t + .36), (-.5 - L, y + dy * 1.05, t + .2), r, r * .86)]
    F += [((.75, y - .5, t + .32), (.2, y - 1.02, t + .28), .26, .22), ((.2, y - 1.02, t + .28), (-.35, y - 1.15, t + .2), .21, .18)]
    figure(F, sk, vox=.03)
    for x in (-1.55, .55, 2.5): uturn(x, -.42, t + (.5 if x > 1 else .42), .28, .33, .115)
    return s
def two():
    s = stage(10.4, (0, 0, 1.75)); slab()
    for z, h, c in ((TOP + .13, .24, '#FF7B33'), (TOP + .56, .58, '#FF9A5E'), (TOP + 1.15, .56, '#FFBE97'), (TOP + 1.73, .56, '#FFE3D4')): box((0, 1.1, z), (6.4, 2.2, h), mat(c, .5, sss=.15, coat=.15), .1)
    for x in (-2, 0, 2): arrow((x, -.5, .72), (x, -.5, TOP + 1.95), .13, mat('#F0531C', .4, coat=.3))
    return s
def vessel(zc, R, L=7.2, k=.14, y0=.5):
    f = lambda d: (lambda u, v: ((u - .5) * L, y0 + (R(u) + d) * math.sin(math.radians(-25) + math.radians(230) * v), zc - (R(u) + d) * math.cos(math.radians(-25) + math.radians(230) * v)))
    wall = grad('X', -1.7, .5, [(0, '#C7A6B4'), (1, '#F2646C')]); inn = grad('X', -1.7, .5, [(0, '#E6D3DA'), (1, '#FFC6BC')])
    surf(f(k), 110, wall); surf(f(0), 110, inn)
    for v in (0, 1): surf(lambda u, q, v=v: f(k * q)(u, v), 110, wall)
    for u in (0, 1): surf(lambda q, v, u=u: f(k * q)(u, v), 90, wall)
def three():
    s = stage(10.4, (0, 0, 1.85)); slab(); zc = 2.72
    vessel(zc, lambda t: .27 + .71 / (1 + math.exp(-(t - .4) * 24)))
    red = mat('#DB2B36', .35, coat=.4)
    def cell(p, r, rot):
        for sg in (1, -1):
            o = surf(lambda u, v: (u * r * math.cos(v * 2 * math.pi), u * r * math.sin(v * 2 * math.pi), sg * r * .5 * math.sqrt(max(0, 1 - u * u)) * (.42 + 1.9 * u * u - 1.15 * u ** 4)), 36, red); o.location = p; o.rotation_euler = rot
    for x in (-3.15, -2.4, -1.65): cell((x, .45, zc), .2, (1.2, .3, 0))
    for i, (x, z) in enumerate([(-.5, .05), (.1, .42), (.2, -.4), (.8, .02), (1.3, .5), (1.45, -.45), (2, .05), (2.5, .5), (2.65, -.45), (3.15, .08)]): cell((x, .45, zc + z), .28, (1.1 + .25 * (i % 3), .35 * (-1) ** i, 0))
    for x in (.35, 1.6, 2.85): arrow((x, -.55, .7), (x, -.55, 1.95), .12, mat(ORANGE, .4, coat=.3))
    return s
def four():
    s = stage(10.4, (0, 0, 1.85)); slab(); z = 2.45
    ga, gb = mat('#A9AEC0', .7), mat('#7C8298', .7); ca, cb = mat('#FFA79B', .35, sss=.2, coat=.5), mat('#EF5350', .35, coat=.5); dk = mat('#5B6178', .7)
    for x, dz in ((-2.75, 0), (-1.5, .12)): cells(x, z + dz, .55, ga, gb, .84)
    for x, zz, r in ((-3.45, 3.0, .11), (-2.2, 3.2, .13), (-2.12, 1.85, .12), (-.85, 3.05, .1), (-3.4, 1.9, .1), (-.95, 1.8, .11), (-2.9, 3.3, .09), (-1.45, 3.35, .09)): ball((x, .1, zz), r, dk, seg=24)
    arrow((-.6, .2, z + .05), (.45, .2, z + .05), .14, mat(BLUE, .4, coat=.3))
    for x, dz in ((1.35, .1), (2.8, .1)): cells(x, z + dz, .72, ca, cb)
    for x in (1.35, 2.8): arrow((x, -.55, .6), (x, -.55, 1.5), .11, mat(ORANGE, .4, coat=.3))
    return s
for k in todo:
    s = [one, two, three, four][k - 1](); s.render.filepath = f'{out}/step-{k}.png'; bpy.ops.render.render(write_still=True); print('готово', k)
