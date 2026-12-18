package com.example.repositories;

import com.example.entities.PaymentEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<PaymentEntity, Long>{
    Optional<PaymentEntity> findByBookingReference(String bookingReference);
    Optional<PaymentEntity> findByTransactionId(String transactionIdId);
}