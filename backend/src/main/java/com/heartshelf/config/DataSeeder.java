package com.heartshelf.config;

import com.heartshelf.entity.Book;
import com.heartshelf.entity.User;
import com.heartshelf.enums.Mood;
import com.heartshelf.enums.Role;
import com.heartshelf.enums.Trope;
import com.heartshelf.repository.BookRepository;
import com.heartshelf.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

/**
 * Seeds the database with sample books and a demo user on first startup.
 * Only runs when app.seed.enabled=true AND the books table is empty.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.seed.enabled:true}")
    private boolean seedEnabled;

    @Override
    public void run(String... args) {
        if (!seedEnabled) return;
        if (bookRepository.count() > 0) {
            log.info("Database already seeded — skipping.");
            return;
        }
        seedBooks();
        seedDemoUser();
        log.info("✅ Database seeded successfully with {} books.", bookRepository.count());
    }

    private void seedBooks() {
        List<Book> books = List.of(
            book("The Spanish Love Deception", "Elena Armas",
                "Catalina Martin is in desperate need of a fake boyfriend for her sister's wedding. The only volunteer? Her tall, brooding, and infuriating colleague Aaron Blackford. What could possibly go wrong?",
                Trope.FAKE_DATING, Mood.FUNNY, new BigDecimal("4.2"), 128400, 2021, "#C2185B"),
            book("Beach Read", "Emily Henry",
                "A literary fiction author and a romance novelist swap genres for the summer—and discover they have far more in common than they ever expected.",
                Trope.ENEMIES_TO_LOVERS, Mood.FUNNY, new BigDecimal("4.1"), 89200, 2020, "#1565C0"),
            book("The Kiss Quotient", "Helen Hoang",
                "A workaholic econometrician with Asperger's hires a professional to teach her the ways of dating—but the lessons quickly become very real.",
                Trope.ARRANGED_MARRIAGE, Mood.HEARTWARMING, new BigDecimal("4.2"), 112000, 2018, "#2E7D32"),
            book("People We Meet on Vacation", "Emily Henry",
                "Poppy and Alex have been best friends for a decade, but two summers ago something went terribly wrong. Can one last trip fix everything?",
                Trope.FRIENDS_TO_LOVERS, Mood.EMOTIONAL, new BigDecimal("4.3"), 156000, 2021, "#8E24AA"),
            book("The Hating Game", "Sally Thorne",
                "Lucy Hutton and Joshua Templeman share an office and have waged an all-out war. Until a promotion comes up—and suddenly the stakes become dangerously personal.",
                Trope.ENEMIES_TO_LOVERS, Mood.FUNNY, new BigDecimal("4.1"), 198000, 2016, "#BF360C"),
            book("Twisted Love", "Ana Huang",
                "Alex Chen is cold, calculating, and has one rule: never fall for his best friend's sister. Ava has no idea he's been secretly watching over her—or what he's capable of.",
                Trope.SLOW_BURN, Mood.ANGSTY, new BigDecimal("4.0"), 221000, 2021, "#880E4F"),
            book("It Ends with Us", "Colleen Hoover",
                "Lily hasn't always had it easy, but that's never stopped her from working toward the life she wants. A chance encounter in Boston changes everything.",
                Trope.SECOND_CHANCE, Mood.EMOTIONAL, new BigDecimal("4.4"), 345000, 2016, "#AD1457"),
            book("The Duke and I", "Julia Quinn",
                "Daphne Bridgerton and the Duke of Hastings agree to a mutually beneficial fake courtship. But pretending to be in love is a dangerous game.",
                Trope.FAKE_DATING, Mood.HEARTWARMING, new BigDecimal("4.0"), 98000, 2000, "#0D47A1"),
            book("Icebreaker", "Hannah Grace",
                "Nate Hawkins has one rule: no dating figure skaters. Anastasia Allen has one rule: no hockey players. They're about to break every rule.",
                Trope.ENEMIES_TO_LOVERS, Mood.FUNNY, new BigDecimal("3.9"), 187000, 2022, "#0097A7"),
            book("Better Than the Movies", "Lynn Painter",
                "Liz Buxbaum has had a crush on Michael since forever. The only way to get his attention? Enlist the help of his best friend Wes—the boy she can't stand.",
                Trope.FRIENDS_TO_LOVERS, Mood.COZY, new BigDecimal("4.0"), 72000, 2021, "#6A1B9A"),
            book("Ugly Love", "Colleen Hoover",
                "Miles Archer has two rules: never ask about the past, no future. Tate Collins agrees—but rules were made to be broken.",
                Trope.SLOW_BURN, Mood.ANGSTY, new BigDecimal("4.1"), 289000, 2014, "#1B5E20"),
            book("A Court of Thorns and Roses", "Sarah J. Maas",
                "When mortal huntress Feyre kills a wolf in the woods, she's dragged to a magical land by a dangerous immortal—and discovers a world of secrets and forbidden desire.",
                Trope.ENEMIES_TO_LOVERS, Mood.EMOTIONAL, new BigDecimal("4.3"), 412000, 2015, "#7B1FA2"),
            book("The Flatshare", "Beth O'Leary",
                "Tiffy and Leon share a flat—but have never actually met. They leave each other notes. Slowly, impossibly, they fall in love.",
                Trope.SLOW_BURN, Mood.HEARTWARMING, new BigDecimal("4.1"), 132000, 2019, "#388E3C"),
            book("Bride", "Ali Hazelwood",
                "Misery Lark is offered in a political marriage to the vampire leader of the most powerful clan. She expects cold indifference. She gets something far more dangerous.",
                Trope.ARRANGED_MARRIAGE, Mood.EMOTIONAL, new BigDecimal("4.0"), 87000, 2024, "#1976D2"),
            book("Happy Place", "Emily Henry",
                "Harriet and Wyn have been secretly broken up for months. Now they must spend one last week at their favorite place pretending nothing has changed.",
                Trope.SECOND_CHANCE, Mood.EMOTIONAL, new BigDecimal("4.2"), 168000, 2023, "#AB47BC"),
            book("Sunshine and the Grumpy Professor", "Talia Hibbert",
                "When relentlessly upbeat Chloe is assigned to grumpy Professor Reid's research team, sparks fly in every direction—most of them unexpected.",
                Trope.GRUMPY_SUNSHINE, Mood.COZY, new BigDecimal("4.1"), 54000, 2022, "#E64A19"),
            book("Second Chances in Willow Creek", "Mia Sheridan",
                "Returning home after ten years, Harper never expected to run into the boy who broke her heart. But Ethan has changed—and so has she.",
                Trope.SECOND_CHANCE, Mood.HEARTWARMING, new BigDecimal("3.9"), 41000, 2023, "#0288D1"),
            book("Grumpy Fake Fiancé", "Stephanie Rose",
                "One drunken engagement announcement. One reluctant agreement. One very grumpy man who absolutely does not have feelings for his fake fiancée.",
                Trope.FAKE_DATING, Mood.FUNNY, new BigDecimal("3.8"), 63000, 2023, "#D81B60"),
            book("The Friend Zone", "Abby Jimenez",
                "Kristen and Josh are strictly friends. They agree. Both of them agree. Totally. No feelings whatsoever. (There are feelings.)",
                Trope.FRIENDS_TO_LOVERS, Mood.FUNNY, new BigDecimal("4.0"), 95000, 2019, "#F57C00"),
            book("Love on the Brain", "Ali Hazelwood",
                "Bee is a neuroscientist who discovers her new NASA co-lead is her college nemesis Levi. As they're forced to work together, the line between rivalry and romance blurs dangerously.",
                Trope.ENEMIES_TO_LOVERS, Mood.FUNNY, new BigDecimal("4.1"), 143000, 2022, "#00838F")
        );

        bookRepository.saveAll(books);
    }

    private void seedDemoUser() {
        if (userRepository.existsByEmail("demo@heartshelf.com")) return;

        User demo = User.builder()
                .name("Alex Rivera")
                .email("demo@heartshelf.com")
                .password(passwordEncoder.encode("Demo@12345"))
                .bio("Romance book enthusiast 💕 Sucker for slow burns and grumpy heroes.")
                .role(Role.USER)
                .build();

        userRepository.save(demo);
        log.info("Demo user created — email: demo@heartshelf.com | password: Demo@12345");
    }

    private Book book(String title, String author, String desc,
                      Trope trope, Mood mood, BigDecimal rating,
                      int reviewCount, int year, String color) {
        return Book.builder()
                .title(title)
                .author(author)
                .description(desc)
                .trope(trope)
                .mood(mood)
                .rating(rating)
                .reviewCount(reviewCount)
                .publicationYear(year)
                .coverColor(color)
                .build();
    }
}
