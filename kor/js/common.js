$(document).ready(function () {
    $("header .lang p").click(function () {
        $(this).next("ul").stop().slideToggle();
        $("header .lang").toggleClass("active");
    });

    $("#tab-menu span").click(function () {
        $(this).next("ul").stop().slideToggle();
    });

    $(".search-wrap .open-btn").click(function () {
        $(".search-wrap .search").addClass("active");
    });

    $(".search-wrap .close-btn").click(function () {
        $(".search-wrap .search").removeClass("active");
    });
});

$(document).mouseup(function (e) {
    var tab_menu = $('#tab-menu span');
    if (tab_menu.has(e.target).length === 0) {
        $("#tab-menu ul").stop().slideUp();
    }

    if ($('header .lang').has(e.target).length === 0) {
        $("header .lang ul").stop().slideUp();
        $("header .lang").removeClass("active");
    };
});


var $window = $(window);
$window.on('scroll', function () {
    var scrolledDown = $window.scrollTop() >= '70';
    var scrolledTop = $window.scrollTop() == '0';

    if (scrolledDown) {
        $("header").addClass("fixed");
    }
    if (scrolledTop) {
        $("header").removeClass("fixed");
    }

});


$('.top-btn').on('click', function (e) {
    var target = this.hash,
        $target = $(target);

    $('html, body').stop().animate({
        'scrollTop': $target.offset().top

    }, 800, function () {
        window.location.hash = target;
    });
});


function breakpoints() {
    if ($(window).width() > 752) {
        $('header').removeClass('active');

        $("#gnb").on('mouseenter', function () {
            $('header').addClass('active');
        });

        $("#gnb").on('mouseleave', function () {
            $('header').removeClass('active');
        });

        $("input[id=menuicon]:checkbox").prop("checked", false);

        $('#gnb .menu').off();

        $('.sub-menu').removeClass('active');

        $("body").css({
            height: "100%",
            "overflow-y": "visible"
        });

        window.onscroll = function () { };
    } else if ($(window).width() < 750) {
        $("#gnb").off();

        $("input[id=menuicon]:checkbox").on('click', function () {
            if ($("input[id=menuicon]:checkbox").is(":checked")) {
                $("header").addClass("active");

                $("body").css({
                    height: "100vh",
                    "overflow-y": "hidden"
                });
            } else {
                $("header").removeClass("active");

                $("body").css({
                    height: "100%",
                    "overflow-y": "visible"
                });
            }
        });


        $('#gnb .menu').on('click', function () {
            $(this).addClass('active').siblings().removeClass('active');
            $(this).children('.sub-menu').addClass("active");
            $(this).siblings().children('.sub-menu').removeClass("active");
        });
    }
}

$(function () {
    breakpoints();
    $(window).resize(function () {
        breakpoints();
    });
});












AOS.init({
    duration: 1000,
    delay: 100,
    easing: 'ease',
});
let scrollRef = 0;

window.addEventListener('scroll', function () {
    scrollRef <= 10 ? scrollRef++ : AOS.refresh();
});