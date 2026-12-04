<template>
  <div class="manage-container">
  
    <div class="header-actions">
      <input
        v-model="searchKeyword"
        placeholder="请输入课程名称或教师搜索"
        class="search-input"
        type="text"
        @keyup.enter="handleSearch"
      />
      <div class="filter-container">
        <select v-model="statusFilter" class="status-filter" @change="handleFilterChange">
          <option value="all">全部状态</option>
          <option value="启用">启用</option>
          <option value="停用">停用</option>
        </select>
      </div>
      <button class="btn primary-btn" @click="handleAddCourse">
        <i class="icon-add"></i> 新增课程
      </button>
      <button 
        class="btn danger-btn" 
        @click="handleBatchDelete" 
        :disabled="selectedIds.length === 0"
      >
        <i class="icon-delete"></i> 批量删除
      </button>
    </div>

    <div class="stats-container">
      <div class="stat-card">
        <p class="stat-label">总课程数</p>
        <p class="stat-value">{{ courseList.length }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">启用课程</p>
        <p class="stat-value">{{ courseList.filter(c => c.status === '启用').length }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">平均学分</p>
        <p class="stat-value">{{ averageCredit.toFixed(1) }}</p>
      </div>
    </div>

    <div class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th  class="ch"><input type="checkbox" v-model="selectAll" @change="handleSelectAll"></th>
            <th class="kc">课程ID</th>
            <th class="mc">课程名称</th>
            <th  class="js">授课教师</th>
            <th  class="xf">学分</th>
            <th  class="zt">状态</th>
            <th  class="cz">操作</th>
          </tr>
        </thead>
        <tbody>

          <template v-if="filteredCourseList.length > 0">
            <tr v-for="item in filteredCourseList" :key="item.id" class="table-row">
              <td><input type="checkbox" v-model="selectedIds" :value="item.id"></td>
              <td class="it">{{ item.id }}</td>
              <td class="course-name">{{ item.name }}</td>
              <td>{{ item.teacher }}</td>
              <td class="it">{{ item.credit }}</td>
              <td class="it">
                <span class="tag" :class="item.status === '启用' ? 'tag-success' : 'tag-danger'">
                  {{ item.status }}
                </span>
              </td>
              <td class="it">
                <button class="btn small-btn primary-btn" @click="handleEdit(item)">编辑</button>
                <button class="btn small-btn danger-btn" @click="handleDelete(item)">删除</button>
                <button 
                  class="btn small-btn default-btn" 
                  @click="handleToggleStatus(item)"
                >
                  {{ item.status === '启用' ? '停用' : '启用' }}
                </button>
              </td>
            </tr>
          </template>

        </tbody>
      </table>
    </div>

    <div class="modal-mask" v-if="dialogVisible" @click.self="dialogVisible = false">
      <div class="modal-container" @click.stop>
        <div class="modal-header">
          <h3>{{ isEdit ? '编辑课程' : '新增课程' }}</h3>
          <span class="close-btn" @click="dialogVisible = false">×</span>
        </div>
        <div class="modal-body">
          <div class="form-item">
            <label class="form-label">课程名称：</label>
            <input 
              v-model="formData.name" 
              class="form-input" 
              placeholder="请输入课程名称" 
              :class="{ 'invalid-input': formErrors.name }"
            />
            <span class="error-message" v-if="formErrors.name">{{ formErrors.name }}</span>
          </div>
          <div class="form-item">
            <label class="form-label">授课教师：</label>
            <input 
              v-model="formData.teacher" 
              class="form-input" 
              placeholder="请输入授课教师" 
              :class="{ 'invalid-input': formErrors.teacher }"
            />
            <span class="error-message" v-if="formErrors.teacher">{{ formErrors.teacher }}</span>
          </div>
          <div class="form-item">
            <label class="form-label">学分：</label>
            <input 
              v-model.number="formData.credit" 
              class="form-input" 
              type="number" 
              min="1" 
              max="6"
              placeholder="请输入学分" 
              :class="{ 'invalid-input': formErrors.credit }"
            />
            <span class="error-message" v-if="formErrors.credit">{{ formErrors.credit }}</span>
          </div>
          <div class="form-item">
            <label class="form-label">状态：</label>
            <select v-model="formData.status" class="form-select">
              <option value="启用">启用</option>
              <option value="停用">停用</option>
            </select>
          </div>
          <div class="form-item">
            <label class="form-label">开始日期：</label>
            <input 
              v-model="formData.startDate" 
              class="form-input" 
              type="date" 
            />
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
import { ref, reactive, computed, onMounted, watch } from 'vue'

const searchKeyword = ref('')
const statusFilter = ref('all')

const selectedIds = ref([])
const selectAll = ref(false)

const dialogVisible = ref(false)
const isEdit = ref(false)

const courseList = ref([])

const formErrors = reactive({
  name: '',
  teacher: '',
  credit: '',
  startDate: ''
})

const initialCourses = [
  { 
    id: 1, 
    name: 'Vue.js 实战', 
    teacher: '陈老师', 
    credit: 3, 
    status: '启用', 
    description: '掌握Vue框架核心技术及实战应用',
    startDate: '2023-09-01'
  },
  { 
    id: 2, 
    name: '移动开发', 
    teacher: '吴老师', 
    credit: 4, 
    status: '启用', 
    description: '入门学习移动开发',
    startDate: '2023-09-01'
  },
  { 
    id: 3, 
    name: 'Matlab语言', 
    teacher: '朱老师', 
    credit: 2, 
    status: '停用', 
    description: '学习Matlab语言',
    startDate: '2023-10-15'
  },
  { 
    id: 4, 
    name: '设计模式', 
    teacher: '杨老师', 
    credit: 5, 
    status: '启用', 
    description: '学习Java设计模式',
    startDate: '2023-09-01'
  },
  { 
    id: 5, 
    name: '计算机网络', 
    teacher: '高老师', 
    credit: 3, 
    status: '启用', 
    description: '计算机网络原理与应用',
    startDate: '2023-09-15'
  }
]

onMounted(() => {
  courseList.value = JSON.parse(JSON.stringify(initialCourses))
})

const filteredCourseList = computed(() => {
  return courseList.value.filter(item => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchKeyword.value.toLowerCase()) ||
      item.teacher.toLowerCase().includes(searchKeyword.value.toLowerCase())
    const matchesStatus = statusFilter.value === 'all' ? true : item.status === statusFilter.value
    return matchesSearch && matchesStatus
  })
})

