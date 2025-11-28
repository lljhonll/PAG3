document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            form.classList.add('was-validated');

            if (!form.checkValidity()) {
                return;
            }

            var data = {
                nombre: form.nombre.value.trim(),
                email: form.email.value.trim(),
                telefono: form.telefono.value.trim(),
                objetivo: form.objetivo.value,
                plan: form.plan.value,
                mensaje: form.mensaje.value.trim(),
                fecha: new Date().toISOString()
            };

            try {
                var prev = localStorage.getItem('fuerzamax_form');
                var arr = prev ? JSON.parse(prev) : [];

                arr.push(data);
                localStorage.setItem('fuerzamax_form', JSON.stringify(arr));

                document.getElementById('formStatus').textContent = 'Enviado correctamente';

                form.reset();
                form.classList.remove('was-validated');

                setTimeout(function () {
                    document.getElementById('formStatus').textContent = '';
                }, 3000);

            } catch (err) {
                alert('Ocurrió un error. Intenta nuevamente');
            }
        });
    }
});
