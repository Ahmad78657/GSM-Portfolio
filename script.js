// Mobile Menu
const menuToggle=document.querySelector('.menu-toggle'),navMenu=document.querySelector('.nav-menu');
if(menuToggle&&navMenu){
    const toggleMenu=()=>{
        navMenu.classList.toggle('active');
        const spans=menuToggle.querySelectorAll('span');
        if(navMenu.classList.contains('active')){
            spans[0].style.transform='rotate(45deg) translate(5px,5px)';
            spans[1].style.opacity='0';
            spans[2].style.transform='rotate(-45deg) translate(7px,-6px)';
        }else{
            spans.forEach(s=>{s.style.transform='none';s.style.opacity='1'});
        }
    };
    menuToggle.addEventListener('click',toggleMenu);
    document.querySelectorAll('.nav-menu a').forEach(link=>link.addEventListener('click',()=>{
        navMenu.classList.remove('active');
        menuToggle.querySelectorAll('span').forEach(s=>{s.style.transform='none';s.style.opacity='1'});
    }));
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor=>anchor.addEventListener('click',function(e){
    e.preventDefault();
    const target=document.querySelector(this.getAttribute('href'));
    if(target)window.scrollTo({top:target.offsetTop-80,behavior:'smooth'});
}));

// Contact Form
const contactForm=document.getElementById('contactForm');
if(contactForm){
    contactForm.addEventListener('submit',e=>{
        e.preventDefault();
        const name=document.getElementById('name').value,email=document.getElementById('email').value,message=document.getElementById('message').value;
        if(!name||!email||!message){alert('Please fill in all required fields.');return}
        alert('Thank you for your message! We will get back to you soon.');
        e.target.reset();
    });
}

// Intersection Observer
if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.style.opacity='1';entry.target.style.transform='translateY(0)'}
    }),{threshold:.1,rootMargin:'0px 0px -50px 0px'});
    document.querySelectorAll('.service-card,.product-card').forEach(card=>{
        card.style.opacity='0';
        card.style.transform='translateY(20px)';
        card.style.transition='opacity .6s ease,transform .6s ease';
        observer.observe(card);
    });
}

// Active Nav Link
const sections=document.querySelectorAll('section[id]');
if(sections.length>0){
    window.addEventListener('scroll',()=>{
        const scrollY=window.scrollY||window.pageYOffset;
        sections.forEach(section=>{
            const sectionTop=section.offsetTop-100,sectionHeight=section.offsetHeight;
            if(scrollY>sectionTop&&scrollY<=sectionTop+sectionHeight){
                document.querySelectorAll('.nav-menu a').forEach(link=>{
                    link.classList.remove('active');
                    if(link.getAttribute('href')===`#${section.getAttribute('id')}`)link.classList.add('active');
                });
            }
        });
    });
}
