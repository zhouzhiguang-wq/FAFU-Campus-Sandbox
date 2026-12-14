"""The crown, stair windows and projecting end balconies below the roof of 鹿鸣苑⑧."""


def window(frame, x, edge, z, width, height, glass, *, transom=False):
    # Keep the dark reveal visible around the glazing and clear the granite base.
    frame.box("dorm_frame", x, edge + .083, z, width, .048, height)
    frame.box(glass, x, edge + .118, z, width - .085, .029, height - .085)
    frame.box("dorm_frame", x + width * .11, edge + .142, z, .042, .028, height - .065)
    if transom:
        frame.box("dorm_frame", x, edge + .144, z + height * .28,
                  width - .05, .025, .042)


def front_elevation(frame, x, edge, width, floors, *, tower, outer_side=1):
    """Add façade details on the +Y side of one mass in the dorm's local frame."""
    box = frame.box
    for floor in range(floors):
        base = .48 + floor * 2.96
        if tower:
            shaft_glass = "night_glass_warm" if floor == 4 else "entry_glass_shade"
            shaft_width = width * .22
            window(frame, x, edge, base + 1.47, shaft_width, 2.46, shaft_glass,
                   transom=True)
            for sign in (-1, 1):
                pane_x = x + sign * width * .365
                glass = "night_glass_cool" if (sign == 1 and floor == floors - 2) else "entry_glass_shade"
                window(frame, pane_x, edge, base + 1.64, width * .094, .71, glass)
                # The shallow blind wall panels flank the stair glass on each level.
                panel_x = x + sign * width * .178
                panel_w = width * .048
                box("photo_inset", panel_x, edge + .035, base + 1.49, panel_w, .033, 1.88)
                box("entry_mosaic", panel_x, edge + .063, base + 1.45,
                    panel_w - .075, .029, 1.79)
            continue

        # Window sizes and positions are mirrored on the two recessed wings.
        stair_x = x - outer_side * width * .16
        lit = floor == 1 or floor >= floors - 3
        window(frame, stair_x, edge, base + 1.43, width * .142, 2.26,
               "night_glass_cool" if lit else "entry_glass_shade", transom=True)
        slot_lit = floor in (1, floors - 2, floors - 1)
        window(frame, x + outer_side * width * .051, edge, base + 1.77,
               width * .173, .43, "night_glass_cool" if slot_lit else "entry_glass_shade")

        deck_x = x + outer_side * width * .322
        deck_w = width * .296
        deck_d = 1.04
        box("dorm_trim", deck_x, edge + deck_d / 2, base, deck_w, deck_d, .17)
        door_lit = floor in (2, floors - 2)
        window(frame, deck_x, edge, base + 1.16, deck_w * .70, 2.12,
               "night_glass_cool" if door_lit else "entry_glass_shade")
        for rail_z in (.29, .55, .81, 1.06):
            box("dorm_frame", deck_x, edge + deck_d - .037, base + rail_z,
                deck_w - .09, .042, .054 if rail_z == 1.06 else .033)
            for end in (-1, 1):
                box("dorm_frame", deck_x + end * (deck_w / 2 - .06),
                    edge + deck_d / 2, base + rail_z, .038, deck_d - .08, .037)
        for post in (-.48, 0, .48):
            box("dorm_frame", deck_x + post * deck_w, edge + deck_d - .045,
                base + .55, .046, .048, 1.05)
