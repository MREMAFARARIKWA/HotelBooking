package com.example.dtos;

import com.example.enums.UserRole;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreproperties(ignoreUnknown=true)

public class UserDTO {



    private long id;

    private String email;

    private String password;
    private String firstName;
    private String lastName;

    private String phoneNumber;


    private UserRole role;

    private Boolean isActive;
    private  LocalDateTime dateTime;
}
