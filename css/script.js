document.addEventListener('DOMContentLoaded', function() {
            const options = document.querySelectorAll('.option');
            const inputs = document.querySelectorAll('.input-field');
            const loginBtn = document.getElementById('login-btn');
            
            // Alternar entre métodos de login
            options.forEach(option => {
                option.addEventListener('click', function() {
                    // Remover seleção anterior
                    options.forEach(opt => opt.classList.remove('selected'));
                    inputs.forEach(input => input.classList.remove('active'));
                    
                    // Adicionar seleção atual
                    this.classList.add('selected');
                    const inputId = this.id.replace('-option', '-input');
                    document.getElementById(inputId).classList.add('active');
                });
            });
            
            // Simular processo de login
            loginBtn.addEventListener('click', function() {
                const selectedOption = document.querySelector('.option.selected').id;
                let credential = '';
                
                if (selectedOption === 'phone-option') {
                    credential = document.getElementById('phone-input').value;
                    if (!credential) {
                        alert('Por favor, digite seu número de telefone.');
                        return;
                    }
                } else if (selectedOption === 'email-option') {
                    credential = document.getElementById('email-input').value;
                    if (!credential) {
                        alert('Por favor, digite seu e-mail.');
                        return;
                    }
                } else if (selectedOption === 'facebook-option') {
                    // Simular login com Facebook
                    alert('Redirecionando para o Facebook...');
                    return;
                }
                
                // Simular autenticação
                alert(`Login solicitado com: ${credential}`);
                // Aqui você normalmente faria uma requisição para seu backend
            });
        });
