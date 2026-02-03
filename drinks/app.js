const contentData = document.getElementById("contentData");
const btnBuscar = document.getElementById("btnBuscar");
const inputBuscar = document.getElementById("inputBuscar");
const formBuscar = document.getElementById("formBuscar");

const obtenerDatos = async()=>{
    const valor = inputBuscar.value;

    const response = await fetch (`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${valor}`)
    console.log(response);
    const data = await response.json();
    console.log(data.drinks);

    contentData.innerHTML = "<h2>Datos Obtenidos</h2>";

    data.drinks.forEach(element =>{
        const divX = document.createElement("div");
        divX.classList.add("col-md-4");
        divX.innerHTML = `<div class="card" style="width: 18rem;">
                         <img src="${element.strDrinkThumb}" class="card-img-top" alt="${element.strDrink}">
                          <div class="card-body">
                        <h5 class="card-title">${element.strDrink}</h5>
                        <p class="card-text">${element.strInstructions}</p>
                        <a href="#" class="btn btn-primary">Go somewhere</a>
                       </div>
                      </div>`;

                    contentData.appendChild(divX);
    })

}

btnBuscar.addEventListener("click", obtenerDatos)