package com.rahat.transport.util;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.function.Predicate;
import java.util.stream.Collectors;

public class DataPool<T> {

    private final List<T> items = new ArrayList<>();

    public static <T> DataPool<T> from(List<T> source) {
        DataPool<T> pool = new DataPool<>();
        pool.items.addAll(source);
        return pool;
    }

    public void add(T item) {
        items.add(item);
    }

    public List<T> search(Predicate<T> predicate) {
        return items.stream().filter(predicate).collect(Collectors.toList());
    }

    public List<T> filter(Predicate<T> predicate) {
        return search(predicate);
    }

    public List<T> sort(Comparator<T> comparator) {
        return items.stream().sorted(comparator).collect(Collectors.toList());
    }
}
