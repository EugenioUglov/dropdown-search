class StringWords {
    getWordsFromPhrase(phrase) {
        const phraseWithoutMultipleSpaces = phrase.replace(/\s+/g, " ");
        const phraseTrimmedWithoutMultipleSpaces =
          phraseWithoutMultipleSpaces.trim();
        const words = phraseTrimmedWithoutMultipleSpaces.split(" ");
  
        return words;
    }
}