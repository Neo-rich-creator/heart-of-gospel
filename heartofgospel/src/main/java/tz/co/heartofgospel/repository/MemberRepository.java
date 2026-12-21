
package tz.co.heartofgospel.repository;

import tz.co.heartofgospel.entity.Member;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MemberRepository
        extends JpaRepository<Member, Long> {

}
