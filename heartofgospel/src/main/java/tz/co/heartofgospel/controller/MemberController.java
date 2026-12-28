package tz.co.heartofgospel.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import tz.co.heartofgospel.dto.MemberRegistrationRequest;
import tz.co.heartofgospel.entity.Member;
import tz.co.heartofgospel.service.MemberService;

@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174",
        "https://heart-of-gospel.vercel.app"

})
@RestController
@RequestMapping("/api/members")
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
