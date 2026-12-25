# Status

Version 1.3.1 is finished and tagged. It requires WordPress 6.3 and PHP 8.2, and passes the WordPress Coding Standards and Plugin Check. It is not published yet: WordPress.org still has 1.3. Next step, when Nilo approves it: commit it to the WordPress.org SVN.

Left for later, not decided:

- The arrows of the aperture field move in steps of 0.05, too slow for large values. Nilo has ideas for the next version.
- `languages/` is not needed, because WordPress.org serves the language packs. Its files still have the old 2/3" string.
- The icons in `assets/` are twice the size their names say.

## Log

Newest entries first. One per work session, brief.

- 2026-12-25: raised the minimum versions to WordPress 6.3 and PHP 8.2, tagged 1.3.1 and prepared the SVN copy. The SVN commit is pending.
- 2026-12-25: prepared version 1.3.1 (several calculators on a page, 2/3" crop factor, aperture step, block API version 3, coding standards) and added the development tooling. Publishing it is pending.
- 2026-12-25: guppy/STATUS.md created. Reviewed version 1.3; the fixes are pending approval.
