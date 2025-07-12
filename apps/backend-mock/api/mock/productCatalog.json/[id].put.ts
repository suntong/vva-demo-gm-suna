import { useResponseSuccess } from '~/utils/response';
import fs from 'fs';
import path from 'path';

const catalogPath = path.resolve(process.cwd(), 'apps/admin/src/api/mock/productCatalog.json');

export default eventHandler(async (event) => {
  const { id } = event.context.params as { id: string };
  const body = await readBody(event);
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
  const index = catalog.items.findIndex((item) => item.id === Number(id));
  if (index !== -1) {
    catalog.items[index] = { ...catalog.items[index], ...body };
    fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2));
  }
  return useResponseSuccess(catalog);
});
