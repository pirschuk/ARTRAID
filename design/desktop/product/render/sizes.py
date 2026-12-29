"""Подушки сверху в точных пропорциях для блока «Размеры» (img/top-<размер>.webp, фон прозрачный).
   Ткань раздувает симуляция Blender (Cloth + давление), поэтому складки у шва настоящие. Кадр обрезается по подушке: ширина картинки = ширина изделия.
   Запуск: python sizes.py <папка> <px на сантиметр> <сэмплы> [размеры: 32x32 …]. Blender 5.1 (bpy==5.1.2, Python 3.13)."""
import bpy, sys, math
out, ppc, samples = sys.argv[1], float(sys.argv[2]), int(sys.argv[3])
todo = sys.argv[4:] or ['32x32', '50x40', '60x40', '70x50', '160x40']
lin = lambda c: ((c / 12.92) if c <= .04045 else ((c + .055) / 1.055) ** 2.4)
rgb = lambda h: tuple(lin(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)) + (1,)
for name in todo:
    W, H = (int(x) / 10 for x in name.split('x'))  # 1 единица = 10 см
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene
    # два полотна с общим краем
    st = .075; nx, ny = round(W / st), round(H / st); vs, ids = [], {}
    for side in (1, -1):
        for i in range(nx + 1):
            for j in range(ny + 1):
                edge = i in (0, nx) or j in (0, ny)
                if edge and side == -1: ids[side, i, j] = ids[1, i, j]; continue
                r = .22; x, y = i / nx * W - W / 2, j / ny * H - H / 2
                # скруглённые углы
                cx, cy = max(abs(x) - (W / 2 - r), 0), max(abs(y) - (H / 2 - r), 0); d = math.hypot(cx, cy)
                if cx and cy and d > r: k = r / d; x = math.copysign(W / 2 - r + cx * k, x); y = math.copysign(H / 2 - r + cy * k, y)
                ids[side, i, j] = len(vs); vs.append((x, y, 0 if edge else side * .03))
    fs = [tuple(ids[sd, *p] for p in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))[::sd]) for sd in (1, -1) for i in range(nx) for j in range(ny)]
    me = bpy.data.meshes.new('p'); me.from_pydata(vs, [], fs); me.update(); o = bpy.data.objects.new('p', me); bpy.context.collection.objects.link(o)
    c = o.modifiers.new('c', 'CLOTH'); q = c.settings; q.quality = 8; q.mass = .3; q.use_pressure = True; q.uniform_pressure_force = .74 if W < 4 else .85
    q.tension_stiffness = q.compression_stiffness = 22; q.shear_stiffness = 8; q.bending_stiffness = .02; q.effector_weights.gravity = 0; q.air_damping = 3
    c.collision_settings.use_collision = False; c.point_cache.frame_end = 60
    sub = o.modifiers.new('s', 'SUBSURF'); sub.levels = sub.render_levels = 2
    for f in range(1, 61): s.frame_set(f)
    for p in me.polygons: p.use_smooth = True
    m = bpy.data.materials.new('m'); m.use_nodes = True; n = m.node_tree; b = n.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = rgb('#1450C8'); b.inputs['Roughness'].default_value = .62; b.inputs['Sheen Weight'].default_value = .35
    t = n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 14; g = n.nodes.new('ShaderNodeBump'); g.inputs['Strength'].default_value = .05
    n.links.new(t.outputs['Fac'], g.inputs['Height']); n.links.new(g.outputs['Normal'], b.inputs['Normal']); me.materials.append(m)
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); X = [v.co.x for v in e.vertices]; Y = [v.co.y for v in e.vertices]; Z = [v.co.z for v in e.vertices]
    w, h = max(X) - min(X), max(Y) - min(Y); print('готово', name, 'высота', round((max(Z) - min(Z)) * 10, 1), 'ширина', round(w * 10, 1), 'x', round(h * 10, 1))
    o.scale = (W / w, H / h, 1); o.location = (-(max(X) + min(X)) / 2 * W / w, -(max(Y) + min(Y)) / 2 * H / h, 0)
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; cam.ortho_scale = max(W, H); co = bpy.data.objects.new('c', cam); co.location = (0, 0, 20); bpy.context.collection.objects.link(co); s.camera = co
    for loc, en, sz in (((-W / 2 - 4, H / 2 + 5, 3.2), 1300, 2), ((W / 2 + 5, -4, 7), 260, 6)):
        l = bpy.data.lights.new('a', 'AREA'); l.energy = en * (1 + W / 12); l.size = sz; lo = bpy.data.objects.new('a', l); lo.location = loc
        from mathutils import Vector
        lo.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(lo)
    w_ = bpy.data.worlds.new('w'); s.world = w_; w_.use_nodes = True; w_.node_tree.nodes['Background'].inputs[0].default_value = rgb('#EEF2FF'); w_.node_tree.nodes['Background'].inputs[1].default_value = .4
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = samples; s.cycles.use_denoising = True; s.render.film_transparent = True; s.view_settings.view_transform = 'Standard'
    s.render.resolution_x, s.render.resolution_y = round(W * 10 * ppc), round(H * 10 * ppc); s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.render.filepath = f'{out}/top-{name}.png'; bpy.ops.render.render(write_still=True)
