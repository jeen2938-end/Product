// React Router 기능 가져오기
import { BrowserRouter, Routes, Route } from "react-router-dom";

// 상품 목록 컴포넌트 가져오기
import ProductList from "./components/ProductList";

// 상품 상세 컴포넌트 가져오기
import ProductDetail from "./components/ProductDetail";

// 상품 등록 컴포넌트 가져오기
import ProductWrite from "./components/ProductWrite";

// 상품 정보 수정 컴포넌트 가져오기
import ProductEdit from "./components/ProductEdit";

// React 메인 컴포넌트
function App() {
  return (
    // React Router로 페이지 경로 관리
    <BrowserRouter>
      <Routes>
        {/* 기본 주소(/)에서 상품 목록 표시 */}
        <Route path="/" element={<ProductList />} />

        {/* 상품 번호(num)에 해당하는 상세 화면 표시 */}
        <Route path="/product/:num" element={<ProductDetail />} />

        {/* 상품 등록 화면 */}
        <Route path="/write" element={<ProductWrite />} />

        {/* 상품 수정 화면 */}
        <Route path="/product/edit/:num" element={<ProductEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
