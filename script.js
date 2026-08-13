let quizzes = JSON.parse(localStorage.getItem("quizzes")) || [];

let currentQuiz = null;
let currentQuestion = 0;
let score = 0;




function hideAll(){

    document.querySelectorAll(".page").forEach(page=>{
        page.classList.add("hidden");
    });

}




function showHome(){

    hideAll();
    document.getElementById("home").classList.remove("hidden");

}


function showCreate(){

    hideAll();
    document.getElementById("create").classList.remove("hidden");

}


function showLogin(){

    hideAll();
    document.getElementById("login").classList.remove("hidden");

}


function showQuizzes(){

    hideAll();

    document.getElementById("list").classList.remove("hidden");

    displayQuizzes();

}





function register(){

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;


    if(user=="" || pass==""){
        alert("Fill all details");
        return;
    }


    localStorage.setItem("user",JSON.stringify({
        username:user,
        password:pass
    }));


    alert("Registration Successful");

}




function login(){

    let data = JSON.parse(localStorage.getItem("user"));


    let user=document.getElementById("username").value;
    let pass=document.getElementById("password").value;


    if(data && data.username==user && data.password==pass){

        alert("Login Successful");

    }

    else{

        alert("Invalid Login");

    }

}






function addQuestion(){

    let box=document.getElementById("questionBox");


    let div=document.createElement("div");


    div.innerHTML=`

    <hr>

    <input class="question" placeholder="Question">

    <input class="option" placeholder="Option A">

    <input class="option" placeholder="Option B">

    <input class="option" placeholder="Option C">

    <input class="option" placeholder="Option D">


    <select class="answer">

    <option>A</option>
    <option>B</option>
    <option>C</option>
    <option>D</option>

    </select>

    `;


    box.appendChild(div);

}






function saveQuiz(){


    let title=document.getElementById("quizTitle").value;


    let questions=[];


    let questionBlocks=document.querySelectorAll("#questionBox > div");


    let firstQuestion={
        question:
        document.querySelector(".question").value,

        options:[
            document.querySelectorAll(".option")[0].value,
            document.querySelectorAll(".option")[1].value,
            document.querySelectorAll(".option")[2].value,
            document.querySelectorAll(".option")[3].value
        ],

        answer:
        document.querySelector(".answer").value
    };


    questions.push(firstQuestion);



    for(let i=0;i<questionBlocks.length;i++){


        let q=questionBlocks[i];


        let inputs=q.querySelectorAll("input");


        questions.push({

            question:inputs[0].value,

            options:[
                inputs[1].value,
                inputs[2].value,
                inputs[3].value,
                inputs[4].value
            ],

            answer:q.querySelector("select").value

        });


    }



    quizzes.push({

        title:title,
        questions:questions

    });



    localStorage.setItem(
        "quizzes",
        JSON.stringify(quizzes)
    );


    alert("Quiz Created Successfully");


    showQuizzes();


}






function displayQuizzes(){


    let list=document.getElementById("quizList");

    list.innerHTML="";


    quizzes.forEach((quiz,index)=>{


        let card=document.createElement("div");


        card.className="quizCard";


        card.innerHTML=`

        <h3>${quiz.title}</h3>

        <p>${quiz.questions.length} Questions</p>

        <button onclick="startQuiz(${index})">
        Take Quiz
        </button>

        `;


        list.appendChild(card);


    });


}







function startQuiz(index){


    currentQuiz=quizzes[index];

    currentQuestion=0;

    score=0;


    hideAll();


    document.getElementById("take")
    .classList.remove("hidden");


    document.getElementById("takeTitle")
    .innerHTML=currentQuiz.title;


    loadQuestion();


}






function loadQuestion(){


    let q=currentQuiz.questions[currentQuestion];


    let display=document.getElementById("questionDisplay");


    display.innerHTML=`

    <h3>
    ${currentQuestion+1}. ${q.question}
    </h3>


    ${q.options.map((opt,i)=>`

    <label>

    <input type="radio" 
    name="answer"
    value="${String.fromCharCode(65+i)}">

    ${String.fromCharCode(65+i)}.
    ${opt}

    </label><br>


    `).join("")}


    `;


}






function nextQuestion(){


    let selected=
    document.querySelector(
        "input[name='answer']:checked"
    );


    if(!selected){

        alert("Select an answer");

        return;

    }



    if(selected.value ==
       currentQuiz.questions[currentQuestion].answer){

        score++;

    }



    currentQuestion++;



    if(currentQuestion < currentQuiz.questions.length){

        loadQuestion();

    }

    else{

        showResult();

    }


}







function showResult(){


    hideAll();


    document.getElementById("result")
    .classList.remove("hidden");



    document.getElementById("score")
    .innerHTML=

    `Your Score : ${score}/${currentQuiz.questions.length}`;



    let ans=document.getElementById("answers");


    ans.innerHTML="<h3>Correct Answers:</h3>";


    currentQuiz.questions.forEach(q=>{

        ans.innerHTML +=`

        <p>
        ${q.question}
        <br>
        Correct Answer : ${q.answer}
        </p>

        `;

    });


}