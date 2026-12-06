// --- SLEEK AJAX FORM SUBMISSION ---
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Stop the page from redirecting to Formspree

        const submitBtn = contactForm.querySelector('.send-btn');
        const originalBtnContent = submitBtn.innerHTML;

        // Show loading animation on the button
        submitBtn.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);

        try {
            const response = await fetch(contactForm.action, {
                method: contactForm.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Smoothly replace the inputs with a beautiful success state
                contactForm.innerHTML = `
                    <div class="form-success-message" style="text-align: center; padding: 2rem 0; animation: fadeIn 0.5s ease forwards;">
                        <i class="fa-solid fa-circle-check" style="font-size: 3.5rem; color: #10b981; margin-bottom: 1.2rem; filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.4));"></i>
                        <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem; font-weight: 600;">Message Sent!</h3>
                        <p style="font-size: 0.95rem; opacity: 0.7; line-height: 1.5;">Thank you! Your message has safely made its way across the cosmos to my inbox. I'll get back to you soon.</p>
                    </div>
                `;
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            // Restore button if something goes wrong
            alert('Oops! There was a problem sending your message. Please try again.');
            submitBtn.innerHTML = originalBtnContent;
            submitBtn.disabled = false;
        }
    });
}
