const navbar = document.getElementById('navbar');

navbar.innerHTML = `  <div class="container-fluid" class="navbar">
    <a class="navbar-brand" href="#">
        <img src="Images/logo.jpg" alt="">
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse justify-content-center" id="navbarNavDropdown">
      <ul class="navbar-nav mx-auto">
        <li class="nav-item">
          <a class="nav-link" aria-current="page" href="index.html">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="about.html">About Us</a>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Expenditions
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="explore.html#records">Records</a></li>
            <li><a class="dropdown-item" href="explore.html#organizations">Organizations</a></li>
            <li><a class="dropdown-item" href="explore.html#teamwork">Team Work</a></li>
          </ul>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="gallery.html">Gallery</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="Contact.html">Contact Us</a>
        </li>
      </ul>
      <div class="visitor-counter text-center">
  <h6>Website Visitors</h6>
<h3 id="visitorCount">0</h3>
</div>
    </div>
  </div>`
  let visitors = localStorage.getItem("totalVisitors") || 0;

if (!sessionStorage.getItem("visited")) {

    visitors++;

    localStorage.setItem("totalVisitors", visitors);

    sessionStorage.setItem("visited", "true");
}
document.getElementById("visitorCount").innerText = visitors;


 const footer = document.getElementById('footer');
  footer.innerHTML = ` 
  <section class="d-flex justify-content-center justify-content-lg-between p-4 border-bottom">
    <!-- Left -->
    <div class="me-5 d-none d-lg-block">
      <span>Get connected with us on social networks:</span>
    </div>
    <!-- Left -->

    <!-- Right -->
    <div>
    <img src="Images/social2.jpg" alt="social2" style="width: 50px ; height: 50px; border-radius: 50%;">
    <img src="Images/social1.jpg" alt="social1" style="width: 50px ; height: 50px; border-radius: 50%;">
     <img src="Images/social3.png" alt="social3" style="width: 50px ; height: 50px; border-radius: 50%;">
    </div>
    <!-- Right -->
  </section>
  <!-- Section: Social media -->

  <!-- Section: Links  -->
  <section class="">
    <div class="container text-center text-md-start mt-5">
      <!-- Grid row -->
      <div class="row mt-3">
        <!-- Grid column -->
        <div class="col-md-3 col-lg-4 col-xl-3 mx-auto mb-4">
          <!-- Content -->
          <h6 class="text-uppercase fw-bold mb-4">
            <i class="fas fa-gem me-3"></i>Alpine Ascents
          </h6>
          <p>
           Alpine ascents involve climbing steep, high-altitude mountain terrain blending rock, snow, and ice often in a fast, light, and self-sufficient "alpine style". 
          </p>
        </div>
        <!-- Grid column -->

        <!-- Grid column -->
        <div class="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
          <!-- Links -->
          <h6 class="text-uppercase fw-bold mb-4">
            About
          </h6>
          <p>
            <a href="about.html#history" class="text-reset">History</a>
          </p>
          <p>
            <a href="about.html#types" class="text-reset">Types</a>
          </p>
          <p>
            <a href="about.html#shelter" class="text-reset">Shelters</a>
          </p>
          <p>
            <a href="about.html#techniques" class="text-reset">Techniques</a>
          </p>
        </div>
        <div class="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
          <!-- Links -->
          <h6 class="text-uppercase fw-bold mb-4">
            Explore
          </h6>
          <p>
            <a href="#!" class="text-reset">Records</a>
          </p>
          <p>
            <a href="#!" class="text-reset">Organizations</a>
          </p>
          <p>
            <a href="#!" class="text-reset">Teamwork</a>
          </p>
          <p>
            <a href="#!" class="text-reset">Developments</a>
          </p>
        </div>
        <div class="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
          <!-- Links -->
          <h6 class="text-uppercase fw-bold mb-4">Contact</h6>
          <p><i class="fas fa-home me-3"></i>Karachi , Pakistan</p>
          <p>
            <i class="fas fa-envelope me-3"></i>
            izenaptech@gmail.com
          </p>
          <p><i class="fas fa-phone me-3"></i> +92 371-2325991</p>
        </div>
      </div>
    </div>
  </section>
  <div class="text-center p-4" style="background-color: rgba(0, 0, 0, 0.05);">
    © Alpine Ascents - CPISM 
  </div>`