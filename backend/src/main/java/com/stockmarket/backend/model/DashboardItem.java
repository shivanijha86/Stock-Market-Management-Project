package com.stockmarket.backend.model;

public class DashboardItem {
    private String stockName;
    private int quantity;
    private double avgBuyPrice;
    private double currentPrice;
    private double unrealizedPL;

    public DashboardItem(String stockName, int quantity, double avgBuyPrice, double currentPrice, double unrealizedPL) {
        this.stockName = stockName;
        this.quantity = quantity;
        this.avgBuyPrice = avgBuyPrice;
        this.currentPrice = currentPrice;
        this.unrealizedPL = unrealizedPL;
    }

    public String getStockName() { return stockName; }
    public int getQuantity() { return quantity; }
    public double getAvgBuyPrice() { return avgBuyPrice; }
    public double getCurrentPrice() { return currentPrice; }
    public double getUnrealizedPL() { return unrealizedPL; }
}
