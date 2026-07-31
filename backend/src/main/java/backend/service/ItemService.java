package com.oneplace.backend.service;

import com.oneplace.backend.dto.ItemRequest;
import com.oneplace.backend.dto.StatusUpdateRequest;
import com.oneplace.backend.exception.ResourceNotFoundException;
import com.oneplace.backend.model.Item;
import com.oneplace.backend.repository.ItemRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;

    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    public List<Item> getItems(
            String search,
            String category,
            String status,
            String sortBy,
            String direction
    ) {

        List<Item> result = itemRepository.findAll();

        if (search != null && !search.isBlank()) {
            String value = search.trim().toLowerCase();

            result = result.stream()
                    .filter(item ->
                            contains(item.getTitle(), value)
                                    || contains(item.getCategory(), value)
                                    || contains(item.getModule(), value)
                                    || contains(item.getDescription(), value)
                    )
                    .toList();
        }

        if (category != null && !category.isBlank()) {
            result = result.stream()
                    .filter(item -> item.getCategory().equalsIgnoreCase(category.trim()))
                    .toList();
        }

        if (status != null && !status.isBlank()) {
            result = result.stream()
                    .filter(item -> item.getStatus().equalsIgnoreCase(status.trim()))
                    .toList();
        }

        Comparator<Item> comparator = getComparator(sortBy);

        if ("desc".equalsIgnoreCase(direction)) {
            comparator = comparator.reversed();
        }

        return result.stream().sorted(comparator).toList();
    }

    public Item getItemById(Long id) {
        return findItem(id);
    }

    public Item createItem(ItemRequest request) {

        Item item = new Item();

        item.setTitle(request.title().trim());
        item.setCategory(request.category().trim());
        item.setModule(request.module().trim());
        item.setAmount(request.amount() == null ? BigDecimal.ZERO : request.amount());
        item.setDueDate(request.dueDate());
        item.setStatus(request.status().trim());
        item.setDescription(
                request.description() == null ? "" : request.description().trim()
        );

        return itemRepository.save(item);
    }

    public Item updateItem(Long id, ItemRequest request) {

        Item item = findItem(id);

        item.setTitle(request.title().trim());
        item.setCategory(request.category().trim());
        item.setModule(request.module().trim());
        item.setAmount(request.amount() == null ? BigDecimal.ZERO : request.amount());
        item.setDueDate(request.dueDate());
        item.setStatus(request.status().trim());
        item.setDescription(
                request.description() == null ? "" : request.description().trim()
        );

        return itemRepository.save(item);
    }

    public Item updateStatus(Long id, StatusUpdateRequest request) {

        Item item = findItem(id);

        item.setStatus(request.status().trim());

        return itemRepository.save(item);
    }

    public void deleteItem(Long id) {

        Item item = findItem(id);

        itemRepository.delete(item);
    }

    private Item findItem(Long id) {

        return itemRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Item not found with id: " + id
                        )
                );
    }

    private boolean contains(String source, String value) {
        return source != null && source.toLowerCase().contains(value);
    }

    private Comparator<Item> getComparator(String sortBy) {

        if ("title".equalsIgnoreCase(sortBy)) {
            return Comparator.comparing(
                    Item::getTitle,
                    String.CASE_INSENSITIVE_ORDER
            );
        }

        if ("amount".equalsIgnoreCase(sortBy)) {
            return Comparator.comparing(
                    Item::getAmount,
                    Comparator.nullsLast(Comparator.naturalOrder())
            );
        }

        if ("dueDate".equalsIgnoreCase(sortBy)) {
            return Comparator.comparing(
                    Item::getDueDate,
                    Comparator.nullsLast(Comparator.naturalOrder())
            );
        }

        return Comparator.comparing(
                Item::getCreatedAt,
                Comparator.nullsLast(Comparator.naturalOrder())
        );
    }
}