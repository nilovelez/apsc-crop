# Status

Version 1.3 is published on WordPress.org and works on WordPress 7.2: the shortcode and the block were tested with a block theme and a classic theme. A review of the code found issues to fix in a maintenance release. The fixes have not been started: they are waiting for Nilo's approval.

Findings, most important first:

- Only the first calculator on a page works, because the script looks up elements by fixed IDs.
- The 2/3" sensor uses a 4.50x crop factor; the usual value is about 3.93x.
- `Tested up to` in `readme.txt` is 6.8, which Plugin Check reports as an error on WordPress 7.2.
- The block uses API version 1, deprecated since WordPress 6.9.
- The plugin name differs between `readme.txt` and the plugin header.
- The code does not follow the WordPress Coding Standards; most of it can be fixed automatically.

## Log

Newest entries first. One per work session, brief.

- 2026-12-25: guppy/STATUS.md created. Reviewed version 1.3; the fixes are pending approval.
