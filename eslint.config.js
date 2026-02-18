// eslint.config.js - 最简版本
import { ElLoading, ElMessage, ElMessageBox } from 'element-plus'
import globals from 'globals'
import vueParser from 'vue-eslint-parser'

export default [
  { ignores: ['**/dist/**', '**/node_modules/**'] },

  // 通用规则
  {
    files: ['**/*.{js,mjs,cjs,vue}'],
    rules: {
      'no-unused-vars': ['error',{
        varsIgnorePattern: '^(ElMessage|ElMessageBox|ElLoading)$'
      }],
      'no-undef': 'error',
      'no-console': 'warn'
    },
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ElMessage:'readonly',
        ElMessageBox:'readonly',
        ElLoading:'readonly'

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
