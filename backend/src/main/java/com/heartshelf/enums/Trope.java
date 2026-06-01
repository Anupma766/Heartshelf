package com.heartshelf.enums;

import com.fasterxml.jackson.annotation.JsonValue;

/**
 * Romance tropes supported by HeartShelf.
 */
public enum Trope {
    ENEMIES_TO_LOVERS("Enemies to Lovers"),
    ARRANGED_MARRIAGE("Arranged Marriage"),
    FAKE_DATING("Fake Dating"),
    FRIENDS_TO_LOVERS("Friends to Lovers"),
    SLOW_BURN("Slow Burn"),
    GRUMPY_SUNSHINE("Grumpy x Sunshine"),
    SECOND_CHANCE("Second Chance");

    private final String displayName;

    Trope(String displayName) {
        this.displayName = displayName;
    }

    @JsonValue
    public String getDisplayName() {
        return displayName;
    }

    public String getKey() {
        return this.name().toLowerCase().replace("_", "-");
    }
}
