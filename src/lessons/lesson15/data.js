export const lesson15 = {
  id: "lesson15",
  title: "Where is Santa?",
  video: ["3PcmHSPVlKY"],
  prelistening: [
    {
      id: "task1",
      title: "Nouns",
      type: "Look and say",
      images: [
       
        { url: "roof", label: "roof" },
        { url: "top", label: "top" },
        { url: "sleigh", label: "sleigh" },
        { url: "elf", label: "elf" },
        {url: "candycane", label: "candy cane" }
      ],
    },
  ],
  pages: [
    {
      id: 1,
      altText: "What do you want for Christmas?",
      text: [
        "I look outside.",
        "It is snowy.",
        "I want to go outside. I want to play in the snow.",
      ],
    },
    {
      id: 2,
      altText: "What do you want for Christmas?",
      text: [
        "'Put on your jacket.' says mom.",
        "'Where is it?' I ask.",
        "Is it on the hook?",
        "Is it on the chair?",
      ],
    },
    {
      id: 3,
      altText: "What do you want for Christmas?",
      text: [
        "'There it is' my grandfather says. 'It is under your bed.",
        "I put on my jacket, my shoes and my scarf.",
        "I am going outside.",
        "'Where is your hat?' my mother asks.",
      ],
    },
    {
      id: 4,
      altText: "What do you want for Christmas?",
      text: [
        
        "Oh, no. I can't see my hat. Where can it be?",
        "'Do you want to put on my hat?' my sister asks me.",
        "My sister has a pink hat. I don't want to put on her hat."
      ],
    },
    {
      id: 5,
      altText: "What do you want for Christmas?",
      text: [
        "I run around the house.",
        "I look in my backpack. The hat is not there.",
        "I look under my desk. The hat is not there.",
        "'Here is your hat.' says my grangmother. 'It is on the Christmas tree.'"
      ],
    },
    {
      id: 6,
      altText: "What do you want for Christmas?",
      text: [
        "I'm outside.",
        "The snow is so white!",
        "But what is this? A sleigh?",
        "Can Santa be here?"
      ],
    },
    
  ],
  vocabulary: {
    nouns: [
      { word: "roof", meaning: "дах" },
      { word: "top", meaning: "верхівка" },
      { word: "sleigh", meaning: "сані" },
      { word: "elf", meaning: "ельф" },
    ],
  },
  speaking: [
    {
      id: "task1",
      title: "Who wants cookies?",
      type: "Ask and look",
      dialogue: [
        { speaker: "A", line: "Who wants cookies?" },
        { speaker: "B", line: "Santa does." },
      ],
      table: [
        {
          column1: "Who",
          column2: "wants",
          column3: ["cookies?", "carrots?", "cars?", "dolls?", "candicanes?"],
          column4: ["Santa", "The reindeer", "The boys", "The girls", "The elves"],
          column5: "does.",
        },
      ],
      images: [
        {
          id: 1,
          url: "santa",
          quUrl: "cookies",
          label: "cookies",
          question: "Who wants cookies?",
          answer: "Santa does.",
        },
        {
          id: 2,
          url: "reindeer",
          quUrl: "carrots",
          label: "carrots",
          question: "Who wants carrots?",
          answer: "The reindeer does.",
        },
        {
          id: 3,
          url: "boy",
          quUrl: "cars",
          label: "cars",
          question: "Who wants cars?",
          answer: "The boy does.",
        },
        {
          id: 4,
          url: "girl",
          quUrl: "dolls",
          label: "dolls",
          question: "Who wants dolls?",
          answer: "The girl does.",
        },
        {
          id: 5,
          url: "elf",
          quUrl: "candycanes",
          label: "candy canes",
          question: "Who wants candy canes?",
          answer: "The elf does.",
        },        
      ],
    },
    {
      id: "task2",
      title: "Tangerines are orange?",
      type: "Look and say",
      dialogue: [
        { speaker: "A", line: "What color?" },
        { speaker: "B", line: "Tangerines are orange" },
      ],
      table: [
        {
          column1: "The",
          column2: ["tangerines", "cookie", "candy cane", "milk"],
          column3: "s",
          column4: ["is", "are"],
          column5: ["brown", "orange", "red", "white"],
        },
      ],
      images: [
        {
          id: 1,
          url: "tangerines",
          label: "tangerines",
          question: "What color are the oranges?",
          answer: "The tangerines are orange.",
        },
        {
          id: 2,
          url: "tangerine",
          label: "tangerine",
          question: "What color is the orange?",
          answer: "The tangerine is orange.",
        },
        {
          id: 3,
          url: "cookie",
          label: "cookie",
          question: "What color is the cookie?",
          answer: "The cookie is brown.",
        },
        {
          id: 4,
           url: "cookies",
          label: "cookies",
          question: "What color are the cookies?",
          answer: "The cookies are brown.",
        },
        {
          id: 5,
           url: "milk",
          label: "milk",
          question: "What color is milk?",
          answer: "The milk is white.",
        },  
        {
          id: 6,
           url: "candycane",
          label: "candy cane",
          question: "What color is the candy cane?",
          answer: "The candy cane is red and white.",
        },
        {
          id: 7,
            url: "candycanes",
          label: "candycanes",
          question: "What color are the candy canes?",
          answer: "The candy canes are red and white.",
        },
      ],
    },
    {
      id: "task3",
      title: "Where is Santa?",
      type: "multiQuest",
      images: {
        mainImage: {
          url: "whoiswhere",
        },
        rightIC: [
          {
            id: 1,
            url: "elfisasking",
            label: "elf is asking",
            question: "Where is Santa?",
            answer: "Santa is in the sleigh.",
          },
          {
            id: 2,
            url: "elfisasking",
            label: "elf is asking",
            question: "Where is sleigh?",
            answer: "The sleigh is in the roof top.",
          },
          {
            id: 3,
             url: "elfisasking",
            label: "elf is asking",
            question: "Where is the boy?",
            answer: "The boy is by the Christmas tree",
          },
          {
            id: 4,
             url: "elfisasking",
            label: "elf is asking",
            question: "Where is the grandma?",
            answer: "The grandma is in bed.",
          },
          {
            id: 5,
           url: "elfisasking",
            label: "elf is asking",
            question: "Where are the presents?",
            answer: "The presents are under the tree.",
          },   
          {
            id: 6,
           url: "elfisasking",
            label: "elf is asking",
            question: "How's the weather? Is it snowy",
            answer: "Yes, it is snowy.",
          },     
        ],
      },
    },
    {
      id: "task4",
      title: "How many cookies do you want?",
      type: "Ask and look",
      dialogue: [
        { speaker: "A", line: "How many cookies do you want?" },
        { speaker: "B", line: "I want three" },
      ],
      table: [
        {
          column1: "How many cookies",
          column2: "do",
          column3: "you",
          column4: "want",
          column5: "I",
          column6: "want",
          column7: ["three", "four", "five", "seven", "ten"]
        },
      ],
      images: [
        {
          id: 1,
          url: "three",
          quUrl: "howmanycookies",
          label: "three",
          question: "How many cookies do you want?",
          answer: "I want three cookies.",
        },
        {
          id: 2,
         url: "four",
          quUrl: "howmanycookies",
          label: "four",
          question: "How many cookies do you want?",
          answer: "I want four cookies.",
        },
        {
          id: 3,
          url: "five",
          quUrl: "howmanycookies",
          label: "five",
          question: "How many cookies do you want?",
          answer: "I want five cookies.",
        },
        {
          id: 4,
          url: "seven",
          quUrl: "howmanycookies",
          label: "seven",
          question: "How many cookies do you want?",
          answer: "I want seven cookies.",
        },
        {
          id: 5,
          url: "ten",
          quUrl: "howmanycookies",
          label: "ten",
          question: "How many cookies do you want?",
          answer: "I want ten cookies.",
        },
      ],
    },
  ],
  games: [
    {
      url: "https://learningapps.org/watch?v=p8fc7prgk26",
    },
    
  ],
};
