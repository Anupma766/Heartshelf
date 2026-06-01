package com.heartshelf.enums;

import com.fasterxml.jackson.annotation.JsonValue;

/**
 * Reading moods supported by HeartShelf.
 */
public enum Mood {
    EMOTIONAL("Emotional"),
    COZY("Cozy"),
    FUNNY("Funny"),
    HEARTWARMING("Heartwarming"),
    ANGSTY("Angsty");

    private final String displayName;

    Mood(String displayName) {
        this.displayName = displayName;
    }

    @JsonValue
    public String getDisplayName() {
        return displayName;
    }

    public String getKey() {
        return this.name().toLowerCase();
    }
}
