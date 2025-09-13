// logic header buttons variables and actions
const navbar = document.querySelector('header nav')
const closeNav = document.querySelector('#close-navbar')
const menuBtn = document.querySelector('#menu-btn')
const accountBtn = document.querySelector('#account-btn')

closeNav.addEventListener('click', ()=> {
    
    navbar.classList.remove('active')
})

menuBtn.addEventListener('click', ()=> {
    navbar.classList.add('active')
})


accountBtn.addEventListener('click', ()=> {
    accountForm.classList.add('active')
})

// account form varibales and login / registeer forms actions
const accountForm = document.querySelector('.account-form')
const closeForm = document.querySelector('.account-form #close-form')
const loginBtn = document.querySelector('.account-form .login-btn')
const registerBtn = document.querySelector('.account-form .register-btn')


closeForm.addEventListener('click', ()=> {
    accountForm.classList.remove('active')
})

loginBtn.addEventListener('click', ()=>{
    loginBtn.classList.add('active')
    registerBtn.classList.remove('active')
    document.querySelector('.account-form .login-from').classList.add('active')
    document.querySelector('.account-form .register-from').classList.remove('active')
})

registerBtn.addEventListener('click', ()=>{
    registerBtn.classList.add('active')
    loginBtn.classList.remove('active')
    document.querySelector('.account-form .register-from').classList.add('active')
    document.querySelector('.account-form .login-from').classList.remove('active')
})




// swiper home hero action

const homeSwiper = new Swiper('.home_slider', {
    // Optional parameters
    
    //loop: true,
    grapCursor:true,
    centeredSlides: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
      dynamicBullets: true,
      clickable:true,
    },
  
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  
  });

// swiper home courses action
  const courseSwiper = new Swiper('.home_courses_slider', {
    // Optional parameters
    
    loop: true,
    grapCursor:true,
    spaceBetween:20,
  
    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
      dynamicBullets: true,
      clickable:true,
    },
  
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
       0: {
          slidesPerView:1,
          
        },
        768: {
          slidesPerView:2,
         
        },
       991: {
            slidesPerView: 3,
           
          },
        1024: {
          slidesPerView: 4,
         
        },
      },
  
  });

// swiper about teachers action

const teachersSwiper = new Swiper('.teachers_slider', {
  // Optional parameters
  
  loop: true,
  grapCursor:true,
  spaceBetween:20,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    dynamicBullets: true,
    clickable:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
     0: {
        slidesPerView:1,
        
      },
      768: {
        slidesPerView:2,
       
      },
     991: {
          slidesPerView: 3,
         
        },
     
    },

});
// swiper about reviews action  


const reviewsSwiper = new Swiper('.reviews_slider', {
   // Optional parameters
    
   loop: true,
   grapCursor:true,
   spaceBetween:20,
 
   // If we need pagination
   pagination: {
     el: '.swiper-pagination',
     dynamicBullets: true,
     clickable:true,
   },
 
   // Navigation arrows
   navigation: {
     nextEl: '.swiper-button-next',
     prevEl: '.swiper-button-prev',
   },
   breakpoints: {
      0: {
         slidesPerView:1,
         
       },
       768: {
         slidesPerView:2,
        
       },
      991: {
           slidesPerView: 3,
          
         },
       
     },

});
const logoSliderSwiper = new Swiper('.logo_slider', {
   // Optional parameters
    
   loop: true,
   grapCursor:true,
   spaceBetween:20,
   //preventInteractionOnTransition: true,
   centeredSlides: true,
    slidesPerView: 'auto',
    mousewheelControl: true,
    speed: 400,
    centeredSlides: true,
        autoplay: {
          delay: 2500,
          disableOnInteraction: false,
        },

    mousewheel: {
      forceToAxis: true,
      sensitivity: 1,
      releaseOnEdges: true,
  },
   // If we need pagination
   pagination: {
     el: '.swiper-pagination',
     dynamicBullets: true,
     clickable:true,
   },
 
   breakpoints: {
      0: {
         slidesPerView:1,
         
       },
       450: {
         slidesPerView:2,
        
       },
       768: {
        slidesPerView:3,
       
      },
      991: {
           slidesPerView: 4,
          
         },
         1200: {
          slidesPerView: 5,
         
        },
       
     },

});


// courses page // load more postes
const loadMore = document.querySelector('.loadMore')
const couresBoxs= document.querySelectorAll('.courses .box_container .hide');

// loade more courses items func
let increament=6; // wch number will count to show 

if(loadMore){
loadMore.addEventListener('click', ()=>{
 
    for (let i = increament; i <increament+6; i++) {
     if(couresBoxs[i]){

       couresBoxs[i].style.display = 'block'
       
      }else if(couresBoxs.length >=1){
        couresBoxs.forEach(acc=>{
          acc.style.display = 'block'
        })
        loadMore.style.display= 'none'
      }
      
    }

    increament+= 6
    
})
}



// contact page // accordion 
const accordion =document.querySelectorAll('.faq .accordion_container .accordion');
//console.log(accordion.length);
// accordion.forEach(acc =>{
  
//   acc.addEventListener('click', (e)=>{
//     acc.classList.remove('active')
    
//     acc.classList.toggle('active')
   
//   })  
// })

accordion.forEach((acco) => {
  acco.addEventListener("click", () => {
    if (acco.classList.contains("active")) {
      acco.classList.remove("active");
    } else {
      const accoIsOpen = document.querySelectorAll(".faq .accordion_container .accordion.active");
      accoIsOpen.forEach((accosOpen) => {
        accosOpen.classList.remove("active");
      });
      acco.classList.add("active");
    }
  });
});