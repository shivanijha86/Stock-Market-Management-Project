package com.stockmarket.backend.controller;

import com.stockmarket.backend.model.Portfolio;
import com.stockmarket.backend.model.Transaction;
import com.stockmarket.backend.repository.PortfolioRepository;
import com.stockmarket.backend.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class TradeController {

    @Autowired
    private PortfolioRepository portfolioRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    @PostMapping("/api/buy")
    public Portfolio buyStock(@RequestBody Portfolio buyRequest) {
        List<Portfolio> existing = portfolioRepository.findByUserId(buyRequest.getUserId());
        Portfolio holding = null;

        for (Portfolio p : existing) {
            if (p.getStockName().equals(buyRequest.getStockName())) {
                holding = p;
                break;
            }
        }

        if (holding != null) {
            int newQuantity = holding.getQuantity() + buyRequest.getQuantity();
            double newAvgPrice = ((holding.getBuyPrice() * holding.getQuantity()) + (buyRequest.getBuyPrice() * buyRequest.getQuantity())) / newQuantity;
            holding.setQuantity(newQuantity);
            holding.setBuyPrice(newAvgPrice);
            portfolioRepository.save(holding);
        } else {
            portfolioRepository.save(buyRequest);
        }

        Transaction transaction = new Transaction();
        transaction.setUserId(buyRequest.getUserId());
        transaction.setStockName(buyRequest.getStockName());
        transaction.setType("BUY");
        transaction.setQuantity(buyRequest.getQuantity());
        transaction.setPrice(buyRequest.getBuyPrice());
        transaction.setDateTime(LocalDateTime.now().toString());
        transactionRepository.save(transaction);

        return buyRequest;
    }

    @PostMapping("/api/sell")
    public String sellStock(@RequestBody Portfolio sellRequest) {
        List<Portfolio> existing = portfolioRepository.findByUserId(sellRequest.getUserId());
        Portfolio holding = null;

        for (Portfolio p : existing) {
            if (p.getStockName().equals(sellRequest.getStockName())) {
                holding = p;
                break;
            }
        }

        if (holding == null || holding.getQuantity() < sellRequest.getQuantity()) {
            return "Not enough shares to sell";
        }

        holding.setQuantity(holding.getQuantity() - sellRequest.getQuantity());

        if (holding.getQuantity() == 0) {
            portfolioRepository.delete(holding);
        } else {
            portfolioRepository.save(holding);
        }

        Transaction transaction = new Transaction();
        transaction.setUserId(sellRequest.getUserId());
        transaction.setStockName(sellRequest.getStockName());
        transaction.setType("SELL");
        transaction.setQuantity(sellRequest.getQuantity());
        transaction.setPrice(sellRequest.getBuyPrice());
        transaction.setDateTime(LocalDateTime.now().toString());
        transactionRepository.save(transaction);

        return "Sold successfully";
    }

    @GetMapping("/api/portfolio/{userId}")
    public List<Portfolio> getPortfolio(@PathVariable Integer userId) {
        return portfolioRepository.findByUserId(userId);
    }

    @GetMapping("/api/transactions/{userId}")
    public List<Transaction> getTransactions(@PathVariable Integer userId) {
        return transactionRepository.findByUserId(userId);
    }
}
