"""Четыре 3D-картинки блока «Как работает» (img/step-1…4.webp). Blender 5.1 (pip install bpy==5.1.2, Python 3.13), Cycles на процессоре.
   Запуск: python how.py <папка> <ширина, px> <сэмплы> [номера сцен]. Дальше PNG → webp. Кадр горизонтальный 16:9. Цвета — токены сайта, фон — как под фото товара (#E4E9F7)."""
import bpy, sys, math, random
from mathutils import Vector
out, size, samples = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
todo = [int(x) for x in sys.argv[4:]] or [1, 2, 3, 4]
lin = lambda c: ((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4)
rgb = lambda h: tuple(lin(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)) + (1,)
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
    c = bpy.data.cameras.new('c'); c.lens = 70; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; o = bpy.data.objects.new('c', c); d = Vector((.3, -1, .6)).normalized() * dist; o.location = Vector(target) + d
    o.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); s.camera = o
    random.seed(7); return s

def one():  # тепло уходит вниз, микросферы возвращают его вверх
    s = stage(9.2, (0, 0, 1.25))
    pillow((0, 0, .45), 5.6, 2.7, .95, mat(BLUE, .55, coat=.15))
    glass = mat('#FFFFFF', .02, trans=1, ior=1.3); white = mat('#F6F8FF', .18, coat=.6)
    pts = []
    for _ in range(9000):
        r = random.uniform(.09, .2); x, y = random.uniform(-2.2, 2.2), random.uniform(-.92, .92)
        if all((x - a) ** 2 + (y - b) ** 2 > (r + q) ** 2 for a, b, q in pts): pts.append((x, y, r))
        if len(pts) > 128: break
    for i, (x, y, r) in enumerate(pts):
        z = .45 + .475 * max(0, (1 - abs(x / 2.8) ** 3.2) * (1 - abs(y / 1.35) ** 3.2)) ** .5
        ball((x, y, z + r * .72), r, glass if i % 3 else white, seg=32)
    for x, m in ((-1.8, mat(ORANGE, .3, coat=.5, emit=.12)), (-.6, mat('#FF7E41', .3, coat=.5, emit=.12)), (.6, mat('#FF6A48', .3, coat=.5, emit=.12)), (1.8, mat(CORAL, .3, coat=.5, emit=.12))):
        R = .24; z0 = 1.62
        p = [(x - R, 0, 2.75 - i * (2.75 - z0) / 10) for i in range(11)] + [(x - R * math.cos(a), 0, z0 - R * math.sin(a)) for a in [math.pi * i / 24 for i in range(1, 24)]] + [(x + R, 0, z0 + i * .85 / 10) for i in range(11)]
        tube(p, .085, m); ball(p[0], .085, m); head((x + R, 0, z0 + 1.02), (0, 0, 1), .21, .4, m)
    return s
def two():  # слои ткани прогреваются снизу, термометр
    s = stage(9, (0, 0, 1.1))
    pillow((0, 0, .3), 5.6, 2.7, .62, mat(BLUE, .55, coat=.15))
    x = -.45
    for z, h, c in ((.84, .46, '#E5383F'), (1.27, .36, '#F4695A'), (1.62, .3, '#FFA46B'), (1.88, .18, '#FFD9C2')):
        box((x, 0, z), (3.5, 1.7, h), mat(c, .38, sss=.25, coat=.35), .08)
    gx, gy = 1.85, -.55
    glass = mat('#FFFFFF', .03, trans=1, ior=1.12); red = mat(CORAL, .25, coat=.6, emit=.25); wh = mat('#FFFFFF', .3, coat=.4)
    tube([(gx, gy, .95 + i * 1.75 / 10) for i in range(11)], .2, glass); ball((gx, gy, 2.7), .2, glass); ball((gx, gy, .92), .36, glass)
    ball((gx, gy, .92), .28, red); tube([(gx, gy, .95 + i * 1.25 / 10) for i in range(11)], .09, red); ball((gx, gy, 2.2), .09, red)
    for i in range(5): box((gx + .24 + (.05 if i % 2 else .1), gy, 1.5 + i * .27), (.14 if i % 2 else .24, .06, .06), wh, .025)
    return s
