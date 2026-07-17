if (typeof document !== 'undefined') {
  document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const productData = (btn as HTMLElement).dataset.product;
      if (productData) {
        const product = JSON.parse(productData);
        
        const modal = document.getElementById('product-modal');
        if (modal && !modal.classList.contains('hidden')) {
          const modalContent = modal.querySelector('.modal-content');
          modalContent?.classList.remove('scale-100', 'opacity-100');
          modalContent?.classList.add('scale-95', 'opacity-0');
          setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
          }, 300);
        }
        
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
        
        const commentField = document.getElementById('comment');
        if (commentField) {
          const selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : '';
          const selectedColor = product.colors && product.colors.length > 0 ? product.colors[0].colorName : '';
          
          const productInfo = `${product.title} - ${product.price} ₽${selectedSize ? ', размер: ' + selectedSize : ''}${selectedColor ? ', цвет: ' + selectedColor : ''}`;
          
          if (!commentField.value) {
            commentField.value = 'Выбранные товары:\n' + productInfo;
          } else if (commentField.value.includes('Выбранные товары:')) {
            commentField.value += '\n' + productInfo;
          } else {
            commentField.value += '\n\nВыбранные товары:\n' + productInfo;
          }
        }
      }
    });
  });
}
