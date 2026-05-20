package com.hexaware.Vehicle.Mapper;
import com.hexaware.Vehicle.Entity.User;
import com.hexaware.Vehicle.dto.OfficerRequestDto;
import com.hexaware.Vehicle.dto.ResponseDto;

public class OfficerMapper {

    // DTO -> Entity
    public static User toEntity(OfficerRequestDto dto) {

        User user = new User();

        user.setName(dto.getName());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        user.setPhone(dto.getPhone());
        user.setEmployeeId(dto.getEmployeeId());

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
