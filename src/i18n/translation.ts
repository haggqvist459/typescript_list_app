
export const translateText = <
  Lang extends keyof typeof ALL_TEXT,
  Category extends keyof typeof ALL_TEXT[Lang],
  Label extends keyof typeof ALL_TEXT[Lang][Category]
>(
  category: Category,
  label: Label,
  lang: Lang
) => ALL_TEXT[lang][category][label]

export const ALL_TEXT = {
  en: {
    header: {
      defaultTitle: 'A Simple List',
      modalTitle: 'Clear the list',
      modalDescription: 'Do you want to delete the entire list? This action can not be undone.'
    },
    visibilityFilters: {
      remaining: 'Remaining',
      completed: 'Completed',
      all: 'All',
    },
    settings: {
      selectTheme: 'Select Theme',
      selectLanguage: 'Select Language',
      azureishWhite: 'Azureish White',
      mint: 'Mint',
      bubblegum: 'Bubblegum',
      lemonYellow: 'Lemon Yellow'
    },
    modal: {
      cancel: 'Cancel',
      confirm: 'Confirm',
    },
    footer: {
      github: 'Code on GitHub'
    },
  },
  sv: {
    header: {
      defaultTitle: 'En Enkel Lista',
      modalTitle: 'Radera listan',
      modalDescription: 'Är du säker på att du vill radera listan? Den kan inte återskapas.'
    },
    visibilityFilters: {
      remaining: 'Återstående',
      completed: 'Avklarade',
      all: 'Alla',
    },
    settings: {
      selectTheme: 'Välj Tema',
      selectLanguage: 'Välj Språk',
      azureishWhite: 'Azurvitt',
      mint: 'Mint',
      bubblegum: 'Tuggummi',
      lemonYellow: 'Citrongul'
    },
    modal: {
      cancel: 'Avbryt',
      confirm: 'Bekräfta',
    },
    footer: {
      github: 'Länk till GitHub'
    },
  }
} as const
