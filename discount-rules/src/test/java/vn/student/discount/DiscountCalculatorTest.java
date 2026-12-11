package vn.student.discount;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

class DiscountCalculatorTest {
    @ParameterizedTest
    @CsvSource({
        "0, false, 0",
        "499999, false, 499999",
        "499999, true, 474999",
        "500000, false, 450000",
        "999999, false, 899999",
        "1000000, false, 850000",
        "1000000, true, 800000",
        "50000000, false, 42500000"
    })
    void calculatesPayableAmount(long amount, boolean gold, long expected) {
        assertEquals(expected, DiscountCalculator.payable(amount, gold));
    }

    @ParameterizedTest
    @ValueSource(longs = {-1, 50_000_001})
    void rejectsAmountsOutsideAllowedRange(long amount) {
        assertThrows(IllegalArgumentException.class, () -> DiscountCalculator.payable(amount, false));
    }
}
