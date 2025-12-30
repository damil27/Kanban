// Store message components - arrays of different character attributes

const warriorTypes = [
    'brave',
    'fierce',
    'legendary',
    'mystical',
    'shadow',
    'noble',
    'cunning',
    'fearless'
  ];

  const locations = [
    'the Northern Mountains',
    'the Enchanted Forest',
    'the Desert of Eternal Flames',
    'the Frozen Tundra',
    'the Crystal Caverns',
    'the Ancient Ruins',
    'the Misty Islands',
    'the Dragon\'s Peak'
  ];

  const weapons = [
    'a flaming sword',
    'a mystical staff',
    'dual enchanted daggers',
    'a legendary bow',
    'an ancient war hammer',
    'a magical spear',
    'a cursed axe',
    'an ethereal blade'
  ];

  const getRandomElement = (array) => {
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
  };

const generateCharacher = () => {
    const warrior = getRandomElement(warriorTypes);
    const location = getRandomElement(locations);
    const weapon = getRandomElement(weapons);
    return `You are a ${warrior} warrior from ${location} who wields ${weapon}.`;
};


const character = generateCharacher();
console.log('=== FANTASY CHARACTER GENERATOR ===');
console.log(character);
console.log('===================================');
