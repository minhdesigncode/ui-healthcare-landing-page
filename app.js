document.addEventListener('DOMContentLoaded', () => {
    // --- Sticky Header Behavior ---
    const header = document.querySelector('.header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // --- Mobile Menu Toggle ---
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        // Close menu on click of link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-times');
                }
            });
        });
    }

    // --- Active Link Highlight on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current) && current !== '') {
                link.classList.add('active');
            }
        });
    });

    // --- Facilities & Services Tab Switcher ---
    const facilityData = {
        'medical-checkup': {
            title: 'Comprehensive Medical Check Up',
            desc: 'Assess your overall health with our advanced, personalized screening packages designed to detect risk factors early and promote longevity.',
            image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80'
        },
        'dental-clinic': {
            title: 'Dental Specialist Clinic',
            desc: 'Expert care for your smile. From routine cleaning and whitening to advanced cosmetic, orthodontic, and restorative dentistry procedures.',
            image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80'
        },
        'laboratory': {
            title: 'State-of-the-Art Laboratory',
            desc: 'Highly accurate diagnostic services, blood assays, molecular genetics, and rapid-turnaround screening panels managed by expert technicians.',
            image: 'https://images.unsplash.com/photo-1579154204601-01588f35116f?auto=format&fit=crop&w=800&q=80'
        },
        'pharmacy': {
            title: 'In-House Integrated Pharmacy',
            desc: 'Direct access to verified prescription medication, customized wellness formulations, and professional guidance from clinical pharmacists.',
            image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80'
        },
        'radiology': {
            title: 'Advanced Radiology & Imaging',
            desc: 'High-resolution diagnostic imaging including digital X-rays, MRI, CT scans, and 4D ultrasounds interpreted by board-certified specialists.',
            image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80'
        }
    };

    const tabButtons = document.querySelectorAll('.tab-btn');
    const facilityTitle = document.getElementById('facility-title');
    const facilityDesc = document.getElementById('facility-desc');
    const facilityImage = document.getElementById('facility-image');
    const facilityCard = document.getElementById('facility-preview-card');

    if (tabButtons && facilityTitle && facilityDesc && facilityImage) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-tab');
                const data = facilityData[target];

                if (!data) return;

                // Remove active class from buttons
                tabButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Smooth fade transition for the preview card contents
                facilityCard.style.opacity = '0.3';
                facilityCard.style.transform = 'translateY(4px)';
                facilityCard.style.transition = 'all 0.2s ease';

                setTimeout(() => {
                    facilityTitle.textContent = data.title;
                    facilityDesc.textContent = data.desc;
                    facilityImage.src = data.image;
                    facilityImage.alt = data.title;

                    facilityCard.style.opacity = '1';
                    facilityCard.style.transform = 'translateY(0)';
                }, 200);
            });
        });
    }

    // --- Scheduling Bar Search Callback ---
    const searchBtn = document.getElementById('btn-schedule-search');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const hospital = document.getElementById('select-hospital').value;
            const specialist = document.getElementById('select-specialist').value;
            const doctor = document.getElementById('select-doctor').value;

            // Simple visual toast container
            const toast = document.createElement('div');
            toast.style.position = 'fixed';
            toast.style.bottom = '30px';
            toast.style.right = '30px';
            toast.style.backgroundColor = '#0F766E';
            toast.style.color = '#FFFFFF';
            toast.style.padding = '16px 24px';
            toast.style.borderRadius = '12px';
            toast.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
            toast.style.zIndex = '1000';
            toast.style.fontFamily = "'Plus Jakarta Sans', sans-serif";
            toast.style.fontWeight = '600';
            toast.style.fontSize = '0.9rem';
            toast.style.transition = 'all 0.3s ease';
            toast.style.transform = 'translateY(20px)';
            toast.style.opacity = '0';

            toast.innerHTML = `<i class="fa-solid fa-circle-check" style="margin-right: 8px; color: #14B8A6;"></i> Appointment initiated with ${doctor} (${specialist}) at ${hospital}!`;

            document.body.appendChild(toast);

            // Animate in
            setTimeout(() => {
                toast.style.transform = 'translateY(0)';
                toast.style.opacity = '1';
            }, 100);

            // Animate out
            setTimeout(() => {
                toast.style.transform = 'translateY(20px)';
                toast.style.opacity = '0';
                setTimeout(() => {
                    toast.remove();
                }, 300);
            }, 4000);
        });
    }
});
