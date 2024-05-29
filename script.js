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


const accordion = document.getElementsByClassName('accordion-group')
const buttons = accordion[0].querySelectorAll('button')

for (let button of buttons) {
    if (button.dataset.toggle === 'collapse') {  
        button.addEventListener('click', () => {
            button.parentNode.children[1].classList.toggle('fa-chevron-down')
            button.parentNode.children[1].classList.toggle('fa-chevron-up')     
            button.parentNode.children[1].classList.toggle('active')        

            let target = button.dataset.toggleTarget        
            document.getElementById(target).classList.toggle('d-none')
        })
    }
}




const toggle = () => {
    
}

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
                        case "date":
                            validateDate(element);
                             break;
                        case "time":
                            validateTime(element);
                             break;
                         case "select-one": 
                            validateSelect(element);
                            break;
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
        function validateDate(element) {
            
            if (element.value === "") {
                console.log('du måste ange ett datum');
            }
               
        }
        
        function validateTime(element) {
            if (element.value === "") {
                console.log('du måste ange en tid');
            }
        }
        
        function validateSelect(element) {
            if (element.value === "")
                console.log('du måste välja ett alternativ');
        }


   







    
    