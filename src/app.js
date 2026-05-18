import "bootstrap";
import "./style.css";

// DATA
const pronouns = ['the', 'our'];
const adjectives = ['great', 'big'];
const nouns = ['jogger', 'racoon', 'cancun'];

// GENERATOR
const generateDomains = () => {
  for (let i = 0; i < pronouns.length; i++) {
    for (let j = 0; j < adjectives.length; j++) {
      for (let k = 0; k < nouns.length; k++) {
        console.log(`${pronouns[i]}${adjectives[j]}${nouns[k]}.com`);
      };
    };
  };
};

generateDomains () ;