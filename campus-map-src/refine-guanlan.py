"""Seat the existing Guanlan lecture hall lettering on the registered façade."""

import bpy
from mathutils import Matrix, Vector


BANNER = "展板-实拍文字"
TITLE = "观澜报告厅-门廊文字"
UP = Vector((0, 0, 1))


def surface(hall, material, facing):
    faces = []
    for part in hall.children_recursive:
        if part.type != "MESH" or not part.data.materials or part.data.materials[0].name != material:
            continue
        transform = part.matrix_world
        normal_matrix = transform.to_3x3().inverted().transposed()
        for polygon in part.data.polygons:
            normal = (normal_matrix @ polygon.normal).normalized()
            if normal.dot(facing) > .9 and abs(normal.dot(UP)) < .01:
                points = [transform @ part.data.vertices[index].co for index in polygon.vertices]
                faces.append((polygon.area, normal, points))
    _, normal, points = max(faces, key=lambda face: face[0])
    return normal, points


def mount(label, hall, material, thickness, center_height=None):
    facing = label.matrix_world.to_3x3() @ Vector((0, 0, 1))
    normal, points = surface(hall, material, facing.normalized())
    right = UP.cross(normal).normalized()
    xs = [point.dot(right) for point in points]
    zs = [point.z for point in points]
    height = (min(zs) + max(zs)) / 2 if center_height is None else center_height
    target = (
        right * ((min(xs) + max(xs)) / 2)
        + UP * height
        + normal * (points[0].dot(normal) + .003)
    )

    coordinates = [vertex.co.copy() for vertex in label.data.vertices]
    left, bottom, back = map(min, zip(*coordinates))
    right_edge, top, front = map(max, zip(*coordinates))
    scale = min(1, .91 * (max(xs) - min(xs)) / (right_edge - left),
                1.8 * min(height - min(zs), max(zs) - height) / (top - bottom))
    local_center = Vector(((left + right_edge) / 2, (bottom + top) / 2, back))
    depth_scale = thickness / (front - back)
    for vertex, point in zip(label.data.vertices, coordinates):
        x, y, depth = point - local_center
        vertex.co = (scale * x, scale * y, depth_scale * depth)
    label.data.update()

    world = Matrix((right, UP, normal)).transposed().to_4x4()
    world.translation = target
    label.parent = hall
    label.matrix_parent_inverse = Matrix.Identity(4)
    label.matrix_world = world


def mount_signage(hall):
    banner = bpy.data.objects.get(BANNER)
    if banner is not None:
        mount(banner, hall, "wall_letter", .006)
    title = bpy.data.objects.get(TITLE)
    if title is not None:
        mount(title, hall, "glass_6", .024, 6.99)
