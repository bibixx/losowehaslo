import "../css/style.css";
import wordsList from "./words.json";

import { generatePassword } from "./utils/generatePassword";
import { Settings } from "./utils/types";
import { createRandomSource, RandomSource } from "./utils/createRandomSource";
import { getNumberOfWordsValue } from "./utils/getNumberOfWordsValue";
import { loadSettings } from "./utils/loadSettings";
import { saveSettings } from "./utils/saveSettings";
import { toggleAdvancedOptionsOpen } from "./utils/toggleAdvancedOptionsOpen";

const currentSettings: Settings = loadSettings();

let currentRandomSource = createRandomSource();

const renderAndGeneratePassword = (settings: Settings, randomSource: RandomSource) => {
  const $password = document.querySelector("#password");
  $password!.textContent = generatePassword(wordsList, randomSource, settings);
};

const updateSettingsInputs = () => {
  const $numberOfWords = document.querySelector("#number-of-words") as HTMLInputElement;
  const $delimiter = document.querySelector("#delimiter") as HTMLInputElement;
  const $useDiacritics = document.querySelector("#use-diacritics") as HTMLInputElement;
  const $addNumber = document.querySelector("#add-number") as HTMLInputElement;
  const $addSpecialCharacter = document.querySelector("#add-special-character") as HTMLInputElement;
  const $randomizeCase = document.querySelector("#randomize-case") as HTMLInputElement;

  $numberOfWords.valueAsNumber = currentSettings.count;
  $delimiter.value = currentSettings.delimiter;
  $useDiacritics.checked = currentSettings.diacritics;
  $addNumber.checked = currentSettings.addNumber;
  $addSpecialCharacter.checked = currentSettings.addSpecialCharacter;
  $randomizeCase.checked = currentSettings.randomizeCase;
};

const setupEventListeners = () => {
  const $regenerateButton = document.querySelector("#regenerate") as HTMLButtonElement;
  const $numberOfWords = document.querySelector("#number-of-words") as HTMLInputElement;
  const $delimiter = document.querySelector("#delimiter") as HTMLInputElement;
  const $useDiacritics = document.querySelector("#use-diacritics") as HTMLInputElement;
  const $addNumber = document.querySelector("#add-number") as HTMLInputElement;
  const $addSpecialCharacter = document.querySelector("#add-special-character") as HTMLInputElement;
  const $randomizeCase = document.querySelector("#randomize-case") as HTMLInputElement;
  const $advancedOptionsCheckbox = document.querySelector("#advanced-options-checkbox") as HTMLInputElement;

  $regenerateButton.addEventListener("click", () => {
    currentRandomSource = createRandomSource();

    renderAndGeneratePassword(currentSettings, currentRandomSource);
  });

  $numberOfWords.addEventListener("input", () => {
    currentSettings.count = getNumberOfWordsValue($numberOfWords.valueAsNumber);

    saveSettings(currentSettings);
    renderAndGeneratePassword(currentSettings, currentRandomSource);
  });

  $numberOfWords.addEventListener("blur", () => {
    $numberOfWords.valueAsNumber = currentSettings.count;
  });

  $delimiter.addEventListener("input", () => {
    currentSettings.delimiter = $delimiter.value;

    saveSettings(currentSettings);
    renderAndGeneratePassword(currentSettings, currentRandomSource);
  });

  $useDiacritics.addEventListener("input", () => {
    currentSettings.diacritics = $useDiacritics.checked;

    saveSettings(currentSettings);
    renderAndGeneratePassword(currentSettings, currentRandomSource);
  });

  $addNumber.addEventListener("input", () => {
    currentSettings.addNumber = $addNumber.checked;

    saveSettings(currentSettings);
    renderAndGeneratePassword(currentSettings, currentRandomSource);
  });

  $addSpecialCharacter.addEventListener("input", () => {
    currentSettings.addSpecialCharacter = $addSpecialCharacter.checked;

    saveSettings(currentSettings);
    renderAndGeneratePassword(currentSettings, currentRandomSource);
  });

  $randomizeCase.addEventListener("input", () => {
    currentSettings.randomizeCase = $randomizeCase.checked;

    saveSettings(currentSettings);
    renderAndGeneratePassword(currentSettings, currentRandomSource);
  });

  $advancedOptionsCheckbox.addEventListener("input", () => {
    toggleAdvancedOptionsOpen($advancedOptionsCheckbox.checked);
  });
};

toggleAdvancedOptionsOpen(false);
renderAndGeneratePassword(currentSettings, currentRandomSource);
updateSettingsInputs();
setupEventListeners();
