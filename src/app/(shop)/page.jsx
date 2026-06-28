"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {getCategories} from "@/services/categoryServices";
import ProductList from "@/components/shop/product/ProductList";

import {
  getNewProducts,
  getHotproducts,
  getSaleProducts,
} from "@/services/productServices";

export default function ShopHomepage() {
  const [newProducts, setNewProducts] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [hotProducts,setHotProducts]=useState([])
  useEffect(() => {
    async function fetchNewProducts() {
      try {
        const products = await getNewProducts(4);
        setNewProducts(products);
      } catch (error) {
        console.error("Error fetching new products:", error);
      }
    }
    fetchNewProducts();
  }, []);

  useEffect(() => {
    async function fetchSaleProducts() {
      try {
        const products = await getSaleProducts(4);
        setSaleProducts(products);
      } catch (error) {
        console.error("Error fetching sale products:", error);
      }
    }

    fetchSaleProducts();

  }, []);
  useEffect(() => {
    async function fetchCategories() {
      try {
        const categories = await getCategories();
        console.log("Categories: ", categories);
      } catch (error) {
        console.error("Error fetching categories: ", error);
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    async function fetchHotProducts() {
      try {
        const products = await getHotproducts(4);
        setHotProducts(products);
      } catch (error) {
        console.error("Error fetching hot product:", error);
      }
    }

    fetchHotProducts();

  }, []);
  return (
    <div>
      <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] bg-slate-900 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920&auto=format&fit=crop" 
          alt="Luxury Car Showroom" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
            Discover Your Next Dream Car
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 font-medium">
            Explore our exclusive collection of luxury and performance vehicles tailored for excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#inventory" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all shadow-lg shadow-blue-500/30">
              Browse Inventory
            </Link>
            <Link href="/shop/brands" className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-lg border border-white/30 transition-all">
              Explore Brands
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Vehicles Section */}
      <section id="inventory" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-2">Our Collection</p>
          <h2 className="text-4xl font-extrabold text-slate-800">Featured Vehicles</h2>
        </div>

        <div className="">
          <>
        {/* danh mục
        <h3 className="product-name">{product.product_name}</h3>
        <p className="product-cat">{product.category.category_name}</p>
        <div className="product-price"></div> */}
        {/* sản phẩm hot */}
         <section className="container mx-auto px-4 mt-6">
        <h2 className="text-3xl font-semibold text-gray-900 mb-6">
          Sản phẩm hot
        </h2>

        <ProductList products={hotProducts} />
      </section>

      {/* Sản phẩm mới */}
      <section className="container mx-auto px-4 mt-6">
        <h2 className="text-3xl font-semibold text-gray-900 mb-6">
          Sản phẩm mới
        </h2>

        <ProductList products={newProducts} />
      </section>

      {/* Sản phẩm sale */}
      <section className="container mx-auto px-4 mt-12">
        <h2 className="text-3xl font-semibold text-gray-900 mb-6">
          Sản phẩm sale
        </h2>
          
        <ProductList products={saleProducts} />
      </section>
    </>
        </div>
        
        <div className="mt-16 text-center">
          <Link href="/products" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-colors">
            View All Vehicles <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
      </section>

      <section className="bg-white py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mx-auto mb-6">
                <i className="fa-solid fa-shield-halved"></i>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3">Premium Warranty</h3>
              <p className="text-sm text-slate-500">All vehicles come with an extensive warranty package for your peace of mind.</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mx-auto mb-6">
                <i className="fa-solid fa-handshake-angle"></i>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3">Financing Options</h3>
              <p className="text-sm text-slate-500">Flexible financing plans tailored to meet your unique budget requirements.</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mx-auto mb-6">
                <i className="fa-solid fa-truck-fast"></i>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3">Home Delivery</h3>
              <p className="text-sm text-slate-500">Get your new car delivered straight to your driveway securely and safely.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
    
    </div>
  );
}
