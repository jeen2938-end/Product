package org.cloud.product.service;

import java.util.List;

import org.cloud.product.dto.ProductDto;
import org.cloud.product.mapper.ProductMapper;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductServiceImple implements ProductService{
	
	// ProductMapper 객체를 주입받아 DB 기능 사용
    private final ProductMapper productMapper;

    // 조회 오버라이드
	@Override
	public List<ProductDto> selectProductList() throws Exception {
		return productMapper.selectProductList();
	}

	// 세부 조회 오버라이드
	@Override
	public ProductDto selectProductDetail(int num) throws Exception {
		return productMapper.selectProductDetail(num);
	}

	// 추가 오버라이드
	@Override
	public void insertProduct(ProductDto productDto) throws Exception {
		productMapper.insertProduct(productDto);
	}

	// 수정 오버라이드
	@Override
	public void updateProduct(ProductDto productDto) throws Exception {
		productMapper.updateProduct(productDto);
	}

	// 삭제 오버라이드
	@Override
	public void deleteProduct(int num) throws Exception {
		productMapper.deleteProduct(num);
	}
}
