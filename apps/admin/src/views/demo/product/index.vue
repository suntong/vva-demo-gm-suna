<template>
  <BasicTable @register="registerTable">
    <template #toolbar>
      <a-button type="primary" @click="handleCreate">Add Product</a-button>
    </template>
  </BasicTable>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { BasicTable, useTable } from '/@/components/Table';
import { getProductList, deleteProduct } from '/@/api/product';
import { columns } from './data';

export default defineComponent({
  name: 'ProductTable',
  components: { BasicTable },
  setup() {
    const [registerTable, { reload }] = useTable({
      api: getProductList,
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
