=== APS-C Crop Calculator ===
Contributors: nilovelez
Author: Nilo Vélez
Author URI: https://www.nilovelez.com/
Tags: photography, calculator, crop factor, focal length, aperture
Requires at least: 6.3
Tested up to: 7.2
Requires PHP: 8.2
Stable tag: 1.3.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A simple calculator to determine equivalent focal lengths and apertures based on crop factors for photographic lenses.

== Description ==

APS-C Crop calculator is a lightweight WordPress plugin that helps photographers understand how their lenses will perform on different sensor sizes. It calculates the equivalent focal length and aperture values when using lenses on cameras with different crop factors.

= Features =

* Real-time calculation of equivalent focal lengths and apertures
* Support for various crop factors (APS-C, Micro 4/3, 1-inch, etc.)
* Clean and responsive design
* No jQuery dependency
* Optimized performance (scripts and styles only load when needed)
* Gutenberg block support

== Installation ==

1. Upload the `apsc-crop` folder to the `/wp-content/plugins/` directory
2. Activate the plugin through the 'Plugins' menu in WordPress
3. Use the shortcode `[apsc_crop_calculator]` in any post or page or add the block through the editor

== Usage ==

1. Enter the focal length of your lens in millimeters
2. Enter the aperture value (f-number)
3. Select the crop factor of your camera
4. The calculator will automatically show the equivalent values for a full-frame camera

== Screenshots ==

1. The calculator interface

== Changelog ==

= 1.3.1 =
* Fixed pages with several calculators: only the first one worked
* Fixed the crop factor of 2/3" sensors (3.93x instead of 4.50x)
* The aperture field accepts values such as f/0.95
* Updated the block to version 3 of the block API
* Tested up to WordPress 7.2
* Requires WordPress 6.3 and PHP 8.2 or later

= 1.3 =
* Added Gutenberg block support
* Fixed JavaScript translations
* Improved code organization
* Added proper text domain loading

= 1.2 =
* Normalized all CSS classes to use underscores
* Added unique prefixes to all IDs and functions
* Updated shortcode to use consistent naming
* Improved code organization and maintainability

= 1.1 =
* Implemented real-time calculation (removed calculate button)
* Improved form field styling and consistency
* Optimized performance by loading assets only when needed
* Removed jQuery dependency

= 1.0 =
* Initial release

== Upgrade Notice ==

= 1.3.1 =
Fixes pages with several calculators and the crop factor of 2/3" sensors. Requires WordPress 6.3 and PHP 8.2 or later.

= 1.3 =
This version adds Gutenberg block support and improves JavaScript translations. 