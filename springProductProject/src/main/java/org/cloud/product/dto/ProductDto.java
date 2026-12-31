package org.cloud.product.dto;

import lombok.Data;

@Data //Lombok 사용 = get/set 만들 필요 없음
public class ProductDto {
	private int num;
	private String name;
	private int price;
	private Integer amount;
}
