import antfu from '@antfu/eslint-config'

export default antfu({
	react: true,
	stylistic: {
		indent: 'tab',
		quotes: 'single', 
	},
	jsonc: true,
	yaml: true,
	typescript: {
		tsconfigPath: 'tsconfig.json',
	},
	rules: {
		'@typescript-eslint/no-use-before-define': ['error', { functions: true, classes: true, variables: false }],
	},
})
