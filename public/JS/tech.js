let tech = ["PHP", "MYSQL", "Laravel", "Oracle"]

for (let i = 0; i < tech.length; i++) {
    let html = `
            <div class="grid flex" id="technology${i+1}">
              <span>${tech[i]}</span>
              <input type="text" name="technology_name_${i+1}" id="technology_name_${i}" value="${tech[i]}" hidden/>
              <input type="radio" name="technology_level_${i+1}" id="${tech[i]}_beginer" value="beginer" />
              <input type="radio" name="technology_level_${i+1}" id="${tech[i]}_mideator" value="mideator" />
              <input type="radio" name="technology_level_${i+1}" id="${tech[i]}_expert" value="expert" />
            </div>
            <div id="${tech[i]}_error">
            </div>
  `

    document.getElementById("tech").innerHTML += html

}
if (window.validator) {
    for (let i = 0; i < tech.length; i++) {
        window.validator.addRequiredGroup(`#technology${i+1}`, "Select option", [
            {
                tooltip: {
                    position: '',
                },
            }
        ])
    }
}

