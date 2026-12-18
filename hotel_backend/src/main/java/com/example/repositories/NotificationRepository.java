package com.example.repositories;

import com.example.entities.Notifications;
import org.springframework.data.jpa.repository.JpaRepository;
public interface NotificationRepository extends JpaRepository<Notifications, Long> {}
