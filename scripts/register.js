$(document).ready(function () {
    // PASSWORD VISIBILITY TOGGLE
    $("#togglePassword").click(function () {
        const passwordField = $("#password");
        const icon = $(this).find("i");

        if (passwordField.attr("type") === "password") {
            passwordField.attr("type", "text");
            icon.removeClass("bi-eye-fill").addClass("bi-eye-slash-fill");
        } else {
            passwordField.attr("type", "password");
            icon.removeClass("bi-eye-slash-fill").addClass("bi-eye-fill");
        }
    });

    $("#toggleConfirmPassword").click(function () {
        const passwordField = $("#confirmPassword");
        const icon = $(this).find("i");

        if (passwordField.attr("type") === "password") {
            passwordField.attr("type", "text");
            icon.removeClass("bi-eye-fill").addClass("bi-eye-slash-fill");
        } else {
            passwordField.attr("type", "password");
            icon.removeClass("bi-eye-slash-fill").addClass("bi-eye-fill");
        }
    });

    // jQuery Validate rules
    $.validator.addMethod("phoneIN", function (value, element) {
        return this.optional(element) || /^[6-9][0-9]{9}$/.test(value);
    }, "Enter a valid 10 digit mobile number");

    $.validator.addMethod("strongPassword", function (value, element) {
        return this.optional(element) ||
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value);
    }, "Min 8 chars, 1 uppercase, 1 number and 1 special character");

    $("#registrationForm").validate({
        rules: {
            name: {
                required: true,
                minlength: 3,
                pattern: /^[A-Za-z ]+$/
            },
            email: {
                required: true,
                email: true
            },
            phone: {
                required: true,
                phoneIN: true
            },
            address: {
                required: true,
                minlength: 5
            },
            password: {
                required: true,
                strongPassword: true
            },
            confirmPassword: {
                required: true,
                equalTo: "#password"
            }
        },
        messages: {
            name: {
                required: "Name is required",
                minlength: "Name must contain at least 3 characters",
                pattern: "Only alphabets and spaces are allowed"
            },
            email: {
                required: "Email is required",
                email: "Enter a valid email address"
            },
            phone: {
                required: "Phone number is required",
                phoneIN: "Enter a valid 10 digit mobile number"
            },
            address: {
                required: "Address is required",
                minlength: "Address must contain at least 5 characters"
            },
            password: {
                required: "Password is required",
                strongPassword: "Min 8 chars, 1 uppercase, 1 number and 1 special character"
            },
            confirmPassword: {
                required: "Confirm password is required",
                equalTo: "Passwords do not match"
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
            saveUser();
        }
    });

    // Clear the corresponding validation message while typing.
    $("#name,#email,#phone,#address,#password,#confirmPassword").on("input", function () {
        $(this).removeClass("error");
        $("#" + $(this).attr("id") + "Error").text("");
    });
});

async function saveUser() {
    const user = new User({
        name: $("#name").val().trim(),
        email: $("#email").val().trim(),
        phone: $("#phone").val().trim(),
        address: $("#address").val().trim(),
        password: $("#password").val(),
        role: "customer"
    }, "users");

    try {
        const existingUser = await user.findByEmail(user.email);

        if (existingUser) {
            $("#emailError").text("Email already exists");
            return;
        }

        const savedUser = await user.create();

        const users = JSON.parse(localStorage.getItem("users")) || [];
        users.push(savedUser);
        localStorage.setItem("users", JSON.stringify(users));

        await Swal.fire({
            icon: "success",
            title: "Registration Successful",
            text: "Your account has been created successfully.",
            timer:1500,
        }).then(()=>{window.location.href("login.html");
        });
    } 

    catch (error) {
        await Swal.fire({
            icon: "error",
            title: "Server Error",
            text: "JSON Server is not running."
        });
        console.error(error);
    }
}
