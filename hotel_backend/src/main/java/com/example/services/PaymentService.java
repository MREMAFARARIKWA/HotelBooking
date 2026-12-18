package com.example.services;

import com.example.entities.PaymentEntity;
import com.example.enums.PaymentGateway;
import com.example.enums.PaymentMethod;
import com.example.enums.PaymentStatus;
import com.example.repositories.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;

    // MOCK payment - no real money
    public PaymentEntity processPayment(String bookingReference, BigDecimal amount, PaymentMethod method, PaymentGateway gateway) {

        // generate fake transaction id
        String txnId = "TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        PaymentEntity payment = PaymentEntity.builder()
                .bookingReference(bookingReference)
                .amount(amount)
                .paymentMethod(method)
                .paymentGateway(gateway != null ? gateway : PaymentGateway.MOCK)
                .paymentStatus(PaymentStatus.COMPLETED) // auto complete for demo
                .paymentDate(LocalDateTime.now())
                .transactionId(txnId)
                .build();

        // Simulate failure if amount is 0
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            payment.setPaymentStatus(PaymentStatus.FAILED);
            payment.setFailureReason("Invalid amount");
            return paymentRepository.save(payment);
        }

        return paymentRepository.save(payment);
    }

    public PaymentEntity getByBookingRef(String ref) {
        return paymentRepository.findByBookingReference(ref)
                .orElseThrow(() -> new RuntimeException("Payment not found for booking: " + ref));
    }

    public PaymentEntity refundPayment(String bookingReference) {
        PaymentEntity payment = getByBookingRef(bookingReference);
        payment.setPaymentStatus(PaymentStatus.REFUNDED);
        return paymentRepository.save(payment);
    }
}