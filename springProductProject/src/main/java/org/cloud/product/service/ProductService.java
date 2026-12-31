package org.cloud.product.service;

import java.util.List;
import org.cloud.product.dto.ProductDto;

public interface ProductService {

    // 상품 전체 조회
    List<ProductDto> selectProductList() throws Exception;

    // 상품 상세 조회
    ProductDto selectProductDetail(int num) throws Exception;

    // 상품 등록
    void insertProduct(ProductDto productDto) throws Exception;

    // 상품 수정
    void updateProduct(ProductDto productDto) throws Exception;

    // 상품 삭제
    void deleteProduct(int num) throws Exception;
}