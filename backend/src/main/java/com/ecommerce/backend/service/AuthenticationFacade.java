package com.ecommerce.backend.service;


import org.jspecify.annotations.Nullable;
import org.springframework.security.core.Authentication;


public interface AuthenticationFacade  {

    @Nullable Authentication getAuthentication();


}
