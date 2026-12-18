package com.example.services;

import com.example.entities.Room;
import com.example.enums.RoomType;
import com.example.repositories.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RoomService {

    @Autowired
    private RoomRepository roomRepository;

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found"));
    }

    public List<Room> getByType(RoomType type) {
        return roomRepository.findByRoomType(type);
    }

    public Room addRoom(Room room) {
        if(roomRepository.findByRoomNumber(room.getRoomNumber()).isPresent()){
            throw new RuntimeException("Room number already exists");
        }
        return roomRepository.save(room);
    }

    public Room updateRoom(Long id, Room updatedRoom) {
        Room existing = getRoomById(id);
        existing.setRoomType(updatedRoom.getRoomType());
        existing.setPricePerNight(updatedRoom.getPricePerNight());
        existing.setCapacity(updatedRoom.getCapacity());
        existing.setDescription(updatedRoom.getDescription());
        existing.setImageURL(updatedRoom.getImageURL());
        existing.setRoomNumber(updatedRoom.getRoomNumber());
        return roomRepository.save(existing);
    }

    public void deleteRoom(Long id) {
        roomRepository.deleteById(id);
    }
}
