
import trimesh
import numpy as np

# =====================================
# 1. RABBIT EAR GEOMETRY
# =====================================

# Coordinate convention:
# X = Left / Right
# Y = Base / Tip
# Z = Front / Back
#
# Positive Z = Front
# Negative Z = Back

vertices = np.array([
    [0, 100, 22],    # 0: Forward projecting tip
    [0, 80, -4],     # 1: Upper recessed transition
    [0, 50, -14],    # 2: Deepest centerline recess
    [0, 20, -5],     # 3: Lower recessed transition

    [-50, 50, 0],    # 4: Outer Left
    [50, 50, 0],     # 5: Outer Right

    [-40, 50, 12],   # 6: Raised Left contour
    [40, 50, 12],    # 7: Raised Right contour

    [-20, 0, 0],     # 8: Base Left
    [20, 0, 0]       # 9: Base Right
], dtype=float)


# =====================================
# 2. FRONT TRIANGULAR SURFACE
# =====================================

faces = np.array([
    [0, 1, 4],
    [0, 1, 5],

    [1, 4, 6],
    [1, 5, 7],

    [1, 6, 2],
    [1, 7, 2],

    [4, 6, 8],
    [5, 7, 9],

    [2, 6, 3],
    [2, 7, 3],

    [6, 3, 8],
    [7, 3, 9],

    [3, 8, 9]
], dtype=int)


ear_front = trimesh.Trimesh(
    vertices=vertices.copy(),
    faces=faces.copy(),
    process=False
)


# =====================================
# 3. CREATE CLOSED 3D EAR
# =====================================

thickness = 12.0

back_vertices = vertices.copy()
back_vertices[:, 2] -= thickness

vertex_count = len(vertices)

all_vertices = np.vstack([
    vertices,
    back_vertices
])

# Reverse back face winding
back_faces = faces[:, ::-1] + vertex_count


# Find boundary edges
edge_counts = {}

for face in faces:
    for i in range(3):

        a = int(face[i])
        b = int(face[(i + 1) % 3])

        edge = tuple(sorted((a, b)))

        edge_counts[edge] = edge_counts.get(edge, 0) + 1


boundary_edges = [
    edge
    for edge, count in edge_counts.items()
    if count == 1
]


# Create side walls
side_faces = []

for a, b in boundary_edges:

    back_A = a + vertex_count
    back_B = b + vertex_count

    side_faces.extend([
        [a, back_A, back_B],
        [a, back_B, b]
    ])


all_faces = np.vstack([
    faces,
    back_faces,
    np.array(side_faces, dtype=int)
])


ear_closed = trimesh.Trimesh(
    vertices=all_vertices,
    faces=all_faces,
    process=False
)

ear_closed.fix_normals()


# =====================================
# 4. FACETED SUBDIVISION
# =====================================

def subdivide_triangles(mesh, depth_rate=0.45):

    new_vertices = mesh.vertices.tolist()
    new_faces = []
    parent_faces = []

    for parent_index, face in enumerate(mesh.faces):

        A, B, C = face

        a, b, c = mesh.vertices[[A, B, C]]

        # Center of triangle in X and Y
        xy_center = (a[:2] + b[:2] + c[:2]) / 3.0

        # Average surface depth
        centroid_z = (a[2] + b[2] + c[2]) / 3.0

        # Local depth range
        z_values = [a[2], b[2], c[2]]

        mid_z = 0.5 * (
            min(z_values) + max(z_values)
        )

        # Adjust center depth to introduce facets
        z_center = (
            centroid_z
            + depth_rate * (mid_z - centroid_z)
        )

        center = np.array([
            xy_center[0],
            xy_center[1],
            z_center
        ], dtype=float)

        center_index = len(new_vertices)

        new_vertices.append(center.tolist())

        # Three triangular facets
        new_faces.extend([
            [A, B, center_index],
            [B, C, center_index],
            [C, A, center_index]
        ])

        parent_faces.extend([
            parent_index,
            parent_index,
            parent_index
        ])


    detailed_mesh = trimesh.Trimesh(
        vertices=np.array(new_vertices),
        faces=np.array(new_faces),
        process=False
    )

    return detailed_mesh, np.array(parent_faces)


detailed_ear, parent_faces = subdivide_triangles(
    ear_closed,
    depth_rate=0.45
)


# =====================================
# 5. MATERIAL COLORS
# =====================================

UV_PURPLE = [112, 40, 217, 255]
RUBY_RED = [197, 29, 85, 255]

front_count = len(faces)

face_colors = np.tile(
    UV_PURPLE,
    (len(detailed_ear.faces), 1)
)


# Color all descendants of original front faces ruby red
for child_index, parent_index in enumerate(parent_faces):

    if int(parent_index) < front_count:
        face_colors[child_index] = RUBY_RED


detailed_ear.visual.face_colors = face_colors


# =====================================
# 6. GEOMETRY INSPECTION
# =====================================

print("Original vertices:", len(vertices))
print("Original front faces:", len(faces))

print("Detailed vertices:", len(detailed_ear.vertices))
print("Detailed faces:", len(detailed_ear.faces))

print("Watertight:", detailed_ear.is_watertight)
print("Winding consistent:", detailed_ear.is_winding_consistent)

print("Volume:", detailed_ear.volume)


# =====================================
# 7. EXPORT AND VIEW
# =====================================

# Export if desired:
# detailed_ear.export("rabbit_ear_recessed_faceted.obj")

detailed_ear.show()
