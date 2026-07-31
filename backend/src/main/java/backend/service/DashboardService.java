package com.oneplace.backend.service;

import com.oneplace.backend.dto.DashboardResponse;
import com.oneplace.backend.model.Item;
import com.oneplace.backend.repository.ItemRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class DashboardService {

    private final ItemRepository itemRepository;

    public DashboardService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    public DashboardResponse getDashboard() {

        List<Item> items = itemRepository.findAll();

        long trackedItems = items.size();

        long dueSoon = items.stream()
                .filter(item ->
                        item.getDueDate() != null &&
                        !item.getDueDate().isBefore(LocalDate.now()) &&
                        !item.getDueDate().isAfter(LocalDate.now().plusDays(7))
                )
                .count();

        long activeWarranties = items.stream()
                .filter(item ->
                        "Warranty".equalsIgnoreCase(item.getCategory())
                )
                .count();

        BigDecimal monthlySubscriptions = items.stream()
                .filter(item ->
                        "Subscription".equalsIgnoreCase(item.getCategory())
                )
                .map(item ->
                        item.getAmount() == null
                                ? BigDecimal.ZERO
                                : item.getAmount()
                )
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        int lifeScore = calculateLifeScore(
                trackedItems,
                dueSoon,
                activeWarranties,
                monthlySubscriptions
        );

        return new DashboardResponse(
                dueSoon,
                trackedItems,
                activeWarranties,
                monthlySubscriptions,
                lifeScore
        );
    }

    private int calculateLifeScore(
            long trackedItems,
            long dueSoon,
            long warranties,
            BigDecimal subscriptions
    ) {

        int score = 50;

        score += Math.min((int) trackedItems * 2, 20);

        score += Math.min((int) warranties * 5, 10);

        if (dueSoon <= 5) {
            score += 10;
        }

        if (subscriptions.compareTo(BigDecimal.ZERO) > 0) {
            score += 10;
        }

        return Math.min(score, 100);
    }
}