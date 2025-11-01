// categories items
function categories(){
let categoriesUrl = 'https://openapi.programming-hero.com/api/categories';
fetch(categoriesUrl)
.then(res => res.json())
.then(data => displayCategories(data.categories))
}
// {
// "id": 1,
// "category_name": "Fruit Tree",
// "small_description": "Trees that bear edible fruits like mango, guava, and jackfruit."
// },

function displayCategories(value){
    let categoriesList = document.getElementById('categoriesList')
    value.forEach(categoriesItems => {
        let categoriesLi = document.createElement('li');
        categoriesLi.innerHTML = `
          <p class="block py-2 rounded-sm hover:text-white hover:bg-green-700 transition-colors px-5 cursor-pointer btn bg-transparent text-left" onclick="findItems('${categoriesItems.category_name}')">${categoriesItems.category_name}</p>
        `
        categoriesList.appendChild(categoriesLi);
    })
}
function findItems(data){
  
}

function plantsCard(){
    fetch('https://openapi.programming-hero.com/api/plants')
    .then(res => res.json())
    .then(data => displayPlantsCard(data.plants))
}
function displayPlantsCard(value){
    let plantsCardSection = document.getElementById('plants-card');
    value.forEach(plantCartsInfo => {
        plantsCardSection.innerHTML += `
        
<div class="card  w-full xl:w-[46%] 2xl:w-[30%] bg-white shadow-sm">
  <figure class="p-5">
    <img class="rounded-lg max-h-[275px] max-w-[350px]"
      src= ${plantCartsInfo.image}
      alt="Shoes" />
  </figure>
  <div class="card-body pt-0">
    <h2 class="card-title">${plantCartsInfo.name}</h2>
    <p>${plantCartsInfo.description}</p>
    <div class="flex justify-between items-center">
      <span class="bg-green-200 text-green-600 py-1 px-3 font-semibold rounded-full">Fruit Tree</span>
      <span class="font-bold text-[18px]"><span class="font-extrabold">৳</span>500</span>
    </div>
    <div class="card-actions w-full">
      <button class="btn w-full rounded-full mt-2 bg-green-700 text-white">Add Now</button>
    </div>
  </div>
</div>
        `
    })
}
plantsCard()
categories()