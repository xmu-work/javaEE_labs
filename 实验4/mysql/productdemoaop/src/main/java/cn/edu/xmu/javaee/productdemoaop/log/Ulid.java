package cn.edu.xmu.javaee.productdemoaop.log;

import java.math.BigInteger;
import java.security.SecureRandom;

public final class Ulid {
    private static final char[] ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ".toCharArray();
    private static final SecureRandom RANDOM = new SecureRandom();

    private Ulid() {
    }

    public static String next() {
        char[] result = new char[26];
        long timestamp = System.currentTimeMillis();
        for (int i = 9; i >= 0; i--) {
            result[i] = ALPHABET[(int) (timestamp & 31)];
            timestamp >>>= 5;
        }
        BigInteger random = new BigInteger(80, RANDOM);
        BigInteger mask = BigInteger.valueOf(31);
        for (int i = 25; i >= 10; i--) {
            result[i] = ALPHABET[random.and(mask).intValue()];
            random = random.shiftRight(5);
        }
        return new String(result);
    }

    public static boolean isValid(String value) {
        return value != null && value.matches("[0-9A-HJKMNP-TV-Z]{26}");
    }
}
