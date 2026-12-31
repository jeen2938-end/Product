import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Axios 설정 파일 가져오기
import { productApi } from "../api/axiosInstance";

// 상품 데이터 타입 가져오기
import type { Product } from "../types/Product";

// CSS 연결
import "./ProductEdit.css";

export default function ProductEdit() {
  // URL에서 수정할 상품 번호 가져오기
  const { num } = useParams<{ num: string }>();

  // 페이지 이동 기능
  const navigate = useNavigate();

  // 수정할 상품 정보 저장
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [amount, setAmount] = useState("");

  // 기존 상품 정보 불러오기
  useEffect(() => {
    if (!num) return;

    // productApi에 정의한 상품 상세 조회 기능 호출
    productApi
      .getDetail(Number(num))
      .then((response) => {
        setName(response.data.name);
        setPrice(String(response.data.price));
        setAmount(String(response.data.amount));
      })
      .catch((error) => {
        console.error("상품 정보 조회 실패:", error);
      });
  }, [num]);

  // 상품 수정 요청
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault(); // 폼 제출 시 새로고침 방지

    if (!num) return;

    try {
      // 상품 번호와 수정한 데이터를 Spring Boot에 전송
      // productApi에 정의한 상품 수정 기능 호출
      await productApi.update({
        num: Number(num),
        name: name,
        price: Number(price),
        amount: Number(amount),
      });

      alert("상품이 수정되었습니다.");

      // 수정 완료 후 해당 상품 상세 화면으로 이동
      navigate(`/product/${num}`);
    } catch (error) {
      console.error("상품 수정 실패:", error);
      alert("상품 수정 중 오류가 발생했습니다.");
    }
  };

  return (
    // 상품 수정 화면 전체 영역
    <div className="product-edit-container">
      {/* 상품 수정 제목 영역 */}
      <div className="product-edit-header">
        <p className="product-edit-subtitle">PRODUCT EDIT</p>
        <h2>상품 수정</h2>
      </div>

      {/* 상품 수정 입력 폼 */}
      <form className="product-edit-card" onSubmit={handleSubmit}>
        {/* 상품 번호 표시 영역 */}
        <div className="product-edit-number">
          <span>상품 번호</span>
          <strong>{num}</strong>
        </div>

        {/* 상품 이름 입력 영역 */}
        <div className="product-edit-field">
          <label htmlFor="edit-product-name">상품 이름</label>
          <input
            id="edit-product-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* 가격 입력 영역 */}
        <div className="product-edit-field">
          <label htmlFor="edit-product-price">가격</label>
          <input
            id="edit-product-price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        {/* 수량 입력 영역 */}
        <div className="product-edit-field">
          <label htmlFor="edit-product-amount">수량</label>
          <input
            id="edit-product-amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        {/* 수정 및 취소 버튼 영역 */}
        <div className="product-edit-buttons">
          <button type="submit" className="product-edit-button submit">
            수정 완료
          </button>

          {/* 수정 취소 시 상품 상세 화면으로 이동 */}
          <button
            type="button"
            className="product-edit-button cancel"
            onClick={() => navigate(`/product/${num}`)}
          >
            취소
          </button>
        </div>
      </form>
    </div>
  );
}
