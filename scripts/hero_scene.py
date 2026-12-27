# Blender 5.x (bpy) scene for the hero loop. Render: python hero_scene.py <out_dir> 0 119 640 32, then encode to public/media/hero.webm + hero.mp4.
"""Hero artwork: black glossy honey pouring onto an organic honeycomb.
Run: bl/bin/python render/hero_scene.py <out_dir> <first> <last> <res_x> <samples>
Loop length = FRAMES; every animated value is periodic in FRAMES, so frame FRAMES == frame 0.
"""
import bpy, bmesh, math, sys, random
from mathutils import Vector, noise

OUT, F0, F1, RX, SPP = sys.argv[-5], int(sys.argv[-4]), int(sys.argv[-3]), int(sys.argv[-2]), int(sys.argv[-1])
FRAMES = 120  # 5 s at 24 fps
TAU = math.tau
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------- materials ----------
def glossy_black(name, rough, coat_rough, base=0.004):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (base, base, base * 0.95, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Coat Weight"].default_value = 1.0
    b.inputs["Coat Roughness"].default_value = coat_rough
    b.inputs["IOR"].default_value = 1.5
    return m

M_LIQ = glossy_black("liquid", 0.10, 0.03, 0.003)
M_COMB = glossy_black("comb", 0.22, 0.06, 0.006)

# ---------- honeycomb: dual of a geodesic sphere, inset into open hex cells ----------
def honeycomb():
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=4, radius=1.0)
    bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
    # dual: one face per original vertex, through centroids of its surrounding faces
    cent = {f.index: f.calc_center_median().normalized() for f in bm.faces}
    dual = bmesh.new(); vmap = {}
    for f in bm.faces:
        vmap[f.index] = dual.verts.new(cent[f.index])
    for v in bm.verts:
        fs = list(v.link_faces)
        n = v.co.normalized()
        a = (fs[0].calc_center_median() - v.co).normalized()
        b_ = n.cross(a)
        fs.sort(key=lambda f: math.atan2((f.calc_center_median() - v.co).dot(b_), (f.calc_center_median() - v.co).dot(a)))
        dual.faces.new([vmap[f.index] for f in fs])
    bm.free()
    # subtle irregularity before insetting
    for v in dual.verts:
        p = v.co
        v.co = p * (1 + 0.035 * noise.noise(p * 2.3))
    res = bmesh.ops.inset_individual(dual, faces=list(dual.faces), thickness=0.018, depth=0.0, use_even_offset=True)
    # the original (now inner) faces become the holes
    inner = [f for f in dual.faces if f not in set(res["faces"])]
    bmesh.ops.delete(dual, geom=inner, context="FACES_ONLY")
    me = bpy.data.meshes.new("comb"); dual.to_mesh(me); dual.free()
    ob = bpy.data.objects.new("comb", me); sc.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = True
    s = ob.modifiers.new("solid", "SOLIDIFY"); s.thickness = 0.05; s.offset = -1; s.use_even_offset = True
    d = ob.modifiers.new("sub", "SUBSURF"); d.levels = 2; d.render_levels = 2
    ob.data.materials.append(M_COMB)
    ob.scale = (0.80, 0.80, 0.98)  # ovoid, taller than wide
    ob.location = (0.64, 0.18, -0.82)
    ob.rotation_euler = (math.radians(14), math.radians(-18), math.radians(22))
    return ob

COMB = honeycomb()

# ---------- liquid: lathe mesh from a smooth profile, rebuilt every frame ----------
def catmull(pts, z):
    """pts sorted by descending z: [(z, r)]; Catmull-Rom interpolation of r at z"""
    for i in range(len(pts) - 1):
        z0, z1 = pts[i][0], pts[i + 1][0]
        if z0 >= z >= z1:
            p0 = pts[max(i - 1, 0)][1]; p1 = pts[i][1]; p2 = pts[i + 1][1]; p3 = pts[min(i + 2, len(pts) - 1)][1]
            u = (z0 - z) / (z0 - z1)
            return 0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u ** 3)
    return pts[-1][1]

def smooth(a, b, x):
    u = min(1, max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u)

LIQ_ME = bpy.data.meshes.new("liquid")
LIQ = bpy.data.objects.new("liquid", LIQ_ME); sc.collection.objects.link(LIQ)
sub = LIQ.modifiers.new("sub", "SUBSURF"); sub.levels = 1; sub.render_levels = 1

def per(t, k=1, ph=0.0):
    return math.sin(TAU * (k * t + ph))

