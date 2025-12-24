const data = {
  uk: {
    theme: "theme-uk",
    welcome: "Welcome",
    tagline: "Fast, fresh, and familiar.",
    hero: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e7/54/54/variety-of-pepe-s-products.jpg?w=900&h=-1&s=1",
    menu: [
      {
        name: "Beef Burger",
        description: "Juicy grilled beef patty with lettuce and cheese.",
        price: "£4.99",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw7AoOufwdCsG3uwQNfEn4s2xYZZJHqRIbUA&s"
      },
      {
        name: "French Fries",
        description: "Crispy golden fries with a light salt seasoning.",
        price: "£2.49",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKX7mzEMcEozXmLRR9PqGoqVvUtyEuBtmdpg&s"
      }
    ]
  },

  india: {
    theme: "theme-india",
    welcome: "स्वागत है",
    tagline: "स्थानीय स्वाद के साथ तेज़ सेवा।",
    hero: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e7/54/54/variety-of-pepe-s-products.jpg?w=900&h=-1&s=1",
    menu: [
      {
        name: "Paneer Burger",
        description: "Spiced paneer patty with fresh vegetables.",
        price: "₹149",
        img: "https://mcdonaldsblog.in/wp-content/uploads/2016/06/mcspicy-paneer-1-1.jpg"
      },
      {
        name: "Masala Fries",
        description: "Crispy fries tossed in Indian masala spices.",
        price: "₹99",
        img: "https://mymorningmocha.com/wp-content/uploads/2024/03/masala-chips-recipe.jpg"
      }
    ]
  },

  china: {
    theme: "theme-china",
    welcome: "欢迎",
    tagline: "快速、美味、本地化。",
    hero: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/e7/54/54/variety-of-pepe-s-products.jpg?w=900&h=-1&s=1",
    menu: [
      {
        name: "Chicken Rice Bowl",
        description: "Steamed rice with savoury chicken and sauce.",
        price: "¥28",
        img: "https://thescranline.com/wp-content/uploads/2023/12/EASY-ASIAN-CHICKEN-RICE-BOWLS-Side-By-Sides.jpg"
      },
      {
        name: "Green Tea",
        description: "Traditional hot green tea served fresh.",
        price: "¥10",
        img: "https://cdn.consumerlab.com/images/answers/4366_image.jpg"
      }
    ]
  }
};


function switchCountry() {
  const country = document.getElementById("countrySelect").value;
  const c = data[country];

  document.body.id = c.theme;
  document.getElementById("welcome").innerText = c.welcome;
  document.getElementById("tagline").innerText = c.tagline;

  const heroImg = document.getElementById("hero-image");
  if (heroImg) {
    heroImg.src = c.hero;
  }

  const container = document.getElementById("menuCards");
container.innerHTML = "";

c.menu.forEach(item => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${item.img}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p class="description">${item.description}</p>
    <p class="price">${item.price}</p>
  `;

  container.appendChild(card);
  });
}

function showPage(page) {
  document.querySelectorAll(".page").forEach(p =>
    p.classList.add("hidden")
  );

  if (page === "home") document.getElementById("home").classList.remove("hidden");
  if (page === "menu") document.getElementById("menuPage").classList.remove("hidden");
  if (page === "about") document.getElementById("about").classList.remove("hidden");
   if (page === "contact") document.getElementById("contact").classList.remove("hidden");
} 

switchCountry();
showPage("home");
