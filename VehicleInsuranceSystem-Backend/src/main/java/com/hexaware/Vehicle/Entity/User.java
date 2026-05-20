package com.hexaware.Vehicle.Entity;

import java.time.LocalDate;
import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.hexaware.Vehicle.Enum.UserRole;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Past;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User implements UserDetails{
		/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
		@Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
		@Column(nullable = false)
		private String name;

		@Column(nullable = false, unique = true)
		private String email;

		@Column(nullable = false)
		private String password;
		@Past(message = "Date of birth must be past date")
		private LocalDate dateOfBirth;
		@Column( unique = true, length = 12)
		private String aadhaarNumber;
		@Column( unique = true, length = 10)
		private String panNumber;
		private String phone;
		private String address;
		
		@Column(unique = true)
		private String employeeId;
		
		@Column(nullable = false)
		@Enumerated(EnumType.STRING)
		private UserRole role;

	    
		@JsonIgnore
	    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
	    private List<Proposal> proposals;
	    

		@Override
		public Collection<? extends GrantedAuthority> getAuthorities() {
			
			return List.of(new SimpleGrantedAuthority(role.name()));
		}
		@Override
		public String getUsername() {
			
			return email;
		}
	   	
	}

