package com.example.exceptions;
public class InvalidBookingStateAndDateException extends RuntimeException {

    public InvalidBookingStateAndDateException(String message){
        super(message);
    }
}
