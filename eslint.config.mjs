import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  js.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    languageOptions: { globals: globals.browser },
    rules: {
      'vue/multi-word-component-names': ['error', { ignores: ['Panel', 'Processlist'] }]
    }
  }
]
