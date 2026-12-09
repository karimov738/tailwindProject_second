import '/src/style.css'

// ============================ NAVBAR CONTENT ============================
const burgerContent = document.querySelector('.hamburger-content')
const hamburger = document.querySelector('.hamburger')
const navbar = document.querySelector('.navbar')

hamburger.addEventListener('click', function () {
    burgerContent.classList.toggle('active')
})

function getOutHamburger() {
    if (window.innerWidth > 1024) {
        burgerContent.classList.remove('active')
    }
}

window.addEventListener('scroll', function () {
    if (window.scrollY > 0) {
        navbar.style.backgroundColor = 'rgb(23 36 50 / 90%)'
        navbar.style.Filter = 'blur(10px)'
        burgerContent.style.backgroundColor = 'rgb(23 36 50 / 90%)'
        burgerContent.style.backdropFilter = 'none'
    } else {
        navbar.style.backgroundColor = 'transparent'
        navbar.style.backdropFilter = 'none'
        burgerContent.style.backgroundColor = 'rgb(23 36 50 / 90%)'
    }
})

// ============================ SHOWCASE TEXT AREA ============================

const textSlide = document.querySelectorAll('.textSlide')
const sliderContainer = document.querySelector('.showcase-slider')
// console.log(textSlide)
// console.log(sliderContainer)

textSlide.forEach(function (slide, index) {
    slide.style.top = `${index * 100}%`
})

generateSlideBtns(textSlide, sliderContainer, 'index')

let btn = document.querySelectorAll('.btn')
btn[0].classList.add('active')

btn.forEach((button, index) => {
    button.addEventListener('click', () => {
        clickBtn(textSlide, btn, index)
    });
});

// да я спиздил свой код из своего прошлого проекта, и шо?
function generateSlideBtns(slides = [], btnContainer, key = 'index') {
    let result = ''     // по началу мы имеем пустой result
    for (let i = 0; i < slides.length; i++) {       // длина наших слайдов 3, если i меньше длины слайдов выполнить код ниже
        result += `<div class="btn" data-${key}="${i}"></div>`      // если условие сверху выполяются, в result добавляется html: конетейнер "dot" с data-set(key) и индекс
        // фунция выполняется несколько раз пока условие не будет равна false
    }
    btnContainer.innerHTML = result        //  потом мы пихаем в контейнер dots все содержимое переменной result 
    // и все содержимое по сути добавится в html, но в браузере
}

// function clickBtn(e, slides, dots, key = 'index') {
//     if (e.target.classList.contains('btn')) {
//         const index = Number(e.target.dataset[key])
//         slides.forEach(function (slide, slideIndex) {
//             slide.style.top = `${(slideIndex - index) * 100}%`
//         });
//         dots.forEach(function (btn) {
//             btn.classList.remove('active')
//         });
//         e.target.classList.add('active')
//     }
// }

let intervalID
function clickBtn(slides, dots, index) {
    slides.forEach(function (slide, slideIndex) {
        slide.style.top = `${(slideIndex - index) * 100}%`
    })
    dots.forEach(function (btn) {
        btn.classList.remove('active')
    })
    dots[index].classList.add('active')
}

function autoSliderDisable() {
    clearInterval(intervalID)
    if (window.innerWidth > 640) {
        let index = 0
        intervalID = setInterval(() => {
            index++
            if (index >= textSlide.length) {
                index = 0
            }
            clickBtn(textSlide, btn, index)
        }, 3000)
    }
}

autoSliderDisable()

// ============================ POPULAR DESTINATIONS ============================

const dSlides = document.querySelectorAll('.dSlide');
const dPrev = document.querySelector('.dprev')
const dNext = document.querySelector('.dnext')

positionLeft(dSlides)

carouselClick(dNext, dPrev, dSlides)

// ============================ SPECIAL OFFER ============================

const oSlides = document.querySelectorAll('.oSlide');
const prev = document.querySelector('.prev')
const next = document.querySelector('.next')

// const tgSlides = document.querySelectorAll('.tgSlide')
const tgNext = document.querySelector('.tgnext')
const tgPrev = document.querySelector('.tgprev')

// tgSlides.forEach(function (slide, index) {
//     slide.style.left = `${index * 100}%`;
// });

positionLeft(oSlides)
// reportWindowSize(oSlides, 1024);

// carouselClick(tgNext, tgPrev, tgSlides)
carouselClick(next, prev, oSlides)
// window.onresize = () => reportWindowSize(oSlides, 1024);

