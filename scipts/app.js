
let cardArray = []
let totalPrice = 0

const randomDataLoad = () => {
    const url = ' https://taxi-kitchen-api.vercel.app/api/v1/foods/random'
    fetch(url)
    .then(res => res.json()
    .then(data => displayFoods(data.foods))
)
}

const spinner = (status) => {
    const spinnerDiv = document.getElementById('spinner-container')
    const foodDiv = document.getElementById('food-container')
    if(status){
        spinnerDiv.classList.add('hidden')
        foodDiv.classList.remove('hidden')
    }
    else{
        spinnerDiv.classList.remove('hidden')
        foodDiv.classList.add('hidden')
    }
}


const loadCategory = () => {
    const url = ' https://taxi-kitchen-api.vercel.app/api/v1/categories'
    fetch(url)
    .then(res => res.json())
    .then(data => displayCetagory(data.categories))
}

const displayCetagory = (cetagory) => {
    // console.log(cetagory)
    const categoContainer = document.getElementById('category-container');
    categoContainer.innerHTML = ''
    cetagory.forEach(cat => {
        const cetagoryCard = document.createElement('div')
        cetagoryCard.innerHTML = `
        <button id="cat-btn-${cat.id}" onclick="loadFoods(${cat.id})" class="btn btn-block shadow btn-category">
            <img
              src="${cat.categoryImg}"
              alt=""
              class="w-10"
            />${cat.categoryName}
        </button>
        `
        categoContainer.append(cetagoryCard)
    })
}

const loadFoods = (id) => {
    spinner(false)
    const url = ` https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`
    const currentBtn = document.getElementById(`cat-btn-${id}`)
    const catBtn = document.querySelectorAll('.btn-category')
    catBtn.forEach(btn => {
        btn.classList.remove("active")
    })
    console.log(currentBtn)
    currentBtn.classList.add("active")
    fetch(url)
    .then(res => res.json())
    .then(data => displayFoods(data.foods)) 
}

const displayFoods = (foods) => {
    const foodContainer = document.getElementById('food-container')
    foodContainer.innerHTML = ""

    foods.forEach(food => {
        // console.log(food)
        const foodDiv = document.createElement('div');
        foodDiv.innerHTML = `
         <div onclick="loadFoodDetails(${food.id})" class="p-5 bg-white flex gap-3 shadow rounded-xl mb-4">
            <div class="img flex-1">
              <img
                src="${food.foodImg}"
                alt=""
                class="w-[160px] rounded-xl h-[160px] object-cover food-img"
              />
            </div>
            <div class="flex-2">
              <h1 class="text-xl font-bold food-title">
               ${food.title}
              </h1>

              <div class="badge badge-warning">${food.category}</div>

              <div class="divider divider-end">
                <h2 class="text-yellow-600 font-semibold">
                  $ <span class="price food-price"> ${food.price} </span> BDT
                </h2>
              </div>

              <button onclick="addToCart(this,event)" class="btn btn-warning ">
                <i class="fa-solid fa-square-plus"></i>
                Add This Item
              </button>
            </div>
          </div>
        `
        foodContainer.append(foodDiv)
    })
    spinner(true)
}

const loadFoodDetails = (id) => {
    const url = ` https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`
    fetch(url)
    .then(res => res.json())
    .then(data => displayDetails(data.details))
}

const displayDetails = (details) => {
    console.log(details)
    const detailsContainer = document.getElementById('details-Container')
    detailsContainer.innerHTML = `
     <div class="">
          <h2 class="text-2xl my-3 text-gray-800 p-3 rounded-md border-b-2 font-bold border-gray-800"> ${details.title} </h2>
          <div> 
          <img src="${details.foodImg}" alt="">
          </div>

            <div class="flex flex-row justify-between my-4"> 
             <button class="btn btn-primary">${details.area}</button>
              <button class="btn btn-neutral"><a target="_blank" href="${details.video} "> Watch Video </a></button>
          </div>
    </div>
    `
    document.getElementById('my_modal_5').showModal()
}


loadCategory()
randomDataLoad()

/* document.getElementById('food-container').addEventListener('click',(e) => {
    console.log(e.target)
}) */

const addToCart = (btn,event) => {
    event.stopPropagation()
    const card = btn.parentNode.parentNode
    const foodTitle = card.querySelector('.food-title').innerText 
    const foodImg = card.querySelector('.food-img').src 
    const foodPrice = card.querySelector('.food-price').innerText
    const foodPriceNum = Number(foodPrice)
  
    const selectedItem = {
        foodTitle : foodTitle,
        foodImage : foodImg,
        foodPrice : foodPriceNum
    }
    totalPrice = totalPrice + foodPriceNum
    cardArray.push(selectedItem)
    displayCart(cardArray)
    displayTotal(totalPrice)
}

const displayTotal = (price) => {
    document.getElementById('cart-total').innerHTML = price;
}


const displayCart = (cart) => {
    const cartContainer = document.getElementById('cart-container')
    cartContainer.innerHTML = ''
    for(let item of cart){
        console.log(item)
        const newItem = document.createElement('div')
        newItem.innerHTML = `
        <div class="" id="cart-container">
          <!-- sample cart  -->

          <div class="p-1 bg-white flex gap-3 shadow rounded-xl relative">
            <div class="img">
              <img
                src="${item.foodImage}"
                alt=""
                class="w-[50px] rounded-xl h-[50px] object-cover food-image"
              />
            </div>
            <div class="flex-1">
              <h1 class="text-xs font-bold food-title">
                ${item.foodTitle}
              </h1>

              <div class="">
                <h2 class="text-yellow-600 font-semibold">
                  $ <span class="price food-price">${item.foodPrice}</span> BDT
                </h2>
              </div>
            </div>
            <div onclick="removeCard(this)"
              class="w-6 h-6 flex justify-center items-center bg-red-600 rounded-full absolute -top-1 -right-1 text-white"
            >
              <i class="fa-solid fa-xmark"></i>
            </div>
          </div>
        </div>
        `
        cartContainer.append(newItem)
    }
}

const removeCard = (btn) => {
    const item = btn.parentNode;
    const foodTitle = item.querySelector('.food-title').innerText
    const foodPrice = Number(item.querySelector('.food-price').innerText)
    cardArray = cardArray.filter(item => item.foodTitle != foodTitle)
    totalPrice = 0;
    cardArray.forEach(item => totalPrice+= item.foodPrice)
    displayCart(cardArray)
    displayTotal(totalPrice)
}