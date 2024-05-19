const toggleMenu = () => {
    const element = document.getElementById('menu')
    if (element.style.display === "none") {
        element.style.display = "block";
        element.style.color = "#ffffff";
    }
    else {
        element.style.display = "none";
    }
}

document.querySelectorAll('.question .button-circle').forEach(button => {
    const answer = button.closest('.title').nextElementSibling;
    button.addEventListener('click', () => {
        answer.classList.toggle('hide');
        button.classList.toggle('active');
        button.querySelector('i').classList.toggle('fa-chevron-down');
        button.querySelector('i').classList.toggle('fa-chevron-up');
    });
});

document.getElementById('theme-toggle-switch').addEventListener('change', function(event){
    if(event.target.checked) {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
    }
});




            function handleSubmit(e) {
            e.preventDefault()
            console.clear()

            for(let element of e.target) {

                if (element.required) {

                    switch(element.type) {
                        case "text":
                            validateName(element)
                            break
                        case "email":
                            validateEmail(element)
                            break
                    }

                }
            }
        }

        function validateName(element) {
            if (element.value.length === 0)
                console.log('du måste ange ett namn')
            else if (element.value.length < 2)
                console.log('du måste ange ett giltigt namn')
        }

        function validateEmail(element) {
            if (element.value.length === 0)
                console.log('du måste ange en e-postadress')
            else if (element.value.length < 3)
                console.log('du måste ange en giltigt e-postadress')
        }


   
  


    
    