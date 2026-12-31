// Spring Boot의 ProductDto와 대응하는 상품 데이터 타입
export interface Product {
  num: number; // 상품 번호
  name: string; // 상품 이름
  price: number; // 상품 가격
  amount: number; // 상품 수량
}

export type ProductInput = Omit<Product, "num">;