// ============================ DESTINATIONS GALLERY ============================

const gSlides = document.querySelectorAll('.gSlide')
const gNext = document.querySelector('.gNext')
const gPrev = document.querySelector('.gPrev')

positionLeft(gSlides)

// tSlides.forEach(function (slide, index) {
//     slide.style.left = `${index * 100}%`
// })

carouselClick(gNext, gPrev, gSlides)


// ============================ TRAVELERS EXPERIENCE ============================

const tSlides = document.querySelectorAll('.tSlide')
const tNext = document.querySelector('.tnext')
const tPrev = document.querySelector('.tprev')

// tSlides.forEach(function (slide, index) {
//     slide.style.left = `${index * 100}%`
// })

positionLeft(tSlides)

carouselClick(tNext, tPrev, tSlides)

// ============================ GLOBAL FUNCTIONS ============================

// position functions

function positionLeft(slides) {
    slides.forEach(function (slide, index) {
        slide.style.left = `${index * 100}%`
    })
}

function reportWindowSize(slides, width) {      // а это для карточек у которых счастливая и любящая семья
    if (window.innerWidth < width) {
        slides.forEach(function (slide, index) {
            slide.style.left = `${index * 100}%`
        });
    } else {
        slides.forEach(function (slide) {
            slide.style.left = '0px'
        });
    }
}

function windowSize(slides, width) {    // это для тех ебучих карточек которые прорывают стену сайта
    if (window.innerWidth > width) {
        slides.forEach(function (slide, index) {
            slide.style.transform = `translateX(${index * 0}%)`
            // console.log("hi")
        })
    } else {
        // console.log("bye")
    }
}

window.onresize = function () {
    // reportWindowSize(dSlides, 1024)
    reportWindowSize(oSlides, 1024)

    windowSize(dSlides, 1024)
    windowSize(tSlides, 768)

    getOutHamburger()
    autoSliderDisable()
}

// slider functions

let counter = 0

function carousel(slides) {
    if (counter == slides.length) {
        counter = 0
    }

    if (counter < 0) {
        counter++
    }

    // if (counter < slides.length - 1) {
    //     prevBtn.style.display = "block";
    // } else {
    //     nextBtn.style.display = "none";
    // }

    slides.forEach(function (slide) {
        slide.style.transform = `translateX(-${counter * 100}%)`;
    });
}

function carouselClick(next, prev, slides) {
    next.addEventListener('click', function () {
        counter++
        carousel(slides)
    })

    prev.addEventListener('click', function () {
        counter--
        carousel(slides)
    })
}









// ============================ FUCKING VITE CODE ============================

// document.querySelector('#app').innerHTML = `
//   <h1 class="text-4xl font-bold text-blue-500">
//     Hello Tailwind 4!
//   </h1>
// `

// import heroImg from './assets/hero.png'
// import javascriptLogo from './assets/javascript.svg'
// import viteLogo from './assets/vite.svg'
// import { setupCounter } from './counter.js'

// document.querySelector('#app').innerHTML = `
// <section id="center">
//   <div class="hero">
//     <img src="${heroImg}" class="base" width="170" height="179">
//     <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
//     <img src="${viteLogo}" class="vite" alt="Vite logo" />
//   </div>
//   <div>
//     <h1>Get started</h1>
//     <p>Edit <code>src/main.js</code> and save to test <code>HMR</code></p>
//   </div>
//   <button id="counter" type="button" class="counter"></button>
// </section>

// <div class="ticks"></div>

// <section id="next-steps">
//   <div id="docs">
//     <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
//     <h2>Documentation</h2>
//     <p>Your questions, answered</p>
//     <ul>
//       <li>
//         <a href="https://vite.dev/" target="_blank">
//           <img class="logo" src="${viteLogo}" alt="" />
//           Explore Vite
//         </a>
//       </li>
//       <li>
//         <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//           <img class="button-icon" src="${javascriptLogo}" alt="">
//           Learn more
//         </a>
//       </li>
//     </ul>
//   </div>
//   <div id="social">
//     <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
//     <h2>Connect with us</h2>
//     <p>Join the Vite community</p>
//     <ul>
//       <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
//       <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
//       <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
//       <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
//     </ul>
//   </div>
// </section>

// <div class="ticks"></div>
// <section id="spacer"></section>
// `

// setupCounter(document.querySelector('#counter'))
