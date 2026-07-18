package com.stockmarket.backend.controller;

import com.stockmarket.backend.model.Stock;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class StockController {

    @GetMapping("/api/stocks")
    public List<Stock> getAllStocks() {
        List<Stock> stocks = new ArrayList<>();

        stocks.add(new Stock(1, "Apple", 150.0));
        stocks.add(new Stock(2, "Tesla", 700.0));
        stocks.add(new Stock(3, "Google", 2800.0));
        stocks.add(new Stock(4, "Amazon", 3400.0));
        stocks.add(new Stock(5, "Microsoft", 310.0));

        return stocks;
    }
}