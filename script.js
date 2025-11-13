// Variáveis globais
let cart = [];
let cartTotal = 0;

// Funções do Modal de Login
function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function showRegister() {
    alert('Funcionalidade de cadastro em desenvolvimento!');
    closeLoginModal();
}

// Funções do Modal de Pagamento
function openPaymentModal() {
    if (cart.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    document.getElementById('paymentModal').style.display = 'block';
    closeCart();
}

function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

// Funções do Carrinho
function openCart() {
    document.getElementById('cartSidebar').classList.add('active');
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('active');
}

function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    updateCart();
    openCart();
    showNotification(`${productName} adicionado ao carrinho!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    cartItems.innerHTML = '';
    cartTotal = 0;
    
    cart.forEach((item, index) => {
        cartTotal += item.price * item.quantity;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>R$ ${item.price.toFixed(2)} x ${item.quantity}</p>
            </div>
            <div class="cart-item-actions">
                <p class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2)}</p>
                <button class="remove-item" onclick="removeFromCart(${index})">Remover</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotalElement.textContent = cartTotal.toFixed(2);
    
    // Atualizar contador do carrinho
    const cartBtn = document.querySelector('.cart-btn');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartBtn.textContent = totalItems > 0 ? `🛒 (${totalItems})` : '🛒';
}

// Função de Processamento de Pagamento
function processPayment() {
    const cardNumber = document.getElementById('cardNumber').value;
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;
    const cardName = document.getElementById('cardName').value;
    
    if (!cardNumber || !expiryDate || !cvv || !cardName) {
        alert('Por favor, preencha todos os campos do cartão!');
        return;
    }
    
    // Simulação de processamento
    alert('Pagamento processado com sucesso! Obrigado pela compra.');
    
    // Limpar carrinho
    cart = [];
    updateCart();
    closePaymentModal();
    
    // Limpar formulário
    document.getElementById('cardNumber').value = '';
    document.getElementById('expiryDate').value = '';
    document.getElementById('cvv').value = '';
    document.getElementById('cardName').value = '';
}

// Função de Login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simulação de autenticação
    if (email && password) {
        alert('Login realizado com sucesso!');
        closeLoginModal();
        
        // Limpar formulário
        document.getElementById('email').value = '';
        document.getElementById('password').value = '';
    } else {
        alert('Por favor, preencha todos os campos!');
    }
});

// Funções auxiliares
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function showNotification(message) {
    // Criar notificação
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Adicionar CSS para animação
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
`;
document.head.appendChild(style);

// Event Listeners
document.querySelector('.cart-btn').addEventListener('click', openCart);

// Fechar modais ao clicar fora
window.addEventListener('click', function(e) {
    const loginModal = document.getElementById('loginModal');
    const paymentModal = document.getElementById('paymentModal');
    
    if (e.target === loginModal) {
        closeLoginModal();
    }
    if (e.target === paymentModal) {
        closePaymentModal();
    }
});

// Inicializar carrinho
updateCart();

// Adicionar produtos ao carregar a página (simulação)
document.addEventListener('DOMContentLoaded', function() {
    console.log('PC Parts - Loja de peças para computador carregada!');
});