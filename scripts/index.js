const createElements= (arr)=>{
    const htmlElements = arr.map((el) => `<span class="btn text-white">${el}</span>`);
    return htmlElements.join(" ");

};

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}
const manageSpinner=(status)=>{
    if(status == true){
        document.getElementById('spinner').classList.remove('hide');
        document.getElementById('word-container').classList.add('hide');
    }else{
        document.getElementById('word-container').classList.remove('hide');
        document.getElementById('spinner').classList.add('hide');
    }
}




const loadLessons=()=>{
    const url = 'https://openapi.programming-hero.com/api/levels/all';
    fetch(url)
        .then(res=>res.json())
        .then(json=>displayLessons(json.data))
};


const removeActive=()=>{
    const lessonBtns = document.querySelectorAll('.lesson-btn');
    lessonBtns.forEach(btn=>
        btn.classList.remove('active')
    )
}
const loadLevelWord=(id)=>{
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
        .then(res=>res.json())
        .then(data=>{
            removeActive();
            const clickBtn = document.getElementById(`lesson-btn-${id}`);
            clickBtn.classList.add('active');
            displayLevelWord(data.data);

        });
}

const loadWordDetail= async(id)=>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data);
}
const displayWordDetails = (word)=>{
    console.log(word);
    const detailsBox = document.getElementById('detail-container');
    detailsBox.innerHTML = `
    <div class="text-white">
            <h2 class=" text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>  : ${word.pronunciation})</h2>
          </div>
          <div class="text-white">
            <h2 class="font-bold">Meaning</h2>
            <p>${word.meaning}</p>
          </div>
          <div class="text-white">
            <h2 class="font-bold">Example</h2>
            <p>${word.sentence}</p>
          </div>
          <div class="text-white">
            <h2 class="font-bold">Synonym</h2>
            <div class="">${createElements(word.synonyms)}</div>
          </div>
    `;
    document.getElementById('word_modal').showModal();
}


const displayLevelWord=(words)=>{
    const wordContainer = document.getElementById('word-container');
    // MODIFIED: Ensure the container has responsive grid classes
    wordContainer.className = "bg-slate-800 p-5 md:p-10 w-11/12 mx-auto my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 rounded-2xl";
    wordContainer.innerHTML = '';

    if(words.length == 0){
        wordContainer.innerHTML = `
        <div class="text-center col-span-full bg-black border border-slate-500 py-5 rounded-xl shadow-sm space-y-6">
            <img class="mx-auto" src="./assets/alert-error.png" alt=""/>
            <p class=" text-xl font-medium text-gray-300">Lesson hasn't Added Yet.</p>
            <h2 class="text-white text-xl">Pickaboooo!</h2>
        </div>
        `;
        manageSpinner(false);
        return;
    }

    words.forEach(word=>{
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="bg-blue-500 border border-slate-500 p-5 rounded-xl shadow-sm text-center py-10 px-5 space-y-4 h-full flex flex-col justify-between">
        <h2 class="text-white font-bold text-2xl">${word.word ? word.word : 'N/A'}</h2>
        <p class="text-white font-semibold text-sm opacity-80">Meaning/Pronunciation</p>
        <div class="text-xl md:text-2xl lg:text-2xl font-medium font-bangla text-white">${word.meaning ? word.meaning : 'Not Found'} / ${word.pronunciation ? word.pronunciation : 'Not Found'}</div>
        <div class="flex justify-between items-center">
          <button onClick="loadWordDetail('${word.id}')" class="text-white text-2xl hover:scale-110 transition-transform"><i class="fa-solid fa-circle-info"></i></button>
          <button onClick="pronounceWord('${word.word}')" class=" text-white text-2xl hover:scale-110 transition-transform"><i class="fa-solid fa-circle-play"></i></button>
        </div>
      </div>
        `
        wordContainer.append(card);
    });
    manageSpinner(false);
}

const displayLessons=(lessons)=>{
    const levelContainer = document.getElementById('level-container');
    levelContainer.innerHTML = '';
    lessons.forEach(lesson => {
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `
        <button id="lesson-btn-${lesson.level_no}" onClick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
        <i class="fa-solid fa-book-open-reader text-white"></i> Lesson - ${lesson.level_no}</button>
        `;
        levelContainer.appendChild(btnDiv);
    })
}
loadLessons();


document.getElementById('btn-search').addEventListener('click', ()=>{
    removeActive();
    const input = document.getElementById('input-search');
    const searchValue = input.value.trim().toLowerCase();

    fetch(`https://openapi.programming-hero.com/api/words/all`)
        .then(res=>res.json())
        .then(data=>{
            const allWords = data.data;
            const filterWords = allWords.filter((word)=>word.word.toLowerCase().includes(searchValue));
            displayLevelWord(filterWords);
        })

})