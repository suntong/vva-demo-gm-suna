<template>
  <div>
    <slot name="toolbar"></slot>
    <vxe-table
      ref="xTable"
      :data="tableData"
      :loading="loading"
      v-bind="$attrs"
    >
      <vxe-column
        v-for="column in columns"
        :key="column.dataIndex"
        :field="column.dataIndex"
        :title="column.title"
        :width="column.width"
      ></vxe-column>
      <vxe-column title="Action" field="action" #default="{ row }">
        <slot name="action" :row="row"></slot>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted, PropType } from 'vue';
import { VxeTableInstance } from 'vxe-table';
import 'vxe-table/lib/style.css';

export default defineComponent({
  name: 'BasicTable',
  props: {
    columns: {
      type: Array as PropType<any[]>,
      default: () => [],
    },
    api: {
      type: Function as PropType<(arg: any) => Promise<any>>,
      required: true,
    },
  },
  setup(props, { emit }) {
    const xTable = ref<VxeTableInstance>();
    const tableData = ref<any[]>([]);
    const loading = ref(false);

    const reload = async () => {
      loading.value = true;
      try {
        const res = await props.api({});
        tableData.value = res.items;
      } finally {
        loading.value = false;
      }
    };

    onMounted(() => {
      reload();
      emit('register', {
        reload,
      });
    });

    return {
      xTable,
      tableData,
      loading,
      reload,
    };
  },
});
</script>
