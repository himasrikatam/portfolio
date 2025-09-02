function loadContent(){
        document.getElementById('header-place').innerHTML=`
          <header>
            <h1>HIMASRI REDDY KATAMAREDDY</h1>
        <p>Web Developer | AI enthusiast | Problem Solving </p>
    </header>
    <nav>
        <a href="index.html">About</a>
        <a href="projects.html">Projects</a>
        <a href="skills.html">Skills</a>
        <a href="certifications.html">Certifications</a>
        <a href="acheivements.html">Acheivements</a>
        <a href="myresume.html">My Resume</a>
        <a href="contact.html">Contact</a>
    </nav>
    `;
    document.getElementById('marquee-place').innerHTML=` <marquee behaviour="scroll" direction="right" scrollamount="5">
        Himasri Reddy Katamareddy
    </marquee>
    `;
    document.getElementById('footer-place').innerHTML=`
     <footer>
        <p>&copy; 2025 By Himasri</p>
        <div class="social-media">
          <a href="https://www.linkedin.com/in/himasrikr" target="_blank">
            <i class="fab fa-linkedin"></i>
          </a>
          <a href="https://github.com/himasrikr" target="_blank">
            <i class="fab fa-github"></i>
          </a>
          <a href="mailto:himasrikatam@gmail.com" target="_blank">
            <i class="fab fa-gmail"></i>
          </a>
        </div>
      </footer>
    `;


    }
