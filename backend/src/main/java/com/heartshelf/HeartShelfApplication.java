package com.heartshelf;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * HeartShelf API — Main Application Entry Point
 *
 * A romance book discovery platform organized by tropes and moods.
 */
@SpringBootApplication
@EnableJpaAuditing
public class HeartShelfApplication {

    public static void main(String[] args) {
        SpringApplication.run(HeartShelfApplication.class, args);
    }
}
