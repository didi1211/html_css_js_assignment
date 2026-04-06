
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


document.getElementById('theme-toggle-switch').addEventListener('change', function(event){
    if(event.target.checked) {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
    }
});


const handleSubmitSubscription = async (e) => {
    e.preventDefault();
    console.clear();

    if (!validateEmail(document.getElementById('subscribe-email'))) {
        console.warn('Formuläret har fel. Korrigera felen innan du skickar.');
        return;
    }

    const email = document.getElementById('subscribe-email').value;
    const subscription = { email };

    console.log('Skickar prenumerationsdata:', JSON.stringify(subscription));

    try {
        const response = await fetch('https://localhost:7161/api/NewsletterSubscription', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(subscription)
        });

        response.ok ? console.log('Du har prenumererat!!.') : console.warn('Prenumerationen misslyckades.');
    } catch (error) {
        console.error('Fel:', error.message || 'Okänt fel');
    }
};

const validateForm = (form) => {
    let isValid = true;
    for (let element of form) {
        if (element.required && element.type === "email") {
            isValid = validateEmail(element) && isValid;
        }
    }
    return isValid;
};
const validateEmail = (element) => element.value.length > 4 || (console.log('Du måste ange en giltig e-postadress'), false);


document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('subscriptionFormContact')?.addEventListener('submit', handleSubmitSubscription);
});

   
  //
  //web api del
  /* jrijwi 

  const handleSubmit = (e) => {
    e.preventDefault()

    if (e.target['confirmPassword'].value === e.target['password'].value) {

        const user = {
            firstName : e.target['firstName'].value,
            lastName : e.target['lastName'].value,
            streetName : e.target['streetName'].value,
            postalCode : e.target['postalCode'].value,
            city : e.target['city'].value,
            email : e.target['email'].value,
            password : e.target['password'].value,
            phoneNumber : e.target['phoneNumber'].value,
        }

        

        fetch('https://localhost:7019//api/users', {
            method: 'post',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(user)   
        })

        .then(res => {
            if (res.status === 201)
                console.log('user was created successfully.')

            if (res.status === 409)
                console.log('user with the same email address already exists.')

            if (res.status === 400)
                console.log('Incorrect form data was submitted.')
        })
    }
}
*/