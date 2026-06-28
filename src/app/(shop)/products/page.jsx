'use client';

import ProductList from '@/components/shop/product/ProductList';
import { getProductsByPageSize, getProductsByCategorySlug } from '@/services/productServices';
import { useEffect, useState, useRef, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Pagination from '@/components/common/Pagination';

const PAGE_SIZE = 8;
const SEARCH_DEBOUNCE_MS = 400;

export default function ProductPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const categorySlug = searchParams.get('category');
    const searchFromUrl = searchParams.get('search') ?? '';

    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);

    // searchInput: giá trị hiển thị trong ô input (cập nhật ngay khi gõ)
    // searchFromUrl: giá trị thực sự dùng để gọi API (chỉ cập nhật sau debounce)
    const [searchInput, setSearchInput] = useState(searchFromUrl);
    const debounceRef = useRef(null);

    // Đồng bộ ô input nếu URL bị thay đổi từ nơi khác (ví dụ bấm back/forward)
    useEffect(() => {
        setSearchInput(searchFromUrl);
    }, [searchFromUrl]);

    // Khi đổi danh mục hoặc từ khoá tìm kiếm thì quay về trang 1
    useEffect(() => {
        setPage(1);
    }, [categorySlug, searchFromUrl]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const params = {
                    'pagination[page]': page,
                    'pagination[pageSize]': PAGE_SIZE,
                };

                // Backend (getProductsByCategorySlug) chưa hỗ trợ filters,
                // nên khi có từ khoá tìm kiếm, luôn tìm trên toàn bộ sản phẩm
                // (bỏ qua filter category) để search hoạt động đúng.
                if (searchFromUrl) {
                    params.filters = {
                        product_name: { $contains: searchFromUrl },
                    };
                }

                const res = !searchFromUrl && categorySlug
                    ? await getProductsByCategorySlug(categorySlug, params)
                    : await getProductsByPageSize(params);

                setProducts(res.data);
                setPagination(res.pagination);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [page, categorySlug, searchFromUrl]);

    // Cập nhật query string ?search=... trên URL (debounce để tránh gọi API liên tục khi gõ)
    const updateSearchParam = useCallback((value) => {
        const params = new URLSearchParams(searchParams.toString());

        if (value) {
            params.set('search', value);
        } else {
            params.delete('search');
        }

        router.push(`${pathname}?${params.toString()}`);
    }, [router, pathname, searchParams]);

    const handleSearchInput = (value) => {
        setSearchInput(value);

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        debounceRef.current = setTimeout(() => {
            updateSearchParam(value.trim());
        }, SEARCH_DEBOUNCE_MS);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        updateSearchParam(searchInput.trim());
    };

    const handleClearSearch = () => {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }
        setSearchInput('');
        updateSearchParam('');
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const pageTitle = searchFromUrl
        ? `Kết quả tìm kiếm cho "${searchFromUrl}"`
        : categorySlug
            ? 'Sản phẩm theo danh mục'
            : 'Sản phẩm';

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">{pageTitle}</h1>

            {/* Thanh tìm kiếm sản phẩm */}
            <form onSubmit={handleSearchSubmit} className="bg-[#ededed] p-3 rounded-sm flex items-center mb-6">
                <div className="relative w-full">
                    <input
                        id="product-search-input"
                        type="text"
                        placeholder="Tìm kiếm sản phẩm..."
                        value={searchInput}
                        onChange={(e) => handleSearchInput(e.target.value)}
                        className="w-full h-10 border border-gray-200 rounded-sm pl-4 pr-20 text-sm shadow-sm outline-none focus:border-[#1d4ed8]"
                    />

                    {searchInput && (
                        <button
                            type="button"
                            onClick={handleClearSearch}
                            aria-label="Xoá tìm kiếm"
                            className="absolute right-12 top-0 h-10 w-10 text-gray-400 hover:text-gray-600 transition-colors flex items-center justify-center"
                        >
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    )}

                    <button
                        type="submit"
                        aria-label="Tìm kiếm"
                        className="absolute right-0 top-0 h-10 w-12 text-white bg-[#1d4ed8] rounded-r-sm hover:bg-[#1e3a8a] transition-colors flex items-center justify-center"
                    >
                        <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                </div>
            </form>

            {loading ? (
                <p className="text-gray-txt">Đang tải...</p>
            ) : products.length === 0 ? (
                <p className="text-gray-txt">
                    {searchFromUrl
                        ? `Không tìm thấy sản phẩm nào phù hợp với "${searchFromUrl}".`
                        : 'Không có sản phẩm nào.'}
                </p>
            ) : (
                <ProductList products={products} />
            )}

            {!loading && pagination && pagination.pageCount > 1 && (
                <Pagination
                    currentPage={pagination.page}
                    pageCount={pagination.pageCount}
                    onPageChange={handlePageChange}
                />
            )}
        </div>
    );
}
