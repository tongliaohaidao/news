// eslint.config.js - 最简版本
import globals from 'globals'
import vueParser from 'vue-eslint-parser'

export default [
  { ignores: ['**/dist/**', '**/node_modules/**'] },

  // 通用规则
  {
    files: ['**/*.{js,mjs,cjs,vue}'],
    rules: {
      'no-unused-vars': 'error',
      'no-undef': 'error',
      'no-console': 'warn'
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      },
      ecmaVersion: 'latest',
      sourceType: 'module'
    }
  },

  // Vue文件需要特殊处理
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module'
      }
    }
  }
]