def pose_liquid(t):
    sw = 0.5 + 0.5 * per(t, 1, 0.0)                     # slow swell of the drop
    PR = [(3.2, 0.40), (2.2, 0.36), (1.3, 0.29), (0.75, 0.23), (0.35, 0.25), (0.0, 0.44),
          (-0.35, 0.70), (-0.75, 0.85 + 0.02 * sw), (-1.15, 0.90 + 0.03 * sw), (-1.5, 0.82 + 0.03 * sw),
          (-1.8, 0.58 + 0.02 * sw), (-2.0, 0.28), (-2.12, 0.14), (-2.6, 0.11), (-3.6, 0.10)]
    NA, NZ = 72, 180
    zt, zb = 3.2, -3.6
    bm = bmesh.new(); rows = []
    for j in range(NZ):
        z = zt + (zb - zt) * j / (NZ - 1)
        r = catmull(PR, z)
        # bead travelling down the tail once per loop
        if z < -2.1:
            v = (-2.1 - z) / 1.5
            r += 0.05 * math.exp(-(((v - t) % 1.0 - 0.5) ** 2) / 0.012)
        lean = -0.26 * smooth(0.4, -1.1, z)            # belly leans left
        fwd = -0.10 * smooth(0.4, -1.1, z)
        sway = 0.02 * per(t, 1, z * 0.12) * smooth(-0.2, 2.5, z)
        cx, cy = -0.05 + 0.05 * smooth(3.0, 0.4, z) + lean + sway, fwd
        ring = []
        for i in range(NA):
            th = TAU * i / NA
            asym = 1 + 0.10 * smooth(0.0, -1.2, z) * math.cos(th - math.pi)            # heavier left belly
            n = 1 + 0.012 * noise.noise(Vector((math.cos(th) * 2, math.sin(th) * 2, z * 1.5 + 0.6 * per(t))))
            rr = r * asym * n
            ring.append(bm.verts.new((cx + rr * math.cos(th), cy + rr * math.sin(th) * 0.92, z)))
        rows.append(ring)
    for j in range(NZ - 1):
        for i in range(NA):
            a, b_ = rows[j][i], rows[j][(i + 1) % NA]
            c, d = rows[j + 1][(i + 1) % NA], rows[j + 1][i]
            bm.faces.new((a, d, c, b_))
    bm.to_mesh(LIQ_ME); bm.free()
    for p in LIQ_ME.polygons: p.use_smooth = True
    if not LIQ_ME.materials: LIQ_ME.materials.append(M_LIQ)

# ---------- three bees: glossy striped bodies, pale translucent wings ----------
def stripe_mat():
    m = bpy.data.materials.new("stripes"); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.18; b.inputs["Coat Weight"].default_value = 1.0
    b.inputs["Coat Roughness"].default_value = 0.05
    tc = nt.nodes.new("ShaderNodeTexCoord"); wv = nt.nodes.new("ShaderNodeTexWave")
    wv.wave_type = "BANDS"; wv.bands_direction = "Z"; wv.inputs["Scale"].default_value = 2.2
    wv.inputs["Distortion"].default_value = 0.0
    rp = nt.nodes.new("ShaderNodeValToRGB")
    rp.color_ramp.interpolation = "CONSTANT"
    rp.color_ramp.elements[0].position = 0.0; rp.color_ramp.elements[0].color = (0.004, 0.004, 0.004, 1)
    rp.color_ramp.elements[1].position = 0.55; rp.color_ramp.elements[1].color = (0.30, 0.30, 0.29, 1)
    nt.links.new(tc.outputs["Object"], wv.inputs["Vector"]); nt.links.new(wv.outputs["Fac"], rp.inputs["Fac"])
    nt.links.new(rp.outputs["Color"], b.inputs["Base Color"])
    return m

def wing_mat():
    m = bpy.data.materials.new("wing"); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.85, 0.85, 0.85, 1)
    b.inputs["Roughness"].default_value = 0.15
    b.inputs["Transmission Weight"].default_value = 0.6
    b.inputs["Emission Color"].default_value = (1, 1, 1, 1); b.inputs["Emission Strength"].default_value = 0.35
    b.inputs["Alpha"].default_value = 0.55
    return m

M_STRIPE = stripe_mat(); M_WING = wing_mat()

def ellipsoid(name, r, scale, mat, parent=None, loc=(0, 0, 0)):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=16, radius=r); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob)
    ob.scale = scale; me.materials.append(mat)
    if parent: ob.parent = parent; ob.location = loc
    return ob

def bee(name, size):
    root = bpy.data.objects.new(name, None); sc.collection.objects.link(root); root.scale = (size,) * 3
    ellipsoid(name + "t", 0.055, (1, 1, 1), M_LIQ, root, (0, 0, 0))                # thorax
    ellipsoid(name + "a", 0.065, (0.95, 0.95, 1.55), M_STRIPE, root, (0, 0, -0.12))  # striped abdomen
    ellipsoid(name + "h", 0.04, (1, 1, 1), M_LIQ, root, (0, 0, 0.075))             # head
    wings = []
    for s in (-1, 1):
        wm = bpy.data.meshes.new(name + "w"); bm = bmesh.new()
        bmesh.ops.create_circle(bm, cap_ends=True, segments=20, radius=0.07); bm.to_mesh(wm); bm.free()
        w = bpy.data.objects.new(name + "w", wm); sc.collection.objects.link(w)
        w.parent = root; w.location = (s * 0.075, 0, 0.015); w.scale = (1.0, 0.42, 1.0)
        wm.materials.append(M_WING); wings.append((w, s))
    return root, wings

BEES = [bee("bee1", 1.25), bee("bee2", 1.05), bee("bee3", 0.95)]

