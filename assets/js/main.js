$(document).ready(function(){

    $('.header__action--lengs').niceSelect()

    // rooms
    var roomsSwiper = new Swiper(".rooms__swiper",{
        loop : true,
        slidesPerView : 3,
        spaceBetween : 36,
        navigation: {
            nextEl: ".rooms-button-next",
            prevEl: ".rooms-button-prev",
        },

        breakpoints:{
            0:{
                slidesPerView : 1,
                spaceBetween : 20,
            },
            768:{
                slidesPerView : 2,
                spaceBetween : 20,
            },
            1260:{
                slidesPerView : 3,
                spaceBetween : 36,
            },
            1600:{
                slidesPerView : 3,
                spaceBetween : 36,
            }
        }
    });


    // simple_rooms
    var roomsGallerySwiper = new Swiper(".simple_rooms__room__item-imge",{
        loop : true,
        effect: "coverflow",
        slidesPerView : 1,
        spaceBetween : 10,
        
        pagination: {
        el: ".gallery-pagination",
        clickable: true,
      },

    });

    document.querySelectorAll('.simple_rooms__room__item-imge .swiper-pagination-bullet').forEach(el => el.addEventListener('mouseover', (event) => {
        el.click();
    }));

        // aparts
        const swiper1 = new Swiper('.aparts_swiper_1', {
            loop: true,
            slidesPerView: 1, 
            spaceBetween: 0, 
            effect: "slide", 
            pagination: {
                el: '.aparts-pagination-1', 
                clickable: true, 
            },
            
            navigation: {
                nextEl: '.aparts_swiper_1 .swiper-button-next', 
            },
            autoplay: {
                delay: 1000,
                disableOnInteraction: false, 
            },
        });

        // Ikkinchi Swiper
        const swiper2 = new Swiper('.aparts_swiper_2', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 0,
            effect: "slide",
            pagination: {
                el: '.aparts-pagination-2',
                clickable: true,
            },
            navigation: {
                nextEl: '.aparts_swiper_2 .swiper-button-next',
            },
        });

        // Uchinchi Swiper
        const swiper3 = new Swiper('.aparts_swiper_3', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 0,
            effect: "slide",
            pagination: {
                el: '.aparts-pagination-3', 
                clickable: true,
            },
            navigation: {
                nextEl: '.aparts_swiper_3 .swiper-button-next',
            },
    
        });

         document.querySelectorAll('.aparts__item .swiper-pagination-bullet').forEach(el => el.addEventListener('mouseover', (event) => {
            el.click();
        }));

        
          $('.feedbacks .card').each(function (){
            const $card = $(this);
            const $stars = $card.find('.star');

            $stars.on('click', function () {
            const clickedValue = +$(this).data('value');

            $stars.each(function () {
                const currentValue = +$(this).data('value');
                if (currentValue <= clickedValue) {
                $(this).addClass('active');
                } else {
                $(this).removeClass('active');
                }
            });
            });
        });

        
        // Birthday
        const slidesWrapper = $('.birthday-slider__slides-wrapper');
        const slides = $('.birthday-slider__slide');
        const prevArrow = $('.birthday-slider__arrow--prev');
        const nextArrow = $('.birthday-slider__arrow--next');

        let currentSlide = 0; 
        const totalSlides = slides.length; 


        function showSlide(index) {
            
            if (index >= totalSlides) {
                currentSlide = totalSlides - 1; 
            } else if (index < 0) {
                currentSlide = 0;
            } else {
                currentSlide = index; 
            }

            slidesWrapper.css('transform', `translateX(-${currentSlide * 100}%)`);


            updateArrows();
        }


        function updateArrows(){
            if (totalSlides <= 1){

                prevArrow.prop('disabled', true); 
                nextArrow.prop('disabled', true);
            }else{
                
                prevArrow.prop('disabled', currentSlide === 0);
                nextArrow.prop('disabled', currentSlide === totalSlides - 1); 
            }
        }

        prevArrow.on('click', function() {
            showSlide(currentSlide - 1);
        });

        nextArrow.on('click', function() {
            showSlide(currentSlide + 1);
        });

        showSlide(currentSlide);


        // Map
        ymaps.ready(function () {
            var moscow_map = new ymaps.Map("map", {
                center: [37.23505212057916, 67.30013278587018],
                zoom: 18
            });
            
            var myPlacemark = new ymaps.Placemark(
                [37.23505212057916, 67.30013278587018],
                {
                    balloonContentHeader: 'WebForte',
                    balloonContentBody: '<strong>Web_sayt</strong><br>Bu yerda profisanal talim olasiz.',
                    balloonContentFooter: 'Web_forte.uz',
                    hintContent: 'Biz bilan birga natijalarga erishing'
                }, 
                {
                    iconLayout: 'default#image',
                    iconImageHref: 'assets/images/map_marker.png',
                    iconImageSize: [50, 50],
                    iconImageOffset: [-20, -40] 
                }
            );

            moscow_map.geoObjects.add(myPlacemark);
        });

        $(".call_back_form").on('submit', function(e){
        e.preventDefault();

        let _this = $(this);
        let alertBox = $(this).find('.alert'); 
        let submitBtn = $(this).find('button');

        if (submitBtn.prop('disabled')) {
            return; 
        }

        submitBtn.attr('disabled', true).text('Отправил...');

        let name = _this.find('[name=name]').val();
        let phone = _this.find('[name=phone]').val();
        let email = _this.find('[name=email]').val();
        let message = _this.find('[name=message]').val();

        let users = [6687531628];

    let text = `
<b>Новый клент</b>
Имй : ${name}
Телефон : ${phone}
Имейл : ${email}
Собшение : ${message}
    `;

        users.forEach(function(userItem) {
            $.ajax({
                method: 'GET',
                url: 'https://api.telegram.org/bot6418877687:AAExgGEAraWWRC5Q5VJnCkXzkhKQS9UjQ80/sendMessage',
                data: {
                    'parse_mode': 'HTML',
                    'text': text,
                    'chat_id': userItem
                },
                success: function(data) {
                    _this[0].reset();
                    alertBox.html("Ваш запрос отправлен, мы свяжемся с вами в ближайшее время...").slideDown(500); 
                    
                },
                error: function(err) {
                    console.error(err);
                    alertBox.html("Xatolik yuz berdi, qayta urinib ko‘ring").slideDown(500);
                    submitBtn.attr('disabled', false).text('Yuborish');
                }
            });
        });
    });

})


