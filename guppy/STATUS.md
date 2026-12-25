# Status

Version 1.3.1 is published on WordPress.org and matches the 1.3.1 tag. It requires WordPress 6.3 and PHP 8.2.

The next version is a redesign of the calculator, still a prototype outside this repository (a private page titled "Calculadora de recorte" in Nilo's Claude account). The plugin code has not been touched. Next: Nilo keeps correcting the prototype; when he approves it, present a plan to move it to the plugin and wait for his confirmation.

What the prototype has, after the first corrections:

- Focal length and aperture are set with compact rulers that are dragged like lens rings. They also take the keyboard and typed values. The aperture moves in third stops.
- The sensor dropdown shows each sensor size to scale.
- The result shows the illustration of the icon in two modes: zoom (fixed circle, the image grows) and crop (fixed image, the circle shrinks). The scale is real, with 16 mm on full frame as the widest view, and an "out of range" notice beyond the limits.

To settle about the prototype:

- Nilo will do the illustration himself, with more detail in the center. The current one is heavy: about 450 KB, 180 KB compressed.
- Whether the aperture also blurs the image, whether the panel is always dark or follows the theme, and how dark the area outside the crop is.
- In the plugin, the strings must be in English and translatable. The prototype is in Spanish and uses the Barlow font.

Left for later, not decided:

- The arrows of the aperture field in 1.3.1 move in steps of 0.05, too slow for large values. The redesign would replace that field.
- `languages/` is not needed, because WordPress.org serves the language packs. Its files still have the old 2/3" string.
- The icons in `assets/` are twice the size their names say.

## Log

Newest entries first. One per work session, brief.

- 2026-12-26: designed the new calculator as a prototype and went through the first corrections with Nilo (real scale, shorter rulers, even shading, no aperture drawing). No plugin code changed.
- 2026-12-25: published 1.3.1 on WordPress.org (SVN r3891955) and checked the API and the published zip.
- 2026-12-25: raised the minimum versions to WordPress 6.3 and PHP 8.2, tagged 1.3.1 and prepared the SVN copy. The SVN commit is pending.
- 2026-12-25: prepared version 1.3.1 (several calculators on a page, 2/3" crop factor, aperture step, block API version 3, coding standards) and added the development tooling. Publishing it is pending.
- 2026-12-25: guppy/STATUS.md created. Reviewed version 1.3; the fixes are pending approval.
