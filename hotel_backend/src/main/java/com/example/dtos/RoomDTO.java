package com.example.dtos;

import com.example.enums.RoomType;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreproperties(ignoreUnknown=true)
public class RoomDTO {



    private Long id;


    private Integer roomNumber;

    private RoomType type;

    private BigDecimal pricePerNight;


    private Integer capacity;
    private String description;
    private String imageURL;

}