def pose_bees(t):
    # (centre, amplitude, phase, direction): loose figure-of-eight loops in the upper half, clear of the headline
    paths = [((-0.62, -1.0, 0.28), (0.22, 0.20, 0.12), 0.00, 1),
             ((0.95, -0.9, 0.25), (0.22, 0.20, 0.15), 0.33, -1),
             ((0.10, -1.4, -0.25), (0.45, 0.20, 0.10), 0.66, 1)]
    for (ob, wings), (c, a, ph, d) in zip(BEES, paths):
        th = TAU * (t + ph) * d
        x, y, z = c[0] + a[0] * math.sin(th), c[1] + a[1] * math.cos(th), c[2] + a[2] * math.sin(2 * th)
        dx, dz = a[0] * math.cos(th) * d, 2 * a[2] * math.cos(2 * th) * d       # heading from the path tangent
        ob.location = (x, y, z)
        ob.rotation_euler = (math.radians(68) + 0.35 * math.atan2(dz, 1.0), 0, math.atan2(dx, 0.4) * 0.9)
        for w, s in wings:  # flap 40 times per loop (8 Hz), stays periodic
            w.rotation_euler = (0, s * math.radians(20 + 40 * math.sin(TAU * 40 * t)), 0)

# ---------- lights: black world, softboxes ----------
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs["Color"].default_value = (0, 0, 0, 1)

def softbox(name, loc, rot, sx, sy, strength, falloff="QUADRATIC_SPHERE"):
    """emissive panel whose brightness falls off from centre to edge -> soft gradient reflections"""
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=0.5); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; o.scale = (sx, sy, 1)
    o.visible_camera = False; o.visible_shadow = False
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Location"].default_value = (0, 0, 0); mp.inputs["Scale"].default_value = (2.0, 2.0, 1)
    gr = nt.nodes.new("ShaderNodeTexGradient"); gr.gradient_type = falloff
    em = nt.nodes.new("ShaderNodeEmission"); out = nt.nodes.new("ShaderNodeOutputMaterial")
    pw = nt.nodes.new("ShaderNodeMath"); pw.operation = "POWER"; pw.inputs[1].default_value = 1.6
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"]); nt.links.new(mp.outputs["Vector"], gr.inputs["Vector"])
    nt.links.new(gr.outputs["Fac"], pw.inputs[0]); nt.links.new(pw.outputs[0], em.inputs["Strength"])
    em.inputs["Color"].default_value = (strength, strength, strength, 1)
    nt.links.new(em.outputs[0], out.inputs[0]); me.materials.append(m)
    return o

def aim(o, target=(0, 0, -0.6)):
    d = Vector(target) - o.location
    o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

for nm, loc, sx, sy, st in [
    ("key",   (-2.8, -3.0, 2.0), 2.4, 3.6, 24.0),
    ("front", (-0.6, -3.4, 0.4), 1.6, 2.2, 10.0),  # front-left box: round sheen on the belly   # broad key: big soft gradient on the drop
    ("strip", (2.0, -2.6, 1.6), 0.7, 5.0, 18.0),    # tall narrow box: long streak down the stream
    ("rimR",  (2.6, 2.2, 0.4), 1.6, 4.0, 14.0),     # back right rim
    ("rimL",  (-2.8, 2.0, 0.0), 1.4, 3.5, 9.0),    # back left rim
    ("top",   (0.6, -1.4, 3.4), 3.0, 2.0, 9.0),    # top sheen on the comb
    ("low",   (-0.8, -2.6, -3.2), 2.0, 1.2, 4.0),
    ("rimLo", (2.4, 1.6, -2.6), 1.4, 2.4, 10.0),   # back-low-right rim: separates drop bottom and comb from black  # low kicker for the underside of the drop
]:
    aim(softbox(nm, loc, (0, 0, 0), sx, sy, st))

# ---------- camera ----------
cam = bpy.data.cameras.new("cam"); cam.lens = 58; cam.sensor_width = 36
co = bpy.data.objects.new("cam", cam); sc.collection.objects.link(co); sc.camera = co
co.location = (0.20, -6.9, -0.80)
co.rotation_euler = (math.radians(90.0), 0, math.radians(1.0))

# ---------- render settings ----------
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"
sc.cycles.samples = SPP; sc.cycles.use_denoising = True
try: sc.cycles.denoiser = "OPENIMAGEDENOISE"
except Exception: pass
sc.cycles.max_bounces = 6; sc.cycles.glossy_bounces = 4; sc.cycles.transmission_bounces = 2
sc.render.resolution_x = RX; sc.render.resolution_y = int(RX * 1.25); sc.render.resolution_percentage = 100
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - High Contrast"
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGB"
sc.render.film_transparent = False
sc.view_settings.exposure = 1.1
sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = 0.4

for f in range(F0, F1 + 1):
    t = (f % FRAMES) / FRAMES
    pose_liquid(t); pose_bees(t)
    sc.frame_set(f)
    sc.render.filepath = f"{OUT}/f{f:04d}.png"
    bpy.ops.render.render(write_still=True)
    print("frame", f, flush=True)
