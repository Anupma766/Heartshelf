package com.heartshelf.enums;

import com.fasterxml.jackson.annotation.JsonValue;

/**
 * Categories for organizing books on a user's personal shelf.
 */
public enum ShelfCategory {
    WANT_TO_READ("Want to Read"),
    CURRENTLY_READING("Currently Reading"),
    FINISHED("Finished Reading"),
    FAVORITES("Favorites");

    private final String displayName;

    ShelfCategory(String displayName) {
        this.displayName = displayName;
    }

    @JsonValue
    public String getDisplayName() {
        return displayName;
    }
}
