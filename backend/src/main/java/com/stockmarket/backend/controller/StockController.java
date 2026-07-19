package com.stockmarket.backend.controller;

import com.stockmarket.backend.model.Stock;
import com.stockmarket.backend.repository.StockRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class StockController {

    @Autowired
    private StockRepository stockRepository;

    @GetMapping("/api/stocks")
    public List<Stock> getAllStocks() {
        return stockRepository.findAll();
    }

    @PostMapping("/api/stocks")
    public Stock addStock(@RequestBody Stock stock) {
        return stockRepository.save(stock);
    }
}