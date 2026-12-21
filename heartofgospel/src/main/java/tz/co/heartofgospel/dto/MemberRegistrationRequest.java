package tz.co.heartofgospel.dto;

import jakarta.validation.constraints.*;
import java.util.List;

public record MemberRegistrationRequest(

    @NotBlank(message = "Jina kamili linahitajika")
    String fullName,

    @NotBlank(message = "Chagua jinsia")
    String gender,

    @NotBlank(message = "Chagua hali ya wokovu")
    String saved,

    @NotBlank(message = "Chagua umri")
    String age,

    List<String> ministries,

    String otherMinistry,

    @NotBlank(message = "Mkoa unahitajika")
    String region,

    @Email(message = "Barua pepe si sahihi")
    String email,

    @NotBlank(message = "Namba ya simu inahitajika")
    String phone

) {}
