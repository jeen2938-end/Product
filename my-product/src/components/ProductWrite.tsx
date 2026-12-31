// React의 상태 관리 기능 가져오기
import { useState } from "react";

// React Router의 페이지 이동 기능 가져오기
import { useNavigate } from "react-router-dom";

// Axios 설정 파일 가져오기
import { productApi } from "../api/axiosInstance";

// 상품 등록 화면 전용 CSS 가져오기
import "./ProductWrite.css";

export default function ProductWrite() {
  // 페이지 이동 기능
  const navigate = useNavigate();

  // 입력한 상품 정보 저장
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [amount, setAmount] = useState("");

  // 상품 등록 요청 진행 상태
  const [isLoading, setIsLoading] = useState(false);

  // 상품 등록 기능
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 이미 등록 중이면 중복 요청 방지
    if (isLoading) return;

    // 상품 등록 시작 → 버튼 비활성화
    setIsLoading(true);

    // 상품 요청 성공/실패 예외처리
    try {
      // productApi에 정의한 상품 등록 기능 호출
      await productApi.insert({
        // 이름, 가격, 수량 등록
        name: name,
        price: Number(price),
        amount: Number(amount),
      });

      alert("상품이 등록되었습니다.");
      navigate("/");
    } catch (error) {
      // 오류(예외) = 실패
      console.error("상품 등록 실패:", error);
      alert("상품 등록 중 오류가 발생했습니다.");
    } finally {
      // 요청 완료 → 버튼 다시 활성화
      setIsLoading(false);
    }
  };

  return (
    // 상품 등록 화면 전체 영역
    <div className="product-write-container">
      {/* 상품 등록 화면 제목 */}
      <div className="product-write-header">
        <p className="product-write-subtitle">PRODUCT REGISTRATION</p>
        <h2>상품 등록</h2>
      </div>

      {/* 상품 등록 입력 폼 */}
      <form className="product-write-card" onSubmit={handleSubmit}>
        {/* 상품 이름 입력 */}
        <div className="product-write-field">
          <label htmlFor="product-name">상품 이름</label>
          <input
            id="product-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="상품 이름을 입력하세요"
            required
          />
        </div>

        {/* 가격 입력 */}
        <div className="product-write-field">
          <label htmlFor="product-price">가격</label>
          <input
            id="product-price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="상품 가격을 입력하세요"
            required
          />
        </div>

        {/* 수량 입력 */}
        <div className="product-write-field">
          <label htmlFor="product-amount">수량</label>
          <input
            id="product-amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="상품 수량을 입력하세요"
            required
          />
        </div>

        {/* 상품 등록 및 취소 버튼 */}
        <div className="product-write-buttons">
          {/* 등록 요청 중에는 버튼 비활성화 */}
          <button
            type="submit"
            className="product-write-button submit"
            disabled={isLoading}
          >
            {isLoading ? "등록 중..." : "상품 등록"}
          </button>

          <button
            type="button"
            className="product-write-button cancel"
            onClick={() => navigate("/")}
          >
            취소
          </button>
        </div>
      </form>
    </div>
  );
}
