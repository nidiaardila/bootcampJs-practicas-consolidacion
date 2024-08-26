
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('contactForm').addEventListener('submit', function(event) {
        event.preventDefault(); 

        // Mostrar el toast
        const toastEl = document.getElementById('confirmationToast');
        const toast = new bootstrap.Toast(toastEl);
        toast.show();
        // Limpiar el formulario
        document.getElementById('contactForm').reset();
    });
});



