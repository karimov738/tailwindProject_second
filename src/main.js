import './style.css'

// ============================ POPULAR DESTINATIONS ============================

const dSlides = document.querySelectorAll('.dSlide');

dSlides.forEach(function (slide, index) {
    slide.style.transform = `translateX(${index * 100}%)`
});





// ============================ SPECIAL OFFER ============================

const oSlides = document.querySelectorAll('.oSlide');
const prev = document.querySelector('.prev')
const next = document.querySelector('.next')

oSlides.forEach(function (slide, index) {
    slide.style.transform = `translateX(${index * 100}%)`
});

let counter = 0

next.addEventListener('click', function () {
    counter++
    carousel()
})

prev.addEventListener('click', function () {
    counter--
    carousel()
})

function carousel() {
    oSlides.forEach(function (slide) {
        slide.style.transform = `translateX(-${counter * 100}%)`
    })
}

function reportWindowSize() {
    if (window.innerWidth < 1024) {
        oSlides.forEach(function (slide, index) {
            slide.style.transform = `translateX(${index * 100}%)`
        });
    } else {
        oSlides.forEach(function (slide) {
            slide.style.transform = `translateX(0)`
        });
    }
}

reportWindowSize();

window.onresize = reportWindowSize


// ============================ SPECIAL OFFER ============================

const tSlides = document.querySelectorAll('.tSlide')

function reportWindowSizet() {
    if (window.innerWidth < 768) {
        tSlides.forEach(function (slide, index) {
            slide.style.transform = `translateX(${index * 100}%)`
        });
    } else {
        tSlides.forEach(function (slide) {
            slide.style.transform = `translateX(0)`
        });
    }
}

reportWindowSizet();

window.onresize = reportWindowSizet
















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
