$(document).ready(function () {

    $(".Organizado").submit(function (e) {
        e.preventDefault();

        let texto = $("#tarefa").val();

        if (texto !== "") {
            $("#lista").append("<li>" + texto + "</li>");
            $("#tarefa").val("");
        }
    });

    $("#lista").on("click", "li", function () {
        $(this).toggleClass("riscado");
    });

});