(async function getApi() {
    var element = await fetch("https://jsonplaceholder.typicode.com/photos");
    var data = await element.json();
    var myText = "";
    for (var i = 0; i < data.length; i++) {
        var elements = `
                <div class="col-md-4 mb-4 text-center">
                  <img src="${data[i].url}" class='img-fluid'>
                  <h2>${data[i].title}</h2>
                  <h5>${data[i].id}</h5>

                    </div>
            `;
        myText = myText + elements;
    }
    document.querySelector(".test").innerHTML = myText;


})();