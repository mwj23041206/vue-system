<template>
  <div class="login-container">
    <div class="login-card">
      <h2 class="login-title">后台管理系统</h2>
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-item">
          <label class="form-label">账号：</label>
          <input 
            type="text" 
            class="form-input" 
            v-model="loginForm.username"
            placeholder="请输入账号"
            @blur="validateUsername"
          >
          <span class="error-tip" v-if="usernameError">{{ usernameError }}</span>
        </div>
        <div class="form-item">
          <label class="form-label">密码：</label>
          <input 
            type="password" 
            class="form-input"
            v-model="loginForm.password"
            placeholder="请输入密码"
            @blur="validatePassword"
          >
          <span class="error-tip" v-if="passwordError">{{ passwordError }}</span>
        </div>
        <div class="form-item">
          <button type="submit" class="login-btn">登录</button>
        </div>
      </form>
      <div class="message-tip" v-if="message">{{ message }}</div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'

const router = useRouter()
const loginForm = ref({
  username: '',
  password: '',
})

const usernameError = ref('')
const passwordError = ref('')
const message = ref('')
const validateUsername = () => {
  if (!loginForm.value.username.trim()){
    usernameError.value = '请输入账号'
  }else{
    usernameError.value = ''
  }
}
const validatePassword = () => {
  if (!loginForm.value.password.trim()){
    passwordError.value = '请输入密码'
  }else{
    passwordError.value = ''
  }
}

const validateForm = () => {
  validateUsername()
  validatePassword()
  return !usernameError.value && !passwordError.value
}

const handleLogin = () => {
  message.value = ''
  if (!validateForm()){
    return
  }
  if (loginForm.value.username === 'mwj' && loginForm.value.password === '2307460102'){
    sessionStorage.setItem('isLogin','true')
    sessionStorage.setItem('username',loginForm.value.username)
    message.value = '登录成功，正在跳转...'
    setTimeout(() => {
      router.push('/')
      message.value = ''
    },2000)
  }else{
    message.value = '账号或密码错误！'
  }
}
</script>

<style scoped>
  .login-container{
    width:100vw;height:100vh;
    display:flex;
    align-items:center;justify-content:center;
    background: linear-gradient(135deg,#ffe3f1 0%,#c1f1ff 100%);
    font-family: "Comic Sans MS","微软雅黑",sans-serif;
  }
  .login-card{
    width:420px;
    padding:40px 35px;
    background:#fff;
    border-radius:30px;
    box-shadow:0 15px 40px rgba(255,150,200,.3);
    animation:float 3s ease-in-out infinite;
  }
  @keyframes float{
    0%,100%{transform:translateY(0);}
    50%{transform:translateY(-10px);}
  }
  .login-title{
    text-align:center;
    font-size:26px;
    color:#ff6ab0;
    margin-bottom:30px;
    letter-spacing:1px;
  }
  .login-form{ margin-top:10px; }
  .form-item{ margin-bottom:22px; }
  .form-label{
    display:inline-block;
    width:65px;
    text-align:right;
    margin-right:10px;
    font-size:14px;
    color:#ff6ab0;
  }
  .form-input{
    width:260px;
    height:42px;
    padding:0 15px;
    border:2px solid #ffd5e8;
    border-radius:21px;
    background:#fff9fc;
    outline:none;
    font-size:14px;
    transition:.2s;
  }
  .form-input:focus{ border-color:#ff88c4; }
  .error-tip{
    display:block;
    margin-left:75px;
    margin-top:6px;
    font-size:12px;
    color:#ff4d4d;
  }
  .login-btn{
    width:100%;
    height:46px;
    border:none;
    border-radius:23px;
    background: linear-gradient(90deg,#a5d8ff 0%,#ffb5e8 100%);
    color:#fff;
    font-size:16px;
    font-weight:bold;
    cursor:pointer;
    box-shadow:0 4px 15px rgba(255,150,200,.4);
    transition:.3s;
  }
  .login-btn:hover{ transform:translateY(-3px); }
  .message-tip{
    text-align:center;
    margin-top:15px;
    font-size:14px;
    color:#ff4d4d;
  }
  </style>