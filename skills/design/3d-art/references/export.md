# Export and library

## Format

- **glTF / GLB:** web, most engines, general exchange.
- **FBX:** where the engine's animation import still expects it.
- **USD:** film pipelines, scene assembly, Apple devices.
- **STL / 3MF:** printing.

Check the destination's current limits on triangles, textures, bones and materials at its own docs before the final pass.

## Before export

Transforms applied, origin where it stands or turns, normals outward, no stray or doubled geometry, modifiers settled, one unit scale, correct up axis, only the needed bones and clips, textures power of two and packed as the target expects.

## After export

Open the file in the destination, or a neutral viewer. Compare size, direction, shading seams, transparency, each clip's length and loop. Read the counts from the exported file, not from the source.

## Library

`<kind>_<name>_<variant>`, such as `prop_lantern_red`. Each asset has its source, export, textures, preview image, and a short note with purpose, counts, licence and origin. Lower-detail versions carry `_lod1`, `_lod2`.
