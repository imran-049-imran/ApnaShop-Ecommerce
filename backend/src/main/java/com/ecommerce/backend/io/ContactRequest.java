package com.ecommerce.backend.io;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.antlr.v4.runtime.misc.NotNull;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ContactRequest {

    private String name;
    private String email;
    private String subject;
    private String message;
}