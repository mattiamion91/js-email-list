//setup

const liOutput = document.getElementById('mail-list');
const endpoint = 'https://flynn.boolean.careers/exercises/api/random/mail'

console.log(liOutput, endpoint);

//ciclo for che mi ripete la chiamata ajax 10 volte

for (let index = 0; index < 10; index++) {
    axiosCall();    
}

//gestisco chiamato ajax con axios 

function axiosCall (){
axios.get(endpoint)
    .then(response => {
        //codice da eseguire in caso di successo
        const result = response.data;
        // facciamo output in page
        liOutput.innerHTML += `<li>${result.response}</li>`;
        console.log(response, result);
    })

    .catch(error => {
        //codice da eseguire in caso di errore
        console.error(error.message);
    })

    .finally(() => {
        //codice da eseguire a prescindere dall'esito
        //esempio: si puo fermare un loader
        console.log('tutto ok, fine della chiamata');
    })
}