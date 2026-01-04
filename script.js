// Fonction pour formater un prix en euros
function formatPrice(price) {
    return price.toFixed(2).replace('.', ',') + ' MAD';
}

// Fonction pour calculer le total d'un article
function calculateItemTotal(item) {
    const price = parseFloat(item.dataset.price);
    const quantity = parseInt(item.querySelector('.quantity').textContent);
    return price * quantity;
}

// Fonction pour mettre à jour le prix total d'un article
function updateItemTotal(item) {
    const total = calculateItemTotal(item);
    const totalElement = item.querySelector('.item-total-price');
    totalElement.textContent = formatPrice(total);
}

// Fonction pour calculer et mettre à jour le total du panier
function updateCartTotal() {
    const cartItems = document.querySelectorAll('.cart-item:not(.deleted)');
    let total = 0;

    cartItems.forEach(item => {
        total += calculateItemTotal(item);
    });

    const cartTotalElement = document.getElementById('cartTotal');
    cartTotalElement.textContent = formatPrice(total);
}

// Fonction pour gérer les boutons de quantité
function setupQuantityButtons() {
    const quantityButtons = document.querySelectorAll('.quantity-btn');

    quantityButtons.forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.cart-item');
            const quantityElement = item.querySelector('.quantity');
            let quantity = parseInt(quantityElement.textContent);

            if (this.classList.contains('plus')) {
                quantity++;
            } else if (this.classList.contains('minus')) {
                if (quantity > 0) {
                    quantity--;
                } else {
                    return; // Ne pas permettre de descendre en dessous de 0
                }
            }

            quantityElement.textContent = quantity;
            quantityElement.dataset.quantity = quantity;
            
            // Mettre à jour le total de l'article
            updateItemTotal(item);
            
            // Mettre à jour le total du panier
            updateCartTotal();

            // Désactiver le bouton moins si la quantité est à 0
            const minusBtn = item.querySelector('.minus');
            if (quantity === 0) {
                minusBtn.disabled = true;
            } else {
                minusBtn.disabled = false;
            }
        });
    });
}

// Fonction pour gérer les boutons de suppression
function setupDeleteButtons() {
    const deleteButtons = document.querySelectorAll('.delete-btn');

    deleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.cart-item');
            
            // Réinitialiser la quantité à 0
            const quantityElement = item.querySelector('.quantity');
            quantityElement.textContent = '0';
            quantityElement.dataset.quantity = '0';
            
            // Mettre à jour le total de l'article
            updateItemTotal(item);
            
            // Désactiver le bouton moins
            const minusBtn = item.querySelector('.minus');
            minusBtn.disabled = true;
            
            // Ajouter une classe pour masquer visuellement le produit
            item.classList.add('deleted');
            
            // Désactiver tous les boutons de cet article
            item.querySelectorAll('button').forEach(btn => {
                btn.disabled = true;
            });
            
            // Mettre à jour le total du panier
            updateCartTotal();
        });
    });
}

// Fonction pour gérer les boutons de like (cœur)
function setupLikeButtons() {
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('liked');
        });
    });
}

// Fonction d'initialisation
function init() {
    // Initialiser les boutons de quantité
    setupQuantityButtons();
    
    // Initialiser les boutons de suppression
    setupDeleteButtons();
    
    // Initialiser les boutons de like
    setupLikeButtons();
    
    // Désactiver les boutons moins pour les articles avec quantité = 0
    const cartItems = document.querySelectorAll('.cart-item');
    cartItems.forEach(item => {
        const quantity = parseInt(item.querySelector('.quantity').textContent);
        const minusBtn = item.querySelector('.minus');
        if (quantity === 0) {
            minusBtn.disabled = true;
        }
    });
    
    // Calculer le total initial du panier
    updateCartTotal();
}

// Attendre que le DOM soit chargé avant d'initialiser
document.addEventListener('DOMContentLoaded', init);