const averageCredit = computed(() => {
  if (courseList.value.length === 0) return 0
  const totalCredit = courseList.value.reduce((sum, course) => sum + course.credit, 0)
  return totalCredit / courseList.value.length
})

const formData = reactive({
  id: '',
  name: '',
  teacher: '',
  credit: 1,
  status: '启用',
  description: '',
  startDate: ''
})

const initDate = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const handleSelectAll = () => {
  if (selectAll.value) {
    selectedIds.value = filteredCourseList.value.map(item => item.id)
  } else {
    selectedIds.value = []
  }
}

watch(selectedIds, (newVal) => {
  if (newVal.length === 0) {
    selectAll.value = false
  } else if (newVal.length === filteredCourseList.value.length && filteredCourseList.value.length > 0) {
    selectAll.value = true
  }
})

const handleAddCourse = () => {
  isEdit.value = false
  Object.assign(formData, { 
    id: '', 
    name: '', 
    teacher: '', 
    credit: 1, 
    status: '启用', 
    description: '',
    startDate: initDate()
  })

  Object.keys(formErrors).forEach(key => {
    formErrors[key] = ''
  })
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  Object.assign(formData, { ...row })
  
  Object.keys(formErrors).forEach(key => {
    formErrors[key] = ''
  })
  dialogVisible.value = true
}

const handleToggleStatus = (row) => {
  const newStatus = row.status === '启用' ? '停用' : '启用'
  if (confirm(`确定要${newStatus}课程《${row.name}》吗？`)) {
    row.status = newStatus
  }
}
const handleDelete = (row) => {
  if (confirm(`确定要删除课程《${row.name}》吗？`)) {
    courseList.value = courseList.value.filter(item => item.id !== row.id)
    selectedIds.value = selectedIds.value.filter(id => id !== row.id)
    showToast('删除成功')
  }
}

const handleBatchDelete = () => {
  if (confirm(`确定要删除选中的${selectedIds.value.length}条课程吗？`)) {
    courseList.value = courseList.value.filter(item => !selectedIds.value.includes(item.id))
    selectedIds.value = []
    selectAll.value = false
    showToast('批量删除成功')
  }
}

const validateForm = () => {
  let isValid = true
  
  if (!formData.name.trim()) {
    formErrors.name = '请输入课程名称'
    isValid = false
  } else {
    formErrors.name = ''
  }
  
  if (!formData.teacher.trim()) {
    formErrors.teacher = '请输入授课教师'
    isValid = false
  } else {
    formErrors.teacher = ''
  }
  
  if (!formData.credit || formData.credit < 1 || formData.credit > 6) {
    formErrors.credit = '学分必须在1-6之间'
    isValid = false
  } else {
    formErrors.credit = ''
  }
  
  if (!formData.startDate) {
    formErrors.startDate = '请选择开始日期'
    isValid = false
  } else {
    formErrors.startDate = ''
  }
  
  return isValid
}

const handleSave = () => {
  if (!validateForm()) return

  if (isEdit.value) {
   
    const index = courseList.value.findIndex(item => item.id === formData.id)
    courseList.value[index] = { ...formData }
    showToast('编辑成功')
  } else {
    
    const newId = courseList.value.length > 0 
      ? Math.max(...courseList.value.map(item => item.id)) + 1 
      : 1
    courseList.value.push({ ...formData, id: newId })
    showToast('新增成功')
  }
  dialogVisible.value = false
}

