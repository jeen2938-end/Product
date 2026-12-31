// React의 상태 관리와 실행 시점 제어 기능 가져오기
import { useEffect, useState } from "react";

// Axios 설정 파일에서 상품 API 기능 가져오기
import { productApi } from "../api/axiosInstance";

// 상품 데이터 타입 가져오기
import type { Product } from "../types/Product";

import { Link } from "react-router-dom";

// 상품 목록 전용 CSS 가져오기
import "./ProductList.css";

export default function ProductList() {
  // 서버에서 받아온 상품 목록을 저장하는 변수
  const [products, setProducts] = useState<Product[]>([]);

  // 화면이 처음 나타날 때 상품 목록 조회
  useEffect(() => {
    // 상품 API 객체에 정의한 목록 조회 기능 호출
    productApi
      .getList()
      .then((response) => {
        // Spring Boot에서 받은 상품 목록을 상태에 저장
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("상품 목록 조회 실패:", error);
      });
  }, []);

  return (
    // 상품 목록 전체 영역
    <div className="product-list-container">
      {/* 제목과 등록 버튼을 배치하는 영역 */}
      <div className="product-list-header">
        <div>
          <p className="product-list-subtitle">PRODUCT MANAGEMENT</p>
          <h2>상품 목록</h2>
        </div>

        {/* 상품 등록 화면으로 이동 */}
        <Link to="/write" className="product-add-button">
          + 상품 등록
        </Link>
      </div>

      {/* 상품 목록 테이블을 감싸는 영역 */}
      <div className="product-table-wrapper">
        {/* 등록된 상품 개수 표시 */}
        <p className="product-count">
          전체 상품 <strong>{products.length}</strong>개
        </p>

        <table className="product-table">
          <thead>
            <tr>
              <th>상품 번호</th>
              <th>상품 이름</th>
              <th>가격</th>
              <th>수량</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.num}>
                <td>{product.num}</td>
                <td>
                  <Link
                    to={`/product/${product.num}`}
                    className="product-name-link"
                  >
                    {product.name}
                  </Link>
                </td>
                <td>{product.price.toLocaleString()}원</td>
                <td>{product.amount}개</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 상품이 없을 때 표시할 안내 문구 */}
        {products.length === 0 && (
          <p className="product-empty-message">등록된 상품이 없습니다.</p>
        )}
      </div>
    </div>
  );
}
