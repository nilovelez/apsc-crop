/* eslint-disable */
/* global wp */

( function( blocks, element, blockEditor ) {
	var el = element.createElement;
	var registerBlockType = blocks.registerBlockType;

	// Before WordPress 5.6 there is no useBlockProps: the editor adds the block wrapper itself.
	var useBlockProps = blockEditor && blockEditor.useBlockProps;

	registerBlockType( 'apsc-crop/calculator', {
		apiVersion: 3,
		title: apsc_crop_i18n.title,
		icon: 'calculator',
		category: 'widgets',
		edit: function() {
			var placeholder = el( 'div', { className: 'components-placeholder' },
				el( 'div', { className: 'components-placeholder__label' },
					apsc_crop_i18n.title
				),
				el( 'div', { className: 'components-placeholder__instructions' },
					apsc_crop_i18n.description
				)
			);

			return useBlockProps ? el( 'div', useBlockProps(), placeholder ) : placeholder;
		},
		save: function() {
			return null;
		}
	} );
} )(
	window.wp.blocks,
	window.wp.element,
	window.wp.blockEditor
);
