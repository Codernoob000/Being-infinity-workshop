const user=[
    {
        "name":"John Doe",
        "image":"john.png",
        "gender":"Male",
    },
    {
        "name":"Jane Smith",
        "image":"jane.png",
        "gender":"Female",
    },
    {
        "name":"Gojo Satoru",
        "image":"gojo.jpg",
        "gender":"Male",
    }
]

var curid=0;

function toggleUser(){
    if(curid == 0){
        curid = 1;
    } else if(curid == 1){
        curid = 2;
    } else if(curid == 2){
        curid = 0;
    }
    const userName = document.getElementById("user-name");
    const userImage = document.getElementById("user-image");
    const userGender = document.getElementById("user-gender");

    userName.innerText = user[curid].name;
    userImage.src = user[curid].image;
    userGender.innerText = user[curid].gender;
}

function randomUser(){
    fetch('https://randomuser.me/api/')
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        const userName = document.getElementById("user-name");
        userName.innerText = data.results[0].name.first + " " + data.results[0].name.last;
        const userImage = document.getElementById("user-image");
        userImage.src = data.results[0].picture.medium;
        const userGender = document.getElementById("user-gender");
        userGender.innerText = data.results[0].gender;
    });
}