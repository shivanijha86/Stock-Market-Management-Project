package com.stockmarket.backend.model;

import java.util.List;

public class DashboardResponse {
    private List<DashboardItem> holdings;
    private double totalRealizedPL;
    private double totalUnrealizedPL;
    private double totalPL;

    public DashboardResponse(List<DashboardItem> holdings, double totalRealizedPL, double totalUnrealizedPL) {
        this.holdings = holdings;
        this.totalRealizedPL = totalRealizedPL;
        this.totalUnrealizedPL = totalUnrealizedPL;
        this.totalPL = totalRealizedPL + totalUnrealizedPL;
    }

    public List<DashboardItem> getHoldings() { return holdings; }
    public double getTotalRealizedPL() { return totalRealizedPL; }
    public double getTotalUnrealizedPL() { return totalUnrealizedPL; }
    public double getTotalPL() { return totalPL; }
}
