<script setup>
// 在Vue3中compositionAPI中
// 1.获取路由对象 router  useRouter
//  const router = useRouter()
// 2.获取路由参数 route  useRoute
// const route = useRoute()
import { useRoute, useRouter } from 'vue-router'
import { useUserStore, useCounterStore } from '@/stores/index'
// import {} from '@/stores/modules/counter'
const router = useRouter()
const route = useRoute()
const golist = () => {
  console.log(route, router)
  router.push('/list')
}
const userStore = useUserStore()
const counterStore = useCounterStore()
</script>

<template>
  <div>
    <router-view></router-view>
    <hr />
    <hr />
    <hr />

    我是app
    <test-demo></test-demo>
    <el-button @click="$router.push('/home')">跳首页</el-button>
    <el-button @click="golist">跳列表页</el-button>
    <el-button type="primary">Primary</el-button>
    <el-button type="success">Success</el-button>

    <p>{{ userStore.token }}</p>
    <el-button @click="userStore.setToken('Beare sidfhheiwhuvyweqrjh')"
      >登录</el-button
    >
    <el-button @click="userStore.removeToken()">退出</el-button>
    <hr />
    {{ counterStore.count }}
    <el-button @click="counterStore.add(2)">加法2</el-button>
  </div>
</template>

<style scoped></style>
