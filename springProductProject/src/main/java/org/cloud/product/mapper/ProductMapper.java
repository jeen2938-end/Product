package org.cloud.product.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.cloud.product.dto.ProductDto;

@Mapper
public interface ProductMapper {
		// ProductDto.java의 값을 리스트로 만듬 + 조회 기능 메서드 
		List<ProductDto> selectProductList() throws Exception;
		
		// 상세 조회 기능 메서드 
		ProductDto selectProductDetail(int num) throws Exception;
		
		// 등록 기능 메서드 
		void insertProduct(ProductDto productDto) throws Exception;
		
		// 수정 기능 메서드
		void updateProduct(ProductDto productDto) throws Exception;
		
		// 삭제 기능 메서드
		void deleteProduct(int num) throws Exception;
}
