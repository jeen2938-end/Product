// Axios 라이브러리 가져오기
import axios from "axios";

// 상품 데이터 타입 가져오기
import type { Product } from "../types/Product";

// 상품 등록 및 수정 시 사용할 데이터 타입
// 상품 번호(num)는 MySQL에서 자동 생성하므로 등록할 때는 필요 없음
type ProductInput = Omit<Product, "num">;

// Spring Boot 서버와 통신할 Axios 객체 생성
const api = axios.create({
  baseURL: "http://localhost:8080/Product",
  headers: {
    "Content-Type": "application/json",
  },
});

// 상품 관련 API 기능을 하나의 객체로 관리
export const productApi = {
  // 상품 목록 조회
  // GET http://localhost:8080/Product/list
  getList: () => api.get<Product[]>("/list"),

  // 상품 상세 조회
  // GET http://localhost:8080/Product/detail/{num}
  getDetail: (num: number) => api.get<Product>(`/detail/${num}`),

  // 상품 등록
  // POST http://localhost:8080/Product/insert
  insert: (data: ProductInput) => api.post<void>("/insert", data),

  // 상품 수정
  // PUT http://localhost:8080/Product/update
  // 수정할 상품 번호(num)를 포함하여 전달
  update: (data: Product) => api.put<void>("/update", data),

  // 상품 삭제
  // DELETE http://localhost:8080/Product/delete/{num}
  delete: (num: number) => api.delete<void>(`/delete/${num}`),
};

// 다른 파일에서도 사용할 수 있도록 내보내기
export default api;
