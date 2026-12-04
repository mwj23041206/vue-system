<template>
  <div class="student-manage-container">
    <div class="card">
      <h3 class="card-title">学生信息管理</h3>
      <div class="add-form">
        <div class="form-item">
          <label>姓名：</label>
          <input type="text" v-model="formData.name" placeholder="请输入姓名">
        </div>
        <div class="form-item">
          <label>学号：</label>
          <input type="text" v-model="formData.studentId" placeholder="请输入学号">
        </div>
        <div class="form-item">
          <label>班级：</label>
          <input type="text" v-model="formData.class" placeholder="请输入班级">
        </div>      
        <button class="save-btn" @click="addStudent">新增学生</button>
      </div>
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>姓名</th>
              <th>学号</th>
              <th>班级</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="student in studentList" :key="student.id">
              <td>{{student.id}}</td>
              <td>{{ student.name }}</td>
              <td>{{ student.studentId }}</td>
              <td>{{ student.class }}</td>
              <td>
                <button class="delete-btn" @click="deleteStudent(student.id)">删除</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue'
const studentList = ref([
  {id: 1, name: '小雨婷', studentId: '2307460202', class: '23软件工程2班'} ,
  {id: 2, name: '张梦', studentId: '2307460201', class: '23软件工程2班'} ,
  {id: 3, name: '张三', studentId: '2307460101', class: '23软件工程1班'} ,
  {id: 4, name: '李四', studentId: '2315640502', class: '23软件工程5班'} ,
  {id: 5, name: '韩雷', studentId: '2315640502', class: '23软件工程5班'} ,
  {id: 6, name: '李梅梅', studentId: '2325680502', class: '23软件工程5班'} ,
  {id: 7, name: '蒋忱', studentId: '2307460204', class: '23软件工程2班'} ,
])

const formData = ref({
  name: '',
  studentId: '',
  class: ''
})

function addStudent(){
  if (!formData.value.name || !formData.value.studentId || !formData.value.class){
    alert('姓名、学号、班级都不能为空！');
    return;
  }
  let maxId = 0;
  for (let i = 0; i < studentList.value.length; i++) {
    if (studentList.value[i].id > maxId){
      maxId = studentList.value[i].id;
    }
  }
  const newId = maxId + 1;

studentList.value.push({
  id: newId,
  name: formData.value.name,
  studentId: formData.value.studentId,
  class: formData.value.class  
});
  formData.value.name = '';
  formData.value.studentId = '';
  formData.value.class = '';
  alert('新增成功！');
}

function deleteStudent(studentId) {
  const isConfirm = confirm('确定要删除这条学生信息吗？');
  if (isConfirm) {
    for (let i = 0; i < studentList.value.length; i++) {
      if (studentList.value[i].id === studentId){
        studentList.value.splice(i,1);
        break;
      }
    }
    alert('删除成功！');
  }
}
</script>

<style scoped>
  .student-manage-container{
    padding:20px;
    background:#fff9fc;
    font-family: "Comic Sans MS","微软雅黑",sans-serif;
  }
  .card{
    background:#fff;
    border-radius:20px;
    padding:25px;
    box-shadow:0 8px 25px rgba(255,150,200,.15);
  }
  .card-title{
    margin:0 0 20px 0;
    font-size:20px;
    color:#ff6ab0;
    text-align:center;
    letter-spacing:1px;
  }
  .add-form{
    display:flex;
    flex-wrap:wrap;
    gap:12px;
    margin-bottom:20px;
    padding-bottom:20px;
    border-bottom:2px dashed #ffd5e8;
  }
  .form-item{
    display:flex;
    align-items:center;
    gap:8px;
  }
  .form-item label{
    font-size:14px;
    color:#ff6ab0;
    width:50px;
  }
  .form-item input{
    width:180px;
    height:34px;
    padding:0 12px;
    border:2px solid #ffd5e8;
    border-radius:17px;
    outline:none;
    background:#fff9fc;
    transition:.2s;
  }
  .form-item input:focus{ border-color:#ff88c4; }
  .save-btn{
    height:36px;
    padding:0 20px;
    border:none;
    border-radius:18px;
    background: linear-gradient(90deg,#a5d8ff 0%,#ffb5e8 100%);
    color:#fff;
    font-size:14px;
    font-weight:bold;
    cursor:pointer;
    box-shadow:0 4px 12px rgba(255,150,200,.3);
    transition:.3s;
  }
  .save-btn:hover{ transform:translateY(-2px); }
  .table-container{ margin-top:10px; }
  .data-table{
    width:100%;
    border-collapse:separate;
    border-spacing:0 10px;
  }
  .data-table th{
    background:#fff1f7;
    color:#ff6ab0;
    font-weight:600;
    padding:10px;
    font-size:14px;
  }
  .data-table td{
    background:#fff;
    padding:10px;
    text-align:center;
    border:none;
    box-shadow:0 2px 6px rgba(0,0,0,.05);
  }
  .delete-btn{
    padding:5px 12px;
    border:none;
    border-radius:12px;
    background:#ffb5b5;
    color:#8a0000;
    font-size:12px;
    cursor:pointer;
    transition:.2s;
  }
  .delete-btn:hover{ background:#ff9d9d; }
  </style>