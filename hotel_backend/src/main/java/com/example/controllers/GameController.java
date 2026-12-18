package com.example.controllers;


import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;


@RestController
@RequestMapping("/api/game")
@CrossOrigin(origins = "*")

public class GameController {

    private final int LOW = 1;
    private final int HIGH = 100;
    private final int MAX_ATTEMPTS = 10;
    private Random random = new Random();

    // This is the upgrade: One game per player
    private Map<String, GameData> games = new ConcurrentHashMap<>();

    // Inner class to hold one person's game
    private static class GameData {
        int target;
        int attempts;
    }

    private GameData createNewGame() {
        GameData game = new GameData();
        game.target = random.nextInt(HIGH - LOW + 1) + LOW;
        game.attempts = 0;
        return game;
    }

    @GetMapping("/start")
    public Map<String, Object> startGame(@RequestParam String player) {
        GameData game = createNewGame();
        games.put(player, game); // Save Thabo's game in locker

        Map<String, Object> response = new HashMap<>();
        response.put("message", "New game for " + player + "!");
        response.put("maxAttempts", MAX_ATTEMPTS);
        return response;
    }

    @GetMapping("/guess")
    public Map<String, Object> makeGuess(@RequestParam String player, @RequestParam int number) {
        GameData game = games.get(player);
        if (game == null) {
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Player not found. Call /start?player=" + player);
            return response;
        }

        game.attempts++;
        Map<String, Object> response = new HashMap<>(); // Create ONCE at top

        if (number < LOW || number > HIGH) {
            response.put("result", "OUT_OF_RANGE");
            response.put("message", "Enter between " + LOW + " and " + HIGH);
            response.put("attempts", game.attempts);
            return response;
        }

        if (number == game.target) {
            response.put("result", "CORRECT");
            response.put("message", "Congrats " + player + "! You guessed " + game.target + " in " + game.attempts + " tries!");
            response.put("gameOver", true);
            games.put(player, createNewGame()); // reset ONLY this player
            return response;
        }

        if (game.attempts >= MAX_ATTEMPTS) {
            response.put("result", "GAME_OVER");
            response.put("message", "Game Over! The number was " + game.target);
            response.put("gameOver", true);
            games.put(player, createNewGame());
            return response;
        }

        if (number < game.target) {
            response.put("result", "TOO_LOW");
            response.put("message", "Too low! Try higher.");
        } else {
            response.put("result", "TOO_HIGH");
            response.put("message", "Too high! Try lower.");
        }

        response.put("attempts", game.attempts);
        response.put("remaining", MAX_ATTEMPTS - game.attempts);
        return response;
    }

}