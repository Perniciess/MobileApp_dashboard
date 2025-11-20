// eslint.config.js
import antfu from '@antfu/eslint-config'

export default antfu({
	react: true,
	// typescript: true,
	stylistic: {
		indent: 'tab', // 4, or 'tab'
		quotes: 'single', // or 'double'
	},
	jsonc: true,
	yaml: true,

	typescript: {
		tsconfigPath: 'tsconfig.json',
		overrides: {
			'no-use-before-define': 'on',
		},
	},
})
