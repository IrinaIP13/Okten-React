import type {ProductModel} from "./ProductModel.ts";

export interface ProductsResponseDummyjson {
    products: ProductModel[];
    skip: number,
    total: number,
    limit: number
}