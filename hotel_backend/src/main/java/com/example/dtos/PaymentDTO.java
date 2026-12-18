package com.example.dtos;


import com.example.enums.PaymentGateway;
import com.example.enums.PaymentStatus;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreproperties(ignoreUnknown=true)
public class PaymentDTO {


    private Long id;
    private BookingDTO book;

    private String transactionId ;


    private BigDecimal amount;

    private PaymentGateway paymentMethod;

    private LocalDateTime paymentDate;



    private PaymentStatus status;



    private String bookingReference;
    private String failureReason;


    private String approvalLink;

}
