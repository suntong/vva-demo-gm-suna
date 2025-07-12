import { ref, onMounted } from 'vue';

export function useTable(options: any) {
  const tableRef = ref<any>(null);

  const register = (instance: any) => {
    tableRef.value = instance;
  };

  const reload = () => {
    tableRef.value?.reload();
  };

  onMounted(() => {
    if (options.api) {
      // The reload logic is handled in BasicTable.vue
    }
  });

  return [register, { reload }];
}
