/* eslint-disable */
/* global wp */

( function( blocks, element, blockEditor ) {
	var el = element.createElement;
	var registerBlockType = blocks.registerBlockType;
	var useBlockProps = blockEditor.useBlockProps;

	registerBlockType( 'apsc-crop/calculator', {
		apiVersion: 3,
		title: apsc_crop_i18n.title,
		icon: 'calculator',
		category: 'widgets',
		edit: function() {
			return el( 'div', useBlockProps(),
				el( 'div', { className: 'components-placeholder' },
					el( 'div', { className: 'components-placeholder__label' },
						apsc_crop_i18n.title
					),
					el( 'div', { className: 'components-placeholder__instructions' },
						apsc_crop_i18n.description
					)
				)
			);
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
