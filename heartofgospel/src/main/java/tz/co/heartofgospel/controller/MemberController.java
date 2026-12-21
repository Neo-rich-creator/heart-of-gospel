package tz.co.heartofgospel.controller;

import tz.co.heartofgospel.dto.MemberRegistrationRequest;
import tz.co.heartofgospel.entity.Member;
import tz.co.heartofgospel.service.MemberService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/members")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174"
})
public class MemberController {

    private final MemberService memberService;

    public MemberController(MemberService memberService) {
        this.memberService = memberService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerMember(
            @Valid @RequestBody MemberRegistrationRequest request) {

        Member member = memberService.registerMember(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of(
                        "message", "Registration successful",
                        "memberId", member.getId()
                ));
    }
}
