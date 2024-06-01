
document.getElementById('theme-toggle-switch').addEventListener('change', function(event){
    if(event.target.checked) {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
    }
});

const handleSubmitAppointment = async (e) => {
    e.preventDefault();
    console.clear();

    if (!validateForm(e.target)) {
        console.warn('Formuläret har fel. Korrigera felen innan du skickar.');
        return;
    }

    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        specialist: document.getElementById('specialist').value,
        dateTime: document.getElementById('dateTime').value
    };

    console.log('Skickar bokningsdata:', JSON.stringify(data));

    try {
        const response = await fetch('https://localhost:7161/api/Appointment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        response.ok ? console.log('Bokningen lyckades.') : console.warn('Bokningen misslyckades.');
    } catch (error) {
        console.error('Fel:', error.message || 'Okänt fel');
    }
};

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

        response.ok ? console.log('Prenumerationen lyckades.') : console.warn('Prenumerationen misslyckades.');
    } catch (error) {
        console.error('Fel:', error.message || 'Okänt fel');
    }
};

const validateForm = (form) => {
    let isValid = true;
    for (let element of form) {
        if (element.required) {
            switch (element.type) {
                case "text":
                    isValid = validateName(element) && isValid;
                    break;
                case "email":
                    isValid = validateEmail(element) && isValid;
                    break;
                case "select-one":
                    isValid = validateSelect(element) && isValid;
                    break;
                case "datetime-local":
                    isValid = validateDateTime(element) && isValid;
                    break;
            }
        }
    }
    return isValid;
};

const validateName = (element) => element.value.length >= 2 || (console.log('Du måste ange ett giltigt namn'), false);
const validateEmail = (element) => element.value.length > 4 || (console.log('Du måste ange en giltig e-postadress'), false);
const validateSelect = (element) => element.value !== "" || (console.log('Du måste välja ett alternativ'), false);
const validateDateTime = (element) => element.value !== "" || (console.log('Du måste ange ett datum och tid'), false);

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('appointmentForm')?.addEventListener('submit', handleSubmitAppointment);
    document.getElementById('subscriptionFormContact')?.addEventListener('submit', handleSubmitSubscription);
});
