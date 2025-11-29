package com.mallmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.mallmanagement.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

}
