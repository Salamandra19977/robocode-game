let answer = ["яблуко", "груша", "город",
    "школа", "сайт", "браузер",
    "плагін", "колір", "стиль",
    "мова", "кіт", "сорока"]

let was = []
let progress = 0
let num = Math.floor(1 + Math.random() * 12)

$(document).ready(function() {
    $(".progress").knob({
        "min": 0,
        "max": 5,
        "readOnly": true,
        "displayInput": false,
        "bgColor": "#595656",
        "fgColor": "red"
    })

    $("#rules").slideUp()

    $(".slideRules").click(function() {
        $("#rules").slideToggle()
    })

    startRebus(num)

    $("#btnTask1").click(function () {
        console.log(answer[num - 1])
        if ($("#inputTask1").val().toLowerCase() == `${answer[num - 1]}`) {
            alertify.success("Правильна відповідь!")
            $("#inputTask1").val("")
            progress++
            $(".progress").val(progress).trigger("change")
            was.push(num)
            if (progress < 5) {
                do {
                    num = Math.floor(1 + Math.random() * 12)
                } while (was.includes(num))
                startRebus(num)
            } else {
                $(".img, .answer").css({
                    'display': 'none'
                })

                $("#nextTask").css({
                    'display': 'flex'
                })
            }
        } else {
            alertify.error("Не правильно!")
        }
    })

})


function startRebus(arg) {
    $("#picture").attr("src", `img/${arg}.png`)
}