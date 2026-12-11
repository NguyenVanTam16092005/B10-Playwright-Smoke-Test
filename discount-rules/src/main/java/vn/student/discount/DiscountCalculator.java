package vn.student.discount;

import java.math.BigDecimal;
import java.math.RoundingMode;

public final class DiscountCalculator {
    public static final long MAX_ORDER = 50_000_000L;

    private DiscountCalculator() {}

    public static long payable(long amount, boolean goldMember) {
        if (amount < 0) {
            throw new IllegalArgumentException("Order amount cannot be negative");
        }
        if (amount > MAX_ORDER) {
            throw new IllegalArgumentException("Order amount is outside the allowed range");
        }

        int discountPercent = amount < 500_000L ? 0 : amount < 1_000_000L ? 10 : 15;
        if (goldMember) {
            discountPercent += 5;
        }

        return BigDecimal.valueOf(amount)
                .multiply(BigDecimal.valueOf(100 - discountPercent))
                .divide(BigDecimal.valueOf(100), 0, RoundingMode.HALF_UP)
                .longValueExact();
    }
}