// Next
const swiper = new Swiper('.next_swiper', {
    slidesPerView: 3,
    spaceBetween: 25,
    loop:true,
    pagination: {
    el: '.swiper-pagination',
        clickable: true,
        loop: true
    },

    navigation: {
        nextEl: ".next-button-next",
        prevEl: ".next-button-prev",
    },
    
    breakpoints: {

    0:{
        slidesPerView: 1,
    },
    768: {
        slidesPerView: 2,
        spaceBetween: 20,
    },
    1024: {
        slidesPerView: 3,
    }
    }
});

// Sidebar
const toggleBtn = document.querySelector('.header__navigation--menu_toggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const sidebarClose = document.getElementById('sidebarClose');

function openSidebar() {
    sidebar.classList.add('active');
    overlay.classList.add('active');
}

function closeSidebar() {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
}

toggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openSidebar();
});

sidebarClose.addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);


// Modal
document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.querySelector('.header__action--book');
  const modal = document.getElementById('modal');
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  openBtn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.add('active');
    overlay.classList.add('active');
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    overlay.classList.remove('active');
  });

  overlay.addEventListener('click', () => {
    modal.classList.remove('active');
    overlay.classList.remove('active');
  });
});


// northern
const swiper1 = new Swiper('.northern_swiper_1', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 0,
  autoplay: false,
});

let hoverInterval = null;
const swiperContainer = document.querySelector('.northern_swiper_1');

swiperContainer.addEventListener('mouseenter', () => {
  if (!hoverInterval) {
    hoverInterval = setInterval(() => {
      swiper1.slideNext();
    }, 1500);
  }
});

swiperContainer.addEventListener('mouseleave', () => {
  clearInterval(hoverInterval);
  hoverInterval = null;
});

const stars = document.querySelectorAll('.northern_capital__stars .star');
stars.forEach(star => {
  star.addEventListener('click', () => {
    const index = parseInt(star.getAttribute('data-index'));
    stars.forEach((s, i) => {
      s.classList.toggle('active', i < index);
    });
  });
});


// apartments
var roomsGallerySwiper = new Swiper(".apartments__room__item-imge",{
    loop : true,
    effect: "coverflow",
    slidesPerView : 1,
    spaceBetween : 10,
    
    pagination: {
    el: ".gallery-pagination",
    clickable: true,
    },

    breakpoints: {
    576: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 1,
    },
    1024: {
      slidesPerView: 1,
    },
  }

});

document.querySelectorAll('.apartments__room__item-imge .swiper-pagination-bullet').forEach(el => el.addEventListener('mouseover', (event) => {
    el.click();
}));

// Near
const nearSwiper = new Swiper('.near_item .swiper', {
  slidesPerView: 4,
  spaceBetween: 36,
  loop: true,
  navigation: {
    nextEl: '.rooms-button-next',
    prevEl: '.rooms-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  breakpoints: {

    0:{
        slidesPerView: 2,
        spaceBetween: 6,
    },
    576: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  }
});