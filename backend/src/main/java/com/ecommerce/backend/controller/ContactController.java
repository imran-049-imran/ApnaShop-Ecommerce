package com.ecommerce.backend.controller;

import com.ecommerce.backend.entity.Contact;
import com.ecommerce.backend.io.ContactRequest;
import com.ecommerce.backend.service.ContactService;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin("*")
public class ContactController {

    private final ContactService service;

    public ContactController(ContactService service) {
        this.service = service;
    }

    // POST API → http://localhost:8081/api/contact
    @PostMapping
    public ResponseEntity<Contact> saveContact(
            @Validated @RequestBody ContactRequest request) {

        Contact savedContact = service.saveContact(request);
        return ResponseEntity.ok(savedContact);
    }
}