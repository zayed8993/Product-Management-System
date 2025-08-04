
let title =    document.getElementById('title');
let price =    document.getElementById('price');
let taxes =    document.getElementById('taxes');
let ads   =    document.getElementById('ads');
let discount = document.getElementById('discount');
let total =    document.getElementById('total');
let count =    document.getElementById('count');
let category = document.getElementById('category');
let submit =   document.getElementById('submit');

// button have two mood one create two update 
let mood = 'create';
let themeMood = 'dark'; // default

// global variable
let tmp;

// get total
function getTotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    }else{
        total.innerHTML = '';
        total.style.background = '#a00d02'
    }
}

// add/create products & save localStorage
let dataProducts;
if (localStorage.product != null) {
    dataProducts = JSON.parse(localStorage.product)
}else{
    dataProducts = [];
}
submit.onclick = function() {
    let newProduct = {
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value.toLowerCase(),
    }

    // Remove previous warnings first
    title.classList.remove('input-warning');
    price.classList.remove('input-warning');
    category.classList.remove('input-warning');

    // clean data 
    // to check if there data or not 
    if (   title.value != '' 
        && price.value != '' 
        && category.value != ''
        && newProduct.count <= 100
    ) {
        if (mood === 'create') {
        // count....
        // check if the number greater than 1 not check if there data or not
        if (newProduct.count > 1) {
            for (let i = 0; i < newProduct.count; i++) {
                dataProducts.push(newProduct);
            }
        }else{
            dataProducts.push(newProduct);
        }
        }
        // if the finish update save change and return create mood
        else{
            dataProducts[  tmp  ] = newProduct;
            // after update operation return the create mood
            mood = 'create';
            submit.innerHTML = 'Create';
            count.style.display = 'block';
        } 

        //call function should run after click the button (create button).
        // call if the condition is true
        clearData();

    } else {
    // Add red border if any field is missing
    if (title.value    === '') title.classList.add('input-warning');
    if (price.value    === '') price.classList.add('input-warning');
    if (category.value === '') category.classList.add('input-warning');

}
    // save localStorage
    localStorage.setItem('product' ,  JSON.stringify(dataProducts));

    //call function should run after click the button (create button).
    showData();
}

// Remove red border immediately once the user starts typing into it.
function removeWarningOnInput(input) {
    input.addEventListener("input", function () {
        if (input.value.trim() !== "") {
        input.classList.remove("input-warning");
        }
    });
}

removeWarningOnInput(title);
removeWarningOnInput(price);
removeWarningOnInput(category);

// clear inputs
function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}


// read  / show data on screen
function showData() {
    let table = '';
    for (let i = 0; i < dataProducts.length; i++) {
        table += `
        <tr>
                <td>${i+1}</td>
                <td>${dataProducts[i].title}</td>
                <td>${dataProducts[i].price}</td>
                <td>${dataProducts[i].taxes}</td>
                <td>${dataProducts[i].ads}</td>
                <td>${dataProducts[i].discount}</td>
                <td>${dataProducts[i].total}</td>
                <td>${dataProducts[i].category}</td>
                <td><button onclick="updateData(  ${i}  )" id="update">update</button></td>
                <td><button onclick="deleteData(  ${i}  )" id="delete">delete</button></td>
        </tr>
        `

        // to run the total function
        getTotal();
    }


    document.getElementById('tbody').innerHTML = table;

    // button shoes if there data 
    let btnDelete = document.getElementById('deleteAll')
    if (dataProducts.length > 0) {
        btnDelete.innerHTML = `
            <button onclick="deleteAll()">delete All (${dataProducts.length})</button>
        `
    }else{
        btnDelete.innerHTML = '';
    }
}

showData();


// update
function updateData(index) {
    title.value = dataProducts[index].title;
    price.value = dataProducts[index].price;
    taxes.value = dataProducts[index].taxes;
    ads.value = dataProducts[index].ads;
    discount.value = dataProducts[index].discount;
    // to get total function
    getTotal();

    // to cancel input count
    count.style.display = 'none';

    category.value = dataProducts[index].category;

    submit.innerHTML = 'Update';
    mood = 'update';
    tmp = index;

    scroll({
        top: 0,
        behavior: 'smooth'
    })


    
    
}


// delete

// delete a specific data
function deleteData(index) {
    console.log(index);
    // here delete but from array
    dataProducts.splice(index, 1);
    // delete from localstorage and array and screen
    localStorage.product = JSON.stringify(dataProducts);
    // load the data without refresh the page
    showData();
}

// delete all data
function deleteAll() {
    // delete all from localStorage
    localStorage.clear();
    // delete from zero to end
    dataProducts.splice(0);
    // to show what change
    showData();
}


// search 
// search from title this default
let searchMood = 'title';
function getSearchMood(id) {
    let search = document.getElementById('search');

    if (id == "searchTitle") {
        searchMood = 'Title';
    }else{
        searchMood = 'Category';
    }

    // to clean the code 
    search.placeholder = 'Search By ' + searchMood;

    search.focus();

    // to clean the inputs and results
    search.value = '';
    showData();
}

function searchData(value) {

    let table = '';

    for (let i = 0; i < dataProducts.length; i++) {
    // search by title
        if (searchMood == 'Title') {
            
                // use include methods because we search for strings
                if (dataProducts[i].title.includes(value.toLowerCase())) {
                    table += `
                        <tr>
                                <td>${i}</td>
                                <td>${dataProducts[i].title}</td>
                                <td>${dataProducts[i].price}</td>
                                <td>${dataProducts[i].taxes}</td>
                                <td>${dataProducts[i].ads}</td>
                                <td>${dataProducts[i].discount}</td>
                                <td>${dataProducts[i].total}</td>
                                <td>${dataProducts[i].category}</td>
                                <td><button onclick="updateData(  ${i}  )" id="update">update</button></td>
                                <td><button onclick="deleteData(  ${i}  )" id="delete">delete</button></td>
                        </tr>
                        `
                    
                }
            
        }

        // search by category
        else{
                
                // use include methods because we search for strings
                if (dataProducts[i].category.includes(value.toLowerCase())) {
                    table += `
                        <tr>
                                <td>${i}</td>
                                <td>${dataProducts[i].title}</td>
                                <td>${dataProducts[i].price}</td>
                                <td>${dataProducts[i].taxes}</td>
                                <td>${dataProducts[i].ads}</td>
                                <td>${dataProducts[i].discount}</td>
                                <td>${dataProducts[i].total}</td>
                                <td>${dataProducts[i].category}</td>
                                <td><button onclick="updateData(  ${i}  )" id="update">update</button></td>
                                <td><button onclick="deleteData(  ${i}  )" id="delete">delete</button></td>
                        </tr>
                        `
                    
                }
        }
    }
    
    //  to add the search on the tbody in html
    document.getElementById('tbody').innerHTML = table;
}


// dark/light mood

let modeBtn = document.getElementById('modeToggle');

// Check saved mode
let currentMode = localStorage.getItem('mode');
if (currentMode === 'light') {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
    modeBtn.textContent = '🌙';
}
// Toggle mode
modeBtn.onclick = function () {
    if (document.body.classList.contains('dark-mode')) {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        modeBtn.textContent = '🌙';
        localStorage.setItem('mode', 'light');
    } else {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        modeBtn.textContent = '☀️';
        localStorage.setItem('mode', 'dark');
    }
};
