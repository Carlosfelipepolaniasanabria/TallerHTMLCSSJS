 let pantalla = document.getElementById('pantalla');
        let operacionActual = '';

        function agregarNumero(num) {
            if (pantalla.value === '0') {
                pantalla.value = num;
            } else {
                pantalla.value += num;
            }
        }

        function agregarOperador(op) {
            if (pantalla.value !== '' && pantalla.value !== '0') {
                operacionActual = pantalla.value + op;
                pantalla.value = '';
            }
        }

        function calcular() {
            if (operacionActual !== '' && pantalla.value !== '') {
                let resultado = eval(operacionActual + pantalla.value);
                pantalla.value = resultado;
                operacionActual = '';
            }
        }

        function limpiar() {
            pantalla.value = '0';
            operacionActual = '';
        }

        function borrar() {
            pantalla.value = pantalla.value.slice(0, -1) || '0';
        }