const basicURL = "https://api.dictionaryapi.dev/api/v2/entries/en/"
const answer = document.querySelector(".ans")
const enter = document.querySelector("input")
const btn = document.querySelector("button")

const getMeaning =async () =>  {
    const inputValue = enter.value
    console.log(enter)
    console.log(inputValue)

    let api = await fetch(`${basicURL}${inputValue}`)
    let data =await  api.json()
    let Meaning = data[0]["meanings"]
    let word = data[0]["word"]
    let pos = Meaning[0]["partOfSpeech"]
    let definition = Meaning[0]["definitions"]
    let synonyms = Meaning[0]["synonyms"]
    let antonyms = Meaning[0]["antonyms"]
    let definitions = []
    console.log(data)
    let i = 0
    definition.forEach(element => {
        if(i!=3){
            definitions[i] = definition[i]["definition"]
            i++;
        }
    });
    answer.innerHTML = `
    <strong>Word: </strong> ${word} <br><br>
    <strong>Part of Speech: </strong> ${pos} <br>   
    <strong>Meaning: </strong> ${definitions}<br>
    <strong>Synonyms: </strong> ${synonyms.length === 0 ? "Not Found": synonyms} <br>   
    <strong>Antonyms: </strong> ${antonyms.length === 0? "Not Found": antonyms} <br>    
   `
   answer.classList.remove("hide")
}

btn.addEventListener("click", getMeaning)
