const modalFunc = () => {
    const modal = document.querySelector('.cart-modal-overlay')
    const cartBtn = document.querySelector('#cart-button')
    
    const openModal  = () => {
        modal.classList.add('open')
    }
    
    const closeModal  = () => {
        modal.classList.remove('open')
    }
    
    cartBtn.addEventListener('click', () => {
        openModal()
    })
    
    if(modal) {
        modal.addEventListener('click', (event) => {
            if (event.target.classList.contains('.cart-modal-overlay') ||
                event.target.closest('.cart-modal-header-close')
            ){
                closeModal()
            }
        })
    }
}

const restsFunc = () => {
    const container = document.querySelector('#rests-container')

    const restArray = [
        {
            id: 0,
            title: 'Пицца плюс',
            time: 50,
            rating: 4.5,
            price: 900,
            type: 'Пицца',
            image: 'rest-1.jpg'
        },
        {
            id: 1,
            title: 'Тануки',
            time: 50,
            rating: 4.5,
            price: 900,
            type: 'Пицца',
            image: 'rest-2.jpg'
        },
        {
            id: 2,
            title: 'FoodBand',
            time: 50,
            rating: 4.5,
            price: 900,
            type: 'Пицца',
            image: 'rest-3.jpg'
        },
        {
            id: 3,
            title: 'Жадина-пицца',
            time: 50,
            rating: 4.5,
            price: 900,
            type: 'Пицца',
            image: 'rest-4.jpg'
        },
        {
            id: 4,
            title: 'Точка еды',
            time: 50,
            rating: 4.5,
            price: 900,
            type: 'Пицца',
            image: 'rest-5.jpg'
        },
        {
            id: 5,
            title: 'PizzaBurger',
            time: 50,
            rating: 4.5,
            price: 900,
            type: 'Пицца',
            image: 'rest-6.jpg'
        },
    ]

    const loading = () => {
        container.innerHTML = '<p style="width: 100%; text-align: center";>Загрузка...</p>'
    }

    const randerRests = (array) => {
        container.innerHTML = ''

        array.forEach((card) => {
            container.insertAdjacentHTML('beforeend', `
                <a href="./goods.html?id=${card.id}" class="products-card">
                    <div class="products-card-image">
                        <img src="./images/rests/${card.image}" alt="${card.image}">
                    </div>

                    <div class="products-card-info">
                        <div class="products-card-info-row">
                            <h4 class="products-card-info-title">${card.title}</h4>
                            <p class="products-card-info-badge">${card.time} мин</p>
                        </div>
                        <div class="products-card-info-row">
                            <div class="products-card-info-rate">
                                <div class="products-card-info-rate-rating">
                                    <img src="./images/icons/star.svg" alt="star">
                                    ${card.rating}
                                </div>
                                <p class="products-card-info-rate-price">От ${card.price} ₽</p>
                                <p class="products-card-info-rate-group">${card.type}</p>
                            </div>
                        </div>
                    </div>
                </a>
            `)
        })
    }

    if (container) {
        loading()
        setTimeout(() => {
            randerRests(restArray)
        }, 1000)
    }
}

const goodsFunc = () => {
    const container = document.querySelector('#product-container')

    const goodsArray = [
        {
            id: 0,
            title: 'Ролл угорь стандарт',
            text: 'Рис, угорь, соус унаги, кунжут, водоросли нори.',
            price: 250,
            image: 'food-1.jpg'
        },
        {
            id: 1,
            title: 'Калифорния лосось стандарт',
            text: 'Рис, лосось, авокадо, огурец, майонез, икра масаго, водоросли нори.',
            price: 250,
            image: 'food-2.jpg'
        },
        {
            id: 2,
            title: 'Окинава стандарт',
            text: ' Рис, креветка отварная, сыр сливочный, лосось, огурец свежий...',
            price: 250,
            image: 'food-3.jpg'
        },
        {
            id: 3,
            title: 'Цезарь маки хl',
            text: 'Рис, куриная грудка копченая, икра масаго, томат, айсберг, соус цезарь...',
            price: 250,
            image: 'food-5.jpg'
        },
        {
            id: 4,
            title: 'Ясай маки стандарт 185 г',
            text: 'Рис, помидор свежий, перец болгарский, авокадо, огурец, айсберг',
            price: 250,
            image: 'food-5.jpg'
        },
        {
            id: 5,
            title: 'Ролл с креветкой стандарт',
            text: 'Рис, водоросли нори, креветки отварные, сыр сливочный, огурцы',
            price: 250,
            image: 'food-6.jpg'
        },
    ]

    const loading = () => {
        container.innerHTML = '<p style="width: 100%; text-align: center";>Загрузка...</p>'
    }

    const randerGoods = (array) => {
        container.innerHTML = ''

        array.forEach((card) => {
            container.insertAdjacentHTML('beforeend', `
                <div class="products-card">
                    <div class="products-card-image">
                        <img src="./images/goods/${card.image}" alt="${card.image}">
                    </div>

                    <div class="products-card-info">
                        <div class="products-card-info-row">
                            <h5 class="products-card-info-name">${card.title}</h5>
                        </div>
                        <div class="products-card-info-row">
                            <p class="products-card-info-text">${card.text}</p>
                        </div>
                        <div class="products-card-info-row">
                            <div class="products-card-info-controls">
                                <button class="btn btn-primary">
                                    В корзину
                                    <img src="./images/icons/shopping-cart-white.svg" alt="cart">
                                </button>
                                <span class="products-card-info-controls-price">${card.price} ₽</span>
                            </div>
                        </div>
                    </div>
                </div>
            `)
        })
    }

    if (container) {
        loading()
        setTimeout(() => {
            randerGoods(goodsArray)
        }, 1000)
    }
}

modalFunc()
restsFunc()
goodsFunc()