const showToast = (message) => {
  alert(message)
}
</script>

<style scoped>
  .ch{width: 40px}
  .kc{width: 80px; text-align: center}
  .mc{min-width: 180px}
  .js{width: 120px}
  .xf{width: 80px; text-align: center}
  .zt{width: 100px; text-align: center}
  .cz{width: 180px; text-align: center}
  .it{text-align: center;}
  .manage-container{
    padding:20px;
    background: #fff9fc;              
    min-height:calc(100vh - 120px);
    font-family: "Comic Sans MS","微软雅黑",sans-serif;
  }

  .header-actions{
    display:flex;
    align-items:center;
    gap:12px;
    margin-bottom:20px;
  }
  .search-input{
    width:260px;
    height:36px;
    border:2px solid #ffb6d9;
    border-radius:18px;
    padding:0 16px;
    background:#fff0f8;
    outline:none;
    transition:.2s;
    font-size:14px;
  }
  .search-input:focus{ border-color:#ff88c4; }
  .status-filter{
    height:36px;
    border:2px solid #c1f1ff;
    border-radius:18px;
    padding:0 12px;
    background:#f0fcff;
    outline:none;
    font-size:14px;
  }

  .btn{
    height:36px;
    padding:0 18px;
    border:none;
    border-radius:18px;
    font-size:14px;
    cursor:pointer;
    transition:.2s;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    box-shadow:0 4px 8px rgba(0,0,0,.08);
  }
  .primary-btn{ background:#a5d8ff; color:#004e92; }
  .primary-btn:hover{ background:#8bc9ff; transform:translateY(-2px); }
  .danger-btn{ background:#ffb5b5; color:#8a0000; }
  .danger-btn:hover{ background:#ff9d9d; transform:translateY(-2px); }
  .small-btn{ height:28px; padding:0 12px; font-size:12px; margin:0 4px; }

  .stats-container{
    display:flex;
    gap:15px;
    margin-bottom:20px;
  }
  .stat-card{
    flex:1;
    min-width:160px;
    background:#fff;
    border-radius:16px;
    padding:18px;
    text-align:center;
    box-shadow:0 4px 12px rgba(0,0,0,.06);
    position:relative;
    overflow:hidden;
  }
  .stat-card::before{          
    content:"";
    position:absolute;
    width:40px;height:40px;
    border-radius:50%;
    background:#ffe3f1;
    top:-10px;right:-10px;
  }
  .stat-label{ font-size:13px; color:#888; margin:0 0 8px 0; }
  .stat-value{ font-size:26px; font-weight:bold; color:#ff6ab0; margin:0; }

  .table-container{ width:100%; overflow-x:auto; }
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
  .tag{
    padding:4px 10px;
    border-radius:12px;
    font-size:12px;
    font-weight:bold;
  }
  .tag-success{ background:#d6ffd6; color:#00af00; }
  .tag-danger{ background:#ffecec; color:#ff4d4d; }
 
  .pagination{
    display:flex;
    align-items:center;
    justify-content:center;
    gap:12px;
    margin-top:20px;
  }
  .page-btn{
    height:32px;
    padding:0 14px;
    border:2px solid #ffd5e8;
    background:#fff;
    border-radius:16px;
    cursor:pointer;
    transition:.2s;
  }
  .page-btn:hover:not(:disabled){ background:#ffe3f1; }
  .page-btn:disabled{ opacity:.4; cursor:not-allowed; }
  
  .modal-mask{
    position:fixed;
    inset:0;
    background:rgba(255,245,248,.7);
    backdrop-filter:blur(4px);
    display:flex;
    align-items:center;
    justify-content:center;
    z-index:999;
  }
  .modal-container{
    width:480px;
    background:#fff;
    border-radius:24px;
    padding:25px;
    box-shadow:0 8px 30px rgba(255,150,200,.25);
    animation:popIn .4s;
  }
  .modal-header{
    display:flex;
    align-items:center;
    justify-content:space-between;
    margin-bottom:15px;
  }
  .close-btn{
    width:28px;height:28px;
    border-radius:50%;
    background:#ffe3f1;
    color:#ff6ab0;
    text-align:center;
    line-height:28px;
    cursor:pointer;
    font-size:18px;
  }
  .form-item{ margin-bottom:15px; }
  .form-label{ display:inline-block;width:90px;font-size:14px;color:#ff6ab0; }
  .form-input,.form-select,.form-textarea{
    width:100%;
    padding:8px 12px;
    border:2px solid #ffd5e8;
    border-radius:12px;
    outline:none;
    font-size:14px;
    transition:.2s;
  }
  .form-input:focus,.form-select:focus,.form-textarea:focus{ border-color:#ff88c4; }
  .invalid-input{ border-color:#ff6b6b !important; }
  .error-message{ font-size:12px;color:#ff4d4d;margin-top:4px; }
  </style>