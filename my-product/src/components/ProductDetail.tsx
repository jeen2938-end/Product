import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Axios 설정 파일 가져오기
import { productApi } from "../api/axiosInstance";

// 상품 데이터 타입 가져오기
import type { Product } from "../types/Product";

// 상품 상세 화면 전용 CSS 가져오기
import "./ProductDetail.css";

export default function ProductDetail() {
  // URL의 상품 번호(num)를 가져오기
  const { num } = useParams<{ num: string }>();

  // 페이지 이동 기능
  const navigate = useNavigate();

  // 조회한 상품 정보를 저장
  const [product, setProduct] = useState<Product | null>(null);

  // 상품 번호가 바뀔 때마다 상세 정보 조회
  useEffect(() => {
    if (!num) return; // 상품 번호가 없을 경우

    // productApi에 정의한 상품 상세 조회 기능 호출
    productApi
      .getDetail(Number(num)) // 예: http://localhost:5173/product/1
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        // 예외 발생 = 에러
        console.error("상품 상세 조회 실패:", error);
      });
  }, [num]);

  // 상품 삭제 기능
  const handleDelete = async () => {
    // 삭제 여부 확인
    if (!window.confirm("정말 삭제하시겠습니까?")) return; // 삭제 시도 시 창 띄우기
    if (!num) return; // 번호가 없을 경우 반환 거부

    try {
      // Spring Boot에 상품 삭제 요청
      // productApi에 정의한 상품 삭제 기능 호출
      await productApi.delete(Number(num));

      alert("상품이 삭제되었습니다.");

      // 삭제 완료 후 상품 목록으로 이동
      navigate("/");
    } catch (error) {
      console.error("상품 삭제 실패:", error);
      alert("상품 삭제 중 오류가 발생했습니다.");
    }
  };

  // 상품 정보를 아직 받아오지 못한 경우
  if (!product) {
    return (
      <div className="product-detail-container">
        <p className="product-detail-loading">상품 정보를 불러오는 중입니다.</p>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      {/* 상품 상세 화면 제목 */}
      <div className="product-detail-header">
        <p className="product-detail-subtitle">PRODUCT INFORMATION</p>
        <h2>상품 상세 정보</h2>
      </div>

      {/* 상품 상세 정보를 표시하는 카드 */}
      <div className="product-detail-card">
        {/* 상품 번호 */}
        <div className="product-detail-row">
          <span className="product-detail-label">상품 번호</span>
          <span className="product-detail-value">{product.num}</span>
        </div>

        {/* 상품 이름 */}
        <div className="product-detail-row">
          <span className="product-detail-label">상품 이름</span>
          <span className="product-detail-value">{product.name}</span>
        </div>

        {/* 상품 가격 */}
        <div className="product-detail-row">
          <span className="product-detail-label">가격</span>
          <span className="product-detail-value">
            {product.price.toLocaleString()}원
          </span>
        </div>

        {/* 상품 수량 */}
        <div className="product-detail-row">
          <span className="product-detail-label">수량</span>
          <span className="product-detail-value">{product.amount}개</span>
        </div>
      </div>

      {/* 상품 수정, 삭제, 목록 버튼 영역 */}
      <div className="product-detail-buttons">
        {/* 상품 수정 화면으로 이동 */}
        <button
          type="button"
          className="product-detail-button edit"
          onClick={() => navigate(`/product/edit/${product.num}`)}
        >
          수정
        </button>

        {/* 상품 삭제 기능 실행 */}
        <button
          type="button"
          className="product-detail-button delete"
          onClick={handleDelete}
        >
          삭제
        </button>

        {/* 상품 목록 화면으로 돌아가기 */}
        <button
          type="button"
          className="product-detail-button list"
          onClick={() => navigate("/")}
        >
          목록
        </button>
      </div>
    </div>
  );
}
