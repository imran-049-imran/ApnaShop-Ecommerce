package com.ecommerce.backend.service;


import com.ecommerce.backend.entity.Contact;
import com.ecommerce.backend.io.ContactRequest;
import com.ecommerce.backend.repository.ContactRepository;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    private final ContactRepository repository;

    public ContactService(ContactRepository repository) {
        this.repository = repository;
    }

    public Contact saveContact(ContactRequest request) {
        Contact contact = new Contact();

        contact.setName(request.getName());
        contact.setEmail(request.getEmail());
        contact.setSubject(request.getSubject());
        contact.setMessage(request.getMessage());

        return repository.save(contact);
    }
}