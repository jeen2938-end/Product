package org.cloud.product.controller;

import java.util.List;

import org.cloud.product.dto.ProductDto;
import org.cloud.product.service.ProductService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/Product") // localhost:8080/Product
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173") // Spring Boot에서 CORS를 허용
public class ProductController {

    private final ProductService productService;

    // 조회 기능 메서드
    @RequestMapping(value = "/list", method = RequestMethod.GET) // http://localhost:8080/Product/list
    public List<ProductDto> selectProductList() throws Exception {
        return productService.selectProductList();
    }

    // 세부 조회 기능 메서드
    @RequestMapping(value = "/detail/{num}", method = RequestMethod.GET) // http://localhost:8080/Product/detail/1
    public ProductDto selectProductDetail(@PathVariable("num") int num) throws Exception {
        return productService.selectProductDetail(num);
    }

    // 등록 기능 메서드
    @RequestMapping(value = "/insert", method = RequestMethod.POST)
    public void insertProduct(@RequestBody ProductDto productDto) throws Exception {
        productService.insertProduct(productDto);
    }

    // 수정 기능 메서드
    @RequestMapping(value = "/update", method = RequestMethod.PUT)
    public void updateProduct(@RequestBody ProductDto productDto) throws Exception {
        productService.updateProduct(productDto);
    }

    // 삭제 기능 메서드
    @RequestMapping(value = "/delete/{num}", method = RequestMethod.DELETE)
    public void deleteProduct(@PathVariable("num") int num) throws Exception {
        productService.deleteProduct(num);
    }
}