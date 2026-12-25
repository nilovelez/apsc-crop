document.addEventListener( 'DOMContentLoaded', function() {
	function initCalculator( calculator ) {
		const focalLengthInput = calculator.querySelector( '[name="focal_length"]' );
		const apertureInput = calculator.querySelector( '[name="aperture"]' );
		const cropFactorSelect = calculator.querySelector( '[name="crop_factor"]' );
		const results = calculator.querySelector( '.apsc_crop_results' );

		// These IDs have a numeric suffix from the second calculator on.
		const equivalentFocalLength = calculator.querySelector( '[id^="apsc_crop_equivalent_focal_length"]' );
		const equivalentAperture = calculator.querySelector( '[id^="apsc_crop_equivalent_aperture"]' );

		function calculateEquivalents() {
			const focalLength = parseFloat( focalLengthInput.value );
			const aperture = parseFloat( apertureInput.value );
			const cropFactor = parseFloat( cropFactorSelect.value );

			if ( focalLength && aperture && cropFactor ) {
				equivalentFocalLength.textContent = ( focalLength * cropFactor ).toFixed( 1 ) + 'mm';
				equivalentAperture.textContent = 'f/' + ( aperture * cropFactor ).toFixed( 1 );
				results.style.display = 'block';
			} else {
				results.style.display = 'none';
			}
		}

		// Calculate in real time.
		focalLengthInput.addEventListener( 'input', calculateEquivalents );
		apertureInput.addEventListener( 'input', calculateEquivalents );
		cropFactorSelect.addEventListener( 'change', calculateEquivalents );

		// Initial calculation if values are pre-filled.
		calculateEquivalents();
	}

	document.querySelectorAll( '.apsc_crop_calculator' ).forEach( initCalculator );
} );
