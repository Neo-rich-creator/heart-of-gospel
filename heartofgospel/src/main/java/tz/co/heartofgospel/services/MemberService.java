
package tz.co.heartofgospel.service;

import tz.co.heartofgospel.dto.MemberRegistrationRequest;
import tz.co.heartofgospel.entity.Member;
import tz.co.heartofgospel.repository.MemberRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class MemberService {

    private final MemberRepository memberRepository;

    public MemberService(MemberRepository memberRepository) {
        this.memberRepository = memberRepository;
    }

    @Transactional
    public Member registerMember(MemberRegistrationRequest request) {

        Member member = new Member();

        member.setFullName(request.fullName().trim());
        member.setGender(request.gender());
        member.setSaved(request.saved());
        member.setAge(request.age());
        member.setRegion(request.region().trim());
        member.setEmail(
            request.email() == null || request.email().isBlank()
                ? null
                : request.email().trim()
        );
        member.setPhone(request.phone().trim());

        // Combine selected ministries and other ministry
        List<String> allMinistries = new ArrayList<>();

        if (request.ministries() != null) {
            allMinistries.addAll(request.ministries());
        }

        if (request.otherMinistry() != null
                && !request.otherMinistry().isBlank()) {

            allMinistries.add(
                "Nyingine: " + request.otherMinistry().trim()
            );
        }

        member.setMinistries(
            String.join(", ", allMinistries)
        );

        return memberRepository.save(member);
    }
}
