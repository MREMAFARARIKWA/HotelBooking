package com.example.controllers; // <-- CHANGE this to your real package name

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.*;
import com.example.repositories.UserRepository;
import com.example.repositories.RoomRepository;
import com.example.repositories.BookingRepository;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired private UserRepository userRepository;
    @Autowired private RoomRepository roomRepository;
    @Autowired private BookingRepository bookingRepository;

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userRepository.count());
        stats.put("totalRooms", roomRepository.count());
        stats.put("totalBookings", bookingRepository.count());

        // total revenue - sum of all booking prices
        double revenue = bookingRepository.findAll().stream()
                .mapToDouble(b -> b.getTotalPrice() != null ? b.getTotalPrice() .doubleValue() : 0)
                .sum();
        stats.put("totalRevenue", revenue);

        return stats;
    }
}
