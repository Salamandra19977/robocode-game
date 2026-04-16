let time

if (localStorage.getItem("time") !== null) {
    time = parseInt(localStorage.getItem("time"))
} else {
    time = 300
    localStorage.setItem("time", time)
}

let cards = [
    {
        name: "php",
        img: "https://habrastorage.org/webt/ks/ta/wd/kstawdh9qq_e7ocb6wk-izoxqmg.png",
        id: 1
    },
    {
        name: "python",
        img: "https://miro.medium.com/v2/1*3IcLSFuT8PQg4cUBaRXH1A.png",
        id: 2
    },
    {
        name: "css",
        img: "https://1000logos.net/wp-content/uploads/2020/09/CSS-Logo-2011.png",
        id: 3
    },
    {
        name: "sass",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR01L6Jq6BvPIjmhTliTvigg2nAADj_Z-cfPw&s",
        id: 4
    },
        {
        name: "node js",
        img: "https://www.startechup.com/wp-content/uploads/January-11-2021-Nodejs-What-it-is-used-for-and-when-where-to-use-it-for-your-enterprise-app-development.jpg",
        id: 5
    },
    {
        name: "react",
        img: "https://miro.medium.com/v2/1*NJSv6DGoKTloI8d8im98zg.png",
        id: 6
    },
    {
        name: "mysql",
        img: "https://media.licdn.com/dms/image/v2/D4E12AQFZk_BOEXMuxw/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1711355118921?e=2147483647&v=beta&t=0dn89z7vhHg_yojXucqZc86hRlZl6fXb2gUTPaCZSNY",
        id: 7
    },
    {
        name: "fastapi",
        img: "https://alasco.tech/_astro/fastapi-logo.CrXoa3Er_Ztc4GC.webp",
        id: 8
    },
        {
        name: "redux",
        img: "https://redux.js.org/img/redux-logo-landscape.png",
        id: 9
    },
    {
        name: "axios",
        img: "https://blog.openreplay.com/images/axios-react-get-post/images/hero.png",
        id: 10
    },
    {
        name: "django",
        img: "https://files.realpython.com/media/Get-Started-With-Django_Watermarked.15a1e05597bc.jpg",
        id: 11
    },
    {
        name: "laravel",
        img: "https://picperf.io/https://laravelnews.s3.amazonaws.com/images/laravel-featured.png",
        id: 12
    }
]

let was = []
let progress = 0

let firstCard = null
let secondCard = null

$(document).ready(function() {
    $(".progress").knob({
        "min": 0,
        "max": 10,
        "readOnly": true,
        "displayInput": false,
        "bgColor": "#595656",
        "fgColor": "lime"
    })

     $(".time").knob({
        "min": 0,
        "max": 300,
        "readOnly": true,
        "displayInput": false,
        "bgColor": "#595656",
        "fgColor": "lime"
    })

    $("#rules").slideUp()

    $(".slideRules").click(function() {
        $("#rules").slideToggle()
    })

    $("#start").click(function() {
        $("#start").css({
            'display': 'none'
        })
        $(".gameBoard").css({
            'display': 'grid'
        })
        fillBoard()
        $(".card").on("click", cardClicked)
        startTime()
    })

})

function shuffle(array) {
  var m = array.length, t, i;

  // While there remain elements to shuffle…
  while (m) {

    // Pick a remaining element…
    i = Math.floor(Math.random() * m--);

    // And swap it with the current element.
    t = array[m];
    array[m] = array[i];
    array[i] = t;
  }

  return array;
}

function fillBoard() {
    let board = shuffle([...cards, ...cards])
    for (let i = 0; i < board.length; i++) {
        let cardHTML = `
            <div class="card" data-id="${board[i].id}">
                <div class="front">ROBOCODE</div>
                <div class="back">
                    <img src="${board[i].img}" alt="${board[i].name}">
                </div>
            </div>
        `
        $(".gameBoard").append(cardHTML)
    }
}

function cardClicked(event) {
    if (secondCard || $(this).hasClass("matched") || $(this).hasClass("flip")) {
        return
    }

    if (!firstCard) {
        firstCard = $(this)
        firstCard.addClass("flip")
        return
    }

    if (firstCard) {
        secondCard = $(this)
        secondCard.addClass("flip")
        if (firstCard.attr("data-id") == secondCard.attr("data-id")) {
            firstCard.addClass("matched")
            secondCard.addClass("matched")
            firstCard = null
            secondCard = null
            progress++
            $(".progress").val(progress).trigger("change") 
            if (progress == 12) {
                alertify.alert("Win")
            }
            return
        } else {
            setTimeout(function() {
                firstCard.removeClass("flip")
                secondCard.removeClass("flip")
                firstCard = null
                secondCard = null
            }, 500)
        }
    }
}

function startTime() {
    setInterval(function() {
        time = parseInt(localStorage.getItem("time")) - 1
        $(".time").val(time).trigger("change")
        if (time == 0) {
            alertify.error("Time is out!")
            setTimeout(() => {window.open("../music/index.html", "_self", false)}, 2000)
            localStorage.removeItem("time")
        } else if (time > 0) {
            localStorage.setItem("time", time)
        }
    }, 1000)
}