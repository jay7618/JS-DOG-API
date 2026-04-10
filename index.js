let getDogData = async () => {
    let response = await fetch('https://dog.ceo/api/breeds/list/all');
    let data = await response.json();
    return data.message;
}

let showDogImg = async (breed) => {
    console.log(breed);
    // Use backticks for template literals
    let response = await fetch(`https://dog.ceo/api/breed/${breed}/images`);
    let data = await response.json();
    let imgSection = document.querySelector(".img-section");
    imgSection.innerHTML = ""; 
    // let printImg = () => {
        data.message.forEach(imgUrl => {
            console.log(imgUrl);
            imgSection.innerHTML += `
                <div class="dog-card-outer col-xl-3 col-md-6 col-lg-4 col-12">
                    <div class="card"">
                        <img src="${imgUrl}" class="card-img-top" alt="...">
                    </div>
                </div>
            `
        })
    // }
    
    // console.log(breed);
    // console.log(data.message);
    // return data.message;       
}  




let displayData = async () => {
    let data = await getDogData();
    let dogList = document.querySelector(".dog-list");
    let str = "";

    for (let key in data) {
        if (data[key].length > 0) {
            str += `<li class="d-block btn my-2 list-unstyled" 
            onclick="showDogImg('${key}')">${key}
            <ul style="display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;">`;
            data[key].forEach(subBreed => {
                str += `<li class="d-block btn my-1 list-unstyled">${subBreed}</li>`;
            });
            str += `</ul>
                    </li>`;
        } else {
            str += `<li class="d-block btn my-2 list-unstyled" onclick="showDogImg('${key}')">${key}</li>`;
        }
    }

    dogList.innerHTML = str;
};


displayData();

