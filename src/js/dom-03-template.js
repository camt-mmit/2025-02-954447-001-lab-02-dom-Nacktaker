function createInputComponent(){
    const numberInputs = [...document.querySelectorAll('.app-inp-number')];


    const templateElem =document.querySelector('.app-tmp-number-component');

    if(templateElem){
        const inputcontainer = templateElem.content.cloneNode(true).firstElementChild;

        [...inputcontainer.querySelectorAll('.app-title-number')].forEach(
            (elem) => (elem.textContent = `${numberInputs.length + 1}`),
        );

        const inputElem = inputcontainer.querySelector('.app-inp-number');
    

    
    inputElem?.addEventListener("change", () => {
        const numberInputs = [...document.querySelectorAll('.app-inp-number')];

      const result = numberInputs.reduce(
        (result, elem) =>
          result +
          (Number.isNaN(result + elem.valueAsNumber) ? 0 : elem.valueAsNumber),
        0
      );
      const numberOutput = [...document.querySelectorAll(".app-out-number")];
      numberOutput.forEach((elem) => (elem.textContent = result));
    });
  
    const container = document.querySelector('.app-cmp-number-list');
    if(container){
        container.append(inputcontainer);
    }

}
}

document.addEventListener("DOMContentLoaded", () => {
const addbuttons = [...document.querySelectorAll('.app-cmp-number-input')];

addbuttons.forEach((elem) =>
    elem.addEventListener('click' , () => {
        createInputComponent();
    
    }),
);
 createInputComponent();
  
});
