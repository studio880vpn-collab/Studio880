"use strict";

jQuery(document).ready(function ($) {
    wglPropertySingleSlider();
    wglPropertyShowInfo();
    wglPropertyClipboard();
});

function wglPropertyShowInfo() {
    let $prop = jQuery('.property__amenities');
    if ($prop.length) {
        $prop.each(function () {
            let $this = jQuery(this);
            let button = $this.find('.property__amenities-button');
            let wrap = $this.find('.property__amenities-wrap');
            let content = $this.find('.property__amenities-content');
            let currHeight = Math.round(content.height());
            let minHeight = wrap.data('min-height');

            if (currHeight > minHeight) {
                button.on('click tap', function () {
                    if (wrap.hasClass('toggle-open')) {
                        wrap.css('height', minHeight + 'px');
                    } else {
                        wrap.css('height', currHeight + 'px');
                    }

                    button.toggleClass('button-show');
                    wrap.toggleClass('toggle-open');

                });
            } else {
                wrap.addClass('toggle-open');
                wrap.css('height', 'auto');
                button.css('display', 'none');
            }
        })
    }
}

function wglPropertySingleSlider() {
    let $prop = jQuery('.property__media-wrap .wgl-carousel_wrapper');
    if ($prop.length) {
        let sliderFor = $prop.find('.property__media-slider-for')[0];
        let sliderNav = $prop.find('.property__media-slider-nav')[0];

        var swiper = new Swiper(sliderFor, {
            spaceBetween: 10,
            slidesPerView: 3,
            freeMode: true,
            watchSlidesProgress: true,
            breakpoints: {
                768: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
                992: {
                    slidesPerView: 5,
                    spaceBetween: 20,
                },
            },
        });
        var swiper2 = new Swiper(sliderNav, {
            loop: true,
            spaceBetween: 0,
            thumbs: {
                swiper: swiper,
            },
            navigation: {
                nextEl: ".elementor-swiper-button-next",
                prevEl: ".elementor-swiper-button-prev",
            },
        });
    }
}

function wglPropertyClipboard() {
    var clipboard = jQuery('.property__clipboard');

    if (clipboard.length) {
        clipboard.each(function(){
            jQuery(this).on('click tap', function (e) {
                var $temp = document.createElement('textarea');
                $temp.value = window.location.href;
                jQuery('body').append($temp);
                $temp.select();
                document.execCommand('copy');
                $temp.remove();

                jQuery(this).children('.property__clipboard-tooltip').addClass('tooltip-appear').delay(1500).queue(function( next ){
                    jQuery(this).removeClass('tooltip-appear');
                    jQuery(this).dequeue();
                });
            });
        })
    }
}