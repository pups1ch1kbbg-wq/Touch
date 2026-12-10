document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.card, .receptor-card, .step, .interactive-box, .section-header');
    
    animatedElements.forEach((el, index) => {
        el.classList.add('reveal-item');
        el.style.transitionDelay = `${(index % 3) * 90}ms`;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    animatedElements.forEach(el => observer.observe(el));

    const touchZones = document.querySelectorAll('.hero, .card, .receptor-card');
    
    touchZones.forEach(zone => {
        zone.addEventListener('click', (e) => {
            const rect = zone.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.classList.add('touch-ripple');
            ripple.style.left = `${e.clientX - rect.left}px`;
            ripple.style.top = `${e.clientY - rect.top}px`;
            
            zone.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove());
        });
    });

    const firstInteractiveBox = document.querySelector('.interactive-box');
    if (firstInteractiveBox) {
        const simContainer = document.createElement('div');
        simContainer.className = 'sim-controls';
        simContainer.innerHTML = `
            <div class="sim-toggle-group">
                <button type="button" class="sim-btn active" data-area="fingertip">Fingertip (Threshold: 2mm)</button>
                <button type="button" class="sim-btn" data-area="back">Upper Back (Threshold: 35mm)</button>
            </div>
            <label for="twig-distance" style="font-size: 0.88rem; display: block;">
                Twig Spacing: <strong id="distance-val">10 mm</strong>
            </label>
            <input type="range" id="twig-distance" class="sim-slider" min="1" max="45" value="10">
            <p class="highlight" id="sim-result"></p>
        `;
        firstInteractiveBox.appendChild(simContainer);

        let selectedArea = 'fingertip';
        const slider = document.getElementById('twig-distance');
        const distLabel = document.getElementById('distance-val');
        const resultBox = document.getElementById('sim-result');
        const buttons = simContainer.querySelectorAll('.sim-btn');

        function updateSimulation() {
            const mm = parseInt(slider.value, 10);
            distLabel.textContent = `${mm} mm`;
            const threshold = selectedArea === 'fingertip' ? 2 : 35;

            if (mm >= threshold) {
                resultBox.innerHTML = `<strong>Brain Perception: 2 Distinct Points.</strong> The twigs activate separate receptive fields on your ${selectedArea}.`;
            } else {
                resultBox.innerHTML = `<strong>Brain Perception: 1 Single Touch.</strong> Both twigs fall inside the same receptive field on your ${selectedArea}.`;
            }
        }

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedArea = btn.dataset.area;
                updateSimulation();
            });
        });

        slider.addEventListener('input', updateSimulation);
        updateSimulation();
    }
});
