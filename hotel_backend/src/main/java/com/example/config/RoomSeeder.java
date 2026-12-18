package com.example.config;

import com.example.entities.Room;
import com.example.enums.RoomType;
import com.example.repositories.RoomRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;

@Component
@Order(2)
public class RoomSeeder implements CommandLineRunner {

    private final RoomRepository roomRepository;

    public RoomSeeder(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }

    @Override
    public void run(String... args) {
        if (roomRepository.count() > 0) return; // Don't duplicate if data exists

        roomRepository.save(Room.builder().roomNumber(101).roomType(RoomType.SINGLE).pricePerNight(new BigDecimal("750.00")).capacity(1).description("Cozy single room with city view").imageURL("https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800").build());
        roomRepository.save(Room.builder().roomNumber(102).roomType(RoomType.DOUBLE).pricePerNight(new BigDecimal("1200.00")).capacity(2).description("Spacious double room with queen bed").imageURL("https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800").build());
        roomRepository.save(Room.builder().roomNumber(201).roomType(RoomType.SUITE).pricePerNight(new BigDecimal("2500.00")).capacity(4).description("Luxury suite with lounge and balcony").imageURL("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800").build());
        roomRepository.save(Room.builder().roomNumber(202).roomType(RoomType.DOUBLE).pricePerNight(new BigDecimal("1100.00")).capacity(2).description("Double room with garden view").imageURL("https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800").build());
        roomRepository.save(Room.builder().roomNumber(301).roomType(RoomType.SINGLE).pricePerNight(new BigDecimal("700.00")).capacity(1).description("Budget single room").imageURL("https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800").build());

        System.out.println(">>> RoomSeeder: 5 rooms created");
    }
}