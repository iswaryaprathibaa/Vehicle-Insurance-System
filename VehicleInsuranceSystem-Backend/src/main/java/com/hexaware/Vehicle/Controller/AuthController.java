package com.hexaware.Vehicle.Controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.hexaware.Vehicle.Entity.User;
import com.hexaware.Vehicle.Repository.UserRepository;
import com.hexaware.Vehicle.Security.JwtService;
import com.hexaware.Vehicle.Service.AuthService;
import com.hexaware.Vehicle.dto.LoginRequestDto;
import com.hexaware.Vehicle.dto.OfficerRequestDto;
import com.hexaware.Vehicle.dto.ResponseDto;
import com.hexaware.Vehicle.dto.UserRequestDto;

import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;
    
	@Autowired
    private  AuthenticationManager authenticationManager;
	
	@Autowired
    private UserRepository userRepository;
	
	@Autowired
	private JwtService jwtservice;

	//new user signup
    @PostMapping("/saveuser")
    public ResponseEntity<ResponseDto> registerUser(@Valid @RequestBody UserRequestDto dto) {

        return ResponseEntity.ok(authService.registerUser(dto));
    }
    //new officer signup
    @PostMapping("/saveofficer")
    public ResponseEntity<ResponseDto> registerOfficer(@Valid @RequestBody OfficerRequestDto dto) {

        return ResponseEntity.ok(authService.registerOfficer(dto));
    }
    //login
    @PostMapping("/login")
    public ResponseEntity<ResponseDto> login(@Valid @RequestBody LoginRequestDto logindto) {
        try {
            Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(logindto.getEmail(),logindto.getPassword()));
            SecurityContextHolder.getContext().setAuthentication(authentication);
        } catch (BadCredentialsException badCredentialsException) {
            throw new BadCredentialsException("Incorrect Email Or Password.");
        }
        
        final UserDetails userDetails = authService.userDetailsService().loadUserByUsername(logindto.getEmail());
        Optional<User> optionalUser = userRepository.findFirstByEmail(userDetails.getUsername());
        final String jwt = jwtservice.generateToken(userDetails);
        
        ResponseDto authenticationResponse = new ResponseDto();
        if (optionalUser.isPresent()) {
            authenticationResponse.setJwt(jwt);
            authenticationResponse.setUserId(optionalUser.get().getId());
            authenticationResponse.setUserRole(optionalUser.get().getRole());
            authenticationResponse.setEmail(optionalUser.get().getEmail());
        }
        return ResponseEntity.ok(authenticationResponse);
    }
}
