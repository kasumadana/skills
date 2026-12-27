---
name: asset-3d
description: >-
  Brief, build and check characterful, reusable 3D assets for animation and
  games: concept and silhouette, topology for deformation, scale and naming,
  UVs and materials, rig needs, export and a library layout. Use when
  planning or reviewing a 3D character, prop or environment asset, writing a
  modelling brief, preparing assets for Blender, Roblox or a game engine, or
  organising a reusable asset library.
license: MIT
---

# 3D asset

A characterful asset reads at a glance, deforms cleanly and drops into the
next project without fixes.

## 1. Brief (before modelling)

- Purpose and target: animation film, Roblox, game engine, real-time or
  rendered. This sets every budget below.
- Personality in 3 adjectives, and the one feature people should remember.
- Shape language: round (friendly), square (stable), triangle (sharp,
  dangerous). Mix with intent.
- References: 5-10 images for shape, material and motion, each with a note
  on what to take from it.
- Deliverables and budget: triangle count, texture size, rig, number of
  variants.

## 2. Readability check

Fill the silhouette black. Is it recognisable at thumbnail size and from the
main camera angle? If not, push proportions before adding detail.

## 3. Build rules

- Real-world scale (1 unit = 1 metre in Blender). Origin at the base or the
  pivot it rotates around. Apply transforms before export.
- Quads where it will deform; edge loops around eyes, mouth, shoulders,
  elbows, knees and fingers. Keep poles away from joints.
- Detail goes in normal maps when the budget is tight, not in geometry.
- Consistent texel density across one asset. PBR materials (base colour,
  roughness, metallic, normal). Reuse a shared palette or trim sheet where
  it fits the library.
- Names: `type_name_variant` (for example `chr_fox_red`, `prop_lantern_a`);
  no `Cube.001`.
- Target limits change (for example Roblox mesh and texture limits): check
  the platform's current docs before you finalise.

## 4. Rig and animation readiness

T- or A-pose for characters, symmetric where the design allows, joint
placement checked by test poses (squash, reach, crouch, extremes of the face).

## 5. Export and library

- glTF 2.0 for most engines and web, FBX where the pipeline needs it.
  Re-import the export once to confirm scale, normals and materials.
- Library layout per asset:
  `assets/<type>/<name>/{source/, export/, textures/, preview.png, README.md}`.
  The README holds purpose, budget, licence, and change notes.

## Output

The brief as a filled checklist, or for a review: findings ordered by
impact (readability, deformation, budget, export) with the fix for each.
