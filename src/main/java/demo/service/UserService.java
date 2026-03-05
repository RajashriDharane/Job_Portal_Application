package demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import demo.dto.UserDTO;
import demo.entity.User;
import demo.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository uresp;

    // ✅ REGISTRATION
    public String registration(User u) {

        User existingUser = uresp.findByUsername(u.getUsername());

        if (existingUser == null) {
            uresp.save(u);
            return "SUCCESS";
        } else {
            return "Username already exists";
        }
    }

    // ✅ LOGIN
    public User login(UserDTO dto) {

        User user = uresp.findByUsernameAndPassword(
                dto.getUsername(),
                dto.getPassword()
        );

        if (user != null) {
            user.setPassword(null);
            user.setConfirmpassword(null);
        }

        return user;
    }
}
