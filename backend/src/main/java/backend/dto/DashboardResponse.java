package com.oneplace.backend.dto;

import java.math.BigDecimal;

public class DashboardResponse {

    private long dueSoon;

    private long trackedItems;

    private long activeWarranties;

    private BigDecimal monthlySubscriptions;

    private int lifeScore;

    public DashboardResponse() {
    }

    public DashboardResponse(
            long dueSoon,
            long trackedItems,
            long activeWarranties,
            BigDecimal monthlySubscriptions,
            int lifeScore
    ) {
        this.dueSoon = dueSoon;
        this.trackedItems = trackedItems;
        this.activeWarranties = activeWarranties;
        this.monthlySubscriptions = monthlySubscriptions;
        this.lifeScore = lifeScore;
    }

    public long getDueSoon() {
        return dueSoon;
    }

    public void setDueSoon(long dueSoon) {
        this.dueSoon = dueSoon;
    }

    public long getTrackedItems() {
        return trackedItems;
    }

    public void setTrackedItems(long trackedItems) {
        this.trackedItems = trackedItems;
    }

    public long getActiveWarranties() {
        return activeWarranties;
    }

    public void setActiveWarranties(long activeWarranties) {
        this.activeWarranties = activeWarranties;
    }

    public BigDecimal getMonthlySubscriptions() {
        return monthlySubscriptions;
    }

    public void setMonthlySubscriptions(BigDecimal monthlySubscriptions) {
        this.monthlySubscriptions = monthlySubscriptions;
    }

    public int getLifeScore() {
        return lifeScore;
    }

    public void setLifeScore(int lifeScore) {
        this.lifeScore = lifeScore;
    }
}