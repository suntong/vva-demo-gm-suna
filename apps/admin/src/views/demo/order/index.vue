<template>
  <BasicTable @register="registerTable">
    <template #toolbar>
      <a-button type="primary" @click="handleCreate">Create Order</a-button>
    </template>
  </BasicTable>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { BasicTable, useTable } from '/@/components/Table';
import { getOrderList, deleteOrder } from '/@/api/order';
import { columns } from './data';

export default defineComponent({
  name: 'OrderTable',
  components: { BasicTable },
  setup() {
    const [registerTable, { reload }] = useTable({
      api: getOrderList,
      columns,
      actionColumn: {
        width: 160,
        title: 'Action',
        dataIndex: 'action',
        slots: { customRender: 'action' },
      },
    });

    function handleCreate() {
      // Open create modal
    }

    return {
      registerTable,
      handleCreate,
    };
  },
});
</script>
