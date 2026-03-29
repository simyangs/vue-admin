<template>
  <div class="page-container">
    <section class="search-card">
      <div class="filter-flex-container">
        <FormField label="상태" class="filter-item">
          <BaseSelect v-model="f.status" :options="opt" style="width: 120px" />
        </FormField>

        <FormField label="사용자명" class="filter-item">
          <BaseInput v-model="f.name" placeholder="이름 입력" style="width: 180px" />
        </FormField>

        <FormField label="코드" class="filter-item">
          <BaseSearchInput v-model="f.name" placeholder="코드" style="width: 180px" />
        </FormField>

        <FormField label="조회기간">
          <BaseDatePicker
            v-model="f.sDate"
            :range="false"
            placeholder="날짜선택"
            style="width: 150px"
          />
        </FormField>

        <FormField label="가입기간">
          <BaseDatePicker
            v-model="f.dateRange"
            range
            placeholder="시작일 ~ 종료일"
            style="width: 240px"
          />
        </FormField>

        <FormField label="상세주소" class="filter-item">
          <BaseInput v-model="f.addr" style="width: 250px" />
        </FormField>

        <div class="filter-actions-inline">
          <BaseButton @click="reset">초기화</BaseButton>
          <BaseButton type="primary" @click="search">조회</BaseButton>

          <BaseButton class="btn-icon-text">
            <Download :size="16" />
            파일 저장
          </BaseButton>
        </div>
      </div>
    </section>

    <section class="table-section">
      <div class="table-utility-bar">
        <div class="left-info">
          <span class="total-count">
            전체 <strong>{{ totalCount.toLocaleString() }}</strong
            >건
          </span>
        </div>

        <div class="right-actions">
          <BaseButton type="secondary" class="btn-excel" @click="handleExcelDownload">
            <FileSpreadsheet :size="16" />
            엑셀 다운로드
          </BaseButton>

          <BaseButton type="primary">
            <Plus :size="16" />
            신규 등록
          </BaseButton>
        </div>
      </div>
      <BaseTable ref="tableRef" :items="userList" class="flex-table">
        <BaseTableColumn label="번호" prop="id" width="60" />
        <BaseTableColumn label="아이디" prop="userId" align="left" />
        <BaseTableColumn label="성명" prop="userName" width="120" />

        <BaseTableColumn label="상태" width="100" prop="status">
          <template #default="{ item }">
            <span :class="`${item.status}`">{{ item.status === 'active' ? '정상' : '중지' }}</span>
          </template>
        </BaseTableColumn>
      </BaseTable>
    </section>
    <footer class="pagination-area">
      <BasePagination
        v-model:page="currentPage"
        v-model:limit="limit"
        :total="totalCount"
        @change="fetchData"
      />
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import FormField from '@/components/base/Form/FormField.vue'
import BaseInput from '@/components/base/Input/BaseInput.vue'
import BaseSelect from '@/components/base/Select/BaseSelect.vue'
import BaseButton from '@/components/base/Button/BaseButton.vue'
import BaseSearchInput from '@/components/base/Input/BaseSearchInput.vue'
import BaseDatePicker from '@/components/base/Date/BaseDatePicker.vue'
import { FileSpreadsheet, Download, Plus } from 'lucide-vue-next'
import BaseTable from '@/components/base/Table/BaseTable.vue'
import BaseTableColumn from '@/components/base/Table/BaseTableColumn.vue'
import BasePagination from '@/components/base/Table/BasePagination.vue'

const f = reactive({
  id: '',
  name: '',
  phone: '',
  status: '',
  ch: '',
  prod: '',
  sDate: '',
  eDate: '',
  dept: '',
  manager: '',
  addr: '',
  dateRange: '',
})
const opt = [{ label: '전체', value: '' }]
const reset = () => {
  /* 초기화 로직 */
}
const search = () => {
  /* 조회 로직 */
  console.log(f)
}

interface UserInfo {
  id: number
  userId: string
  userName: string
  status: 'active' | 'inactive'
}

const currentPage = ref<number>(1)
const totalCount = 100
const limit = ref<number>(10)
const fetchData = () => {
  const newList: UserInfo[] = []

  const start = limit.value * (currentPage.value - 1)

  for (let i = start; i < start + limit.value; i++) {
    newList.push({
      id: i,
      userId: 'user_' + i,
      userName: '유저_' + i,
      status: 'active' as const,
    })
  }
  userList.value = newList
}

const tableRef = ref<InstanceType<typeof BaseTable> | null>(null)
const handleExcelDownload = async () => {
  if (!tableRef.value) return
  const displayColumns = tableRef.value.getColumns()
  console.log(displayColumns)
}

const userList = ref<UserInfo[]>([])
fetchData()
</script>
