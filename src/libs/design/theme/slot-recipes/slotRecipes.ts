import { cardRecipe } from './card.recipe';
import { tabsRecipe } from './tabs.recipe';
import { checkboxRecipe } from './checkbox.recipe';
import { radioGroupSlotRecipe } from './radioGroup.recipe';
import { selectRecipe } from './select.recipe';
import { stepsRecipe } from './steps.recipe';
import { fileUploadRecipe } from './fileUpload.recipe';
import { dialogSlotRecipe } from './dialog.recipe';
import { toastSlotRecipe } from './toaster.recipe';

export const slotRecipes = {
  card: cardRecipe,
  tabs: tabsRecipe,
  checkbox: checkboxRecipe,
  radioGroup: radioGroupSlotRecipe,
  select: selectRecipe,
  steps: stepsRecipe,
  fileUpload: fileUploadRecipe,
  dialog: dialogSlotRecipe,
  toast: toastSlotRecipe,
};
