package com.example.services;

import org.springframework.transaction.annotation.Transactional;
import com.example.entities.Booking;
import com.example.entities.Room;
import com.example.entities.User;
import com.example.entities.BookingReference;
import com.example.enums.BookingStatus;
import com.example.enums.PaymentStatus;
import com.example.repositories.BookingRepository;
import com.example.repositories.RoomRepository;
import com.example.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;
import com.example.repositories.BookingReferenceRepository;
import org.springframework.dao.DataIntegrityViolationException;

@Service
public class BookingService {

    @Autowired private BookingRepository bookingRepository;
    @Autowired private RoomRepository roomRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private BookingReferenceRepository bookingReferenceRepository;

    @Transactional
    public Booking createBooking(Long roomId, Long userId, LocalDate checkIn, LocalDate checkOut) {
        if(!checkOut.isAfter(checkIn)){
            throw new RuntimeException("Check-out must be after check-in");
        }
        boolean available = bookingRepository.isRoomAvailable(roomId, checkIn, checkOut);
        if(!available){
            throw new RuntimeException("Room not available for selected dates");
        }

        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found"));

        // FIX: Handle guest
        User user = null;
        if (userId != null) {
            user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
        }


        long days = ChronoUnit.DAYS.between(checkIn, checkOut);
        BigDecimal total = room.getPricePerNight().multiply(BigDecimal.valueOf(days));

        Booking booking = Booking.builder()
                .room(room)
                .user(user) // can be null = guest
                .checkInDate(checkIn)
                .checkOutDate(checkOut)
                .totalPrice(total)
                .bookingReference(generateUniqueReference())
                .bookingStatus(BookingStatus.BOOKED)
                .paymentStatus(PaymentStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        return bookingRepository.save(booking);
    }


    @Transactional(propagation = Propagation.REQUIRES_NEW)
    private String generateUniqueReference() {
        for (int i = 0; i < 5; i++) {
            String candidate = "HTL-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

            try {
                // Try to claim it in the booking_reference table
                BookingReference ref = BookingReference.builder()
                        .referenceNo(candidate)
                        .build();
                bookingReferenceRepository.save(ref);
                return candidate; // Success - it's unique, use it
            }
            catch (DataIntegrityViolationException e) {
                // Duplicate - DB unique constraint blocked it, try again with new UUID
                continue;
            }
        }
        throw new RuntimeException("Could not generate unique booking reference");
    }

    public List<Booking> getMyBookings(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking getByReference(String ref) {
        return bookingRepository.findByBookingReference(ref)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
    }

    public Booking updateStatus(Long bookingId, BookingStatus status) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        booking.setBookingStatus(status);
        return bookingRepository.save(booking);
    }

    public void cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        booking.setBookingStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);
    }
}