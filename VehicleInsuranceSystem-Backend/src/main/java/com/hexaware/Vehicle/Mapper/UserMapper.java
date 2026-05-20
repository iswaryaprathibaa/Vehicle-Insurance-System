package com.hexaware.Vehicle.Mapper;


import com.hexaware.Vehicle.Entity.User;
import com.hexaware.Vehicle.dto.UserRequestDto;
import com.hexaware.Vehicle.dto.ResponseDto;

public class UserMapper {

    // DTO -> Entity
    public static User toEntity(UserRequestDto dto) {

        User user = new User();

        user.setName(dto.getName());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        user.setDateOfBirth(dto.getDateOfBirth());
        user.setAadhaarNumber(dto.getAadhaarNumber());
        user.setPanNumber(dto.getPanNumber());
        user.setPhone(dto.getPhone());
        user.setAddress(dto.getAddress());
        

        return user;
    }

    // Entity -> Response DTO
    public static ResponseDto toDto(User user) {

        ResponseDto dto = new ResponseDto();

        dto.setUserId(user.getId());
        dto.setUserRole(user.getRole());
        dto.setEmail(user.getEmail());

        return dto;
    }
}
