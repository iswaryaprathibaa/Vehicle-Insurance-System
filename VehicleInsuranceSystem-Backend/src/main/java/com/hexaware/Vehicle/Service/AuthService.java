package com.hexaware.Vehicle.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.hexaware.Vehicle.Entity.User;
import com.hexaware.Vehicle.Enum.UserRole;
import com.hexaware.Vehicle.Exception.DuplicateResourceException;
import com.hexaware.Vehicle.Mapper.OfficerMapper;
import com.hexaware.Vehicle.Mapper.UserMapper;
import com.hexaware.Vehicle.Repository.UserRepository;
import com.hexaware.Vehicle.dto.OfficerRequestDto;
import com.hexaware.Vehicle.dto.ResponseDto;
import com.hexaware.Vehicle.dto.UserRequestDto;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public ResponseDto registerUser(UserRequestDto dto) {
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("User already exists");
        }

        User user = UserMapper.toEntity(dto);
        user.setRole(UserRole.USER);
        user.setPassword(
                passwordEncoder.encode(dto.getPassword())
        );
        User savedUser = userRepository.save(user);
        return UserMapper.toDto(savedUser);
    }

    public ResponseDto registerOfficer(OfficerRequestDto dto) {

        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateResourceException("Officer already exists");
        }

        User user = OfficerMapper.toEntity(dto);
        user.setRole(UserRole.OFFICER);
        user.setPassword(
                passwordEncoder.encode(dto.getPassword())
        );

        User savedUser = userRepository.save(user);
        return OfficerMapper.toDto(savedUser);
    }

    public UserDetailsService userDetailsService() {

        return new UserDetailsService() {

            @Override
            public UserDetails loadUserByUsername(String username) 
            {
                return userRepository.findFirstByEmail(username)
                        .orElseThrow(() -> new RuntimeException( "User not found"));
            } };
    }

	
}