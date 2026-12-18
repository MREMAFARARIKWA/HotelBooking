package com.example.entities;

import com.example.enums.PaymentGateway;
import com.example.enums.PaymentMethod; // add this new enum
import com.example.enums.PaymentStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Data
@Builder
@Table(name = "payments")
@AllArgsConstructor
@NoArgsConstructor
public class PaymentEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private BigDecimal amount;

    @Enumerated(EnumType.STRING)
    private PaymentGateway paymentGateway; // FIXED spelling

    @Enumerated(EnumType.STRING)
    private PaymentMethod paymentMethod; // ADDED

    private LocalDateTime paymentDate;

    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus;

    private String transactionId;
    private String bookingReference;
    private String failureReason;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // Optional: If you have Booking entity, better to add this too
     @ManyToOne
     @JoinColumn(name = "booking_id")
     private Booking booking;
}

