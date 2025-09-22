package net.javaguides.springboot.util;

import java.util.Random;

public class RandomNumberGenerator {
    public static long generate10DigitNumber() {
        Random random = new Random();
        return 1000000000L + (long) (random.nextDouble() * 9000000000L);
    }
	
}