def three():  # сосуд в разрезе и поток клеток крови
    s = stage(target=(0, 0, 1.15))
    ax = lambda t: Vector((-3 + 6 * t, .22 * math.sin(t * 7), 1.15 + .2 * math.sin(t * 8)))
    def shell(R, a0, a1):
        def f(u, v):
            c = ax(u); a = a0 + (a1 - a0) * v; return (c.x, c.y + R * math.cos(a), c.z + R * math.sin(a))
        return f
    wall, inner = mat('#F0707A', .35, sss=.2, coat=.4), mat('#FFB9B4', .4, coat=.3)
    A0, A1 = math.radians(196), math.radians(424)  # открытая сторона смотрит на камеру
    surf(shell(.98, A0, A1), 100, wall); surf(shell(.82, A0, A1), 100, inner)
    for a in (A0, A1):
        surf(lambda u, v, a=a: (lambda c, r: (c.x, c.y + r * math.cos(a), c.z + r * math.sin(a)))(ax(u), .82 + .16 * v), 100, wall)
    for u in (0, 1):
        surf(lambda p, v, u=u: (lambda c, r, a: (c.x, c.y + r * math.cos(a), c.z + r * math.sin(a)))(ax(u), .82 + .16 * v, A0 + (A1 - A0) * p), 60, wall)
    red = mat('#E0313B', .3, sss=.15, coat=.5)
    def cell(p, r, rot):  # двояковогнутый диск
        def f(sg):
            def g(u, v):
                q = u; a = v * 2 * math.pi; z = sg * r * .5 * math.sqrt(max(0, 1 - q * q)) * (.42 + 1.9 * q * q - 1.15 * q ** 4); return (q * r * math.cos(a), q * r * math.sin(a), z)
            return g
        for sg in (1, -1):
            o = surf(f(sg), 40, red); o.location = p; o.rotation_euler = rot
    ps = []
    for _ in range(12000):
        t, a, q, r = random.uniform(.03, .97), random.uniform(0, 6.28), random.uniform(0, .48), random.uniform(.25, .32)
        c = ax(t); p = Vector((c.x, c.y + q * math.cos(a), c.z + q * math.sin(a)))
        if all((p - b).length > .47 for b in ps):
            ps.append(p); cell(p, r, (random.uniform(-.9, .9), random.uniform(.5, 1.5), random.uniform(-.6, .6)))
        if len(ps) > 31: break
    return s
def four():  # клетки ткани и круг обновления
    s = stage(target=(0, 0, 1.3))
    body = mat('#FFB3A8', .12, trans=.82, ior=1.18, coat=.6); core = mat(CORAL, .35, coat=.5); fresh = mat('#A9C0FF', .1, trans=.82, ior=1.18, coat=.6); fcore = mat(BLUE, .35, coat=.5)
    C = Vector((0, 0, 1.35)); L = [(0, 0, 0, .62, 1)]
    for i in range(6):
        a = i * math.pi / 3 + .3; L.append((.92 * math.cos(a), .92 * math.sin(a) * .8, .12 * (-1) ** i, .5 + .04 * (i % 2), 0))
    L += [(.1, .1, .86, .46, 0), (-.05, -.1, -.86, .44, 0), (-1.72, .1, .3, .5, 0), (-1.62, -.1, -.5, .42, 0), (1.72, 0, -.25, .5, 0), (1.66, .1, .58, .42, 0)]
    for x, y, z, r, f in L:
        p = C + Vector((x, y, z)); ball(p, r, fresh if f else body, seg=64); ball(p + Vector((.05, -.05, .02)), r * .42, fcore if f else core)
    m = mat(BLUE, .3, coat=.5); R = 1.75
    n = Vector((.25, -.55, .8)).normalized(); e = Vector((1, 0, 0)); e = (e - n * e.dot(n)).normalized(); g = n.cross(e)
    P = lambda a: C + e * math.cos(a) * 3 + g * math.sin(a) * R
    for k in (0, math.pi):
        a0, a1 = k + .25, k + math.pi - .42
        pts = [P(a0 + (a1 - a0) * i / 60) for i in range(61)]; tube(pts, .1, m); ball(pts[0], .1, m)
        d = (P(a1 + .02) - P(a1)).normalized(); head(pts[-1] + d * .2, d, .26, .5, m)
    return s
for k in todo:
    s = [one, two, three, four][k - 1](); s.render.filepath = f'{out}/step-{k}.png'; bpy.ops.render.render(write_still=True); print('готово', k)
