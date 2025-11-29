import { SceneConfig } from './types';

export const SCENES: SceneConfig[] = [
  {
    id: 'school-prep',
    title: 'Getting Ready for School',
    baseDescription: 'A child getting dressed for school',
    backgroundImage: '', 
    character: 'kid-dressing',
    layoutMode: 'center-bottom-anchor',

    items: [
      {
        id: 'socks',
        wordForeign: 'Calcetines',
        wordEnglish: 'Socks',
        emoji: '🧦',
        color: 'bg-orange-200',
        position: { x: 0, y: 0 },
        zIndex: 10,
        scale: 1.0,
        translations: {
          es: 'Calcetines',
          it: 'Calzini',
          de: 'Socken',
        }
      },

      {
        id: 'pants',
        wordForeign: 'Pantalón',
        wordEnglish: 'Pants',
        emoji: '👖',
        color: 'bg-indigo-200',
        position: { x: 0, y: 0 },
        zIndex: 15,
        scale: 1.6,
        translations: {
          es: 'Pantalón',
          it: 'Pantaloni',
          de: 'Hose',
        }
      },

      {
        id: 'shirt',
        wordForeign: 'Camisa',
        wordEnglish: 'Shirt',
        emoji: '👕',
        color: 'bg-blue-200',
        position: { x: 0, y: 0 },
        zIndex: 20,
        scale: 1.5,
        translations: {
          es: 'Camisa',
          it: 'Camicia',
          de: 'Hemd',
        }
      },

      {
        id: 'shoes',
        wordForeign: 'Zapatos',
        wordEnglish: 'Shoes',
        emoji: '👟',
        color: 'bg-red-200',
        position: { x: 0, y: 0 },
        zIndex: 25,
        scale: 1.2,
        translations: {
          es: 'Zapatos',
          it: 'Scarpe',
          de: 'Schuhe',
        }
      },

      {
        id: 'tie',
        wordForeign: 'Corbata',
        wordEnglish: 'Tie',
        emoji: '👔',
        color: 'bg-purple-200',
        position: { x: 0, y: 0 },
        zIndex: 30,
        scale: 0.9,
        translations: {
          es: 'Corbata',
          it: 'Cravatta',
          de: 'Krawatte',
        }
      },

      {
        id: 'cap',
        wordForeign: 'Gorra',
        wordEnglish: 'Cap',
        emoji: '🧢',
        color: 'bg-red-300',
        position: { x: 0, y: 0 },
        zIndex: 35,
        scale: 1.0,
        translations: {
          es: 'Gorra',
          it: 'Berretto',
          de: 'Mütze',
        }
      },
    ],

    rules: [
      {
        type: 'orderConstraint',
        beforeItemId: 'socks',
        afterItemId: 'shoes',
        message: '¡Espera! First put on the socks, then the shoes.',
        translations: {
          es: '¡Espera! Primero ponte los calcetines y luego los zapatos.',
          it: 'Aspetta. Prima indossa i calzini e poi le scarpe.',
          de: 'Warte. Zieh zuerst die Socken an und dann die Schuhe.',
        }
      }
    ],

    microQuestion: {
      question: 'Which one do you wear on your feet?',
      translations: {
        es: '¿Cuál de estos te pones en los pies?',
        it: 'Quale di questi si indossa ai piedi?',
        de: 'Welches davon trägt man an den Füßen?'
      },
      options: [
        { 
          id: 'shirt', 
          label: 'Camisa', 
          isCorrect: false,
          translations: {
            es: 'Camisa',
            it: 'Camicia',
            de: 'Hemd',
          }
        },
        { 
          id: 'socks', 
          label: 'Calcetines', 
          isCorrect: true,
          translations: {
            es: 'Calcetines',
            it: 'Calzini',
            de: 'Socken',
          }
        },
        { 
          id: 'tie', 
          label: 'Corbata', 
          isCorrect: false,
          translations: {
            es: 'Corbata',
            it: 'Cravatta',
            de: 'Krawatte',
          }
        },
      ]
    }
  },

  {
    id: 'meal-time',
    title: 'Setting up a Meal',
    baseDescription: 'A dining table waiting for food',
    backgroundImage: '',
    character: 'meal-table',
    layoutMode: 'center-bottom-anchor',

    items: [
      {
        id: 'item-bread',
        wordForeign: 'Pan',
        wordEnglish: 'Bread',
        emoji: '🥖',
        color: 'bg-yellow-200',
        position: { x: 0, y: 0 },
        translations: {
          es: 'Pan',
          it: 'Pane',
          de: 'Brot',
        }
      },

      {
        id: 'item-egg',
        wordForeign: 'Huevo',
        wordEnglish: 'Egg',
        emoji: '🥚',
        color: 'bg-white',
        position: { x: 0, y: 0 },
        translations: {
          es: 'Huevo',
          it: 'Uovo',
          de: 'Ei',
        }
      },

      {
        id: 'item-apple',
        wordForeign: 'Manzana',
        wordEnglish: 'Apple',
        emoji: '🍎',
        color: 'bg-red-200',
        position: { x: 0, y: 0 },
        translations: {
          es: 'Manzana',
          it: 'Mela',
          de: 'Apfel',
        }
      },

      {
        id: 'item-carrot',
        wordForeign: 'Zanahoria',
        wordEnglish: 'Carrot',
        emoji: '🥕',
        color: 'bg-orange-200',
        position: { x: 0, y: 0 },
        translations: {
          es: 'Zanahoria',
          it: 'Carota',
          de: 'Karotte',
        }
      },

      {
        id: 'item-milk',
        wordForeign: 'Leche',
        wordEnglish: 'Milk',
        emoji: '🥛',
        color: 'bg-blue-200',
        position: { x: 0, y: 0 },
        translations: {
          es: 'Leche',
          it: 'Latte',
          de: 'Milch',
        }
      },
    ],

    microQuestion: {
      question: 'Which one is a fruit?',
      translations: {
        es: '¿Cuál de estos es una fruta?',
        it: 'Quale di questi è un frutto?',
        de: 'Welches davon ist eine Frucht?'
      },
      options: [
        { 
          id: 'item-bread', 
          label: 'Pan', 
          isCorrect: false,
          translations: {
            es: 'Pan',
            it: 'Pane',
            de: 'Brot',
          }
        },
        { 
          id: 'item-apple', 
          label: 'Manzana', 
          isCorrect: true,
          translations: {
            es: 'Manzana',
            it: 'Mela',
            de: 'Apfel',
          }
        },
        { 
          id: 'item-milk', 
          label: 'Leche', 
          isCorrect: false,
          translations: {
            es: 'Leche',
            it: 'Latte',
            de: 'Milch',
          }
        },
      ]
    }
  }
];
