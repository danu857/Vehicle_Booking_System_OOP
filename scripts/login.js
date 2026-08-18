$(document).ready(function () {
    // PASSWORD VISIBILITY TOGGLE
    $("#togglePassword").click(function () {
        const password = $("#password");
        const icon = $(this).find("i");

        if (password.attr("type") === "password") {
            password.attr("type", "text");
            icon.removeClass("bi-eye-fill").addClass("bi-eye-slash-fill");
        } else {
            password.attr("type", "password");
            icon.removeClass("bi-eye-slash-fill").addClass("bi-eye-fill");
        }
    });

    // jQuery Validate rules
    $("#loginForm").validate({
        rules: {
            email: {
                required: true,
                email: true
            },
            password: {
                required: true
            }
        },
        messages: {
            email: {
                required: "Email is required",
                email: "Enter a valid email address"
            },
            password: {
                required: "Password is required"
            }
        },
        errorElement: "small",
        errorClass: "text-danger",
        errorPlacement: function (error, element) {
            const errorId = element.attr("id") + "Error";
            $("#" + errorId).text(error.text());
        },
        success: function (label, element) {
            const errorId = $(element).attr("id") + "Error";
            $("#" + errorId).text("");
        },
        submitHandler: function () {
            loginUser();
        }
    });

    $("#email,#password").on("input", function () {
        $(this).removeClass("error");
        $("#" + $(this).attr("id") + "Error").text("");
    });
});

async function loginUser() {
    const email = $("#email").val().trim();
    const password = $("#password").val();

    try {
        const user = await userService.findByEmail(email);

        if (!user) {
            $("#emailError").text("User not found");
            return;
        }

        // Compare entered password with the bcrypt hash stored in db.json.
        const isPasswordCorrect = await userService.verifyPassword(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            $("#passwordError").text("Incorrect password");
            return;
        }

        const role = user.role || "customer";
        setCurrentUser(user, role);

        await Swal.fire({
            icon: "success",
            title: "Login successful",
            timer: 1500,
            showConfirmButton: false
        });

        if (role === "support") {
            window.location.href = "../pages/service_dashboard.html";
        } else {
            window.location.href = "../pages/customer_dashboard.html";
        }
    } catch (error) {
        console.error(error);
        showServerError("JSON Server is not running.");
    }
}
