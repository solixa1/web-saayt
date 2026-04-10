const products =
    [
        {
            "id": 1,
            "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
            "price": 109.95,
            "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches)",
            "category": "men's clothing",
            "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
            "rating": { "rate": 3.9, "count": 120 }
        },
        {
            "id": 2,
            "title": "Mens Casual Premium Slim Fit T-Shirts",
            "price": 22.3,
            "description": "Slim-fitting style, comfortable wearing.",
            "category": "men's clothing",
            "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
            "rating": { "rate": 4.1, "count": 259 }
        },
        {
            "id": 3,
            "title": "Mens Cotton Jacket",
            "price": 55.99,
            "description": "Great outerwear jacket.",
            "category": "men's clothing",
            "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
            "rating": { "rate": 4.7, "count": 500 }
        },
        {
            "id": 4,
            "title": "Mens Casual Slim Fit",
            "price": 15.99,
            "description": "Casual style.",
            "category": "men's clothing",
            "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
            "rating": { "rate": 2.1, "count": 430 }
        },
        {
            "id": 5,
            "title": "Gold Bracelet",
            "price": 695,
            "description": "Luxury jewelry.",
            "category": "jewelery",
            "image": "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
            "rating": { "rate": 4.6, "count": 400 }
        },
        {
            "id": 6,
            "title": "Solid Gold Petite Micropave",
            "price": 168,
            "description": "Elegant jewelry.",
            "category": "jewelery",
            "image": "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png",
            "rating": { "rate": 3.9, "count": 70 }
        },
        {
            "id": 7,
            "title": "White Gold Plated Ring",
            "price": 9.99,
            "description": "Classic ring.",
            "category": "jewelery",
            "image": "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png",
            "rating": { "rate": 3, "count": 400 }
        },
        {
            "id": 8,
            "title": "Rose Gold Earrings",
            "price": 10.99,
            "description": "Stylish earrings.",
            "category": "jewelery",
            "image": "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png",
            "rating": { "rate": 1.9, "count": 100 }
        },
        {
            "id": 9,
            "title": "External Hard Drive",
            "price": 64,
            "description": "Storage device.",
            "category": "electronics",
            "image": "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png",
            "rating": { "rate": 3.3, "count": 203 }
        },
        {
            "id": 10,
            "title": "SSD Drive",
            "price": 109,
            "description": "Fast storage.",
            "category": "electronics",
            "image": "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png",
            "rating": { "rate": 2.9, "count": 470 }
        },
        {
            "id": 11,
            "title": "256GB SSD",
            "price": 109,
            "description": "High performance SSD.",
            "category": "electronics",
            "image": "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png",
            "rating": { "rate": 4.8, "count": 319 }
        },
        {
            "id": 12,
            "title": "Gaming Drive",
            "price": 114,
            "description": "Gaming storage.",
            "category": "electronics",
            "image": "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png", "rating": { "rate": 4.8, "count": 400 }
        },
        {
            "id": 13,
            "title": "Acer Monitor",
            "price": 599,
            "description": "Full HD monitor.",
            "category": "electronics",
            "image": "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_t.png",
            "rating": { "rate": 2.9, "count": 250 }
        },
        {
            "id": 14,
            "title": "Samsung Curved Monitor",
            "price": 999.99,
            "description": "Gaming monitor.",
            "category": "electronics",
            "image": "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png",
            "rating": { "rate": 2.2, "count": 140 }
        },
        {
            "id": 15,
            "title": "Winter Jacket",
            "price": 56.99,
            "description": "Warm jacket.",
            "category": "women's clothing",
            "image": "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png",
            "rating": { "rate": 2.6, "count": 235 }
        },
        {
            "id": 16,
            "title": "Leather Jacket",
            "price": 29.95,
            "description": "Stylish jacket.",
            "category": "women's clothing",
            "image": "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_t.png",
            "rating": { "rate": 2.9, "count": 340 }
        },
        {
            "id": 17,
            "title": "Rain Jacket Women Windbreaker Striped Climbing Raincoats",
            "price": 39.99,
            "description": "Lightweight raincoat.",
            "category": "women's clothing",
            "image": "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_.png",
            "rating": { "rate": 3.8, "count": 679 }
        },
        {
            "id": 18,
            "title": "Women's T-Shirt",
            "price": 9.85,
            "description": "Comfortable shirt.",
            "category": "women's clothing",
            "image": "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png",
            "rating": { "rate": 4.7, "count": 130 }
        },
        {
            "id": 19,
            "title": "Sport T-Shirt",
            "price": 7.95,
            "description": "Sport wear.",
            "category": "women's clothing",
            "image": "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_t.png",
            "rating": { "rate": 4.5, "count": 146 }
        },
        {
            "id": 20,
            "title": "Casual T-Shirt",
            "price": 12.99,
            "description": "Casual wear.",
            "category": "women's clothing",
            "image": "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png",
            "rating": { "rate": 3.6, "count": 145 }
        }
    ]


const productsDiv = document.querySelector('.products');

for (let i = 0; i < products.length; i++) {
    const card = document.createElement('div');
    card.classList.add('card');

    const img = document.createElement('img');
    img.src = products[i].image;

    const title = document.createElement('h3');
    title.textContent = products[i].title;

    const price = document.createElement('p');
    price.textContent = products[i].price;

    const category = document.createElement('p');
    category.textContent = products[i].category;

    card.append(img, title, price);
    card.appendChild(category);

    productsDiv.appendChild(card);
}