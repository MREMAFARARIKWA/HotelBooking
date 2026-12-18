package com.example.controllers;

import com.example.entities.Booking;
import com.example.enums.BookingStatus;
import com.example.services.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired private BookingService bookingService;

    @PostMapping
    public ResponseEntity<Booking> createBooking(
            @RequestParam Long roomId,
            @RequestParam(required = false) Long userId,
            @RequestParam LocalDate checkInDate,
            @RequestParam LocalDate checkOutDate){
        return ResponseEntity.ok(bookingService.createBooking(roomId, userId, checkInDate, checkOutDate));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Booking>> myBookings(@PathVariable Long userId) {
        return ResponseEntity.ok(bookingService.getMyBookings(userId));
    }

    @GetMapping
    public ResponseEntity<List<Booking>> allBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    @GetMapping("/ref/{ref}")
    public ResponseEntity<Booking> getByRef(@PathVariable String ref) {
        return ResponseEntity.ok(bookingService.getByReference(ref));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Booking> updateStatus(@PathVariable Long id, @RequestParam BookingStatus status) {
        return ResponseEntity.ok(bookingService.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancel(@PathVariable Long id) {
        bookingService.cancelBooking(id);
        return ResponseEntity.noContent().build();
    }
}