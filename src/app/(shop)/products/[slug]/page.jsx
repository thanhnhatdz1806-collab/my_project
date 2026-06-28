import ProductDetail from "@/components/shop/product/ProductDetail";
import { getAllProducts } from "@/services/productServices";
export default async function Page({params}){
const { slug } = await params; 
    
    let dbProducts = [];
    try {
        dbProducts = await getAllProducts();
    } catch (error) {
        console.error("Lỗi lấy chi tiết sản phẩm từ database:", error);
    }

    const item = dbProducts.find((p) => p.slug === slug);

    if (!item) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-serif">Không tìm thấy sản phẩm</h2>
            </div>
        );
    } 
    console.log(item);
    return(
        <>
        <ProductDetail product={item}/>

        </>
    )   
}