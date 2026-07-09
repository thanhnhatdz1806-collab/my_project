import axiosClient from "@/lib/axiosClient";

export async function getAllProducts() {
    const res = await axiosClient.get("/products");
    return res.data;
}

export async function getNewProducts(limit) {
    const res = await axiosClient.get(`/newProducts/${limit}`);
    return res.data;
}

export async function getSaleProducts(limit) {
    const res = await axiosClient.get(`/saleProducts/${limit}`);
    return res.data;
}
export async function getProductById(id) {
    const res = await axiosClient.get(`/products/${id}`);
    const payload = res.data;
    return payload?.data ?? payload?.product ?? payload;
}
export async function getProductsByPageSize(params={}){
    const res = await axiosClient.get('/productsByPageSize', { params });
    return res.data;

}
export async function createProduct(data) {
    const res = await axiosClient.post('/products', data);
    return res.data;
}
export async function updateProduct(id, data) {
    const res = await axiosClient.post(`/products/${id}`, data);
    return res.data;
}
export async function deleteProduct(id) {
    const res = await axiosClient.delete(`/products/${id}`);
    return res.data;
}
export async function getProductsByCategorySlug(slug, params = {}) {
    const res = await axiosClient.get(`/productsByCategorySlug/${slug}`, { params });
    return res.data;
}
export async function searchProducts(query, params = {}) {
    const res = await axiosClient.get('/productsByPageSize', {
        params: {
            ...params,
            filters: {
                product_name: { $contains: query },
            },
        },
    });
    return res.data;
}
export async function getHotproducts(limit){
    const res = await axiosClient.get(`/hotProducts/${limit}?populate=category`)
    return res.data
}
// export function filterProducts(products, category) {
//   if (category === 'all') {
//     return [...products];
//   }
//   return products.filter(p => p.catename.toLowerCase().includes(category.toLowerCase()));
// }

// export function searchProducts(products, query) {
//   if (!query) return [...products];
//   const cleanQuery = query.toLowerCase().trim();
//   return products.filter(p => 
//     p.proname.toLowerCase().includes(cleanQuery) || 
//     p.catename.toLowerCase().includes(cleanQuery) ||
//     p.short_description.toLowerCase().includes(cleanQuery) ||
//     p.slug.toLowerCase().includes(cleanQuery)
//   );
// }