import { defHttp } from "/@/utils/http/axios";
import { ProductItem } from "./model/productModel";
export function getProductList() {
  return defHttp.get<{ items: ProductItem[] }>({ url: "/mock/productCatalog.json" });
}
export function createProduct(data: ProductItem) {
  return defHttp.post<{ items: ProductItem[] }>({ url: "/mock/productCatalog.json", data });
}
export function updateProduct(id: number, data: ProductItem) {
  return defHttp.put<{ items: ProductItem[] }>({ url: , data });
}
export function updateProduct(id: number, data: ProductItem) {
  return defHttp.put<{ items: ProductItem[] }>({ url: `/mock/productCatalog.json/${id}`, data });
}
export function deleteProduct(id: number) {
  return defHttp.delete<{ items: ProductItem[] }>({ url:  });
}
export function deleteProduct(id: number) {
  return defHttp.delete<{ items: ProductItem[] }>({ url: `/mock/productCatalog.json/${id}` });
}
