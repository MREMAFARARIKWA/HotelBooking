
package com.example.repositories;


import com.example.entities.BookingReference;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;



@Repository
public interface BookingReferenceRepository extends JpaRepository<BookingReference,Long> {


    Optional<BookingReference> findByReferenceNo(String referenceNo );

    boolean existsByReferenceNo(String referenceNo);


}

