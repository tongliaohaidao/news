<script setup>
  import {artGetChannelsService} from '@/api/article'
  import {ref} from 'vue'

  defineProps({
    modelValue: {
      type: [Number,String]
    },
    width: {
      type:String
    }
  })

  const emit = defineEmits(['update:modeValue'])

  const channelList = ref([])
  const getChannelList = async() => {
    const res =await artGetChannelsService()
    channelList.value = res.data.data
    console.log(channelList.value);

  }
  getChannelList()
</script>
<template>
    <!-- label 展示给用户看得,value提交给后台的 -->
    <el-select
    @update:modelValue="emit('update:modelValue',$event)"
    :modelValue="modelValue"
    :style="{width}">
    <el-option v-for="channel in channelList" :label="channel.cate_name" :value="channel.id" :key="channel.id"></el-option>
    <el-option label="体育" value="137"></el-option>
     </el-select>
</template>
