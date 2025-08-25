const places = [
    {id:1, place:'Dhaka', cost:300},
    {id:2, place:'Sajek', cost:500},
    {id:3, place:'Rangamati', cost:400},
    {id:4, place:'Coxs Bazar', cost:450},
]
const card_container = document.getElementById('card-container');

places.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('card');
    div.innerHTML = `
    <h1 id="name-${item.id}">${item.place}</h1>
    <h3 id="cost-${item.id}">${item.cost}</h3>
    <button id="btn-${item.id}">Add To Cart </button>
    `
   
    card_container.appendChild(div);
     document.getElementById(`btn-${item.id}`).addEventListener('click', () => {
        const name = document.getElementById(`name-${item.id}`).innerText;
        const cost = parseInt(document.getElementById(`cost-${item.id}`).innerText);
        const total_balance = parseInt(document.getElementById('total-balance').innerText);
        const total = parseInt(document.getElementById('total').innerText);
        const grand_total = parseInt(document.getElementById('grand-total').innerText);
        const div = document.createElement('div');
        div.classList.add('name');
        if(total_balance < cost){
            alert("You don't have enough money");
            return;
        }else{
            document.getElementById('total-balance').innerText = total_balance - cost;
            document.getElementById('total').innerText = total + cost;
            document.getElementById('grand-total').innerText = grand_total + cost;
            const showDetails = document.getElementById('show');
            const placeName = document.createElement('p');
            placeName.innerText = name;
            const price = document.createElement('p');
            price.innerText = cost;
            div.appendChild(placeName);
            div.appendChild(price);
            showDetails.appendChild(div);
            
             
            
        }
    })
})
const buttons = document.getElementsByClassName('btn');

for(const btn of buttons){
    btn.addEventListener('click', (e) => {
        const total = parseInt(document.getElementById('total').innerText);
        const actualBtn = e.target.innerText.split(' ')[0];
        if(total === 0){
            return;
        }
        if(actualBtn === 'Buss'){
            document.getElementById('grand-total').innerText = total + 100;
        }
        else if(actualBtn === 'Train'){
            document.getElementById('grand-total').innerText = total - 200;
        }
        else{
             document.getElementById('grand-total').innerText = total + 500;
        }
    })
}