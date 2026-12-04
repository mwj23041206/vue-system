<template>
  <div class="score-manage-container">
    <div class="header-actions">
      <input
        v-model="searchKeyword"
        placeholder="请输入学生姓名或课程名称搜索"
        class="search-input"
        type="text"
      />
      <button class="btn primary-btn" @click="openDialog(false)">新增成绩</button>
    </div>
    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th class="id">ID</th>
            <th class="xm">学生姓名</th>
            <th class="kc">课程名称</th>
            <th class="pf">成绩</th>
            <th class="pf">评分日期</th>
            <th class="cz">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filteredList" :key="item.id">
            <td class="it">{{ item.id }}</td>
            <td>{{ item.studentName }}</td>
            <td>{{ item.courseName }}</td>
            <td class="it">{{ item.score }}</td>
            <td class="it">{{ item.date }}</td>
            <td class="it">
              <button class="btn small-btn primary-btn" @click="openDialog(true, item)">编辑</button>
              <button class="btn small-btn danger-btn" @click="handleDelete(item)">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="modal-mask" v-if="dialogVisible">
      <div class="modal-container">
        <div class="modal-header">
          <h3>{{ isEdit ? '编辑成绩' : '新增成绩' }}</h3>
          <span class="close-btn" @click="dialogVisible = false">×</span>
        </div>
        <div class="modal-body">
          <div class="form-item">
            <label class="form-label">学生姓名：</label>
            <input v-model="formData.studentName" class="form-input" placeholder="请输入学生姓名" />
          </div>
          <div class="form-item">
            <label class="form-label">课程名称：</label>
            <input v-model="formData.courseName" class="form-input" placeholder="请输入课程名称" />
          </div>
          <div class="form-item">
            <label class="form-label">成绩：</label>
            <input 
              v-model.number="formData.score" 
              class="form-input" 
              type="number" 
              min="0" 
              max="100"
              placeholder="请输入成绩" 
            />
          </div>
          <div class="form-item">
            <label class="form-label">评分日期：</label>
            <input v-model="formData.date" class="form-input" type="date" />
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn default-btn" @click="dialogVisible = false">取消</button>
          <button class="btn primary-btn" @click="handleSave">确认</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const searchKeyword = ref('')
const dialogVisible = ref(false)
const isEdit = ref(false)
const scoreList = ref([
  { id: 1, studentName: '张三', courseName: 'Vue.js 实战', score: 85, date: '2023-09-01' },
  { id: 2, studentName: '李四', courseName: 'JavaScript 高级', score: 92, date: '2023-09-01' },
  { id: 3, studentName: '王五', courseName: 'Node.js 开发', score: 78, date: '2023-09-02' },
  { id: 4, studentName: '张三', courseName: 'JavaScript 高级', score: 88, date: '2023-09-02' }
])
const formData = reactive({ id: '', studentName: '', courseName: '', score: 0, date: '' })

const filteredList = computed(() => {
  if (!searchKeyword.value) return scoreList.value
  const keyword = searchKeyword.value.toLowerCase()
  return scoreList.value.filter(item => 
    item.studentName.toLowerCase().includes(keyword) || 
    item.courseName.toLowerCase().includes(keyword)
  )
})

const getToday = () => {
  const today = new Date()
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
}

const openDialog = (editFlag, row = {}) => {
  isEdit.value = editFlag
  Object.assign(formData, editFlag ? row : { 
    id: '', 
    studentName: '', 
    courseName: '', 
    score: 0, 
    date: getToday() 
  })
  dialogVisible.value = true
}

const handleDelete = (row) => {
  if (confirm(`确定要删除${row.studentName}的${row.courseName}成绩吗？`)) {
    scoreList.value = scoreList.value.filter(item => item.id !== row.id)
    alert('删除成功')
  }
}

