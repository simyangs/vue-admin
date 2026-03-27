<template>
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
          <FileSpreadsheet :size="16" />
          엑셀 다운로드
        </BaseButton>

        <BaseButton class="btn-icon-text">
          <Download :size="16" />
          파일 저장
        </BaseButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import FormField from '@/components/base/Form/FormField.vue'
import BaseInput from '@/components/base/Input/BaseInput.vue'
import BaseSelect from '@/components/base/Select/BaseSelect.vue'
import BaseButton from '@/components/base/Button/BaseButton.vue'
import BaseSearchInput from '@/components/base/Input/BaseSearchInput.vue'
import BaseDatePicker from '@/components/base/Date/BaseDatePicker.vue'
import { FileSpreadsheet, Download } from 'lucide-vue-next'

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
</script>
