package com.example.controllers;

import com.example.entities.PaymentEntity;
import com.example.enums.PaymentGateway;
import com.example.enums.PaymentMethod;
import com.example.services.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/pay")
    public PaymentEntity pay(@RequestBody Map<String, String> payload) {
        String bookingRef = payload.get("bookingReference");
        BigDecimal amount = new BigDecimal(payload.get("amount"));
        PaymentMethod method = PaymentMethod.valueOf(payload.get("paymentMethod")); // CARD, CASH, EFT
        PaymentGateway gateway = PaymentGateway.valueOf(payload.get("paymentGateway")); // MOCK, PAYSTACK etc

        return paymentService.processPayment(bookingRef, amount, method, gateway);
    }

    @GetMapping("/{bookingReference}")
    public PaymentEntity getPayment(@PathVariable String bookingReference) {
        return paymentService.getByBookingRef(bookingReference);
    }

    @PostMapping("/refund/{bookingReference}")
    public PaymentEntity refund(@PathVariable String bookingReference) {
        return paymentService.refundPayment(bookingReference);
    }
}