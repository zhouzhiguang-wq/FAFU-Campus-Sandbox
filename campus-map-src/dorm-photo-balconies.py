"""Add the stepped balcony fronts visible in the ground-level dormitory photos."""

import random


def add_galleries(frame, x, y, width, *, side=1, first_floor=3.2, floors=7,
                  storey=2.96, bays=4, depth=1.15, seed=0):
    """Build along local X, from the existing wall at Y outward toward side.

    first_floor is the elevation of the top of the first balcony slab.
    width encompasses all bays, including both end walls. The existing wall
    supplies the back of the recess; omit existing balcony geometry here.
    """
    if (side not in (-1, 1) or bays < 1 or floors < 1 or storey <= 1.8
            or depth < .5 or width / bays < 1.25):
        raise ValueError("Gallery dimensions must leave room for the doors and guards")
    rng = random.Random(seed)
    bay_width = width / bays
    left = x - width / 2
    box = frame.box
    for start in range(0, bays, 2):
        count = min(2, bays - start)
        group_width = bay_width * count
        group_x = left + (start + count / 2) * bay_width
        # Alternate the front line in pairs while keeping the glazing on the wall.
        projection = depth * (1 if start % 4 == 0 else .79)
        edge = y + side * projection
        half_depth = y + side * projection / 2
        height = floors * storey
        return_width = min(.22, .075 * bay_width)
        for end in (-1, 1):
            end_x = group_x + end * (group_width - return_width) / 2
            box("dorm_trim", end_x, half_depth, first_floor + height / 2,
                return_width, projection, height)
        panel_width = min(.74, .21 * bay_width)
        for level in range(floors + 1):
            slab = first_floor + level * storey
            box("dorm_trim", group_x, half_depth, slab - .12,
                group_width, projection, .24)
            if level == floors:
                break
            clear_height = storey - .24
            if count == 2:
                box("dorm_louvre", group_x, edge - side * .075,
                    slab + clear_height / 2, panel_width, .13, clear_height)
            for index in range(count):
                bay_left = left + (start + index) * bay_width
                opening_left = bay_left + (return_width if index == 0 else panel_width / 2)
                opening_right = bay_left + bay_width - (return_width if index == count - 1 else panel_width / 2)
                middle = (opening_left + opening_right) / 2
                opening = opening_right - opening_left
                window_width = opening * .80
                window_height = min(2.21, clear_height * .87)
                window_z = slab + .05 + window_height / 2
                # Real windows break the repetition of the pale balcony frames.
                light = rng.random()
                glass = ("night_glass_cool" if light < .43 else
                         "night_glass_warm" if light < .49 else "dorm_glass")
                box("dorm_frame", middle, y + side * .048, window_z,
                    window_width + .10, .082, window_height + .08)
                box(glass, middle, y + side * .101, window_z,
                    window_width, .033, window_height)
                box("dorm_frame", middle + window_width * .09, y + side * .135,
                    window_z, .051, .036, window_height)
                box("dorm_frame", middle, y + side * .138,
                    window_z + window_height * .30, window_width, .036, .047)
                rail_y = edge - side * .045
                for rail_z in (.27, .50, .74, 1.02):
                    box("dorm_frame", middle, rail_y, slab + rail_z,
                        opening, .049, .055 if rail_z == 1.02 else .032)
                for post in (-.49, 0, .49):
                    box("dorm_frame", middle + opening * post, rail_y,
                        slab + .52, .042, .051, 1.04)
                if opening >= 1.5 and rng.random() < .35:
                    drying_y = y + side * projection * .63
                    box("court_metal", middle, drying_y, slab + clear_height - .21,
                        opening * .83, .034, .033)
                    for offset in (-.22, .09):
                        cloth_x = middle + opening * offset
                        cloth_width = min(.40, opening * .17)
                        top = slab + clear_height - .20
                        hem = top - rng.uniform(.40, .71)
                        # The fold gives each hanging silhouette two visible faces.
                        points = ((cloth_x, drying_y, top),
                                  (cloth_x + cloth_width, drying_y, top),
                                  (cloth_x + cloth_width, drying_y + side * .06, hem),
                                  (cloth_x + cloth_width * .42, drying_y + side * .14, hem - .04),
                                  (cloth_x, drying_y, hem))
                        cloth = rng.choice(("dorm_soffit", "entry_glass_shade", "photo_inset"))
                        for polygon in ((0, 1, 2, 3), (0, 3, 4)):
                            order = polygon if side == 1 else reversed(polygon)
                            frame.face(cloth, *(points[i] for i in order))
