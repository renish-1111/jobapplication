let language = ["hindi", "gujarati"]

for (let i = 0; i < language.length; i++) {
    let html = `
            <div class="grid" id="language${i}">
              <span>${language[i]}</span>
              <input type="text" name="language_name_${i+1}" id="${language[i]}" value="${language[i]}" hidden/>
              <input type="checkbox" name="language_read_${i+1}" id="language_read_${i+1}" value="read" />
              <input type="checkbox" name="language_write_${i+1}" id="language_write_${i+1}" value="write" />
              <input type="checkbox" name="language_speak_${i+1}" id="language_speak_${i+1}" value="speak" />
            </div>
  `

    document.getElementById("lang").innerHTML += html
}


