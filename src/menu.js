
 const menu_btn= document.querySelector("#menu-btn");
const content = document.querySelector("#content")

const menu = [
    {
        name: 'Doro Wot',
        price: 350,
        ingredients: 'Chicken, berbere, onions, garlic, ginger, niter kibbeh, boiled eggs'
    },
    {
        name: 'Beyaynetu',
        price: 250,
        ingredients: 'Misir wot, shiro, gomen, kik alicha, salad, injera'
    },
    {
        name: 'Shiro Wot',
        price: 180,
        ingredients: 'Shiro powder, onions, garlic, berbere, oil, water'
    },
    {
        name: 'Tibs',
        price: 400,
        ingredients: 'Beef, onions, tomatoes, green peppers, garlic, rosemary, oil'
    },
    {
        name: 'Kitfo',
        price: 450,
        ingredients: 'Minced beef, mitmita, niter kibbeh, kocho, ayib'
    }
];

menu_btn.addEventListener("click",()=>{
    content.innerHTML = ''
menu.forEach(item=>{
    const menuContainer = document.createElement("div");
    const itemPrice = document.createElement("div");
    const itemIngredients = document.createElement("div");
    const itemName = document.createElement("h2")

    itemPrice.textContent = item.price+" ETB";
    itemIngredients.textContent=item.ingredients;
    itemName.textContent = item.name;

    menuContainer.appendChild(itemName)
    menuContainer.appendChild(itemPrice);
    menuContainer.appendChild(itemIngredients)
    

    content.appendChild(menuContainer)
   
    

    
})


})