package com.stockmarket.backend.controller;

import com.stockmarket.backend.model.*;
import com.stockmarket.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    @Autowired
    private PortfolioRepository portfolioRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private StockRepository stockRepository;

    @GetMapping("/{userId}")
    public DashboardResponse getDashboard(@PathVariable Integer userId) {

        Map<String, Double> currentPrices = stockRepository.findAll().stream()
                .collect(Collectors.toMap(Stock::getName, Stock::getPrice, (a, b) -> a));

        List<Portfolio> holdings = portfolioRepository.findByUserId(userId);
        List<DashboardItem> items = new ArrayList<>();
        double totalUnrealizedPL = 0;

        for (Portfolio p : holdings) {
            double currentPrice = currentPrices.getOrDefault(p.getStockName(), p.getBuyPrice());
            double unrealizedPL = (currentPrice - p.getBuyPrice()) * p.getQuantity();
            totalUnrealizedPL += unrealizedPL;
            items.add(new DashboardItem(p.getStockName(), p.getQuantity(), p.getBuyPrice(), currentPrice, unrealizedPL));
        }

        List<Transaction> transactions = transactionRepository.findByUserId(userId);
        Map<String, List<Transaction>> byStock = transactions.stream()
                .collect(Collectors.groupingBy(Transaction::getStockName));

        double totalRealizedPL = 0;

        for (Map.Entry<String, List<Transaction>> entry : byStock.entrySet()) {
            List<Transaction> txns = entry.getValue();
            txns.sort(Comparator.comparing(Transaction::getDateTime));

            double runningQty = 0;
            double runningAvgCost = 0;

            for (Transaction t : txns) {
                if ("BUY".equalsIgnoreCase(t.getType())) {
                    double totalCostBefore = runningAvgCost * runningQty;
                    double totalCostThisBuy = t.getPrice() * t.getQuantity();
                    runningQty += t.getQuantity();
                    runningAvgCost = runningQty == 0 ? 0 : (totalCostBefore + totalCostThisBuy) / runningQty;
                } else if ("SELL".equalsIgnoreCase(t.getType())) {
                    double profit = (t.getPrice() - runningAvgCost) * t.getQuantity();
                    totalRealizedPL += profit;
                    runningQty -= t.getQuantity();
                }
            }
        }

        return new DashboardResponse(items, totalRealizedPL, totalUnrealizedPL);
    }
}
