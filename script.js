const html = document.querySelector('html');
html.setAttribute('data-bs-theme', 'dark');

document.addEventListener('DOMContentLoaded', () => {
  // --- Create LightBox
  const galleryGrid = document.querySelector(".gallery-grid");
  const lightboxModal = document.getElementById("lightbox-modal");
  // Safeguard: pages without a gallery/lightbox (about, cv, contact, ...) skip the lightbox setup
  if (!galleryGrid || !lightboxModal) return;

  const links = galleryGrid.querySelectorAll("a");
  const imgs = galleryGrid.querySelectorAll("img");
  const bsModal = new bootstrap.Modal(lightboxModal);
  const modalBody = lightboxModal.querySelector(".lightbox-content");

  function createCaption (caption) {
    return `<div class="carousel-caption d-block d-md-block">
        <h6 class="m-3">${caption}</h6>
      </div>`;
  }

  function createIndicators (img) {
    let markup = "", i, len;

    const countSlides = links.length;
    const parentCol = img.closest('.col');
    const curIndex = [...parentCol.parentElement.children].indexOf(parentCol);

    for (i = 0, len = countSlides; i < len; i++) {
      markup += `
        <button type="button" data-bs-target="#lightboxCarousel"
          data-bs-slide-to="${i}"
          ${i === curIndex ? 'class="active" aria-current="true"' : ''}
          aria-label="Slide ${i + 1}">
        </button>`;
    }

    return markup;
  }

  function createSlides (img) {
    let markup = "";
    const currentImgSrc = img.closest('.gallery-item').getAttribute("href");

    for (const img of imgs) {
      const imgSrc = img.closest('.gallery-item').getAttribute("href");
      const imgAlt = img.getAttribute("alt");

      markup += `
        <div class="carousel-item${currentImgSrc === imgSrc ? " active" : ""}">
 <img class="d-block img-fluid mx-auto lightbox-img" src="${imgSrc}" alt="${imgAlt}">
          ${imgAlt ? createCaption(imgAlt) : ""}
        </div>`;
    }

    return markup;
  }

  function createCarousel (img) {
    const markup = `
      <!-- Lightbox Carousel -->
      <div id="lightboxCarousel" class="carousel slide carousel-fade" data-bs-ride="false">
        <!-- Indicators/dots -->
      
        <!-- Wrapper for Slides -->
        <div class="carousel-inner justify-content-center mx-auto">
          ${createSlides(img)}
        </div>
        <!-- Controls/icons -->
        <button class="carousel-control-prev" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
      `;

    modalBody.innerHTML = markup;
  }

  for (const link of links) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const currentImg = link.querySelector("img");
      const lightboxCarousel = document.getElementById("lightboxCarousel");

      if (lightboxCarousel) {
        const parentCol = link.closest('.col');
        const index = [...parentCol.parentElement.children].indexOf(parentCol);

        const bsCarousel = new bootstrap.Carousel(lightboxCarousel);
        bsCarousel.to(index);
      } else {
        createCarousel(currentImg);
      }

      bsModal.show();
    });
  }

  // --- Support Fullscreen
  const fsEnlarge = document.querySelector(".btn-fullscreen-enlarge");
  const fsExit = document.querySelector(".btn-fullscreen-exit");

  function enterFS () {
    lightboxModal.requestFullscreen().then({}).catch(err => {
      alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
    });
    fsEnlarge.classList.toggle("d-none");
    fsExit.classList.toggle("d-none");
  }

  function exitFS () {
    document.exitFullscreen();
    fsExit.classList.toggle("d-none");
    fsEnlarge.classList.toggle("d-none");
  }

  fsEnlarge.addEventListener("click", (e) => {
    e.preventDefault();
    enterFS();
  });

  fsExit.addEventListener("click", (e) => {
    e.preventDefault();
    exitFS();
  });
})

// document.addEventListener("DOMContentLoaded", function() {
//   const sidebarContent = `
//     <div class="sidebar-content">
//       <!-- Your repeated HTML content here -->


//    <div class="container-fluid p-4 d-flex h-100">
//   <div id="bdSidebar" 
//        class="d-flex flex-column 
//               flex-shrink-0 
//               p-4 bg-white
//               text-muted offcanvas-md offcanvas-start">
//       <a href="#" 
//          class="navbar-brand">
//       </a>
//       <ul class="mynav nav nav-pills flex-column mb-auto">
          
//         <li class="nav-item mb-1">
//               <a href="index.html">
//                   <h3>Chen Peng</h3>
//               </a>
//           </li>

//           <li class="nav-item mb-1">
//               <a href="index.html">
//                   Soft Anchors (2024-)
               
//               </a>
//           </li>
//           <li class="nav-item mb-1">
//               <a href="#">
//                   My Little Universe 
//               </a>
//           </li>
//           <li class="nav-item mb-1">
//               <a href="#">
//                   Mountains at Night              
//                 </a>
//           </li>
          
//           <li class="nav-item mb-1">
//             <a href="#">
//                Eternal Landscape
//             </a>
//         </li>
          
//           <li class="nav-item mb-1">
//               <a href="#">
//                   D-O-G, G-O-D
//               </a>
//           </li>
    
//         <li class="nav-item mb-1">
//           <a href="#">
//           Ceramic Works          
//         </a>
//       </li>

//       <div class="vspace"></div>

//       <li class="nav-item mb-1">
//         <a href="about.html">
//           about </a>
//     </li>

//       <li class="nav-item mb-1">
//          <a href="cv.html">CV </a>
//        </li>
            
//       </ul>
// </div>
 

// <!--iphone menu-->


//     <div class="bg-light flex-fill">
//       <div class="p-2 d-md-none d-flex text-dark bg-white">
//           <a href="#" class="text-dark" 
//              data-bs-toggle="offcanvas"
//              data-bs-target="#bdSidebar">
//               <i class="fa-solid fa-bars"></i>
//           </a>
//           <span class="ms-3"><h3>Chen Peng</h3></span>
//       </div>


 
  
//   `;

//   const sidebar = document.getElementById("bdSidebar");
//   if (sidebar) {
//     sidebar.innerHTML = sidebarContent;
//   }
// });