const handleSave = () => {
  if (!formData.studentName) return alert('请输入学生姓名')
  if (!formData.courseName) return alert('请输入课程名称')
  if (formData.score < 0 || formData.score > 100) return alert('成绩必须在0-100之间')
  if (!formData.date) return alert('请选择评分日期')

  if (isEdit.value) {
    const index = scoreList.value.findIndex(item => item.id === formData.id)
    scoreList.value[index] = { ...formData }
    alert('编辑成功')
  } else {
    const newId = Math.max(...scoreList.value.map(item => item.id), 0) + 1
    scoreList.value.push({ ...formData, id: newId })
    alert('新增成功')
  }
  dialogVisible.value = false
}
</script>

<style scoped>
  .id{width: 80px; text-align: center}
  .xm{min-width: 120px}
  .kc{min-width: 180px}
  .pf{width: 120px; text-align: center}
  .cz{width: 180px; text-align: center}
  .it{text-align: center;}
  .score-manage-container{
    padding:20px;
    background:#fff9fc;
    min-height:calc(100vh - 120px);
    font-family: "Comic Sans MS","微软雅黑",sans-serif;
  }
  .header-actions{
    display:flex;
    align-items:center;
    gap:12px;
    margin-bottom:15px;
  }
  .search-input{
    width:260px;
    height:36px;
    border:2px solid #b5e8ff;
    border-radius:18px;
    padding:0 15px;
    background:#f0faff;
    outline:none;
  }
  .course-filter{
    height:36px;
    border:2px solid #c1f1ff;
    border-radius:18px;
    padding:0 12px;
    background:#f0fcff;
  }
  .statistics{
    margin:12px 0;
    padding:12px 18px;
    background:#fff;
    border-radius:18px;
    box-shadow:0 2px 8px rgba(0,0,0,.05);
    font-size:14px;
    color:#888;
  }
  .btn{
    height:36px;
    padding:0 16px;
    border:none;
    border-radius:18px;
    font-size:14px;
    cursor:pointer;
    box-shadow:0 4px 8px rgba(0,0,0,.08);
    transition:.2s;
  }
  .primary-btn{ background:#a5d8ff; color:#004e92; }
  .primary-btn:hover{ transform:translateY(-2px); }
  .danger-btn{ background:#ffb5b5; color:#8a0000; }
  .small-btn{ height:28px; padding:0 12px; font-size:12px; margin:0 3px; }
  .data-table{
    width:100%;
    border-collapse:separate;
    border-spacing:0 10px;
  }
  .data-table th{
    background:#e6f7ff;
    color:#1890ff;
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
  .grade-tag{
    padding:4px 10px;
    border-radius:12px;
    font-size:12px;
    font-weight:bold;
  }
  .grade-a{ background:#d6ffd6; color:#00af00; }
  .grade-b{ background:#d6e7ff; color:#0063ff; }
  .grade-c{ background:#fff7d6; color:#d48400; }
  .grade-d{ background:#ffd6d6; color:#d40000; }
  .grade-f{ background:#f2f2f2; color:#999; }
  .modal-mask{
    position:fixed;inset:0;
    background:rgba(255,245,248,.7);
    backdrop-filter:blur(4px);
    display:flex;align-items:center;justify-content:center;z-index:999;
  }
  .modal-container{
    width:460px;
    background:#fff;
    border-radius:24px;
    padding:25px;
    box-shadow:0 8px 30px rgba(255,150,200,.25);
    animation:popIn .4s;
  }
  .modal-header{
    display:flex;align-items:center;justify-content:space-between;margin-bottom:15px;
  }
  .close-btn{
    width:28px;height:28px;
    border-radius:50%;
    background:#ffe3f1;
    color:#ff6ab0;
    text-align:center;line-height:28px;
    cursor:pointer;
  }
  .form-item{ margin-bottom:15px;display:flex;align-items:center; }
  .form-label{ width:80px;text-align:right;margin-right:10px;font-size:14px;color:#ff6ab0; }
  .form-input,.form-select{
    flex:1;
    padding:8px 12px;
    border:2px solid #ffd5e8;
    border-radius:12px;
    outline:none;
  }
  .form-input:focus,.form-select:focus{ border-color:#ff88c4; }
  </style>