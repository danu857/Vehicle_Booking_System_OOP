$(document).ready(function () {

    // PASSWORD VISIBILITY TOGGLE
    $("#togglePassword").click(function () {
        const password = $("#password");
        const icon = $(this).find("i");

        if (password.attr("type") === "password") {
            password.attr("type", "text");
            icon.removeClass("bi-eye-fill")
                .addClass("bi-eye-slash-fill");
        } else {
            password.attr("type", "password");
            icon.removeClass("bi-eye-slash-fill")
                .addClass("bi-eye-fill");
        }
    });


    // JQUERY VALIDATION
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

        submitHandler: function (form) {

            loginUser();
        }
    });


    // Clear error while typing
    $("#email, #password").on("input", function () {

        const id = $(this).attr("id");

        $("#" + id + "Error").text("");

        $(this).removeClass("error");
    });

});


// LOGIN FUNCTION
async function loginUser() {

    const email = $("#email").val().trim();
    const password = $("#password").val();

    // Clear previous server errors
    $("#emailError").text("");
    $("#passwordError").text("");

    try {

        const user = await userService.findByEmail(email);

        // USER NOT FOUND
        if (!user) {

            $("#emailError").text("User not found");

            return;
        }


        // PASSWORD CHECK
        const isPasswordCorrect =
            await userService.verifyPassword(
                password,
                user.password
            );


        // WRONG PASSWORD
        if (!isPasswordCorrect) {

            $("#passwordError").text("Incorrect password");

            return;
        }


        // LOGIN SUCCESS
        const role = user.role || "customer";

        setCurrentUser(user, role);


        await Swal.fire({
            icon: "success",
            title: "Login successful",
            timer: 1500,
            showConfirmButton: false
        });


        // REDIRECT
        if (role === "support") {

            window.location.href =
                "../pages/service_dashboard.html";

        } else {

            window.location.href =
                "../pages/customer_dashboard.html";
        }


    } catch (error) {

        console.error("Login Error:", error);

        Swal.fire({
            icon: "error",
            title: "Server Error",
            text: "JSON Server is not running."
        });
    }
}