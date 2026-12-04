<template>
  <div class="layout-container">
    <div class="aside-container">
      <div class="logo">后台管理系统</div>
      <ul class="nav-menu">
        <li class="menu-item"
        :class="{active: currentPath === '/user-manage'}"
        @click="navigateTo('/user-manage')">
          <span class="menu-text">学生管理</span>
        </li>
        <li 
          class="menu-item"
          :class="{active: currentPath === '/course-manage'}"
          @click="navigateTo('/course-manage')"
        >
          <span class="menu-text">课程管理</span>
        </li>
        <li 
          class="menu-item"
          :class="{active: currentPath === '/score-manage'}"
          @click="navigateTo('/score-manage')">
          <span class="menu-text">成绩管理</span>
        </li>
        <li class="menu-item logout-item" @click="handleLogout">
          <span class="menu-text">退出登录</span>
        </li>
      </ul>
    </div>
    <div class="main-container">
      <div class="header-container">
        <div>欢迎您,{{ username || '管理员' }}</div>
      </div>
      <div class="content-container">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router';

const router = useRouter()
const route = useRoute()
const username = ref('')
const currentPath = ref(route.path)

onMounted(() => {
  username.value = sessionStorage.getItem('username') || ''
  currentPath.value = route.path
})

watch(
  () => route.path,
  (newPath) => {
    currentPath.value = newPath
  }
)

const navigateTo = (path) => {
  router.push(path)
}

const handleLogout = () => {
  sessionStorage.removeItem('isLogin')
  sessionStorage.removeItem('username')
  router.push('/login')
}
</script>

<style scoped>
  .layout-container{
    display:flex;
    width:100vw;height:100vh;
    background:#fff6fd;             
  }
  .aside-container{
    width:210px;
    background: linear-gradient(180deg,#d6ffff 0%,#7ea0dd 100%);
    box-shadow:4px 0 15px rgba(255,150,200,.15);
    border-top-right-radius:30px;
    border-bottom-right-radius:30px;
    padding:20px 0;
  }
  .logo{
    text-align:center;
    font-size:22px;
    font-weight:bold;
    color:#ff6ab0;
    margin-bottom:30px;
    letter-spacing:1px;
  }
  .nav-menu{
    list-style:none;
    padding:0;margin:0;
  }
  .menu-item{
    height:50px;
    line-height:50px;
    padding:0 30px;
    margin:8px 15px;
    border-radius:25px;
    cursor:pointer;
    transition:.3s;
    font-size:15px;
    color:#a5678f;
    position:relative;
  }
  .menu-item:hover{ background:#fff; color:#ff6ab0; }
  .menu-item.active{
    background:#fff;
    color:#ff6ab0;
    font-weight:bold;
    box-shadow:0 4px12px rgba(255,150,200,.2);
  }
  .logout-item{
    margin-top:auto;
    border-top:2px dashed #ffc2dd;
    padding-top:15px;
  }
  .main-container{
    flex:1;
    display:flex;
    flex-direction:column;
  }
  .header-container{
    height:70px;
    line-height:70px;
    padding-right:30px;
    background:#fff;
    border-bottom:2px solid #ffe3f1;
    font-size:15px;
    color:#ff6ab0;
    text-align:right;
  }
  .content-container{
    flex:1;
    padding:25px;
    background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext x='10' y='60' font-size='60' opacity='.03'%3E🌸%3C/text%3E%3C/svg%3E") 120px 80px no-repeat;
    overflow-y:auto;
  }
  </style>