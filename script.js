// Smooth Scroll untuk navigasi
document.addEventListener('DOMContentLoaded', function() {
    // Animasi tombol daftar
    const buttons = document.querySelectorAll('button[type="submit"], .showcase-items button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Animasi klik
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Alert konfirmasi (bisa diganti dengan modal)
            const courseName = this.closest('.card-items') ? 
                this.closest('.card-items').querySelector('p').textContent : 
                'Easy Tutoring';
                
            alert(`Terima kasih! Anda akan mendaftar untuk ${courseName}. Tim kami akan menghubungi Anda.`);
        });
    });
    
    // Animasi scroll untuk elemen
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Terapkan animasi pada elemen
    const animatedElements = document.querySelectorAll('.card-items, .testimoni-items, .info-panel');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Counter animation untuk info panel
    const counters = document.querySelectorAll('.judul-info-panel');
    counters.forEach(counter => {
        const target = counter.getAttribute('data-target');
        if (target) {
            animateCounter(counter, target);
        }
    });
});

// Fungsi counter animation (jika ingin menambahkan angka)
function animateCounter(element, target) {
    let count = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
            count = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(count);
    }, 16);
}