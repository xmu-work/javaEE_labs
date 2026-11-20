package cn.edu.xmu.javaee.productdemoaop.log;

import org.junit.jupiter.api.Test;

import java.util.HashSet;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class UlidTest {
    @Test
    void generatesUniqueTwentySixCharacterUlids() {
        Set<String> values = new HashSet<>();
        for (int i = 0; i < 1000; i++) {
            String value = Ulid.next();
            assertThat(value).hasSize(26).matches("[0-9A-HJKMNP-TV-Z]{26}");
            values.add(value);
        }
        assertThat(values).hasSize(1000);
    }
}
