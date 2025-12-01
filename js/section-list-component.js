import { createComponent as createInputListComponent } from "./input-list-component.js";
/**
 * Create input-list component.
 *
 * @param {HTMLElement} componentElem
 *
 * @returns {HTMLElement}
 */
export function createComponent(componentElem) {
  const templateElem = componentElem.querySelector(".app-tmp-section");

  if (templateElem === null) {
    throw new Error("Template .app-tmp-section is not found");
  }

  const sectionListContainer = templateElem.parentElement;

  if (sectionListContainer === null) {
    throw new Error("Template .app-tmp-number-component does not have parent");
  }

 
  const regenerateTitleNumbersAndStatus = () => {
    const sectionList = [...componentElem.querySelectorAll('.app-cmp-section')];
    const totalSections = sectionList.length;
    [...sectionListContainer.querySelectorAll('.section-col')].forEach(
      (sectionListContainer, index,items) => {
        [...sectionListContainer.querySelectorAll('.app-cmd-number')].forEach(
          (elem) => (elem.textContent = `${index + 1}`),
        );

        [
          ...sectionListContainer.querySelectorAll('.app-cmd-remove-section'),
        ].forEach((elem) => (elem.disabled = totalSections === 1));
      },
    );
  };

  const recalculateResult = () => {
    const result = [
      ...sectionListContainer.querySelectorAll('.app-inp-number'),
    ].reduce(
      (result, elem) =>
        result + (Number.isNaN(elem.valueAsNumber) ? 0 : elem.valueAsNumber),
      0,
    );

    [...componentElem.querySelectorAll('.app-out-number')].forEach(
      (elem) => (elem.textContent = result.toLocaleString()),
    );
  };

  

  const createSectionContainer = () => {
    const inputContainer =
      templateElem.content.cloneNode(true).firstElementChild;

    inputContainer.addEventListener("click", (ev) => {
      if (ev.target?.matches(".app-cmd-remove-section") ?? false) {
        inputContainer.remove();

        regenerateTitleNumbersAndStatus();
        recalculateResult();
      }
    });

    createInputListComponent(inputContainer);

    sectionListContainer.append(inputContainer);
    regenerateTitleNumbersAndStatus();

  };

  componentElem.addEventListener("click", (ev) => {
    if (ev.target?.matches(".app-cmd-add-section")) {
      createSectionContainer();
    }
  });

  createSectionContainer();

  return componentElem;
}
